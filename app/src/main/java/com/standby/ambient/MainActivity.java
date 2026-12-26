package com.standby.ambient;

import android.annotation.SuppressLint;
import android.content.Intent;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.util.Log;
import android.view.View;
import android.view.Window;
import android.view.WindowManager;
import android.webkit.ConsoleMessage;
import android.webkit.PermissionRequest;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import androidx.activity.OnBackPressedCallback;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import org.json.JSONObject;

public class MainActivity extends AppCompatActivity {

    private static final String TAG = "StandByWebView";
    private WebView webView;
    private StopwatchDatabaseHelper dbHelper;
    private StandByJavascriptBridge jsBridge;
    private StandBySensorManager sensorManager;
    private StandByWebRemoteServer webRemoteServer;

    @SuppressLint({"SetJavaScriptEnabled", "AddJavascriptInterface"})
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }

        applyImmersiveStickyMode();

        dbHelper = new StopwatchDatabaseHelper(this);
        jsBridge = new StandByJavascriptBridge(this, dbHelper);
        sensorManager = new StandBySensorManager(this, (eventType, val) -> runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript("window.onNativeSensorEvent && window.onNativeSensorEvent(" + JSONObject.quote(eventType) + ", " + val + ");", null);
            }
        }));
        webRemoteServer = new StandByWebRemoteServer((action, payload) -> runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript("window.onWebRemoteCommand && window.onWebRemoteCommand(" + JSONObject.quote(action) + ", " + JSONObject.quote(payload) + ");", null);
            }
        }));

        WebView.setWebContentsDebuggingEnabled(true);
        webView = new WebView(this);
        webView.setBackgroundColor(Color.BLACK);
        setContentView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.addJavascriptInterface(jsBridge, "AndroidBridge");

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onPermissionRequest(final PermissionRequest request) {
                runOnUiThread(() -> request.grant(request.getResources()));
            }

            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                Log.d(TAG, consoleMessage.messageLevel() + ": " + consoleMessage.message()
                        + " (" + consoleMessage.sourceId() + ":" + consoleMessage.lineNumber() + ")");
                return true;
            }
        });

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                handleSpotifyRedirectIntent(getIntent());
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (request != null && error != null) {
                    Log.e(TAG, "Resource error for " + request.getUrl() + ": " + error.getDescription());
                }
            }
        });

        StandByNotificationService.setCallback(jsonArray -> runOnUiThread(() -> {
            if (webView != null) {
                String escaped = JSONObject.quote(jsonArray);
                webView.evaluateJavascript("window.onNativeNotificationsUpdated && window.onNativeNotificationsUpdated(" + escaped + ");", null);
            }
        }));

        StandByNotificationService.setMediaCallback(jsonState -> runOnUiThread(() -> {
            if (webView != null) {
                String escaped = JSONObject.quote(jsonState);
                webView.evaluateJavascript("window.onNativeMediaUpdate && window.onNativeMediaUpdate(" + escaped + ");", null);
            }
        }));

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (webView != null) {
                    webView.evaluateJavascript("window.handleNativeBackPress ? window.handleNativeBackPress() : false", value -> {
                        if (!"true".equals(value)) {
                            setEnabled(false);
                            getOnBackPressedDispatcher().onBackPressed();
                            setEnabled(true);
                        }
                    });
                } else {
                    setEnabled(false);
                    getOnBackPressedDispatcher().onBackPressed();
                    setEnabled(true);
                }
            }
        });

        webView.loadUrl("file:///android_asset/www/index.html");
    }

    public void configureSensors(boolean airWave, boolean deskTap, boolean parallax, boolean flipFaceDown) {
        runOnUiThread(() -> {
            if (sensorManager != null) {
                sensorManager.configure(airWave, deskTap, parallax, flipFaceDown);
            }
        });
    }

    public void setSensorTuning(float waveSens, float tapSens, boolean debugStream) {
        runOnUiThread(() -> {
            if (sensorManager != null) {
                sensorManager.setSensorTuning(waveSens, tapSens, debugStream);
            }
        });
    }

    public String startWebRemote() {
        if (webRemoteServer != null) {
            webRemoteServer.start();
            return webRemoteServer.getServerUrl();
        }
        return "";
    }

    public void stopWebRemote() {
        if (webRemoteServer != null) webRemoteServer.stop();
    }

    public String getWebRemoteUrl() {
        return (webRemoteServer != null && webRemoteServer.isRunning()) ? webRemoteServer.getServerUrl() : "";
    }

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        handleSpotifyRedirectIntent(intent);
    }

    private void handleSpotifyRedirectIntent(Intent intent) {
        if (intent == null || intent.getData() == null) return;
        Uri uri = intent.getData();
        if ("standby".equals(uri.getScheme()) && "spotify-callback".equals(uri.getHost())) {
            String code = uri.getQueryParameter("code");
            String error = uri.getQueryParameter("error");
            if (code != null && webView != null) {
                webView.evaluateJavascript("window.handleSpotifyAuthCode && window.handleSpotifyAuthCode(" + JSONObject.quote(code) + ");", null);
            } else if (error != null && webView != null) {
                webView.evaluateJavascript("window.handleSpotifyAuthError && window.handleSpotifyAuthError(" + JSONObject.quote(error) + ");", null);
            }
            intent.setData(null);
        }
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) applyImmersiveStickyMode();
    }

    @Override
    protected void onResume() {
        super.onResume();
        applyImmersiveStickyMode();
        if (sensorManager != null) sensorManager.start();
        if (webView != null) {
            webView.evaluateJavascript("window.onNativeResume && window.onNativeResume();", null);
        }
    }

    @Override
    protected void onPause() {
        if (sensorManager != null) sensorManager.stop();
        super.onPause();
    }

    @Override
    protected void onDestroy() {
        StandByNotificationService.setCallback(null);
        StandByNotificationService.setMediaCallback(null);
        if (sensorManager != null) sensorManager.stop();
        if (webRemoteServer != null) webRemoteServer.stop();
        if (webView != null) {
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }

    private void applyImmersiveStickyMode() {
        Window window = getWindow();
        WindowCompat.setDecorFitsSystemWindows(window, false);
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(window, window.getDecorView());
        if (controller != null) {
            controller.hide(WindowInsetsCompat.Type.statusBars() | WindowInsetsCompat.Type.navigationBars());
            controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        }
        window.getDecorView().setSystemUiVisibility(
                View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY
                        | View.SYSTEM_UI_FLAG_LAYOUT_STABLE
                        | View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN
                        | View.SYSTEM_UI_FLAG_HIDE_NAVIGATION
                        | View.SYSTEM_UI_FLAG_FULLSCREEN
        );
    }
}
