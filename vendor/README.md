Czytnik kodów kreskowych dla przeglądarek bez wbudowanego BarcodeDetector (iPhone).

- `barcode-detector.js` to `barcode-detector@3.2.6/dist/iife/ponyfill.js` (licencja MIT)
- `zxing_reader.wasm` to `zxing-wasm@3.1.9/dist/reader/zxing_reader.wasm` (licencja MIT, ZXing-C++ Apache-2.0)

Oba pliki pochodzą z npm i nie były zmieniane. Teksty licencji: `LICENSE-barcode-detector.txt` (MIT), `LICENSE-zxing-wasm.txt` (MIT) i `LICENSE-zxing-cpp.txt` (Apache 2.0, dla ZXing-C++ i `ZXingWasm.cpp`, z których zbudowany jest `zxing_reader.wasm`). Aplikacja pokazuje je w Ustawieniach, w „Teksty licencji”.

Oficjalne SDK Anthropic do liczenia makro ze zdjęcia lub opisu (wczytuje się dopiero przy pierwszym użyciu):

- `anthropic-sdk.js` to `@anthropic-ai/sdk@1.22.0` złożone w jeden moduł ES przez esbuild (`tools/build-sdk.sh`), licencja Apache-2.0 (`LICENSE-anthropic-sdk.txt`)

`paragon/` to czytnik zdjęć paragonu, który działa w całości w telefonie (`platform/paragon-zdjecie.js`): onnxruntime-web 1.31.1 (MIT) i modele PaddleOCR (Apache 2.0): `linie.onnx` (PP-OCRv6 tiny, znajduje linie tekstu), `litery.onnx` i `litery.txt` (PP-OCRv5 mobile, alfabet łaciński z polskimi znakami). Pliki ONNX pochodzą z repozytorium PT-Perkasa-Pilar-Utama/ppu-paddle-ocr-models. Razem ok. 25 MB, pobierane dopiero przy pierwszym zdjęciu. Po podmianie plików zmień `PV` w `platform/paragon-zdjecie.js`.
