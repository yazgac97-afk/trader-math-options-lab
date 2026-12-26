#!/bin/sh
cd "$(dirname "$0")/.." && ../node_modules/.bin/esbuild src/an/q.js --bundle --format=esm --platform=node --outfile=/tmp/an_q.mjs --log-level=error --define:document=undefined --define:window=globalThis && node test/engine.mjs
