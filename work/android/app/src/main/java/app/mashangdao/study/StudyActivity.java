package app.mashangdao.study;

import android.app.Activity;
import android.content.ActivityNotFoundException;
import android.content.ClipData;
import android.content.ClipboardManager;
import android.content.Intent;
import android.content.SharedPreferences;
import android.graphics.Color;
import android.graphics.Insets;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.view.View;
import android.view.ViewGroup;
import android.view.WindowInsets;
import android.view.WindowInsetsController;
import android.webkit.JavascriptInterface;
import android.webkit.RenderProcessGoneDetail;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.TextView;
import android.widget.Toast;
import android.window.OnBackInvokedDispatcher;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

@SuppressWarnings("deprecation")
public final class StudyActivity extends Activity {
    private static final int SAVE_COPY = 41, OPEN_COPY = 42;
    private static final int MAX_BYTES = 14_000_000;
    private static final String ASSETS = "https://appassets.androidplatform.net/";
    private final ExecutorService io = Executors.newSingleThreadExecutor();
    private WebView study;
    private FrameLayout content;
    private SharedPreferences records;
    private boolean ready;
    private String appName;
    private String launchRoute;
    private volatile String transfer;

    @Override public void onCreate(Bundle state) {
        super.onCreate(state);
        appName = getApplicationInfo().loadLabel(getPackageManager()).toString();
        records = getSharedPreferences("island_learning", MODE_PRIVATE);
        content = new FrameLayout(this);
        content.setBackgroundColor(Color.WHITE);
        setContentView(content);
        fitInsets();
        if (Build.VERSION.SDK_INT >= 33) {
            getOnBackInvokedDispatcher().registerOnBackInvokedCallback(
                OnBackInvokedDispatcher.PRIORITY_DEFAULT, this::back);
        }
        launchRoute = state == null ? route(getIntent()) : "";
        if (WebView.getCurrentWebViewPackage() == null) {
            showError("请先在手机上启用或更新 Android 系统 WebView，然后重新打开" + appName + "。");
            return;
        }
        study = new WebView(this);
        content.addView(study, new FrameLayout.LayoutParams(-1,-1));
        study.setOverScrollMode(View.OVER_SCROLL_NEVER);
        study.setBackgroundColor(Color.rgb(246,248,252));
        WebSettings settings = study.getSettings();
        settings.setAllowFileAccess(false);
        settings.setAllowFileAccessFromFileURLs(false);
        settings.setAllowUniversalAccessFromFileURLs(false);
        settings.setAllowContentAccess(false);
        settings.setBlockNetworkLoads(true);
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(false);
        settings.setJavaScriptCanOpenWindowsAutomatically(false);
        settings.setSupportMultipleWindows(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setTextZoom(100);
        settings.setDefaultTextEncodingName("UTF-8");
        study.addJavascriptInterface(new Device(), "IslandAndroid");
        study.setWebViewClient(new WebViewClient() {
            @Override public boolean shouldOverrideUrlLoading(WebView v, WebResourceRequest request) {
                return true;
            }
            @Override public WebResourceResponse shouldInterceptRequest(WebView v, WebResourceRequest req) {
                Uri u=req.getUrl();
                String path=u.getPath();
                if (u.toString().startsWith(ASSETS) && path!=null && !path.contains("..")
                        && !path.contains("\\") && "GET".equals(req.getMethod())) {
                    String name=path.substring(1);
                    String type=name.endsWith(".html")?"text/html":
                      name.endsWith(".wasm")?"application/wasm":name.endsWith(".png")?"image/png":
                      name.endsWith(".js")||name.endsWith(".mjs")?"text/javascript":
                      name.endsWith(".json")?"application/json":name.endsWith(".txt")?"text/plain":"application/octet-stream";
                    try {
                        InputStream data=getAssets().open(name);
                        java.util.Map<String,String> headers=new java.util.HashMap<>();
                        headers.put("Content-Length",String.valueOf(data.available()));
                        headers.put("X-Content-Type-Options","nosniff");
                        return new WebResourceResponse(type,type.startsWith("text/")?"UTF-8":null,200,"OK",headers,data);
                    } catch(IOException ignored) {}
                }
                return new WebResourceResponse("text/plain","utf-8",404,"Not Found",null,new ByteArrayInputStream(new byte[0]));
            }
            @Override public boolean onRenderProcessGone(WebView v, RenderProcessGoneDetail detail) {
                content.removeView(v);
                v.destroy();
                study = null;
                ready = false;
                showError("学习界面已关闭，点击这里重新打开。");
                return true;
            }
        });
        // A local HTTPS origin permits module workers, with no network permission.
        study.loadUrl(ASSETS + "island.html");
    }

    private void fitInsets() {
        if (Build.VERSION.SDK_INT >= 30) {
            getWindow().setDecorFitsSystemWindows(false);
            getWindow().setNavigationBarColor(Color.TRANSPARENT);
            getWindow().setStatusBarColor(Color.TRANSPARENT);
            WindowInsetsController controller = getWindow().getInsetsController();
            if (controller != null) {
                int icons = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS |
                        WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                controller.setSystemBarsAppearance(icons, icons);
            }
            content.setOnApplyWindowInsetsListener((v,insets) -> {
                Insets p = insets.getInsets(WindowInsets.Type.systemBars() |
                        WindowInsets.Type.displayCutout() | WindowInsets.Type.ime());
                v.setPadding(p.left, p.top, p.right, p.bottom);
                return WindowInsets.CONSUMED;
            });
            content.requestApplyInsets();
        } else {
            getWindow().getDecorView().setSystemUiVisibility(View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR |
                    View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR);
        }
    }
    private void showError(String message) {
        if (isDestroyed()) return;
        TextView note = new TextView(this);
        note.setText(message);
        note.setTextColor(Color.rgb(35,64,120));
        note.setTextSize(17);
        note.setGravity(android.view.Gravity.CENTER);
        note.setPadding(60,40,60,40);
        note.setOnClickListener(v -> recreate());
        content.addView(note, new FrameLayout.LayoutParams(-1,-1));
    }
    private String route(Intent i) {
        String action = i == null ? "" : i.getAction();
        if ("app.mashangdao.study.LEARN".equals(action)) return "resume";
        if ("app.mashangdao.study.DAILY".equals(action)) return "daily";
        return "";
    }
    @Override protected void onNewIntent(Intent i) {
        super.onNewIntent(i);
        setIntent(i);
        launchRoute = route(i);
        deliver();
    }
    private void deliver() {
        if (!ready || study == null) return;
        if (!launchRoute.isEmpty()) {
            // A closed set of native shortcut ids. User-provided text never becomes script.
            study.evaluateJavascript("window.launchIsland('"+launchRoute+"')", null);
            launchRoute = "";
        }
        if (transfer != null) study.evaluateJavascript("window.readIslandBackup()", null);
    }
    private void back() {
        if (!ready || study == null) { moveTaskToBack(true); return; }
        study.evaluateJavascript("window.islandBack()", handled -> {
            if (!isDestroyed() && !"true".equals(handled)) moveTaskToBack(true);
        });
    }
    @Override public void onBackPressed() { back(); }
    @Override protected void onPause() {
        if (study != null) study.onPause();
        super.onPause();
    }
    @Override protected void onResume() {
        super.onResume();
        if (study != null) {
            study.onResume();
            if (ready) study.evaluateJavascript("rollover()",null);
        }
    }
    @Override protected void onDestroy() {
        ready = false;
        if (study != null) {
            content.removeView(study);
            study.removeJavascriptInterface("IslandAndroid");
            study.destroy();
            study = null;
        }
        io.shutdown();
        super.onDestroy();
    }
    private void tell(String message) {
        runOnUiThread(() -> {
            if (!isDestroyed()) Toast.makeText(this,message,Toast.LENGTH_SHORT).show();
        });
    }
    private static String read(InputStream in, int limit) throws IOException {
        if (in == null) throw new IOException();
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        byte[] buf = new byte[32768];
        int n;
        while ((n = in.read(buf)) != -1) {
            if (n + out.size() > limit) throw new IOException();
            out.write(buf,0,n);
        }
        return out.toString("UTF-8");
    }
    private void choose(boolean saving) {
        if (isDestroyed()) return;
        Intent intent = new Intent(saving ? Intent.ACTION_CREATE_DOCUMENT : Intent.ACTION_OPEN_DOCUMENT);
        intent.addCategory(Intent.CATEGORY_OPENABLE);
        if (saving) {
            intent.setType("application/json");
            String today = new SimpleDateFormat("yyyy-MM-dd",Locale.ROOT).format(new Date());
            intent.putExtra(Intent.EXTRA_TITLE,appName+"-"+today+".json");
        } else {
            intent.setType("*/*");
            intent.putExtra(Intent.EXTRA_MIME_TYPES,new String[]{"application/json", "text/plain",
                    "application/octet-stream","text/json"});
        }
        try {
            startActivityForResult(intent,saving ? SAVE_COPY : OPEN_COPY);
        } catch (ActivityNotFoundException e) {
            tell("未找到系统文件选择器");
        }
    }
    @Override protected void onActivityResult(int request,int result,Intent data) {
        super.onActivityResult(request,result,data);
        if (result != RESULT_OK || data == null || data.getData()==null) return;
        Uri uri = data.getData();
        if (!"content".equals(uri.getScheme())) { tell("请选择手机文件管理器中的文件"); return; }
        if (request == SAVE_COPY) {
            String json = records.getString("progress","");
            if (json == null || json.isEmpty()) { tell("暂无学习数据可导出"); return; }
            io.execute(() -> {
                try {
                    try (OutputStream out = getContentResolver().openOutputStream(uri,"wt")) {
                        if (out == null) throw new IOException();
                        out.write(json.getBytes(StandardCharsets.UTF_8));
                    }
                    tell("学习记录已导出");
                } catch (IOException | RuntimeException e) {
                    tell("导出失败，请尝试其他保存位置");
                }
            });
        } else if (request == OPEN_COPY) {
            io.execute(() -> {
                try (InputStream in = getContentResolver().openInputStream(uri)) {
                    transfer = read(in,MAX_BYTES);
                    runOnUiThread(this::deliver);
                } catch (IOException | RuntimeException e) {
                    tell("读取失败，请选择" + appName + "的 JSON 备份");
                }
            });
        }
    }
    public final class Device {
        @JavascriptInterface public void started() {
            runOnUiThread(() -> { ready=true; deliver(); });
        }
        @JavascriptInterface public String progress() {
            return records.getString("progress","");
        }
        @JavascriptInterface public boolean keep(String json) {
            if (json == null || json.length()>MAX_BYTES || !json.startsWith("{")) return false;
            records.edit().putString("progress",json).apply();
            return true;
        }
        @JavascriptInterface public void copy(String s) {
            if (s == null || s.length()>32000) return;
            runOnUiThread(() -> {
                ClipboardManager clipboard = (ClipboardManager)getSystemService(CLIPBOARD_SERVICE);
                if (clipboard != null) {
                    clipboard.setPrimaryClip(ClipData.newPlainText(appName,s));
                    if (Build.VERSION.SDK_INT<33) tell("代码已复制");
                }
            });
        }
        @JavascriptInterface public void exportBackup() { runOnUiThread(() -> choose(true)); }
        @JavascriptInterface public void importBackup() { runOnUiThread(() -> choose(false)); }
        @JavascriptInterface public String takeBackup() {
            String text=transfer;
            transfer=null;
            return text;
        }
    }
}
