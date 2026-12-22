// Strona Szlifu na pełnym ekranie w WKWebView, tak jak aplikacja z ikony. Skrypty na stronie zleca pilot.js przez port 9101.
import SwiftUI
import WebKit
import Network

@main struct HostApp: App {
  var body: some Scene { WindowGroup { Web().ignoresSafeArea(.all) } }
}

struct Web: UIViewRepresentable {
  func makeCoordinator() -> Most { Most() }
  func makeUIView(context: Context) -> WKWebView {
    let c = WKWebViewConfiguration()
    c.allowsInlineMediaPlayback = true
    let u = """
    window.__log=[];addEventListener('error',e=>__log.push('ERR '+e.message+' '+(e.filename||'')+':'+e.lineno));
    addEventListener('unhandledrejection',e=>__log.push('REJ '+((e.reason&&e.reason.stack)||e.reason)));
    for(const k of ['error','warn']){const o=console[k];console[k]=(...a)=>{__log.push(k+' '+a.map(String).join(' '));o.apply(console,a)}}
    """
    c.userContentController.addUserScript(WKUserScript(source: u, injectionTime: .atDocumentStart, forMainFrameOnly: false))
    let w = WKWebView(frame: .zero, configuration: c)
    w.scrollView.contentInsetAdjustmentBehavior = .never
    context.coordinator.start(w)
    return w
  }
  func updateUIView(_ w: WKWebView, context: Context) {}
}

final class Most: NSObject {
  weak var w: WKWebView?
  var c: NWConnection?
  var buf = Data()

  func start(_ w: WKWebView) { self.w = w; polacz() }

  func polacz() {
    let c = NWConnection(host: "127.0.0.1", port: 9101, using: .tcp)
    self.c = c
    buf = Data()
    c.stateUpdateHandler = { [weak self] s in
      switch s {
      case .failed, .waiting: self?.jeszczeRaz(c)
      default: break
      }
    }
    c.start(queue: .main)
    czytaj(c)
  }

  func jeszczeRaz(_ c: NWConnection) {
    guard self.c === c else { return }
    self.c = nil
    c.cancel()
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.7) { self.polacz() }
  }

  func czytaj(_ c: NWConnection) {
    c.receive(minimumIncompleteLength: 1, maximumLength: 1 << 20) { [weak self] d, _, koniec, blad in
      guard let self = self else { return }
      if let d = d { self.buf.append(d); self.linie(c) }
      if koniec || blad != nil { self.jeszczeRaz(c); return }
      self.czytaj(c)
    }
  }

  func linie(_ c: NWConnection) {
    while let i = buf.firstIndex(of: 10) {
      let l = Data(buf[buf.startIndex..<i])
      buf = Data(buf[buf.index(after: i)...])
      guard let o = (try? JSONSerialization.jsonObject(with: l)) as? [String: Any], let id = o["id"] as? Int, let w = w else { continue }
      if let u = o["load"] as? String, let url = URL(string: u) {
        w.load(URLRequest(url: url, cachePolicy: .reloadIgnoringLocalCacheData))
        odpowiedz(c, ["id": id, "v": "\"ok\""])
        continue
      }
      w.callAsyncJavaScript(o["js"] as? String ?? "", arguments: [:], in: nil, in: .page) { [weak self] r in
        switch r {
        case .success(let v): self?.odpowiedz(c, ["id": id, "v": (v as? String) ?? "null"])
        case .failure(let e): self?.odpowiedz(c, ["id": id, "e": "\(e)"])
        }
      }
    }
  }

  func odpowiedz(_ c: NWConnection, _ o: [String: Any]) {
    var d = (try? JSONSerialization.data(withJSONObject: o)) ?? Data("{}".utf8)
    d.append(10)
    c.send(content: d, completion: .contentProcessed { _ in })
  }
}
