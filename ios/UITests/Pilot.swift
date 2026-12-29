// Wykonuje polecenia z pilot.js (port 9100): dotyk, pisanie, natywne przyciski, klawiatura.
import XCTest

final class Gniazdo {
  private let fd: Int32
  private var kolejka: [String] = []
  private let zamek = NSLock()
  private(set) var zamkniete = false

  init?(port: UInt16) {
    fd = socket(AF_INET, SOCK_STREAM, 0)
    var a = sockaddr_in()
    a.sin_len = UInt8(MemoryLayout<sockaddr_in>.size)
    a.sin_family = sa_family_t(AF_INET)
    a.sin_port = port.bigEndian
    a.sin_addr.s_addr = inet_addr("127.0.0.1")
    let f = fd
    let r = withUnsafePointer(to: &a) {
      $0.withMemoryRebound(to: sockaddr.self, capacity: 1) { connect(f, $0, socklen_t(MemoryLayout<sockaddr_in>.size)) }
    }
    if r != 0 { close(fd); return nil }
    Thread.detachNewThread { [weak self] in
      var buf = [UInt8]()
      var t = [UInt8](repeating: 0, count: 65536)
      while true {
        let n = recv(f, &t, t.count, 0)
        guard let self = self, n > 0 else { break }
        buf.append(contentsOf: t[0..<n])
        while let i = buf.firstIndex(of: 10) {
          let s = String(decoding: buf[0..<i], as: UTF8.self)
          buf.removeSubrange(0...i)
          self.zamek.lock(); self.kolejka.append(s); self.zamek.unlock()
        }
      }
      self?.zamkniete = true
    }
  }

  func nastepna() -> String? {
    zamek.lock(); defer { zamek.unlock() }
    return kolejka.isEmpty ? nil : kolejka.removeFirst()
  }

  func wyslij(_ o: [String: Any]) {
    var d = (try? JSONSerialization.data(withJSONObject: o)) ?? Data("{}".utf8)
    d.append(10)
    d.withUnsafeBytes { p in
      var o = 0
      while o < p.count {
        let n = send(fd, p.baseAddress! + o, p.count - o, 0)
        if n <= 0 { return }
        o += n
      }
    }
  }
}

func szukaj(_ e: XCUIElementSnapshot, _ re: NSRegularExpression?) -> [[String: Any]] {
  var l: [[String: Any]] = []
  let pasuje = [e.label, e.identifier].contains { s in !s.isEmpty && re?.firstMatch(in: s, range: NSRange(s.startIndex..., in: s)) != nil }
  if pasuje, e.frame.width > 0, e.frame.width.isFinite {
    l.append(["x": Double(e.frame.midX), "y": Double(e.frame.midY), "w": Double(e.frame.width), "h": Double(e.frame.height), "t": e.label, "id": e.identifier, "typ": Int(e.elementType.rawValue)])
  }
  for d in e.children { l += szukaj(d, re) }
  return l
}

final class Pilot: XCTestCase {
  func testPilot() throws {
    continueAfterFailure = true
    let app = XCUIApplication()
    app.launchArguments = ["-AppleLanguages", "(pl)", "-AppleLocale", "pl_PL"]
    app.launch()
    var g: Gniazdo? = nil
    for _ in 0..<60 { g = Gniazdo(port: 9100); if g != nil { break }; Thread.sleep(forTimeInterval: 1) }
    guard let s = g else { XCTFail("brak pilota"); return }
    while !s.zamkniete {
      guard let l = s.nastepna() else { RunLoop.current.run(until: Date(timeIntervalSinceNow: 0.01)); continue }
      guard let c = (try? JSONSerialization.jsonObject(with: Data(l.utf8))) as? [String: Any], let id = c["id"] as? Int, let op = c["op"] as? String else { continue }
      var v: Any = "ok"
      var blad: String? = nil
      switch op {
      case "sciezka":
        blad = DotykWykonaj(c["p"] as? [[[String: NSNumber]]] ?? [])
      case "pisz":
        app.typeText(c["t"] as? String ?? "")
      case "klawiatura":
        let k = app.keyboards.firstMatch
        v = k.exists ? ["x": Double(k.frame.minX), "y": Double(k.frame.minY), "w": Double(k.frame.width), "h": Double(k.frame.height)] : NSNull()
      case "natywny":
        let t = c["t"] as? String ?? ""
        let gdzie = c["sys"] as? Bool == true ? XCUIApplication(bundleIdentifier: "com.apple.springboard") : app
        let e = gdzie.descendants(matching: .any).matching(NSPredicate(format: "label == %@", t)).firstMatch
        if e.waitForExistence(timeout: c["ms"] as? Double ?? 3) {
          let f = e.frame
          v = ["x": Double(f.midX), "y": Double(f.midY), "w": Double(f.width), "h": Double(f.height)]
        } else { v = NSNull() }
      case "drzewo":
        v = (c["sys"] as? Bool == true ? XCUIApplication(bundleIdentifier: "com.apple.springboard") : app).debugDescription
      case "znajdz": // {app, r: wyrażenie, ms: ile czekać}: wszystkie elementy z taką etykietą, z jednego zdjęcia ekranu (szybko i bez błędu przy pustej etykiecie)
        let gdzie = XCUIApplication(bundleIdentifier: c["app"] as? String ?? "com.apple.springboard")
        let re = try? NSRegularExpression(pattern: "^(?:" + (c["r"] as? String ?? "") + ")$", options: [.dotMatchesLineSeparators])
        let kon = Date(timeIntervalSinceNow: c["ms"] as? Double ?? 3)
        var l: [[String: Any]] = []
        repeat {
          if gdzie.state == .runningForeground || gdzie.state == .runningBackground, let z = try? gdzie.snapshot() { l = szukaj(z, re) }
          if l.isEmpty { Thread.sleep(forTimeInterval: 0.3) }
        } while l.isEmpty && Date() < kon
        v = l
      case "drzewo-app": v = XCUIApplication(bundleIdentifier: c["app"] as? String ?? "").debugDescription
      case "zamknij": XCUIApplication(bundleIdentifier: c["app"] as? String ?? "").terminate()
      case "otworz": XCUIApplication(bundleIdentifier: c["app"] as? String ?? "").activate()
      case "dom": XCUIDevice.shared.press(.home)
      case "wroc": app.activate()
      case "restart":
        app.terminate()
        app.launch()
      case "koniec":
        s.wyslij(["id": id, "v": "ok"])
        return
      default: blad = "nie znam " + op
      }
      s.wyslij(blad == nil ? ["id": id, "v": v] : ["id": id, "e": blad!])
    }
  }
}
