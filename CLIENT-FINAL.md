# Client feedback release R2 | 30 December 2026

This release builds on the previous SEO-fixed Morventic7 source. Existing branding, page layout, visual assets, motion and three-language navigation are retained. No chatbot is included.

## Changes
- Business name: Morventic Remarketing. Business address: Lindenstraße 51a, 64347 Griesheim. Landline: 061558173549. Mobile/WhatsApp: +49 177 3939 175. Both public email addresses (info@morventic.de and info@morventic.com) retained by owner request. VAT ID DE479494541. Private personal tax identifiers are not published.
- Address, phones, email, collection, appointment and warehouse shipping instructions centralized and localized. Warehouse address is provided only after arrangement; the displayed business address is not advertised as a shipping warehouse.
- CPU, notebooks, collection, data deletion and export canonical pages verified; 39 legacy URL redirects across DE/EN/ZH, plus root redirect to /de.
- Exact German erasure service wording: Datenlöschung mit Löschzertifikat auf Anfrage. No certification guarantee. Availability and delivery of certificates must be agreed.
- All six SVG lockups and visible header/footer logos use the same German tagline with the approved MR globe symbol: An- und Verkauf gebrauchter IT-Hardware.
- Eleven purchasing sources, four business benefits, trading conditions (10 units per product category as standard; smaller quantities by arrangement), PayPal, transfer, conditional cash and international payment arrangements. Shortened home and expanded About Us. Benefits use factual service information because the specific client benefits screenshot was not available.
- Company name remains optional. Contact person removed from frontend, API validation, mail templates and fallbacks in all three languages. English enquiry button localized. Existing file attachment, required fields, consent and SMTP validation retained. NVMe spelling maintained in both content and CSS rendering; copyright spacing retained.
- Impressum and privacy display the supplied business information without customer-facing draft warnings. Expanded Impressum with clear text-only contact details, business scope, location, website information, external links, copyright and privacy. Privacy reflects the reduced enquiry fields and separate payment processing. Actual legal approval is still required; confirm registered legal form/representative if applicable, VAT validity, privacy practices and external email data handling. Legal review flags intentionally stay false pending approval.

- Footer redesigned into four navigation columns, compact contact/logistics row and concise minimum-quantity/payment row. No duplicate mobile number; WhatsApp remains linked.

## Verification
- npm run check: pass. Includes mocked SMTP success/failure and CSV attachment test, optional company, SEO and release configuration tests.
- npm run build: pass. 75 localized pages pre-rendered; internal routes checked by build.
- Chromium: 150/150 canonical page visits passed (75 pages at desktop 1440px and mobile 390px). Tested H1 presence, HTTP status, new floating WhatsApp link, no horizontal overflow beyond 2px, and browser runtime errors. Mocked DE/EN/ZH submissions without contact person or company passed. Header/footer German brand, payment and contact details, and NVMe case verified.
- Previous release verified HTTP redirects and internal assets. R2 retains that configuration; the R2 build checked all internal routes.
- No real SMTP message sent in this release; delivery needs verification with the configured authorized inbox. No production deployment performed in this release. No fresh PageSpeed score claimed.
- QA evidence: page results JSON plus selected screenshots in separate QA ZIP.

## Deployment / hosting
Run npm ci, npm run check, npm run build, npm run dev from project root. Use Node 20+.
Vercel: Vite, output dist, build npm run build, root directory project root. Keep current account configuration and secure SMTP environment variables. See .env.example. Do not commit .env or credentials. SITE_URL defaults to the Vercel domain until a custom HTTPS domain is configured; set it to the verified canonical domain on migration. INDEXING_ENABLED=true in production; preview remains noindex. Legal pages stay out of the sitemap/index until approved. Static hosting can serve dist with directory indexes and the generated root/alias redirect HTML, but the enquiry API requires a server-side runtime that supports the existing Node handler; static-only hosting cannot send email by itself.

## Rollback
The immediate rollback is MORVENTIC7_CLIENT_FINAL_NO_CHATBOT.zip, supplied in the previous message. The earlier pre-client-final ZIP also contains the previous SEO-fixed source. Preserve the .git directory and local secret environment configuration when applying either source. For Git history, start from existing main, commit the update, and use git revert on the release commit to restore the preceding version. Vercel can also restore the preceding successful production deployment. 

## Future chatbot
A multilingual assistant is feasible. It should answer DE, EN and traditional Chinese from approved product, conditions and service information, avoid inventing availability/prices/certifications, and escalate uncertain enquiries to official email or contact form. Implement in a later phase.
