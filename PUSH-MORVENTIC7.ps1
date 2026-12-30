$ErrorActionPreference = 'Stop'
$target = Join-Path (Split-Path $PSScriptRoot -Parent) ("morventic7-green-v3-" + (Get-Date -Format "yyyyMMdd-HHmmss"))
function Invoke-ReleaseGit {
  & git @args
  if ($LASTEXITCODE -ne 0) {throw "Git failed. Check the output above. Clone path $target"}
}
Invoke-ReleaseGit clone --branch main https://github.com/Mahimedia456/morventic7.git $target
Push-Location $target
try {
  $before = Invoke-ReleaseGit rev-parse HEAD
  $files = Get-Content -LiteralPath (Join-Path $PSScriptRoot 'release-files.txt')
  foreach ($file in $files) {
    if ($file -notmatch '^[a-zA-Z0-9._/-]+$' -or $file.Contains('..') -or $file.StartsWith('/') -or $file -match '(^|/)(\.git|\.env)(/|$)' -or ($file -match '(^|/)\.env\.' -and $file -ne '.env.example')) { throw "Invalid path $file" }
    $dest = Join-Path $target $file
    New-Item -ItemType Directory -Path (Split-Path $dest -Parent) -Force | Out-Null
    Copy-Item -LiteralPath (Join-Path $PSScriptRoot $file) -Destination $dest -Force
  }
  Invoke-ReleaseGit add -- @files
  Invoke-ReleaseGit -c core.pager=cat diff --cached --stat
  if (-not (Invoke-ReleaseGit diff --cached --name-only)) {Write-Host 'Already up to date.';return}
  npm.cmd ci
  if ($LASTEXITCODE -ne 0) {throw 'npm ci failed'}
  npm.cmd run check
  if ($LASTEXITCODE -ne 0) {throw 'Checks failed'}
  npm.cmd run build
  if ($LASTEXITCODE -ne 0) {throw 'Build failed'}
  Invoke-ReleaseGit commit -m "Apply Morventic brand green palette and enlarge localized logos"
  $release = Invoke-ReleaseGit rev-parse HEAD
  Write-Host "Previous main $before"
  Write-Host "Release commit $release"
  Write-Host "Working copy $target"
  Invoke-ReleaseGit push origin main
  Write-Host "Rollback in this clone with git revert --no-edit $release followed by git push origin main"
} finally {Pop-Location}
