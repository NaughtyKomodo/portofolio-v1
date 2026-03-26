#!/usr/bin/env bash
set -euxo pipefail

echo "== Cleanup: update .gitignore and untrack local secrets/build artifacts =="

# Commit .gitignore changes
git add .gitignore || true
git commit -m "Update .gitignore" || echo "No .gitignore changes to commit"

# Remove local env from index if present
if [ -f .env ]; then
  git rm --cached .env || true
  git commit -m "Remove local .env from repo" || echo "No .env was tracked"
fi

# Untrack build artifacts and node modules
git rm -r --cached apps/portfolio-fe/.next node_modules || true
git rm --cached apps/portfolio-be/go1.26.0.linux-amd64.tar.gz || true
git commit -m "Remove build artifacts from repo" || echo "No build artifacts were tracked"

echo
echo "== Finished local cleanup steps =="
echo "If you have already pushed secrets to a remote, rotate credentials immediately." 
echo "To purge secrets from git history, install and run 'git-filter-repo' or use BFG (see README or comments below)."

echo
echo "Quick filter-repo example (requires installation):"
echo "  git clone --mirror <repo-url> repo.git"
echo "  cd repo.git"
echo "  git filter-repo --invert-paths --paths .env"
echo "  git push --force --all"

echo
echo "Next steps: rotate DB/Redis/MinIO/GRAFANA/GitHub tokens and backup infra data before factory reset."
