#!/usr/bin/env bash
set -e

# Detect local Hugo binary or system Hugo
if [ -f "./bin/hugo" ]; then
  HUGO_CMD="./bin/hugo"
elif command -v hugo &> /dev/null; then
  HUGO_CMD="hugo"
elif [ -f "$HOME/.local/bin/hugo" ]; then
  HUGO_CMD="$HOME/.local/bin/hugo"
else
  echo "Hugo is not installed. Please install Hugo or place the binary in ./bin/hugo"
  exit 1
fi

echo "🚀 Starting Hugo local development server..."
echo "🌐 Open http://localhost:1313 in your browser"
exec $HUGO_CMD server --buildDrafts --buildFuture --disableFastRender
