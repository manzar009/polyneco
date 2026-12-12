#!/bin/sh
cd "$(dirname "$0")" && npx esbuild src/catroom.js --bundle --minify --format=esm --target=es2020 --outfile=../../app/cat/catroom.js --log-level=warning && npx esbuild src/catroom.js --bundle --format=esm --outfile=/tmp/ct/catdbg.js --log-level=warning
