$ErrorActionPreference = "Stop"
$target = Join-Path (Split-Path $PSScriptRoot -Parent) ("morventic7-motion-git-" + (Get-Date -Format "yyyyMMdd-HHmmss"))
git clone --branch main https://github.com/Mahimedia456/morventic7.git $target
if ($LASTEXITCODE -ne 0) { throw "Clone failed" }
Push-Location $target
try {
  $before = git rev-parse HEAD
  if ($LASTEXITCODE -ne 0) { throw "Cannot read HEAD" }
  foreach ($file in @("src","public","api","scripts",".gitignore",".env.example","index.html","package.json","package-lock.json","vite.config.js","vercel.json","README.md","README-MOTION.md","ROLLBACK.md","LEGAL-REVIEW.md","PUSH-MORVENTIC7.ps1")) {
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination $target -Force -Recurse
  }
  git add -- src public api scripts .gitignore .env.example index.html package.json package-lock.json vite.config.js vercel.json README.md README-MOTION.md ROLLBACK.md LEGAL-REVIEW.md PUSH-MORVENTIC7.ps1
  if ($LASTEXITCODE -ne 0) { throw "Stage failed" }
  git commit -m "Add Morventic motion and export visuals"
  if ($LASTEXITCODE -ne 0) { throw "Commit failed or no changes" }
  $commit = git rev-parse HEAD
  Write-Host "Previous commit $before"
  Write-Host "Motion commit $commit"
  git push origin main
  if ($LASTEXITCODE -ne 0) { throw "Push failed. Local clone: $target" }
  Write-Host "Push complete. Save motion commit $commit for rollback."
} finally { Pop-Location }
