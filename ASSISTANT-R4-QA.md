# R4 local verification

- Build: passed, 75 localized pages generated.
- Automated assistant tests: 166 passed.
- Desktop/mobile route checks: 150/150.
- Chat interaction scenarios: 12/12, languages DE/EN/ZH, widths 1440/768/390/320.
- Floating chat button left; existing WhatsApp/email links right verified on all routes.
- Browser loaded exactly one same-origin knowledge JSON per open during tested scenarios; no question was transmitted.
- Actual served JSON edited during local preview: new topic and answer available without rebuilding. Original restored.
- Invalid JSON: friendly error and retry recovery passed.
- Generator refuses accidental overwrite; explicit refresh created previous-JSON backup.
- No R4 Vercel or GitHub deployment performed. Previous R3 remains live.
- Offline inquiry tests passed; no live SMTP change or test was made.
