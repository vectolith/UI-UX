#!/usr/bin/env bash
# Regenerate assets/apple/catalog-reference.png from its HTML source.
#
# This renders the Carbon Glass tokens and the Apple adapter's layout so the README
# has a visual while no macOS runner is available. It is a reference render, not a
# device screenshot: real frames come from VLCatalog.swift in Xcode.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC="$ROOT/assets/apple/catalog-reference.html"
OUT="$ROOT/assets/apple/catalog-reference.png"
CHROME="${CHROME:-google-chrome}"

command -v "$CHROME" >/dev/null || { echo "error: $CHROME not found; set CHROME=/path/to/chrome" >&2; exit 1; }

"$CHROME" --headless --no-sandbox --hide-scrollbars --disable-gpu \
  --force-device-scale-factor=2 --window-size=1440,1040 \
  --screenshot="$OUT" "file://$SRC"

echo "wrote $OUT"
