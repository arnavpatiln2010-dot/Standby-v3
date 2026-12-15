package com.standby.ambient;

import android.app.Notification;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;

import org.json.JSONArray;
import org.json.JSONObject;

public class StandByNotificationService extends NotificationListenerService {

    private static StandByNotificationService instance;

    public interface NotificationCallback {
        void onNotificationsUpdated(String jsonArray);
    }

    private static NotificationCallback callback;

    public static void setCallback(NotificationCallback cb) {
        callback = cb;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        instance = this;
    }

    @Override
    public void onDestroy() {
        super.onDestroy();
        instance = null;
    }

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        broadcastActiveNotifications();
    }

    @Override
    public void onNotificationRemoved(StatusBarNotification sbn) {
        broadcastActiveNotifications();
    }

    public static String getCurrentNotificationsJson() {
        if (instance == null) return "[]";
        return instance.buildNotificationsJson();
    }

    private void broadcastActiveNotifications() {
        if (callback != null) {
            callback.onNotificationsUpdated(buildNotificationsJson());
        }
    }

    private String buildNotificationsJson() {
        JSONArray arr = new JSONArray();
        try {
            StatusBarNotification[] active = getActiveNotifications();
            if (active == null) return "[]";
            PackageManager pm = getPackageManager();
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
                obj.put("postTime", sbn.getPostTime());
                arr.put(obj);
                if (++count >= 15) break;
            }
        } catch (Exception e) {
            e.printStackTrace();
        }
        return arr.toString();
    }
}
