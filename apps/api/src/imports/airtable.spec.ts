import { describe, expect, it } from 'vitest';

import {
  AirtableError,
  isSharedViewUrl,
  mapSharedView,
  readSharedView,
  type SharedView,
} from './airtable.js';

/** A fictional view in the shape Airtable answers: ids, choices and values are made up. */
const view: SharedView = {
  columns: [
    { id: 'fldName', name: 'Full name', type: 'text' },
    { id: 'fldEmail', name: 'Email', type: 'text' },
    { id: 'fldPhone', name: 'Phone', type: 'phone' },
    { id: 'fldCity', name: 'City', type: 'text' },
    {
      id: 'fldCountry',
      name: 'Country',
      type: 'select',
      typeOptions: { choices: { selSpain: { id: 'selSpain', name: 'Spain' } } },
    },
    {
      id: 'fldLang',
      name: 'Languages',
      type: 'multiSelect',
      typeOptions: {
        choices: {
          selEs: { id: 'selEs', name: 'Spanish' },
          selEs2: { id: 'selEs2', name: 'Español' },
          selCa: { id: 'selCa', name: 'Catalan' },
          selOt: { id: 'selOt', name: 'Other' },
        },
      },
    },
    {
      id: 'fldHow',
      name: 'Discovery method of PAI',
      type: 'select',
      typeOptions: { choices: { selPod: { id: 'selPod', name: 'Podcast / video' } } },
    },
    { id: 'fldOk', name: 'GDPR chapter share permission', type: 'checkbox' },
    { id: 'fldDup', name: 'duplicate', type: 'checkbox' },
    { id: 'fldBio', name: 'Bio', type: 'multilineText' },
  ],
  rows: [
    {
      id: 'recEjemplo0000001',
      // Late on 1 March in UTC: already 2 March in Madrid.
      createdTime: '2026-03-01T23:30:00.000Z',
      cellValuesByColumnId: {
        fldName: ' Ana Ejemplo ',
        fldEmail: 'Ana@Ejemplo.test',
        fldPhone: '612 345 678',
        fldCity: 'Ciudad de ejemplo',
        fldCountry: 'selSpain',
        fldLang: ['selEs', 'selEs2', 'selCa', 'selOt'],
        fldHow: 'selPod',
        fldOk: true,
        fldBio: 'Texto que nunca se copia',
      },
    },
    {
      id: 'recEjemplo0000002',
      cellValuesByColumnId: { fldName: 'Sin permiso', fldEmail: 'b@ejemplo.test' },
    },
    {
      id: 'recEjemplo0000003',
      cellValuesByColumnId: {
        fldName: 'Duplicada',
        fldEmail: 'c@ejemplo.test',
        fldOk: true,
        fldDup: true,
      },
    },
    { id: 'recEjemplo0000004', cellValuesByColumnId: { fldEmail: 'd@ejemplo.test', fldOk: true } },
  ],
};

describe('mapping Global’s view', () => {
  it('copies only the mapped fields, normalised, of rows with the chapter permission; Global’s form is where they came from, the day they signed up (in Madrid) when they arrived', () => {
    const mapped = mapSharedView(view, { requirePermission: true });
    expect(mapped.records).toEqual([
      {
        external_id: 'recEjemplo0000001',
        payload: {
          name: 'Ana Ejemplo',
          airtable_id: 'recEjemplo0000001',
          arrival: 'airtable',
          arrived_on: '2026-03-02',
          emails: ['ana@ejemplo.test'],
          phones: ['+34612345678'],
          town: 'Ciudad de ejemplo',
          country: 'ES',
          languages: ['Español', 'Catalán'],
          how_heard: 'Podcast / video',
        },
      },
    ]);
    expect(JSON.stringify(mapped)).not.toContain('nunca se copia');
    expect(mapped.skipped).toEqual({ noPermission: 1, duplicate: 1, invalid: 1 });
  });

  it('takes rows without the permission when told to (PLAN R14)', () => {
    expect(
      mapSharedView(view, { requirePermission: false }).records.map((r) => r.external_id),
    ).toEqual(['recEjemplo0000001', 'recEjemplo0000002']);
  });

  it('leaves the arrival day to the database when a row doesn’t say when it was made (PLAN M5)', () => {
    const [, other] = mapSharedView(view, { requirePermission: false }).records;
    expect(other?.payload).toEqual({
      name: 'Sin permiso',
      airtable_id: 'recEjemplo0000002',
      arrival: 'airtable',
      emails: ['b@ejemplo.test'],
    });
  });

  it('fails loudly when the columns it needs are gone', () => {
    expect(() =>
      mapSharedView(
        { ...view, columns: view.columns.filter((c) => c.name !== 'Email') },
        { requirePermission: true },
      ),
    ).toThrow(AirtableError);
  });
});

describe('reading the shared view', () => {
  const link = 'https://airtable.com/appEjemplo000001/shrEjemplo0000001';

  it('accepts only an Airtable shared view link', () => {
    expect(isSharedViewUrl(link)).toBe(true);
    expect(isSharedViewUrl('https://example.test/shrEjemplo0000001')).toBe(false);
    expect(isSharedViewUrl('http://airtable.com/appEjemplo000001/shrEjemplo0000001')).toBe(false);
  });

  it('follows the page to the signed data URL, with the headers the page uses', async () => {
    const policy = JSON.stringify({ applicationId: 'appEjemplo000001' });
    const dataPath = `/v0.3/view/viwEjemplo/readSharedViewData?accessPolicy=${encodeURIComponent(policy)}`;
    const seen: { url: string; headers: Record<string, string> }[] = [];
    const fake = (async (input: string | URL, init?: RequestInit) => {
      seen.push({ url: String(input), headers: (init?.headers ?? {}) as Record<string, string> });
      if (String(input) === link) {
        return new Response(
          `<script>window.x = {"urlWithParams":${JSON.stringify(dataPath)}};</script>`,
        );
      }
      return Response.json({
        msg: 'SUCCESS',
        data: { table: { columns: view.columns, rows: view.rows } },
      });
    }) as typeof fetch;
    const read = await readSharedView(link, { fetch: fake });
    expect(read.rows).toHaveLength(4);
    expect(seen[1]?.url).toContain('https://airtable.com/v0.3/view/viwEjemplo/readSharedViewData');
    expect(seen[1]?.headers['x-airtable-application-id']).toBe('appEjemplo000001');
  });

  /** Reads the view through a page that says `html`; `asked` is the data address it went to. */
  const readThrough = async (html: string) => {
    let asked: URL | undefined;
    const fake = (async (input: string | URL) => {
      if (String(input) === link) {
        return new Response(html);
      }
      asked = new URL(String(input));
      return Response.json({ data: { table: { columns: view.columns, rows: view.rows } } });
    }) as typeof fetch;
    const read = await readSharedView(link, { fetch: fake });
    return { read, asked };
  };
  const signed = (id: string, extra = '') =>
    `/v0.3/view/${id}/readSharedViewData?${extra}accessPolicy=${encodeURIComponent(
      JSON.stringify({ applicationId: 'appEjemplo000001' }),
    )}`;

  it('finds the data address wherever the page keeps it (PLAN R98)', async () => {
    const literal = JSON.stringify(signed('viwEjemplo'));
    const pages = [
      // Until 2026-11-13: the value of urlWithParams.
      `<script>window.x = {"urlWithParams":${literal}};</script>`,
      // Since: a variable, which urlWithParams names.
      `<script>var a1 = ${literal}; window.x = {urlWithParams: a1};</script>`,
      // With its slashes escaped, as JSON in a page often has them, and far from any urlWithParams.
      `<script>var a1 = ${literal.replaceAll('/', String.raw`\u002F`)};</script>`,
      `<script>var a1 = ${literal.replaceAll('/', String.raw`\/`)};</script>`,
      `<script>f({urlWithParams: a1});</script>${' '.repeat(9_000)}<script>var a1 = ${literal};</script>`,
      `<script>var a1 = "https://airtable.com${signed('viwEjemplo')}";</script>`,
    ];
    for (const page of pages) {
      const { read, asked } = await readThrough(page);
      expect(read.rows).toHaveLength(4);
      expect(asked?.origin).toBe('https://airtable.com');
      expect(asked?.pathname).toBe('/v0.3/view/viwEjemplo/readSharedViewData');
    }
  });

  it('takes the signed address when the page also names it unsigned', async () => {
    const { asked } = await readThrough(
      `<script>var a = "/v0.3/view/viwEjemplo/readSharedViewData"; var b = ${JSON.stringify(signed('viwEjemplo', 'x=1&'))};</script>`,
    );
    expect(asked?.searchParams.get('x')).toBe('1');
  });

  it('reads nothing when the page names two views, or no address that is a view’s data', async () => {
    const two = `<script>var a = ${JSON.stringify(signed('viwUno'))}; var b = ${JSON.stringify(signed('viwDos'))};</script>`;
    await expect(readThrough(two)).rejects.toMatchObject({
      reason: 'page',
      detail: 'several views',
    });
    for (const address of [
      'https://otro.example.test/v0.3/view/viwEjemplo/readSharedViewData',
      '//otro.example.test/v0.3/view/viwEjemplo/readSharedViewData',
      'https://airtable.com.example.test/v0.3/view/viwEjemplo/readSharedViewData',
      '/v0.3/view/viwEjemplo/readSharedViewData/../../../otra',
      '/v0.3/view/viwEjemplo/readSharedViewDataAndMore',
      '/v0.3/application/appEjemplo/read',
    ]) {
      await expect(
        readThrough(`<script>var a = ${JSON.stringify(address)};</script>`),
      ).rejects.toMatchObject({ reason: 'page', detail: 'no data address' });
    }
  });

  it('says which step failed, in its own words only', async () => {
    const answering = (page: () => Response, data: () => Response) =>
      (async (input: string | URL) => (String(input) === link ? page() : data())) as typeof fetch;
    const good = () => new Response(`var a = ${JSON.stringify(signed('viwEjemplo'))};`);
    const unreachable = () => {
      throw new Error(`could not reach ${link}`);
    };
    const cases: [typeof fetch, string, string][] = [
      [answering(() => new Response('', { status: 403 }), good), 'page', 'status 403'],
      [answering(unreachable, good), 'page', 'no answer'],
      [answering(good, () => new Response('', { status: 401 })), 'data', 'status 401'],
      [answering(good, unreachable), 'data', 'no answer'],
      [answering(good, () => Response.json({ data: {} })), 'data', 'no table'],
    ];
    for (const [fake, reason, detail] of cases) {
      const error = (await readSharedView(link, { fetch: fake }).catch(
        (caught: unknown) => caught,
      )) as AirtableError;
      expect(error).toBeInstanceOf(AirtableError);
      expect({ reason: error.reason, detail: error.detail }).toEqual({ reason, detail });
      expect(error.message).toBe(`The Airtable view could not be read (${reason}: ${detail})`);
      expect(JSON.stringify([error.message, error.stack, error.cause])).not.toContain('shrEjemplo');
    }
  });

  it('says what failed without ever quoting the link', async () => {
    const failing = (async () => new Response('no', { status: 500 })) as typeof fetch;
    const error = await readSharedView(link, { fetch: failing }).catch((caught: unknown) => caught);
    expect(error).toBeInstanceOf(AirtableError);
    expect((error as AirtableError).reason).toBe('page');
    expect(String((error as Error).message)).not.toContain('shrEjemplo');
    const elsewhere = (async (input: string | URL) =>
      String(input) === link
        ? new Response(
            '{"urlWithParams":"https://otro.example.test/v0.3/view/viwX/readSharedViewData"}',
          )
        : Response.json({})) as typeof fetch;
    await expect(readSharedView(link, { fetch: elsewhere })).rejects.toMatchObject({
      reason: 'page',
    });
  });
});
