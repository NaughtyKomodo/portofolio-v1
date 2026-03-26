<#
PowerShell cleanup script: untrack local secrets and artifacts
#>
Set-StrictMode -Version Latest
Write-Output "== Cleanup: update .gitignore and untrack local secrets/build artifacts =="

git add .gitignore 2>$null
try { git commit -m "Update .gitignore" } catch { Write-Output "No .gitignore changes to commit" }

if (Test-Path -Path .env) {
    try { git rm --cached .env } catch { }
    try { git commit -m "Remove local .env from repo" } catch { Write-Output "No .env was tracked" }
}

try { git rm -r --cached apps/portfolio-fe/.next node_modules } catch { }
try { git rm --cached apps/portfolio-be/go1.26.0.linux-amd64.tar.gz } catch { }
try { git commit -m "Remove build artifacts from repo" } catch { Write-Output "No build artifacts were tracked" }

Write-Output "== Finished local cleanup steps =="
Write-Output "If you have already pushed secrets to a remote, rotate credentials immediately."
Write-Output "To purge secrets from git history, install 'git-filter-repo' or BFG and follow their docs."
