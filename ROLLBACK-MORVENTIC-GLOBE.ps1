param([string]$ProjectRoot = "D:\Morventic\morventic7")
$ErrorActionPreference = "Stop"
& node (Join-Path $PSScriptRoot "rollback-globe.mjs") $ProjectRoot
if ($LASTEXITCODE -ne 0) { throw "Globe rollback failed." }
