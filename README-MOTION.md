# Morventic7 | Localized brand and motion

Extract the entire archive to an empty folder outside any existing clone. Keep the previous release and any local configuration separately. Run npm ci, npm run check and npm run dev. Test /de, /en and /zh.

Header and footer use the supplied light-background and dark-background SVGs for each locale. The favicon is the common MR globe. The homepage has three visual scenes, manual controls and an eight-second timer. Motion preference is stored locally. Reduced motion stops autoplay. Export routes are illustrative. The email handler and environment keys are unchanged.

## Publishing from Windows

Run the included PUSH-MORVENTIC7.ps1 in PowerShell. It clones main to a new sibling folder and overlays all listed release files, including application code. If main has independent changes, compare before running. The script stages only the release manifest paths, checks the local build and pushes a single commit without force. Save both commit IDs and use the printed clone path for future Git work. Check the Vercel project for the new deployment. Save the current production deployment ID before pushing.

## Restore

Local preview can be discarded by switching back to the previous folder. MORVENTIC7_BRAND_MOTION_V2.zip is the exact prior release. In the new Git clone run git revert --no-edit RELEASE_SHA then git push origin main. Substitute the printed release commit. This restores the prior Git state, which can differ from the previous ZIP. For an immediate Vercel restore select the prior known-good production deployment in morventic7 and roll it back. Check the public site and reconcile main. See ROLLBACK.md.

## Brand Green V3

Primary brand green: #2A8228. Gradient stops: #2E9A1C, #16760A, #0E4F0D. White labels on gradients use a translucent dark overlay for contrast. Dark photo backgrounds use a lighter accent for text readability. Header logos scale to 340px on wider desktops, and the footer logo to 420px where available. Mobile navigation adapts to the available width. All localized logos and favicons are preserved. Existing pages, services, motion controls, forms, application configuration and SMTP handler are retained.

For local preview, use a new folder and keep V2 separately. Do not extract over an existing Git checkout. The push script will clone main and overlay the source files. Review independent Git changes before running the script.
