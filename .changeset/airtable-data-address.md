---
'@backoffice/api': patch
---

The Airtable sync reads the shared view again (PLAN R98): Airtable moved the data's address within its page, and the
sync now finds it wherever the page keeps it. A failed run's log says which step failed and with which status, never
anything of the link.
