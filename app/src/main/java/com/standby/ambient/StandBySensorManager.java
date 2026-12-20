package com.standby.ambient;

import android.content.Context;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;

public class StandBySensorManager implements SensorEventListener {

    public interface SensorCallback {
        void onSensorEvent(String eventType, float value);
    }

    private final SensorManager sensorManager;
    private final Sensor proximitySensor;
    private final Sensor lightSensor;
    private final Sensor accelSensor;
    private final SensorCallback callback;

    private boolean airWaveEnabled = false;
    private boolean deskTapEnabled = false;
    private boolean autoNightEnabled = false;
    private boolean flipFaceDownEnabled = false;

    private boolean wasNear = false;
    private long nearStartTime = 0L;
    private long lastWaveTime = 0L;

    private float gravityMag = 9.81f;
    private long firstTapTime = 0L;
    private long lastTapTriggerTime = 0L;

    private boolean isFaceDown = false;
    private long faceDownCandidateStart = 0L;

    private String lastLightState = "";
    private long darkCandidateStart = 0L;
    private long brightCandidateStart = 0L;

    public StandBySensorManager(Context ctx, SensorCallback callback) {
        this.callback = callback;
        this.sensorManager = (SensorManager) ctx.getSystemService(Context.SENSOR_SERVICE);
        this.proximitySensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY) : null;
        this.lightSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT) : null;
        this.accelSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER) : null;
    }

    public void configure(boolean airWave, boolean deskTap, boolean autoNight, boolean flipFaceDown) {
        this.airWaveEnabled = airWave;
        this.deskTapEnabled = deskTap;
        this.autoNightEnabled = autoNight;
        this.flipFaceDownEnabled = flipFaceDown;
        stop();
        start();
    }

    public void start() {
        if (sensorManager == null) return;
        if (airWaveEnabled && proximitySensor != null) {
            sensorManager.registerListener(this, proximitySensor, SensorManager.SENSOR_DELAY_UI);
        }
        if (autoNightEnabled && lightSensor != null) {
            sensorManager.registerListener(this, lightSensor, SensorManager.SENSOR_DELAY_NORMAL);
        }
        if ((deskTapEnabled || flipFaceDownEnabled) && accelSensor != null) {
            sensorManager.registerListener(this, accelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
    }

    public void stop() {
        if (sensorManager != null) {
            sensorManager.unregisterListener(this);
        }
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (event == null || callback == null) return;
        long now = System.currentTimeMillis();
        int type = event.sensor.getType();

        if (type == Sensor.TYPE_PROXIMITY && airWaveEnabled) {
            float dist = event.values[0];
            float maxR = event.sensor.getMaximumRange();
            boolean isNear = dist < maxR && dist < 5.0f;
            if (isNear && !wasNear) {
                wasNear = true;
                nearStartTime = now;
            } else if (!isNear && wasNear) {
                wasNear = false;
                if (now - nearStartTime < 900 && now - lastWaveTime > 1200) {
                    lastWaveTime = now;
                    callback.onSensorEvent("AIR_WAVE", 1f);
                }
            }
        } else if (type == Sensor.TYPE_LIGHT && autoNightEnabled) {
            float lux = event.values[0];
            if (lux <= 5.0f) {
                brightCandidateStart = 0L;
                if (darkCandidateStart == 0L) darkCandidateStart = now;
                if (now - darkCandidateStart > 2200 && !"DARK".equals(lastLightState)) {
                    lastLightState = "DARK";
                    callback.onSensorEvent("LIGHT_DARK", lux);
                }
            } else if (lux >= 22.0f) {
                darkCandidateStart = 0L;
                if (brightCandidateStart == 0L) brightCandidateStart = now;
                if (now - brightCandidateStart > 2200 && !"BRIGHT".equals(lastLightState)) {
                    lastLightState = "BRIGHT";
                    callback.onSensorEvent("LIGHT_BRIGHT", lux);
                }
            } else {
                darkCandidateStart = 0L;
                brightCandidateStart = 0L;
            }
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            float x = event.values[0], y = event.values[1], z = event.values[2];

            if (deskTapEnabled) {
                float mag = (float) Math.sqrt(x * x + y * y + z * z);
                gravityMag = 0.85f * gravityMag + 0.15f * mag;
                float spike = Math.abs(mag - gravityMag);
                if (spike > 3.6f && now - lastTapTriggerTime > 1000) {
                    if (firstTapTime == 0L || (now - firstTapTime) > 600) {
                        firstTapTime = now;
                    } else if ((now - firstTapTime) > 85) {
                        firstTapTime = 0L;
                        lastTapTriggerTime = now;
                        callback.onSensorEvent("DESK_TAP", spike);
                    }
                }
            }

            if (flipFaceDownEnabled) {
                if (z < -7.8f) {
                    if (faceDownCandidateStart == 0L) faceDownCandidateStart = now;
                    if (!isFaceDown && (now - faceDownCandidateStart) > 950) {
                        isFaceDown = true;
                        callback.onSensorEvent("FLIP_DOWN", z);
                    }
                } else {
                    faceDownCandidateStart = 0L;
                    if (isFaceDown && z > -4.5f) {
                        isFaceDown = false;
                        callback.onSensorEvent("FLIP_UP", z);
                    }
                }
            }
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {}
}
