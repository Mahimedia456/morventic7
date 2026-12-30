MORVENTIC7 | Export Globe Animation Patch
========================================

Purpose:
* Entire globe moves gently left and right, returns to its original position.
* Inner continents continuously move inside the circular globe, resembling rotation.
* Existing export route lines, dots, German/English/Chinese, layout, brand colors unaffected.
* Respects the existing motion pause/resume toggle and OS reduced-motion settings.

Requires: Node.js and existing Morventic7 source code.
Works with the current GitHub main source layout (src/Experience.jsx and src/brand-theme.css).

Windows PowerShell:
  cd "D:\Morventic\morventic7"
  powershell -NoProfile -ExecutionPolicy Bypass -File "<EXTRACTED-PATCH-FOLDER>\APPLY-MORVENTIC-GLOBE.ps1" -ProjectRoot "D:\Morventic\morventic7"
  npm run dev

If another local source directory is used, pass its exact folder as -ProjectRoot.
The installer automatically runs npm run check and npm run build.
If tests fail the original files are restored immediately.
It stores original files outside Git at:
  D:\Morventic\morventic7-globe-backups\<timestamp>

Git push (only after local visual QA):
  cd "D:\Morventic\morventic7"
  git status
  git add src/Experience.jsx src/brand-theme.css
  git commit -m "Animate export globe with rotating inner world"
  git push origin main

To restore the original animation locally:
  powershell -NoProfile -ExecutionPolicy Bypass -File "<EXTRACTED-PATCH-FOLDER>\ROLLBACK-MORVENTIC-GLOBE.ps1" -ProjectRoot "D:\Morventic\morventic7"

Notes:
- GitHub connector rejected direct branch creation (403), so this patch is NOT already pushed or deployed.
- A Git push to the connected main branch triggers the normal Vercel deployment.
- The globe is vector SVG, not raster, so this animation does not introduce pixelation.
