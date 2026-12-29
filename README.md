# Morventic Remarketing | Morventic7

Extract directly into an empty project directory. package.json, src, public and api belong at the root. Use Node 22 or 24 and Git for Windows.

    npm ci
    npm run check
    npm run dev

Open http://localhost:5173/en or /de or /zh. To inspect the pre-rendered version run npm run build and npm run preview. Vite dev and preview support the enquiry endpoint. Without server credentials the local endpoint returns 503 and offers a manual email draft. Add attachments manually to email drafts.

## Production

The existing Vercel project morventic7 has production environment variables. Never commit the mailbox password. For local delivery copy .env.example to .env.local and fill in server variables privately. SMTP_HOST is smtp.stackmail.com, SMTP_PORT is 465. SMTP_USER must be the full mailbox address. SMTP_PASS is its password. INQUIRY_TO_EMAIL is the destination. Both currently point to the mailbox authorised by the project owner. VITE_BUSINESS_EMAIL is the public contact address. Keep secrets out of VITE variables. After updating production secrets, redeploy. Test SMTP authentication without sending with node --env-file=.env.local scripts/verify-mail.mjs.

The production build checks SMTP login. Preview deployments skip this check. Each successful submission returns an MR reference after the server accepts the message. Check the mailbox for final delivery. The internal branded email includes a plain-text alternative, a reply address and up to four files totalling 3 MiB. No automatic replies are sent. Inspect attachments safely. The in-memory request limiter is per instance. Add a shared rate limit before advertising widely.

## Git and rollback

On an authenticated PC use the included PUSH-MORVENTIC7.ps1 to clone the existing repository into a new sibling folder, copy only the release files and push to main. The script stops if remote main has changed from the reviewed baseline. It does not force-push. Check the Git integration in the existing project before relying on automatic deployments. For manual deployment use npx vercel link --project morventic7 and npx vercel --prod from this directory under the correct team.

Save the previous source folder separately. For a Vercel rollback, choose the prior ready deployment in the existing project. The prior release used sample-only forms. Verify current environment values when rebuilding any older revision.

## Publication review

See LEGAL-REVIEW.md before allowing indexing. All visual assets are illustrative. Interface languages are German, English and Traditional Chinese.
