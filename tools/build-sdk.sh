#!/usr/bin/env bash
# Buduje vendor/anthropic-sdk.js: oficjalne SDK Anthropic (@anthropic-ai/sdk) jako jeden moduł ES dla przeglądarki.
# Użycie: tools/build-sdk.sh [wersja]   (bez wersji: najnowsza z npm). Po zmianie wersji podbij SDKV w index.html.
set -euo pipefail
V="${1:-$(npm view @anthropic-ai/sdk version)}"
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"
cd "$TMP"
npm init -y >/dev/null
npm install --no-audit --no-fund "@anthropic-ai/sdk@$V" esbuild >/dev/null
printf "export { default } from '@anthropic-ai/sdk';\n" > entry.mjs
npx esbuild entry.mjs --bundle --format=esm --platform=browser --minify --target=es2020 \
  --banner:js="/* @anthropic-ai/sdk $V (https://github.com/anthropics/anthropic-sdk-typescript), Apache-2.0, see LICENSE-anthropic-sdk.txt. Bundled with esbuild. */" \
  --outfile="$ROOT/vendor/anthropic-sdk.js"
cat node_modules/@anthropic-ai/sdk/LICENSE > "$ROOT/vendor/LICENSE-anthropic-sdk.txt"
printf '\n\n' >> "$ROOT/vendor/LICENSE-anthropic-sdk.txt"
cat node_modules/@anthropic-ai/sdk/LICENSE-MIT >> "$ROOT/vendor/LICENSE-anthropic-sdk.txt"
echo "vendor/anthropic-sdk.js: @anthropic-ai/sdk $V"
rm -rf "$TMP"
