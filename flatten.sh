#!/usr/bin/env bash
# Moves this repo one level up so the project lives at
# ~/Desktop/internal-html-js-template/ instead of the nested subfolder.
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
NESTED="$ROOT/internal-html-js-template"

if [[ ! -d "$NESTED/.git" ]]; then
  echo "Already flattened — no nested repo found at $NESTED"
  exit 0
fi

echo "Flattening repo: $NESTED → $ROOT"

cd "$ROOT"

# Remove duplicate copies sitting in the parent folder
rm -rf index.html src docs public README.md AGENTS.md CLAUDE.md .gitignore .cursor '{docs,public,src' .DS_Store

# Move everything (including .git) up one level
shopt -s dotglob nullglob
for item in "$NESTED"/*; do
  mv "$item" "$ROOT/"
done

rmdir "$NESTED"
rm -f "$ROOT/flatten.sh"

echo ""
echo "Done! Re-open Cursor at:"
echo "  $ROOT"
