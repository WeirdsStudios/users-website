import SwiftUI
import WebKit
import WidgetKit

@main
struct UsersApp: App {
    @Environment(\.scenePhase) private var scenePhase
    @State private var portal = Portal()

    var body: some Scene {
        WindowGroup {
            PortalView(portal: portal)
                .onOpenURL { url in
                    guard url.scheme == "users-agencia", url.host == "hoy" else { return }
                    portal.loadAgenda()
                }
                .onChange(of: scenePhase) { _, phase in
                    if phase == .active { portal.refreshWidget() }
                }
        }
    }
}

struct PortalView: UIViewRepresentable {
    let portal: Portal
    func makeUIView(context: Context) -> WKWebView { portal.web }
    func updateUIView(_ uiView: WKWebView, context: Context) {}
}

@MainActor
final class Portal: NSObject, WKNavigationDelegate {
    let web = WKWebView(frame: .zero, configuration: WKWebViewConfiguration())
    private let host = "www.users.mx"
    private var refreshTask: Task<Void, Never>?

    override init() {
        super.init()
        web.navigationDelegate = self
        web.load(URLRequest(url: URL(string: "https://www.users.mx/admin")!))
    }

    func loadAgenda() {
        web.load(URLRequest(url: URL(string: "https://www.users.mx/admin/agenda")!))
    }

    private func isOfficial(_ url: URL?) -> Bool {
        url?.scheme == "https" && url?.host == host && url?.port == nil && url?.user == nil
    }

    func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction) async -> WKNavigationActionPolicy {
        guard let url = action.request.url else { return .cancel }
        if isOfficial(url) { return .allow }
        let signedAttachment = url.scheme == "https" && url.host == "cdn.resend.app"
        if action.targetFrame?.isMainFrame != false,
           signedAttachment || (action.navigationType == .linkActivated && ["https", "mailto", "tel"].contains(url.scheme ?? "")) {
            await UIApplication.shared.open(url)
        }
        return .cancel
    }

    func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
        refreshWidget()
    }

    func refreshWidget() {
        refreshTask?.cancel()
        guard isOfficial(web.url), let path = web.url?.path else { return }
        if path == "/acceso" || path == "/cuenta" {
            save(nil)
            return
        }
        guard path == "/admin" || path.hasPrefix("/admin/") else { return }
        refreshTask = Task {
            let result = try? await web.callAsyncJavaScript(
                """
                if (location.origin !== "https://www.users.mx") return null;
                const reply = await fetch("/api/workspace/widget", { cache: "no-store", redirect: "error" });
                if (reply.status === 401) return "";
                return reply.ok ? await reply.text() : null;
                """,
                arguments: [:], in: nil, contentWorld: .defaultClient
            )
            guard !Task.isCancelled, self.isOfficial(self.web.url), let value = result as? String else { return }
            if value.isEmpty { self.save(nil); return }
            guard let data = value.data(using: .utf8),
                  (try? JSONDecoder().decode(TodaySnapshot.self, from: data)) != nil else { return }
            self.save(data)
        }
    }

    private func save(_ data: Data?) {
        let defaults = UserDefaults(suiteName: TodaySnapshot.appGroup)
        if let data { defaults?.set(data, forKey: TodaySnapshot.storageKey) }
        else { defaults?.removeObject(forKey: TodaySnapshot.storageKey) }
        WidgetCenter.shared.reloadTimelines(ofKind: "UsersToday")
    }
}
