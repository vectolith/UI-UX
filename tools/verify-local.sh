#!/usr/bin/env sh
set -eu

ROOT=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
cd "$ROOT"

printf '\n== Specification validation ==\n'
python3 tools/validate_specs.py

printf '\n== Core specification package ==\n'
if [ ! -d packages/core-spec/node_modules/typescript ]; then
  echo "TypeScript is not installed. Run: cd packages/core-spec && npm install" >&2
  exit 2
fi
(
  cd packages/core-spec
  npm run typecheck
  npm test
)

printf '\n== Token exporter ==\n'
(
  cd packages/tokens
  npm run build
  npm test
)

printf '\n== Web component adapter ==\n'
(
  cd packages/web-components
  npm test
)

printf '\nAll configured local checks completed. This script does not replace browser, accessibility, or usability verification.\n'
