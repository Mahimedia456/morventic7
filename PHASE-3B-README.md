# Morventic7 Phase 3B

## Fixed and added

- Fixed the service detail runtime error caused by reading the service detail data in the wrong key order.
- Added `B2B Services` to the desktop header.
- Added all seven service links to the header dropdown.
- Added the same services to the mobile menu.
- Converted the B2B wholesale and Ankauf pages from form-only layouts into full content pages with SEO sections, business explanations, bullet points and their enquiry forms.
- Kept the selected service attached to every enquiry form.

## Verification

- `npm run build` passed.
- `npm run check` passed.
- All seven services have German, English and Chinese detail data.
- Key service, export, Ankauf and wholesale routes returned HTTP 200 locally.

## Rollback

Restore `MORVENTIC7_PHASE3A_BASELINE.zip` to return to the Phase 3A source.
