package com.standby.ambient;

import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.ActivityInfo;
import android.media.AudioDeviceInfo;
import android.media.AudioManager;
import android.media.Ringtone;
import android.media.RingtoneManager;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.net.Uri;
import android.os.BatteryManager;
import android.os.Build;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.util.Base64;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;

import androidx.browser.customtabs.CustomTabsIntent;

import org.json.JSONArray;
import org.json.JSONObject;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.Locale;

public class StandByJavascriptBridge {

    private final MainActivity activity;
    private final StopwatchDatabaseHelper dbHelper;
    private final SharedPreferences prefs;

    private boolean swRunning = false;
    private long swBaseElapsedRealtime = 0L;
    private long swAccumulatedMs = 0L;
    private JSONArray swLaps = new JSONArray();
    private long swLastLapTotalMs = 0L;

    public StandByJavascriptBridge(MainActivity activity, StopwatchDatabaseHelper dbHelper) {
        this.activity = activity;
        this.dbHelper = dbHelper;
        this.prefs = activity.getSharedPreferences("standby_monotonic_sw", Context.MODE_PRIVATE);
        restoreStopwatchState();
    }

    private void restoreStopwatchState() {
        swRunning = prefs.getBoolean("sw_running", false);
        swBaseElapsedRealtime = prefs.getLong("sw_base_realtime", 0L);
        swAccumulatedMs = prefs.getLong("sw_accumulated_ms", 0L);
        swLastLapTotalMs = prefs.getLong("sw_last_lap_total", 0L);
        try {
            swLaps = new JSONArray(prefs.getString("sw_laps_json", "[]"));
        } catch (Exception e) {
            swLaps = new JSONArray();
        }
    }

    private void persistStopwatchState() {
        prefs.edit()
                .putBoolean("sw_running", swRunning)
                .putLong("sw_base_realtime", swBaseElapsedRealtime)
                .putLong("sw_accumulated_ms", swAccumulatedMs)
                .putLong("sw_last_lap_total", swLastLapTotalMs)
                .putString("sw_laps_json", swLaps.toString())
                .apply();
    }

    @JavascriptInterface
    public void configureSensors(boolean airWave, boolean deskTap, boolean parallax, boolean flipFaceDown) {
        activity.configureSensors(airWave, deskTap, parallax, flipFaceDown);
    }

    @JavascriptInterface
    public void setSensorTuning(float waveSens, float tapSens, boolean debugStream) {
        activity.setSensorTuning(waveSens, tapSens, debugStream);
    }

    @JavascriptInterface
    public String startWebRemote() {
        return activity.startWebRemote();
    }

    @JavascriptInterface
    public void stopWebRemote() {
        activity.stopWebRemote();
    }

    @JavascriptInterface
    public String getWebRemoteUrl() {
        return activity.getWebRemoteUrl();
    }

    @JavascriptInterface
    public void pushWebRemoteState(String jsonState) {
        StandByWebRemoteServer.updateLiveState(jsonState);
    }

    @JavascriptInterface
    public String getNetworkDiagnosticsJson() {
        JSONObject obj = new JSONObject();
        try {
            String url = activity.getWebRemoteUrl();
            boolean hasWifiOrEth = false;
            boolean hasCellularOnly = false;
            ConnectivityManager cm = (ConnectivityManager) activity.getSystemService(Context.CONNECTIVITY_SERVICE);
            if (cm != null) {
                Network active = cm.getActiveNetwork();
                NetworkCapabilities caps = active != null ? cm.getNetworkCapabilities(active) : null;
                if (caps != null) {
                    hasWifiOrEth = caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI)
                            || caps.hasTransport(NetworkCapabilities.TRANSPORT_ETHERNET);
                    hasCellularOnly = !hasWifiOrEth && caps.hasTransport(NetworkCapabilities.TRANSPORT_CELLULAR);
                }
            }
            String audioOut = "Speaker";
            try {
                AudioManager am = (AudioManager) activity.getSystemService(Context.AUDIO_SERVICE);
                if (am != null) {
                    for (AudioDeviceInfo dev : am.getDevices(AudioManager.GET_DEVICES_OUTPUTS)) {
                        int t = dev.getType();
                        if (t == AudioDeviceInfo.TYPE_BLUETOOTH_A2DP || t == AudioDeviceInfo.TYPE_BLUETOOTH_SCO) {
                            audioOut = dev.getProductName() != null ? dev.getProductName().toString() : "Bluetooth";
                            break;
                        } else if (t == AudioDeviceInfo.TYPE_WIRED_HEADSET || t == AudioDeviceInfo.TYPE_WIRED_HEADPHONES || t == AudioDeviceInfo.TYPE_USB_HEADSET) {
                            audioOut = "Headphones";
                        }
                    }
                }
            } catch (Exception ignored) {}

            obj.put("url", url != null ? url : "");
            obj.put("ip", StandByWebRemoteServer.getPreferredLocalIpv4() != null ? StandByWebRemoteServer.getPreferredLocalIpv4() : "");
            obj.put("hasWifi", hasWifiOrEth);
            obj.put("cellularOnly", hasCellularOnly);
            obj.put("audioOutput", audioOut);
        } catch (Exception ignored) {}
        return obj.toString();
    }

    @JavascriptInterface
    public boolean dismissNotification(String key) {
        return StandByNotificationService.dismissNotificationByKey(key);
    }

    @JavascriptInterface
    public void playChimeTone() {
        try {
            Uri uri = RingtoneManager.getDefaultUri(RingtoneManager.TYPE_NOTIFICATION);
            Ringtone r = RingtoneManager.getRingtone(activity, uri);
            if (r != null) r.play();
        } catch (Exception ignored) {}
    }

    @JavascriptInterface
    public String sha256Base64Url(String input) {
        try {
            MessageDigest digest = MessageDigest.getInstance("SHA-256");
            byte[] hash = digest.digest(input.getBytes(StandardCharsets.UTF_8));
            return Base64.encodeToString(hash, Base64.URL_SAFE | Base64.NO_PADDING | Base64.NO_WRAP);
        } catch (Exception e) {
            return "";
        }
    }

    @JavascriptInterface
    public String getOfflineMediaStateJson() {
        return StandByNotificationService.getOfflineMediaStateJson();
    }

    @JavascriptInterface
    public boolean sendOfflineMediaCommand(String cmd, long seekMs) {
        return StandByNotificationService.sendOfflineMediaCommand(cmd, seekMs);
    }

    @JavascriptInterface
    public int getMediaVolumePercent() {
        try {
            AudioManager am = (AudioManager) activity.getSystemService(Context.AUDIO_SERVICE);
            if (am == null) return 50;
            int cur = am.getStreamVolume(AudioManager.STREAM_MUSIC);
            int max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC);
            return max > 0 ? Math.round((cur * 100f) / max) : 50;
        } catch (Exception e) {
            return 50;
        }
    }

    @JavascriptInterface
    public void setMediaVolumePercent(int pct) {
        try {
            AudioManager am = (AudioManager) activity.getSystemService(Context.AUDIO_SERVICE);
            if (am == null) return;
            int clamped = Math.max(0, Math.min(100, pct));
            int max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC);
            int target = Math.round((clamped / 100f) * max);
            am.setStreamVolume(AudioManager.STREAM_MUSIC, target, 0);
        } catch (Exception ignored) {}
    }

    @JavascriptInterface
    public long getMonotonicElapsedMs() {
        if (swRunning) {
            return swAccumulatedMs + (SystemClock.elapsedRealtime() - swBaseElapsedRealtime);
        }
        return swAccumulatedMs;
    }

    @JavascriptInterface
    public String stopwatchAction(String action) {
        long nowRealtime = SystemClock.elapsedRealtime();
        if (action == null) return getStopwatchStatusJson();
        switch (action) {
            case "START":
            case "RESUME":
                if (!swRunning) {
                    swBaseElapsedRealtime = nowRealtime;
                    swRunning = true;
                    persistStopwatchState();
                }
                break;
            case "PAUSE":
                if (swRunning) {
                    swAccumulatedMs += (nowRealtime - swBaseElapsedRealtime);
                    swRunning = false;
                    persistStopwatchState();
                }
                break;
            case "LAP":
                if (swRunning || swAccumulatedMs > 0) {
                    long total = getMonotonicElapsedMs();
                    long lapDuration = total - swLastLapTotalMs;
                    swLastLapTotalMs = total;
                    try {
                        JSONObject lap = new JSONObject();
                        lap.put("index", swLaps.length() + 1);
                        lap.put("lapMs", lapDuration);
                        lap.put("splitMs", total);
                        swLaps.put(lap);
                    } catch (Exception ignored) {}
                    persistStopwatchState();
                }
                break;
            case "RESET":
                long finalTotal = getMonotonicElapsedMs();
                if (finalTotal >= 1000) {
                    saveCurrentSessionToHistory(finalTotal);
                }
                swRunning = false;
                swBaseElapsedRealtime = 0L;
                swAccumulatedMs = 0L;
                swLastLapTotalMs = 0L;
                swLaps = new JSONArray();
                persistStopwatchState();
                break;
        }
        return getStopwatchStatusJson();
    }

    private void saveCurrentSessionToHistory(long totalMs) {
        try {
            long best = Long.MAX_VALUE, slowest = 0L, sum = 0L;
            int count = swLaps.length();
            if (count == 0) {
                best = totalMs; slowest = totalMs; sum = totalMs; count = 1;
            } else {
                for (int i = 0; i < count; i++) {
                    long lMs = swLaps.getJSONObject(i).getLong("lapMs");
                    if (lMs < best) best = lMs;
                    if (lMs > slowest) slowest = lMs;
                    sum += lMs;
                }
            }
            long avg = sum / count;
            String dateStr = new SimpleDateFormat("yyyy-MM-dd HH:mm", Locale.US).format(new Date());
            dbHelper.insertSession(dateStr, totalMs, best, slowest, avg, swLaps.toString());
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    @JavascriptInterface
    public String getStopwatchStatusJson() {
        JSONObject obj = new JSONObject();
        try {
            obj.put("running", swRunning);
            obj.put("elapsedMs", getMonotonicElapsedMs());
            obj.put("lastLapTotalMs", swLastLapTotalMs);
            obj.put("laps", swLaps != null ? swLaps : new JSONArray());
        } catch (Exception ignored) {}
        return obj.toString();
    }

    @JavascriptInterface
    public String getStopwatchHistoryJson() {
        try { return dbHelper.getAllHistoryJson(); } catch (Exception e) { return "[]"; }
    }

    @JavascriptInterface
    public String deleteStopwatchSession(long id) {
        try {
            dbHelper.deleteSession(id);
            return dbHelper.getAllHistoryJson();
        } catch (Exception e) { return "[]"; }
    }

    @JavascriptInterface
    public void saveAppState(String jsonState) {
        try { dbHelper.saveState("GLOBAL_CONFIG", jsonState != null ? jsonState : ""); } catch (Exception ignored) {}
    }

    @JavascriptInterface
    public String loadAppState() {
        try { return dbHelper.loadState("GLOBAL_CONFIG", ""); } catch (Exception e) { return ""; }
    }

    @JavascriptInterface
    public void triggerHaptic(String intensity) {
        if ("OFF".equalsIgnoreCase(intensity)) return;
        try {
            Vibrator v = (Vibrator) activity.getSystemService(Context.VIBRATOR_SERVICE);
            if (v != null && v.hasVibrator()) {
                long ms = "STRONG".equalsIgnoreCase(intensity) ? 28 : 12;
                int amp = "STRONG".equalsIgnoreCase(intensity) ? 180 : 75;
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                    v.vibrate(VibrationEffect.createOneShot(ms, amp));
                } else {
                    v.vibrate(ms);
                }
            }
        } catch (Exception ignored) {}
    }

    @JavascriptInterface
    public void setWindowBrightness(final float brightness0to1) {
        activity.runOnUiThread(() -> {
            try {
                WindowManager.LayoutParams lp = activity.getWindow().getAttributes();
                lp.screenBrightness = brightness0to1 < 0
                        ? WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE
                        : Math.max(0.02f, Math.min(1.0f, brightness0to1));
                activity.getWindow().setAttributes(lp);
            } catch (Exception ignored) {}
        });
    }

    @JavascriptInterface
    public void setScreenOrientation(final String mode) {
        activity.runOnUiThread(() -> {
            try {
                if ("LANDSCAPE".equalsIgnoreCase(mode)) {
                    activity.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE);
                } else if ("PORTRAIT".equalsIgnoreCase(mode)) {
                    activity.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT);
                } else {
                    activity.setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED);
                }
            } catch (Exception ignored) {}
        });
    }

    @JavascriptInterface
    public String getDeviceBatteryJson() {
        JSONObject obj = new JSONObject();
        try {
            IntentFilter ifilter = new IntentFilter(Intent.ACTION_BATTERY_CHANGED);
            Intent batteryStatus = activity.registerReceiver(null, ifilter);
            int level = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1) : 100;
            int scale = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1) : 100;
            int status = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_STATUS, -1) : -1;
            int tempTenths = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_TEMPERATURE, 300) : 300;
            int voltageMv = batteryStatus != null ? batteryStatus.getIntExtra(BatteryManager.EXTRA_VOLTAGE, 4000) : 4000;
            boolean isCharging = status == BatteryManager.BATTERY_STATUS_CHARGING || status == BatteryManager.BATTERY_STATUS_FULL;
            int pct = (level >= 0 && scale > 0) ? (level * 100 / scale) : 100;

            int currentMa = 0;
            BatteryManager bm = (BatteryManager) activity.getSystemService(Context.BATTERY_SERVICE);
            if (bm != null) {
                long raw = bm.getLongProperty(BatteryManager.BATTERY_PROPERTY_CURRENT_NOW);
                long absRaw = Math.abs(raw);
                currentMa = absRaw > 20000 ? (int) (absRaw / 1000L) : (int) absRaw;
            }
            double watts = Math.round(((currentMa / 1000.0) * (voltageMv / 1000.0)) * 10.0) / 10.0;

            obj.put("percentage", pct);
            obj.put("isCharging", isCharging);
            obj.put("tempC", Math.round((tempTenths / 10.0) * 10.0) / 10.0);
            obj.put("voltageMv", voltageMv);
            obj.put("currentMa", currentMa);
            obj.put("watts", watts);
        } catch (Exception ignored) {
            try {
                obj.put("percentage", 100);
                obj.put("isCharging", false);
                obj.put("tempC", 30.0);
                obj.put("currentMa", 0);
                obj.put("watts", 0.0);
            } catch (Exception ignored2) {}
        }
        return obj.toString();
    }

    @JavascriptInterface
    public boolean isNotificationAccessGranted() {
        try {
            String enabled = Settings.Secure.getString(activity.getContentResolver(), "enabled_notification_listeners");
            return enabled != null && enabled.contains(activity.getPackageName());
        } catch (Exception e) { return false; }
    }

    @JavascriptInterface
    public void openNotificationAccessSettings() {
        try {
            Intent intent = new Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            activity.startActivity(intent);
        } catch (Exception ignored) {}
    }

    @JavascriptInterface
    public String getActiveNotificationsJson() {
        return StandByNotificationService.getCurrentNotificationsJson();
    }

    @JavascriptInterface
    public void openExternalAuthUrl(String url) {
        activity.runOnUiThread(() -> {
            try {
                CustomTabsIntent customTabsIntent = new CustomTabsIntent.Builder().build();
                customTabsIntent.launchUrl(activity, Uri.parse(url));
            } catch (Exception e) {
                try {
                    Intent browserIntent = new Intent(Intent.ACTION_VIEW, Uri.parse(url));
                    activity.startActivity(browserIntent);
                } catch (Exception ignored) {}
            }
        });
    }
}
