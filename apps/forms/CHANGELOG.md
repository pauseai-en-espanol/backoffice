# @backoffice/forms

## 0.1.35

### Patch Changes

- bbf7548: Dependencies bump
- Updated dependencies [bbf7548]
  - @backoffice/domain@0.7.6
  - @backoffice/i18n@0.19.5
  - @backoffice/observability@0.1.5

## 0.1.34

### Patch Changes

- 1285158: A phone, email or Discord username pasted with the invisible marks WhatsApp and phones copy with it is read as one
  (PLAN R97): Contacto no longer refuses a valid number pasted there as "no es un teléfono", and an email pasted with
  them is stored without them, so it isn't a second address nobody can tell from the first. A phone spaced with narrow
  or thin spaces is read too.
- Updated dependencies [1285158]
  - @backoffice/domain@0.7.5

## 0.1.33

### Patch Changes

- 23de1b2: Dependencies bump
- Updated dependencies [23de1b2]
  - @backoffice/domain@0.7.4
  - @backoffice/i18n@0.19.4
  - @backoffice/observability@0.1.4

## 0.1.32

### Patch Changes

- Updated dependencies [d257338]
  - @backoffice/domain@0.7.3
  - @backoffice/i18n@0.19.3

## 0.1.31

### Patch Changes

- a351a7f: Dependencies bump
- Updated dependencies [a351a7f]
  - @backoffice/domain@0.7.2
  - @backoffice/i18n@0.19.2
  - @backoffice/observability@0.1.3

## 0.1.30

### Patch Changes

- 6deb10b: Dependencies bump
- Updated dependencies [6deb10b]
  - @backoffice/domain@0.7.1
  - @backoffice/i18n@0.19.1
  - @backoffice/observability@0.1.2

## 0.1.29

### Patch Changes

- Updated dependencies [0bdaf99]
  - @backoffice/i18n@0.19.0

## 0.1.28

### Patch Changes

- Updated dependencies [dc268fc]
- Updated dependencies [48fb433]
  - @backoffice/i18n@0.18.0
  - @backoffice/domain@0.7.0

## 0.1.27

### Patch Changes

- 0b1bce8: The books' API (ADR-0006, M6 step 2): years, the chart, counterparties and projects; Ingreso, Gasto, Traspaso and
  Asiento manual, saved as drafts or posted, with amounts and days written the Spanish way (`1.234,56`, `30/10/2026`);
  Corregir; the journal, the ledger, income and expenses, the balance sheet and a project's report, each exportable as
  CSV. Closing a year and the exports want a second factor of the last 12 hours, and every export is recorded.
- Updated dependencies [fbeba1b]
- Updated dependencies [778ba2f]
- Updated dependencies [0b1bce8]
- Updated dependencies [70a43ac]
  - @backoffice/i18n@0.17.0
  - @backoffice/domain@0.6.0

## 0.1.26

### Patch Changes

- Updated dependencies [19c2840]
- Updated dependencies [470a216]
  - @backoffice/i18n@0.16.0

## 0.1.25

### Patch Changes

- 9ef388b: Dependencies bump
- Updated dependencies [9ef388b]
  - @backoffice/domain@0.5.5
  - @backoffice/i18n@0.15.5
  - @backoffice/observability@0.1.1

## 0.1.24

### Patch Changes

- 9dd814f: A form sent before the page comes alive never puts what was typed in its address (PLAN R88): every form the page
  sends is a POST, so pressing Entrar or Intro before React has hydrated it sends a body, which Next answers with the
  page again, not `/entrar?email=…&password=…` in the browser's history and the access logs; the same for a person's
  details, the Airtable link and a census answer.
- 3ec8eec: Pages that list countries hydrate again, and Añadir keeps what is typed before the page comes alive (PLAN R86, R87):
  countries' names are the app's own, in Spanish order, not the platform's, which differ between Node and each browser
  ("RAE de Hong Kong (China)" and "Hong Kong"), so React no longer throws away and redraws Añadir or the census form,
  emptying what had been typed; and a name, phone, email or Discord typed in Añadir before React has hydrated it is sent
  with the person, not left out.
- 28347af: Where people live, everywhere it's shown (PLAN R81 to R84): the team group's post says "Dónde vive: Baviera, Alemania"
  instead of "Provincia"; the bot's `/search` and `/left` find a phone by 6 or more of its digits, however written, as
  Personas does; Latin America's and the United States' regions are offered as lists in the place pickers and suggested
  in the census form ("cdmx", "Nueva York" find theirs); and the Panel's "Dónde viven" counts people by country, Spain,
  Latin America and the rest of the world, each country leading to its people in Personas.
- Updated dependencies [3ec8eec]
- Updated dependencies [28347af]
- Updated dependencies [a3222cc]
  - @backoffice/domain@0.5.4
  - @backoffice/i18n@0.15.4

## 0.1.23

### Patch Changes

- Updated dependencies [279ee41]
- Updated dependencies [8df7a29]
- Updated dependencies [8df7a29]
- Updated dependencies [c60e632]
- Updated dependencies [3298b5e]
- Updated dependencies [d463294]
  - @backoffice/i18n@0.15.3
  - @backoffice/domain@0.5.3

## 0.1.22

### Patch Changes

- 0886a95: Where someone lives has a country, and where they're from can be said too ("De dónde es": a country and a province
  or region), for Spain's community, Spaniards abroad, Latin America's and Latin Americans abroad (PLAN R74). In the
  staff app a country is picked by typing part of its name, in Spanish or English, Spain first, then Latin America,
  then the rest of the world; while it's Spain, Spain's provinces are offered the same way, by any of their names, and
  anything else typed is kept. The census form asks the same with the phone's own picker, and its privacy summary lists
  the new data. Cards say "Maite (Baviera, Alemania)", Personas filters by country, the Bandeja compares countries,
  the CSV import reads "País", "País de origen" and "De dónde es", the Airtable sync reads Global's Country, and the
  people export adds "pais". Someone living abroad isn't asked for a province. Everyone already in the backoffice whose
  province is one of Spain's, or who came from Global's view, is set as living in Spain.
- Updated dependencies [e129c02]
- Updated dependencies [0886a95]
- Updated dependencies [76bca35]
  - @backoffice/i18n@0.15.2
  - @backoffice/domain@0.5.2

## 0.1.21

### Patch Changes

- 1d230ad: Node.js 26.12.1 (images on node:26.12.1-alpine), the October 21 security release.

## 0.1.20

### Patch Changes

- ee905db: Dependencies bump: Node 26.12.0 (images on node:26.12.0-alpine) and pnpm 12.14.0.
- Updated dependencies [cd098d5]
- Updated dependencies [cead178]
- Updated dependencies [11e8e7d]
  - @backoffice/i18n@0.15.1
  - @backoffice/domain@0.5.1

## 0.1.19

### Patch Changes

- Updated dependencies [a4a1e91]
- Updated dependencies [a42a927]
- Updated dependencies [32a393d]
- Updated dependencies [d2e6e54]
  - @backoffice/domain@0.5.0
  - @backoffice/i18n@0.15.0

## 0.1.18

### Patch Changes

- Updated dependencies [4e92c54]
  - @backoffice/domain@0.4.1
  - @backoffice/i18n@0.14.1

## 0.1.17

### Patch Changes

- Updated dependencies [7956029]
  - @backoffice/i18n@0.14.0

## 0.1.16

### Patch Changes

- Updated dependencies [2b540cc]
  - @backoffice/i18n@0.13.0

## 0.1.15

### Patch Changes

- Updated dependencies [f9ff6ef]
  - @backoffice/i18n@0.12.0

## 0.1.14

### Patch Changes

- Updated dependencies [47fb5d4]
  - @backoffice/i18n@0.11.0

## 0.1.13

### Patch Changes

- Updated dependencies [2829bb3]
  - @backoffice/i18n@0.10.0
  - @backoffice/domain@0.4.0

## 0.1.12

### Patch Changes

- Updated dependencies [6e224b4]
  - @backoffice/i18n@0.9.1

## 0.1.11

### Patch Changes

- Updated dependencies [d6f6e86]
- Updated dependencies [43e95f1]
  - @backoffice/i18n@0.9.0

## 0.1.10

### Patch Changes

- 5006e55: Admins set Global's Airtable view link in Ajustes, and turn the sync on or off there, instead of a sealed secret in
  gitops (ADR-0005, PLAN R49). The API stores the link encrypted with the deployment's `AIRTABLE_LINK_KEY` (a key sealed
  once by `scripts/seal-airtable-key.sh`, which never reaches the database) and never shows it again: Ajustes says who
  set it and when, and how the last run went. The sync, hourly or on demand, reads it only while it's on; off, or
  without a link, it does nothing. Importar shows the sync as off until an admin turns it on. The chart's
  `airtableSync.sharedViewUrlSecret` is now `airtableSync.linkKeySecret`, and `AIRTABLE_SHARED_VIEW_URL` is no longer
  read. The forms app only changes because the repository's root did.
- Updated dependencies [5006e55]
  - @backoffice/i18n@0.8.0

## 0.1.9

### Patch Changes

- Updated dependencies [a88d283]
  - @backoffice/i18n@0.7.0

## 0.1.8

### Patch Changes

- Updated dependencies [01e38c3]
- Updated dependencies [d00c2c0]
- Updated dependencies [a5a8778]
  - @backoffice/domain@0.3.0
  - @backoffice/i18n@0.6.0

## 0.1.7

### Patch Changes

- c101fca: The API's image no longer carries Next.js, Playwright and Vitest, which better-auth's optional peers brought in from
  the workspace: 892 MB to 435 MB (175 MB to 87 MB compressed), so each release uploads half as much. The other images
  are rebuilt only because the shared lockfile changed; nothing in them changes.

## 0.1.6

### Patch Changes

- Updated dependencies [fb626ac]
  - @backoffice/i18n@0.5.0

## 0.1.5

### Patch Changes

- Updated dependencies [e24160b]
  - @backoffice/domain@0.2.0
  - @backoffice/i18n@0.4.0

## 0.1.4

### Patch Changes

- Updated dependencies [b7ef3dc]
- Updated dependencies [27cd280]
  - @backoffice/i18n@0.3.0

## 0.1.3

### Patch Changes

- a363d6a: The tab icon is the chapter's mark (PauseAI en Español, with its ñ tilde), copied unchanged from the brand's logos,
  instead of a stand-in.
- cce1869: The app and the bot say "onboarding" where they said "acogida" (the role, the digest, the settings, the WhatsApp
  message, the census form's thanks and its draft privacy notice), and the board by stage is the "Onboarding Pipeline",
  at `/pipeline` instead of `/embudo` (D14).
- Updated dependencies [013c8a1]
- Updated dependencies [cce1869]
  - @backoffice/i18n@0.2.0

## 0.1.2

### Patch Changes

- 1ebe0b8: The repository is public, so it names nothing of the infrastructure: the charts' examples are fictional, and the
  deploy scripts read the cluster's settings from the gitops checkout. No change in behaviour.

## 0.1.1

### Patch Changes

- 888111c: The images go to the registry's `pauseai-es` project, with PauseAI España's other apps, as `pauseai-es/backoffice-api`,
  `-web`, `-forms` and `-migrations`; the cluster pulls them with that project's robot, in the `pauseai-es-backoffice`
  namespace.

## 0.1.0

### Minor Changes

- a3e2c8f: M2 census form: the public form on its own host (generic and personal links, the token only in the address's
  fragment), which reaches the API's census routes only from its server, with the shared secret; no cookies, no
  sessions, nothing third-party; a draft privacy notice until the association publishes its own. The API chart takes
  the census settings (the public role, the shared secret, the form's origin) and lets the form's pods in.

### Patch Changes

- 88b04bb: The forms app's routes are served on a port of their own (`FORMS_PORT`, 3003), the only one the forms app's pods
  are admitted to: a forms pod taken over reaches neither sign-in nor the staff routes. The charts expose and use it,
  and the network policy check keeps it so.
- a4b91d0: The draft privacy notice no longer promises erasure after 12 months: D9 decided no automatic erasure, so data stays
  until the person asks for it to be erased.
- d978ed8: With network policies on, the web and forms pods may connect only to the API (each on the port it calls), DNS and
  error tracking (`networkPolicy.errorTracking`), and the API's forms port moves to 3003, clear of the forms app's own
  3002 in development.
- Updated dependencies [5879bda]
- Updated dependencies [6c25821]
- Updated dependencies [9b8add8]
- Updated dependencies [613d8ea]
- Updated dependencies [a3e2c8f]
- Updated dependencies [1c5bd11]
- Updated dependencies [a4b91d0]
- Updated dependencies [8b141b4]
- Updated dependencies [e38e0f2]
- Updated dependencies [e38e0f2]
- Updated dependencies [e38e0f2]
- Updated dependencies [f4a9480]
- Updated dependencies [5cf2102]
- Updated dependencies [970da1b]
- Updated dependencies [7bbad20]
- Updated dependencies [54b233e]
  - @backoffice/domain@0.1.0
  - @backoffice/i18n@0.1.0
  - @backoffice/observability@0.1.0
