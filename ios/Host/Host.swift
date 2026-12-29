// Strona Szlifu na pełnym ekranie w WKWebView, tak jak aplikacja z ikony. Skrypty na stronie zleca pilot.js przez port 9101.
import SwiftUI
import WebKit
import Network

@main struct HostApp: App {
  var body: some Scene { WindowGroup { Web().ignoresSafeArea(.all) } }
}

struct Web: UIViewRepresentable {
  func makeCoordinator() -> Most { Most() }
  func makeUIView(context: Context) -> Pudlo {
    let c = WKWebViewConfiguration()
    c.allowsInlineMediaPlayback = true
    let u = """
    window.__log=[];addEventListener('error',e=>__log.push('ERR '+e.message+' '+(e.filename||'')+':'+e.lineno));
    addEventListener('unhandledrejection',e=>__log.push('REJ '+((e.reason&&e.reason.stack)||e.reason)));
    for(const k of ['error','warn']){const o=console[k];console[k]=(...a)=>{__log.push(k+' '+a.map(String).join(' '));o.apply(console,a)}}
    """
    c.userContentController.addUserScript(WKUserScript(source: u, injectionTime: .atDocumentStart, forMainFrameOnly: false))
    // pilot.ikona: strona myśli, że jest otwarta z ikony
    c.userContentController.addUserScript(WKUserScript(source: "try{if(localStorage.getItem('pilot.ikona'))Object.defineProperty(Navigator.prototype,'standalone',{get:()=>true,configurable:true})}catch(e){}", injectionTime: .atDocumentStart, forMainFrameOnly: false))
    let w = Okno(frame: .zero, configuration: c)
    w.scrollView.contentInsetAdjustmentBehavior = .never
    context.coordinator.start(w)
    return Pudlo(w)
  }
  func updateUIView(_ v: Pudlo, context: Context) {}
}

// iPhone daje czasem aplikacji z ikony okno niższe o pasek z godziną, a wcięcia podaje jak dla pełnego (bugs.webkit.org 313800). Polecenie {pas: 62} robi to samo:
// pod oknem zostaje pas w kolorze, który WebKit podaje jako tło pod stroną.
final class Okno: WKWebView {
  var wciecia: UIEdgeInsets?
  override var safeAreaInsets: UIEdgeInsets { return wciecia ?? super.safeAreaInsets }
}

final class Pudlo: UIView {
  let okno: Okno
  var pas: CGFloat = 0

  init(_ w: Okno) {
    okno = w
    super.init(frame: .zero)
    addSubview(w)
    maluj()
  }
  required init?(coder: NSCoder) { fatalError("bez storyboardu") }

  func ustaw(_ p: CGFloat) {
    pas = p
    okno.wciecia = p > 0 ? window?.safeAreaInsets : nil
    setNeedsLayout()
    layoutIfNeeded()
    okno.safeAreaInsetsDidChange()
  }
  override func layoutSubviews() {
    super.layoutSubviews()
    okno.frame = CGRect(x: 0, y: 0, width: bounds.width, height: bounds.height - pas)
  }
  func maluj() {
    backgroundColor = okno.underPageBackgroundColor
    DispatchQueue.main.asyncAfter(deadline: .now() + 0.3) { [weak self] in self?.maluj() }
  }
}

func opis(_ k: UIColor?) -> String {
  guard let k = k else { return "brak" }
  var r: CGFloat = 0, g: CGFloat = 0, b: CGFloat = 0, a: CGFloat = 0
  k.getRed(&r, green: &g, blue: &b, alpha: &a)
  return "\(Int(r * 255 + 0.5)),\(Int(g * 255 + 0.5)),\(Int(b * 255 + 0.5)),\(Int(a * 100 + 0.5))%"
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
      if let p = o["pas"] as? Double {
        (w.superview as? Pudlo)?.ustaw(CGFloat(p))
        odpowiedz(c, ["id": id, "v": "\"ok\""])
        continue
      }
      if let s = o["styl"] as? String { // {styl: "dark"}: ciemny wygląd telefonu
        (w.window ?? w).overrideUserInterfaceStyle = s == "dark" ? .dark : .light
        odpowiedz(c, ["id": id, "v": "\"ok\""])
        continue
      }
      if o["tlo"] != nil {
        odpowiedz(c, ["id": id, "v": "\"pod stroną \(opis(w.underPageBackgroundColor)), przewijak \(opis(w.scrollView.backgroundColor))\""])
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
