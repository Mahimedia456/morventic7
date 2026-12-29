$ErrorActionPreference = 'Stop'
$target = Join-Path (Split-Path $PSScriptRoot -Parent) ("morventic7-git-" + (Get-Date -Format 'yyyyMMdd-HHmmss'))
git clone --branch main https://github.com/Mahimedia456/morventic7.git $target
if ($LASTEXITCODE -ne 0) {throw 'Clone failed. Check GitHub sign-in.'}
Push-Location $target
try {
  $baseline = git rev-parse HEAD
  if ($baseline -ne '2d3a8406516054b561d2bff860c2da1adabd7ac8') {throw "Remote main changed. Review $target before merging."}
  $files = @('api','public','scripts','src','.gitignore','.env.example','index.html','package-lock.json','package.json','vite.config.js','vercel.json','README.md','LEGAL-REVIEW.md','PUSH-MORVENTIC7.ps1')
  foreach ($item in $files) {
    $source = Join-Path $PSScriptRoot $item
    Copy-Item -LiteralPath $source -Destination $target -Force -Recurse
  }
  git add -- $files
  if ($LASTEXITCODE -ne 0) {throw 'Staging failed.'}
  git diff --cached --stat
  git commit -m "Publish Morventic Remarketing multilingual catalogue and Stackmail enquiries"
  if ($LASTEXITCODE -ne 0) {throw 'Commit failed. Check your Git name and email.'}
  git push origin main
  if ($LASTEXITCODE -ne 0) {throw "Push failed. Commit preserved at $target"}
  Write-Host "GitHub updated. Use $target for future work."
} finally {Pop-Location}
