package mx.users.agencia;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.Intent;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowInsets;
import android.webkit.CookieManager;
import android.webkit.WebResourceRequest;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public final class MainActivity extends Activity {
    private static final String ORIGIN = "https://www.users.mx";
    private static final String WIDGET = ORIGIN + "/api/workspace/widget";
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private WebView web;
    private int refreshVersion;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        web = new WebView(this);
        web.getSettings().setJavaScriptEnabled(true);
        web.getSettings().setDomStorageEnabled(true);
        web.getSettings().setAllowFileAccess(false);
        web.getSettings().setAllowContentAccess(false);
        CookieManager.getInstance().setAcceptThirdPartyCookies(web, false);
        web.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (official(uri)) return false;
                String scheme = uri.getScheme();
                boolean signedAttachment = "https".equals(scheme) && "cdn.resend.app".equals(uri.getHost());
                boolean openedLink = request.hasGesture() && ("https".equals(scheme) || "mailto".equals(scheme) || "tel".equals(scheme));
                if (request.isForMainFrame() && (signedAttachment || openedLink)) {
                    try { startActivity(new Intent(Intent.ACTION_VIEW, uri)); }
                    catch (ActivityNotFoundException ignored) {}
                }
                return true;
            }

            @Override public void onPageFinished(WebView view, String url) {
                CookieManager.getInstance().flush();
                refreshWidget();
            }
        });
        setContentView(web);
        if (Build.VERSION.SDK_INT >= 30) {
            web.setOnApplyWindowInsetsListener((view, windowInsets) -> {
                Insets bars = windowInsets.getInsets(WindowInsets.Type.systemBars());
                view.setPadding(bars.left, bars.top, bars.right, bars.bottom);
                return windowInsets;
            });
        }
        if (state == null || getIntent().getBooleanExtra("agenda", false)) load(getIntent());
        else if (web.restoreState(state) == null) load(getIntent());
    }

    private static boolean official(Uri uri) {
        return "https".equals(uri.getScheme()) && "www.users.mx".equals(uri.getHost()) &&
            uri.getPort() == -1 && uri.getUserInfo() == null;
    }

    private void load(Intent intent) {
        web.loadUrl(ORIGIN + (intent.getBooleanExtra("agenda", false) ? "/admin/agenda" : "/admin"));
    }

    @Override protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        load(intent);
    }

    @Override protected void onSaveInstanceState(Bundle state) {
        super.onSaveInstanceState(state);
        web.saveState(state);
    }

    @Override protected void onResume() {
        super.onResume();
        refreshWidget();
    }

    @Override protected void onDestroy() {
        refreshVersion++;
        executor.shutdownNow();
        web.destroy();
        super.onDestroy();
    }

    private void refreshWidget() {
        String current = web.getUrl();
        if (current == null) return;
        Uri uri = Uri.parse(current);
        String path = uri.getPath();
        if (!official(uri) || path == null) return;
        if (path.equals("/acceso") || path.equals("/cuenta")) {
            refreshVersion++;
            TodayWidget.save(this, null);
            return;
        }
        if (!(path.equals("/admin") || path.startsWith("/admin/"))) return;
        int version = ++refreshVersion;
        String cookies = CookieManager.getInstance().getCookie(WIDGET);
        if (cookies == null) {
            TodayWidget.save(this, null);
            return;
        }
        executor.execute(() -> {
            javax.net.ssl.HttpsURLConnection connection = null;
            try {
                connection = (javax.net.ssl.HttpsURLConnection) new java.net.URL(WIDGET).openConnection();
                connection.setInstanceFollowRedirects(false);
                connection.setConnectTimeout(5000);
                connection.setReadTimeout(5000);
                connection.setRequestProperty("Cookie", cookies);
                connection.setRequestProperty("Accept", "application/json");
                int status = connection.getResponseCode();
                if (status == 401) {
                    runOnUiThread(() -> { if (version == refreshVersion) TodayWidget.save(this, null); });
                } else if (status == 200) {
                    try (java.io.InputStream input = connection.getInputStream()) {
                        byte[] body = new byte[4097];
                        int offset = 0;
                        while (offset < body.length) {
                            int count = input.read(body, offset, body.length - offset);
                            if (count == -1) break;
                            offset += count;
                        }
                        if (offset == body.length) return;
                        String snapshot = new String(body, 0, offset, java.nio.charset.StandardCharsets.UTF_8);
                        runOnUiThread(() -> { if (version == refreshVersion) TodayWidget.save(this, snapshot); });
                    }
                }
            } catch (java.io.IOException ignored) {
                // A temporary error leaves the previous snapshot visible until expiration.
            } finally {
                if (connection != null) connection.disconnect();
            }
        });
    }
}
