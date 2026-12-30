// napisy z obrazu: „x y tekst” w punktach ekranu szerokiego na 402
import Vision
import AppKit
let img = NSImage(contentsOfFile: CommandLine.arguments[1])!.cgImage(forProposedRect: nil, context: nil, hints: nil)!
let r = VNRecognizeTextRequest(); r.recognitionLevel = .accurate; r.recognitionLanguages = ["en-US"]
try! VNImageRequestHandler(cgImage: img).perform([r])
let W = 402.0, H = W * Double(img.height) / Double(img.width)
for o in r.results ?? [] { let b = o.boundingBox; print(Int(b.midX * W), Int((1 - b.midY) * H), o.topCandidates(1).first?.string ?? "") }
