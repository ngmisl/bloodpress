#!/bin/sh
# Rebuild the BloodBank landing page from source.
# Needs Blood 0.0.30+ (with wasm32-unknown-unknown) in PATH.
#   sh homepage/web/build.sh
# Writes site/index.html, site/index.md, site/llms.txt, site/ai-agent-instructions.md,
# site/robots.txt, site/sitemap.xml and site/wasm.js.
set -eu
cd "$(dirname "$0")"
mkdir -p out
blood build wasm.main --target wasm32-unknown-unknown --emit cdylib -o out/bb.wasm
blood build gen.main -o out/gen
./out/gen
