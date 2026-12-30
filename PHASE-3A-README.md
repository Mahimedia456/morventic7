# Morventic7 Phase 3A

## Completed

- Added individual SEO service pages for all seven B2B services.
- Added German, English and Chinese URL versions.
- Added unique page titles, descriptions, headings, explanatory sections and keyword-relevant service copy.
- Added relevant enquiry forms at the bottom of every service detail page.
- Service identity is included with each form submission and email fallback.
- Added the certificate wording only as `Löschzertifikat auf Anfrage` / `deletion certificate on request` after the available service is completed.
- Avoided unsupported software, provider or certification claims.

## Service URLs

- `/de/services/it-hardware-ankauf`
- `/de/services/it-hardware-verkauf`
- `/de/services/leasing-ruecklaeufer`
- `/de/services/bueroaufloesung`
- `/de/services/it-hardware-abholung`
- `/de/services/datenloeschung-loeschzertifikat`
- `/de/services/it-hardware-export`

The English and Chinese routes use the same slugs with `/en/` and `/zh/` prefixes.

## Verification

- `npm run build` passed.
- `npm run check` passed.
- All 21 service routes returned HTTP 200 in the local smoke test.
- Favicon returned successfully from the local Vite server.

## Rollback

Restore `MORVENTIC7_PHASE3_BASELINE.zip` to return to the Phase 3 source before service detail pages were added.
