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

echo "📦 Building production static site with Hugo..."
$HUGO_CMD --gc --minify
echo "✅ Production build finished in ./public"
