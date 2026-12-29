param([string]$Root = $PSScriptRoot)
$ErrorActionPreference = 'Stop'
Set-Location $Root
if (-not (Get-Command git -ErrorAction SilentlyContinue)) { throw 'Git not installed' }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Node.js 20+ required' }
node -v
npm install
if ($LASTEXITCODE -ne 0) { throw 'npm install failed' }
npm run build
if ($LASTEXITCODE -ne 0) { throw 'Vite production build failed. Nothing pushed.' }
if (-not (Test-Path .git)) { git init -b main }
$origin = 'https://github.com/Mahimedia456/morventic7.git'
$remote = git remote get-url origin 2>$null
if ($LASTEXITCODE -ne 0) { git remote add origin $origin }
elseif ($remote -ne $origin) { throw "Unexpected origin $remote; refusing to change remote." }
$branch = (git branch --show-current).Trim()
if (-not $branch) { git checkout -b main; $branch = 'main' }
if ($branch -ne 'main') { throw "Working branch '$branch' is not main. Push explicitly after review." }
git add -A
git diff --cached --stat
$hasChanges = @(git diff --cached --name-only).Count -gt 0
if ($hasChanges) { git commit -m 'Morventic7 React design and B2B content' }
git fetch origin main 2>$null
if ($LASTEXITCODE -eq 0) { git pull --rebase origin main; if ($LASTEXITCODE -ne 0) { throw 'Rebase conflict; resolve manually.' } }
git push -u origin main
if ($LASTEXITCODE -ne 0) { throw 'GitHub push failed; verify local Git credentials and repo write access.' }
Write-Host 'GITHUB_PUSH_OK: Vercel Git deployment should start from main.' -ForegroundColor Green
Write-Host 'Check https://vercel.com and https://morventic7.vercel.app/de for READY state.'
