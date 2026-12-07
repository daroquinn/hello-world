#!/usr/bin/env bash
# Fetch the offline text-recognition files (Tesseract.js 5.1.1, ~13 MB) into this folder.
# Only needed when running Link Condenser from this repo: in the Claude artifact viewer, Claude reads scans instead.
set -euo pipefail
cd "$(dirname "$0")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
( cd "$tmp" && npm pack tesseract.js@5.1.1 tesseract.js-core@5.1.1 @tesseract.js-data/eng@1.0.0 --silent >/dev/null )
for f in "$tmp"/*.tgz; do mkdir -p "${f%.tgz}" && tar xzf "$f" -C "${f%.tgz}"; done
cp "$tmp"/tesseract.js-5.1.1/package/dist/{tesseract.min.js,worker.min.js} .
cp "$tmp"/tesseract.js-core-5.1.1/package/{tesseract-core-simd-lstm.wasm.js,tesseract-core-lstm.wasm.js} .
gunzip -c "$tmp"/tesseract.js-data-eng-1.0.0/package/4.0.0_best_int/eng.traineddata.gz > eng.traineddata
echo "Done. Serve Link Condenser over http, then open http://localhost:8000/ :"
echo "  python3 -m http.server 8000 --directory \"$(cd .. && pwd)\""
