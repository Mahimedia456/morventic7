# Phase 7 configuration and review

## Local review

Extract the archive to a new folder. Enter its Morventic7 directory and run:

    npm.cmd ci
    npm.cmd run check
    npm.cmd run dev

The website opens at http://127.0.0.1:5173/de. Use /en and /zh for other languages.

## Production configuration

Copy .env.example to .env.local for local testing. Set production values in the hosting environment before building. Keep server credentials out of Git and never use the VITE_ prefix for secrets.

- SITE_URL is the confirmed HTTPS origin, without a trailing slash. Setting it generates canonical links, language alternatives and a sitemap during the build.
- VITE_BUSINESS_EMAIL and INQUIRY_TO_EMAIL must be confirmed by the business. The current fallback is info@morventic.de.
- RESEND_API_KEY and FROM_EMAIL must belong to an authorized email sending account and verified sender.
- VITE_OWNER and VITE_ADDRESS appear on the legal notice after rebuilding. Obtain the correct business details first.
- BUSINESS_REVIEWED, LEGAL_REVIEWED and CERTIFICATE_REVIEWED are manual review records. Set each to true only after the relevant review.
- The shared WhatsApp link is configured in src/navigation.jsx.

Run npm.cmd run release:check to check whether configuration values are present. This check cannot verify domain ownership, legal compliance or delivery to an inbox.

## Email verification

After configuring an authorized sender, submit a test enquiry with a non-sensitive CSV. Check the receiving inbox, attachment and reply address. The offline test suite uses a simulated email provider and sends no messages.

## Legal review

Impressum and privacy pages remain drafts until the business confirms its identity, contact information and actual processing arrangements. Review any applicable terms with the business before publication.

## Certificate service

The form requests a deletion certificate. Confirm the actual erasure process, available documentation and scope with the business before advertising this service.

## Creative review and deployment

Hero banner and headline creative finishing remain for the requested final review. Phase 7 preserves the existing visual direction.
Keep Phase 6 as the rollback copy. GitHub and Vercel have not been changed.
