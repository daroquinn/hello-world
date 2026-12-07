# Text recognition (OCR) files

Offline text recognition for scanned images and scanned PDFs when Link Condenser runs from this repo.
Run `./fetch-ocr.sh` to download them (they are not committed), then serve the `link_condenser` folder over http:
browsers won't start the recognition worker from a `file://` page. In the Claude artifact viewer, Claude reads scans instead.

| File | From | License |
|---|---|---|
| `tesseract.min.js`, `worker.min.js` | [tesseract.js](https://github.com/naptha/tesseract.js) 5.1.1 (`dist/`) | Apache-2.0, `LICENSE-tesseract.js.md` |
| `tesseract-core-simd-lstm.wasm.js`, `tesseract-core-lstm.wasm.js` | [tesseract.js-core](https://github.com/naptha/tesseract.js-core) 5.1.1 | Apache-2.0, `LICENSE-tesseract.js-core.txt` |
| `eng.traineddata` | [@tesseract.js-data/eng](https://www.npmjs.com/package/@tesseract.js-data/eng) 1.0.0, `4.0.0_best_int` (gunzipped, so no archive is served) (from [tesseract-ocr/tessdata](https://github.com/tesseract-ocr/tessdata)) | Apache-2.0 |

`fetch-ocr.sh` fetches these with `npm pack` and copies the files above.
