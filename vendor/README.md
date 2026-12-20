Czytnik kodów kreskowych dla przeglądarek bez wbudowanego BarcodeDetector (iPhone).

- `barcode-detector.js` to `barcode-detector@3.2.6/dist/iife/ponyfill.js` (licencja MIT)
- `zxing_reader.wasm` to `zxing-wasm@3.1.9/dist/reader/zxing_reader.wasm` (licencja MIT, ZXing-C++ Apache-2.0)

Oba pliki pochodzą z npm i nie były zmieniane. Teksty licencji: `LICENSE-barcode-detector.txt` (MIT), `LICENSE-zxing-wasm.txt` (MIT) i `LICENSE-zxing-cpp.txt` (Apache 2.0, dla ZXing-C++ i `ZXingWasm.cpp`, z których zbudowany jest `zxing_reader.wasm`). Aplikacja pokazuje je w Ustawieniach, w „Teksty licencji”.

Oficjalne SDK Anthropic do liczenia makro ze zdjęcia lub opisu (wczytuje się dopiero przy pierwszym użyciu):

- `anthropic-sdk.js` to `@anthropic-ai/sdk@1.22.0` złożone w jeden moduł ES przez esbuild (`tools/build-sdk.sh`), licencja Apache-2.0 (`LICENSE-anthropic-sdk.txt`)
