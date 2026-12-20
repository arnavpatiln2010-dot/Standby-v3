package com.standby.ambient;

import android.app.Notification;
import android.content.ComponentName;
import android.content.Context;
import android.content.SharedPreferences;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.graphics.Bitmap;
import android.media.MediaMetadata;
import android.media.session.MediaController;
import android.media.session.MediaSessionManager;
import android.media.session.PlaybackState;
import android.os.Bundle;
import android.os.SystemClock;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;
import android.util.Base64;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.util.List;
import java.util.Locale;

public class StandByNotificationService extends NotificationListenerService {

    public static final String ALEXA_PACKAGE = "com.amazon.dee.app";
    private static final String PREFS_ALEXA = "standby_alexa_prefs";
    private static final String KEY_ALEXA_ENABLED = "alexa_enabled";

    private static StandByNotificationService instance;
    private static String lastArtKey = "";
    private static String cachedArtDataUrl = "";

    public interface NotificationCallback {
        void onNotificationsUpdated(String jsonArray);
        void onAlexaCommand(String command);
    }

    private static NotificationCallback callback;
    public static void setCallback(NotificationCallback cb) { callback = cb; }

    public static boolean isAlexaEnabled(Context ctx) {
        if (ctx == null) return true;
        SharedPreferences sp = ctx.getApplicationContext().getSharedPreferences(PREFS_ALEXA, Context.MODE_PRIVATE);
        return sp.getBoolean(KEY_ALEXA_ENABLED, true);
    }

    public static void setAlexaEnabled(Context ctx, boolean enabled) {
        if (ctx == null) return;
        SharedPreferences sp = ctx.getApplicationContext().getSharedPreferences(PREFS_ALEXA, Context.MODE_PRIVATE);
        sp.edit().putBoolean(KEY_ALEXA_ENABLED, enabled).apply();
        if (instance != null) instance.broadcastActiveNotifications();
    }

    @Override
    public void onCreate() { super.onCreate(); instance = this; }

    @Override
    public void onDestroy() { super.onDestroy(); instance = null; }

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        if (sbn != null && ALEXA_PACKAGE.equals(sbn.getPackageName()) && isAlexaEnabled(this)) {
            Notification n = sbn.getNotification();
            if (n != null && n.extras != null) {
                CharSequence csText = n.extras.getCharSequence(Notification.EXTRA_TEXT);
                CharSequence csTitle = n.extras.getCharSequence(Notification.EXTRA_TITLE);
                String text = csText != null ? csText.toString().trim() : "";
                String title = csTitle != null ? csTitle.toString().trim() : "";
                String payload = text.toLowerCase(Locale.US).startsWith("@standby ") ? text
                        : (title.toLowerCase(Locale.US).startsWith("@standby ") ? title : "");
                if (!payload.isEmpty()) {
                    String cmd = payload.substring(9).trim();
                    try { cancelNotification(sbn.getKey()); } catch (Exception ignored) {}
                    if (callback != null && !cmd.isEmpty()) {
                        callback.onAlexaCommand(cmd);
                    }
                    return;
                }
            }
        }
        broadcastActiveNotifications();
    }

    @Override
    public void onNotificationRemoved(StatusBarNotification sbn) { broadcastActiveNotifications(); }

    public static String getCurrentNotificationsJson() {
        return instance == null ? "[]" : instance.buildNotificationsJson();
    }

    private void broadcastActiveNotifications() {
        if (callback != null) callback.onNotificationsUpdated(buildNotificationsJson());
    }

    private String buildNotificationsJson() {
        JSONArray arr = new JSONArray();
        try {
            StatusBarNotification[] active = getActiveNotifications();
            if (active == null) return "[]";
            PackageManager pm = getPackageManager();
            boolean alexaOn = isAlexaEnabled(this);
            int count = 0;
            for (StatusBarNotification sbn : active) {
                if (sbn.isOngoing()) continue;
                Notification n = sbn.getNotification();
                if (n == null) continue;
                Bundle extras = n.extras;
                String title = extras != null && extras.getCharSequence(Notification.EXTRA_TITLE) != null
                        ? extras.getCharSequence(Notification.EXTRA_TITLE).toString() : "";
                String text = extras != null && extras.getCharSequence(Notification.EXTRA_TEXT) != null
                        ? extras.getCharSequence(Notification.EXTRA_TEXT).toString() : "";
                String appName = sbn.getPackageName();
                try {
                    ApplicationInfo ai = pm.getApplicationInfo(sbn.getPackageName(), 0);
                    appName = pm.getApplicationLabel(ai).toString();
                } catch (Exception ignored) {}

                JSONObject obj = new JSONObject();
                obj.put("id", sbn.getKey());
                obj.put("packageName", sbn.getPackageName());
                obj.put("appName", appName);
                obj.put("title", title);
                obj.put("text", text);
                obj.put("isAlexa", alexaOn && ALEXA_PACKAGE.equals(sbn.getPackageName()));
                obj.put("postTime", sbn.getPostTime());
                arr.put(obj);
                if (++count >= 15) break;
            }
        } catch (Exception e) { e.printStackTrace(); }
        return arr.toString();
    }

    private static MediaController findActiveMediaController() {
        if (instance == null) return null;
        try {
            MediaSessionManager msm = (MediaSessionManager) instance.getSystemService(Context.MEDIA_SESSION_SERVICE);
            if (msm == null) return null;
            List<MediaController> list = msm.getActiveSessions(new ComponentName(instance, StandByNotificationService.class));
            if (list == null || list.isEmpty()) return null;
            MediaController fallback = list.get(0);
            for (MediaController mc : list) {
                if ("com.spotify.music".equals(mc.getPackageName())) return mc;
            }
            for (MediaController mc : list) {
                PlaybackState ps = mc.getPlaybackState();
                if (ps != null && ps.getState() == PlaybackState.STATE_PLAYING) return mc;
            }
            return fallback;
        } catch (Exception e) {
            return null;
        }
    }

    public static String getOfflineMediaStateJson() {
        JSONObject out = new JSONObject();
        try {
            MediaController mc = findActiveMediaController();
            if (mc == null) {
                out.put("available", false);
                return out.toString();
            }
            MediaMetadata meta = mc.getMetadata();
            PlaybackState state = mc.getPlaybackState();
            if (meta == null) {
                out.put("available", false);
                return out.toString();
            }

            String title = meta.getString(MediaMetadata.METADATA_KEY_TITLE);
            String artist = meta.getString(MediaMetadata.METADATA_KEY_ARTIST);
            String album = meta.getString(MediaMetadata.METADATA_KEY_ALBUM);
            long duration = meta.getLong(MediaMetadata.METADATA_KEY_DURATION);

            boolean isPlaying = state != null && state.getState() == PlaybackState.STATE_PLAYING;
            long pos = 0L;
            if (state != null) {
                pos = state.getPosition();
                if (isPlaying && state.getLastPositionUpdateTime() > 0) {
                    long delta = SystemClock.elapsedRealtime() - state.getLastPositionUpdateTime();
                    pos += (long) (delta * Math.max(0f, state.getPlaybackSpeed()));
                }
                if (duration > 0 && pos > duration) pos = duration;
                if (pos < 0) pos = 0;
            }

            String artKey = (title != null ? title : "") + "::" + (artist != null ? artist : "");
            if (!artKey.equals(lastArtKey)) {
                lastArtKey = artKey;
                cachedArtDataUrl = "";
                Bitmap bmp = meta.getBitmap(MediaMetadata.METADATA_KEY_ALBUM_ART);
                if (bmp == null) bmp = meta.getBitmap(MediaMetadata.METADATA_KEY_ART);
                if (bmp != null) {
                    Bitmap scaled = Bitmap.createScaledBitmap(bmp, 320, 320, true);
                    ByteArrayOutputStream baos = new ByteArrayOutputStream();
                    scaled.compress(Bitmap.CompressFormat.JPEG, 82, baos);
                    cachedArtDataUrl = "data:image/jpeg;base64," + Base64.encodeToString(baos.toByteArray(), Base64.NO_WRAP);
                }
            }

            out.put("available", true);
            out.put("packageName", mc.getPackageName());
            out.put("isPlaying", isPlaying);
            out.put("title", title != null ? title : "Playing Offline");
            out.put("artist", artist != null ? artist : "");
            out.put("album", album != null ? album : "");
            out.put("durationMs", duration > 0 ? duration : 200000L);
            out.put("progressMs", pos);
            out.put("artworkDataUrl", cachedArtDataUrl);
        } catch (Exception e) {
            try { out.put("available", false); } catch (Exception ignored) {}
        }
        return out.toString();
    }

    public static boolean sendOfflineMediaCommand(String cmd, long seekMs) {
        MediaController mc = findActiveMediaController();
        if (mc == null) return false;
        MediaController.TransportControls tc = mc.getTransportControls();
        if (tc == null) return false;
        switch (cmd) {
            case "PLAY": tc.play(); return true;
            case "PAUSE": tc.pause(); return true;
            case "NEXT": tc.skipToNext(); return true;
            case "PREV": tc.skipToPrevious(); return true;
            case "SEEK": tc.seekTo(seekMs); return true;
            default: return false;
        }
    }
}
