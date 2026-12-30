param(
    [string]$ProjectRoot = "D:\Morventic\morventic7",
    [switch]$SkipChecks
)
$ErrorActionPreference = "Stop"
$installer = Join-Path $PSScriptRoot "apply-globe.mjs"
if ($SkipChecks) {
    & node $installer $ProjectRoot --skip-checks
} else {
    & node $installer $ProjectRoot
}
if ($LASTEXITCODE -ne 0) { throw "Globe patch failed, project kept safe." }
