# Morventic7 Brand Green V3 rollback

Before deployment, keep the exact previous source (MORVENTIC7_BRAND_MOTION_V2.zip) and record the current Vercel production deployment ID.

## Local
Extract the rollback ZIP to a separate empty folder. Run npm ci and npm run dev. To restore an existing project, replace its source with the backup in a clean folder. Keep private .env.local files separately.

## GitHub
Run git log --oneline -5 in your authenticated clone. Identify the Brand Green V3 commit. Run git revert <brand-green-v3-commit-sha>, then git push origin main. Resolve conflicts if later commits touched the same files. Avoid force push. The revert may trigger Vercel if Git integration is connected.

## Vercel
Open the morventic7 project, Deployments, select the previous known-good production deployment and use Instant Rollback if available. Verify the production domain. Record the rollback in Git using the revert above so the next deploy does not reintroduce the new palette. Environment values remain managed in Vercel.

## Animation controls
The homepage Pause motion button stores the preference in localStorage. The site respects system reduced-motion settings. The export diagram is illustrative. Existing SMTP settings and enquiry API remain unchanged.
