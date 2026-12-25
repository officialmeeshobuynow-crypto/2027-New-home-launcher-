package com.plushhome.launcher;

import android.app.Notification;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.content.pm.PackageManager;
import android.os.Bundle;
import android.service.notification.NotificationListenerService;
import android.service.notification.StatusBarNotification;

public class PlushNotificationListener extends NotificationListenerService {
    public static final String ACTION_NOTIFICATION = "com.plushhome.launcher.NEW_NOTIFICATION";

    @Override
    public void onNotificationPosted(StatusBarNotification sbn) {
        if (sbn == null || sbn.getNotification() == null) return;
        String pkg = sbn.getPackageName();
        if (getPackageName().equals(pkg)) return;

        Bundle extras = sbn.getNotification().extras;
        if (extras == null) return;

        CharSequence titleSeq = extras.getCharSequence(Notification.EXTRA_TITLE);
        CharSequence textSeq = extras.getCharSequence(Notification.EXTRA_TEXT);
        if (titleSeq == null && textSeq == null) return;

        String appName = pkg;
        try {
            PackageManager pm = getPackageManager();
            ApplicationInfo ai = pm.getApplicationInfo(pkg, 0);
            CharSequence label = pm.getApplicationLabel(ai);
            if (label != null) appName = label.toString();
        } catch (Exception ignored) {
        }

        Intent intent = new Intent(ACTION_NOTIFICATION);
        intent.setPackage(getPackageName());
        intent.putExtra("app", appName);
        intent.putExtra("title", titleSeq != null ? titleSeq.toString() : appName);
        intent.putExtra("text", textSeq != null ? textSeq.toString() : "");
        sendBroadcast(intent);
    }
}
