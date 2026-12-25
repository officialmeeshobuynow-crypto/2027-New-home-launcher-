package com.plushhome.launcher;

import android.app.Activity;
import android.app.role.RoleManager;
import android.content.ActivityNotFoundException;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.provider.Settings;
import android.webkit.JavascriptInterface;
import android.webkit.ValueCallback;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.Toast;

public class MainActivity extends Activity {
    private static final int FILE_CHOOSER_REQUEST = 1001;
    private static final int ROLE_HOME_REQUEST = 1002;
    private WebView webView;
    private ValueCallback<Uri[]> filePathCallback;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        webView = new WebView(this);
        webView.setBackgroundColor(0xFFDCEEFF);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setAllowFileAccess(true);
        settings.setAllowContentAccess(true);
        settings.setAllowFileAccessFromFileURLs(true);
        settings.setAllowUniversalAccessFromFileURLs(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setCacheMode(WebSettings.LOAD_DEFAULT);

        webView.addJavascriptInterface(new PlushBridge(), "PlushNative");

        webView.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                String scheme = uri.getScheme();
                if (scheme == null || scheme.equals("file")) {
                    return false;
                }
                if (scheme.equals("http") || scheme.equals("https") || scheme.equals("mailto") || scheme.equals("tel") || scheme.equals("sms")) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (ActivityNotFoundException e) {
                        Toast.makeText(MainActivity.this, "No app available to open link", Toast.LENGTH_SHORT).show();
                    }
                    return true;
                }
                return false;
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView webView, ValueCallback<Uri[]> callback, FileChooserParams params) {
                if (filePathCallback != null) {
                    filePathCallback.onReceiveValue(null);
                }
                filePathCallback = callback;
                try {
                    Intent intent = new Intent(Intent.ACTION_GET_CONTENT);
                    intent.addCategory(Intent.CATEGORY_OPENABLE);
                    intent.setType("image/*");
                    startActivityForResult(Intent.createChooser(intent, "Apni Photo Chuno"), FILE_CHOOSER_REQUEST);
                } catch (ActivityNotFoundException e) {
                    filePathCallback = null;
                    Toast.makeText(MainActivity.this, "Gallery open nahi ho payi", Toast.LENGTH_SHORT).show();
                    return false;
                }
                return true;
            }
        });

        setContentView(webView);
        webView.loadUrl("file:///android_asset/www/index.html");
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.evaluateJavascript("window.__onPlushResume && window.__onPlushResume();", null);
        }
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        super.onActivityResult(requestCode, resultCode, data);
        if (requestCode == FILE_CHOOSER_REQUEST && filePathCallback != null) {
            Uri[] results = null;
            if (resultCode == Activity.RESULT_OK && data != null) {
                Uri dataUri = data.getData();
                if (dataUri != null) {
                    results = new Uri[]{dataUri};
                }
            }
            filePathCallback.onReceiveValue(results);
            filePathCallback = null;
        } else if (requestCode == ROLE_HOME_REQUEST && webView != null) {
            webView.evaluateJavascript("window.__onPlushResume && window.__onPlushResume();", null);
        }
    }

    @Override
    @SuppressWarnings("deprecation")
    public void onBackPressed() {
        if (webView != null) {
            webView.evaluateJavascript(
                "(function(){ return window.__onPlushBack ? window.__onPlushBack() : false; })()",
                value -> {
                    if (!"true".equals(value) && webView.canGoBack()) {
                        webView.goBack();
                    }
                }
            );
        }
    }

    @Override
    protected void onDestroy() {
        if (webView != null) {
            webView.destroy();
        }
        super.onDestroy();
    }

    private boolean isCurrentlyDefaultLauncher() {
        try {
            Intent intent = new Intent(Intent.ACTION_MAIN);
            intent.addCategory(Intent.CATEGORY_HOME);
            ResolveInfo ri = getPackageManager().resolveActivity(intent, PackageManager.MATCH_DEFAULT_ONLY);
            if (ri != null && ri.activityInfo != null) {
                return getPackageName().equals(ri.activityInfo.packageName);
            }
        } catch (Exception ignored) {
        }
        return false;
    }

    public class PlushBridge {
        @JavascriptInterface
        public boolean isDefaultLauncher() {
            return isCurrentlyDefaultLauncher();
        }

        @JavascriptInterface
        public void openDefaultLauncherSettings() {
            runOnUiThread(() -> {
                // 1. Android 10+ native 1-tap RoleManager HOME popup
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                    try {
                        RoleManager rm = (RoleManager) getSystemService(Context.ROLE_SERVICE);
                        if (rm != null && rm.isRoleAvailable(RoleManager.ROLE_HOME) && !rm.isRoleHeld(RoleManager.ROLE_HOME)) {
                            Intent roleIntent = rm.createRequestRoleIntent(RoleManager.ROLE_HOME);
                            startActivityForResult(roleIntent, ROLE_HOME_REQUEST);
                            return;
                        }
                    } catch (Exception ignored) {
                    }
                }

                // 2. Fallback: Home app settings screen
                String[] actions = new String[]{
                    Settings.ACTION_HOME_SETTINGS,
                    Settings.ACTION_MANAGE_DEFAULT_APPS_SETTINGS,
                    Settings.ACTION_SETTINGS
                };
                for (String action : actions) {
                    try {
                        Intent intent = new Intent(action);
                        startActivity(intent);
                        return;
                    } catch (Exception ignored) {
                    }
                }
                Toast.makeText(MainActivity.this, "Settings > Apps > Default apps > Home app", Toast.LENGTH_LONG).show();
            });
        }

        @JavascriptInterface
        public boolean launchApp(String packageName, String fallbackUrl) {
            final boolean[] launched = new boolean[]{false};
            runOnUiThread(() -> {
                try {
                    if (packageName != null && !packageName.isEmpty()) {
                        Intent launchIntent = getPackageManager().getLaunchIntentForPackage(packageName);
                        if (launchIntent != null) {
                            launchIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                            startActivity(launchIntent);
                            launched[0] = true;
                            return;
                        }
                    }
                } catch (Exception ignored) {
                }

                if (fallbackUrl != null && !fallbackUrl.isEmpty()) {
                    try {
                        Intent viewIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(fallbackUrl));
                        viewIntent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                        startActivity(viewIntent);
                        return;
                    } catch (Exception ignored) {
                    }
                }
                Toast.makeText(MainActivity.this, "App phone me install nahi mila", Toast.LENGTH_SHORT).show();
            });
            return launched[0];
        }

        @JavascriptInterface
        public void openDialer() {
            runOnUiThread(() -> {
                try {
                    startActivity(new Intent(Intent.ACTION_DIAL));
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "Dialer open nahi hua", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void openSystemSetting(String kind) {
            runOnUiThread(() -> {
                String action = Settings.ACTION_SETTINGS;
                if ("wifi".equals(kind)) action = Settings.ACTION_WIFI_SETTINGS;
                else if ("bluetooth".equals(kind)) action = Settings.ACTION_BLUETOOTH_SETTINGS;
                else if ("display".equals(kind)) action = Settings.ACTION_DISPLAY_SETTINGS;
                else if ("sound".equals(kind)) action = Settings.ACTION_SOUND_SETTINGS;
                else if ("airplane".equals(kind)) action = Settings.ACTION_AIRPLANE_MODE_SETTINGS;
                else if ("home".equals(kind)) {
                    openDefaultLauncherSettings();
                    return;
                }
                try {
                    startActivity(new Intent(action));
                } catch (Exception ignored) {
                    try {
                        startActivity(new Intent(Settings.ACTION_SETTINGS));
                    } catch (Exception ignored2) {
                    }
                }
            });
        }
    }
}
