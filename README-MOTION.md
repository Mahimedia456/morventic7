# Morventic7 motion edition

Extract to an empty folder containing package.json. Run npm ci, npm run check, npm run dev. Open http://localhost:5173/en.

The release adds an animated export illustration, hero details, card motion, and a persistent pause control. System reduced-motion preferences are supported. No additional animation dependency is required.

For GitHub, run powershell -NoProfile -ExecutionPolicy Bypass -File .\PUSH-MORVENTIC7.ps1 from the extracted folder. This clones main and copies the release source files. Review the clone if your main branch contains newer edits. The script pushes without force.

For Vercel, connect the existing morventic7 project and deploy from main, or use npx vercel link and npx vercel --prod with the existing project. Keep SMTP credentials in Vercel environment settings. See ROLLBACK.md.
