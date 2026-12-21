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
    private boolean flipFaceDownEnabled = false;

    // Proximity
    private boolean wasNear = false;
    private long nearStartTime = 0L;
    private long lastWaveTime = 0L;

    // Light-sensor shadow-wave fallback (Galaxy Tab A7)
    private float baselineLux = -1f;
    private boolean inShadow = false;
    private long shadowStartTime = 0L;

    // Desk double-tap
    private float gravityMag = 9.81f;
    private long firstTapTime = 0L;
    private long lastTapTriggerTime = 0L;

    // Face down / up
    private boolean isFaceDown = false;
    private long faceDownCandidateStart = 0L;

    public StandBySensorManager(Context ctx, SensorCallback callback) {
        this.callback = callback;
        this.sensorManager = (SensorManager) ctx.getSystemService(Context.SENSOR_SERVICE);
        this.proximitySensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY) : null;
        this.lightSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT) : null;
        this.accelSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER) : null;
    }

    public void configure(boolean airWave, boolean deskTap, boolean unusedAutoNight, boolean flipFaceDown) {
        this.airWaveEnabled = airWave;
        this.deskTapEnabled = deskTap;
        this.flipFaceDownEnabled = flipFaceDown;
        this.baselineLux = -1f;
        this.inShadow = false;
        stop();
        start();
    }

    public void start() {
        if (sensorManager == null) return;
        if (airWaveEnabled) {
            if (proximitySensor != null) {
                sensorManager.registerListener(this, proximitySensor, SensorManager.SENSOR_DELAY_UI);
            } else if (lightSensor != null) {
                sensorManager.registerListener(this, lightSensor, SensorManager.SENSOR_DELAY_UI);
            }
        }
        if ((deskTapEnabled || flipFaceDownEnabled) && accelSensor != null) {
            sensorManager.registerListener(this, accelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
    }

    public void stop() {
        if (sensorManager != null) sensorManager.unregisterListener(this);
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
                if (now - nearStartTime < 900 && now - lastWaveTime > 1100) {
                    lastWaveTime = now;
                    callback.onSensorEvent("AIR_WAVE", 1f);
                }
            }
        } else if (type == Sensor.TYPE_LIGHT && airWaveEnabled && proximitySensor == null) {
            float lux = event.values[0];
            if (baselineLux < 0f) {
                baselineLux = Math.max(lux, 8f);
                return;
            }
            if (!inShadow && baselineLux >= 10f && lux < baselineLux * 0.55f) {
                inShadow = true;
                shadowStartTime = now;
            } else if (inShadow && lux > baselineLux * 0.72f) {
                inShadow = false;
                long dur = now - shadowStartTime;
                if (dur >= 60 && dur <= 1100 && now - lastWaveTime > 1100) {
                    lastWaveTime = now;
                    callback.onSensorEvent("AIR_WAVE", lux);
                }
            } else if (!inShadow) {
                baselineLux = 0.92f * baselineLux + 0.08f * Math.max(lux, 8f);
            }
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            float x = event.values[0], y = event.values[1], z = event.values[2];

            if (deskTapEnabled) {
                float mag = (float) Math.sqrt(x * x + y * y + z * z);
                gravityMag = 0.90f * gravityMag + 0.10f * mag;
                float spike = Math.abs(mag - gravityMag);
                if (spike > 1.35f && now - lastTapTriggerTime > 900) {
                    if (firstTapTime == 0L || (now - firstTapTime) > 700) {
                        firstTapTime = now;
                    } else if ((now - firstTapTime) > 95) {
                        firstTapTime = 0L;
                        lastTapTriggerTime = now;
                        callback.onSensorEvent("DESK_TAP", spike);
                    }
                }
            }

            if (flipFaceDownEnabled) {
                if (z < -7.4f) {
                    if (faceDownCandidateStart == 0L) faceDownCandidateStart = now;
                    if (!isFaceDown && (now - faceDownCandidateStart) > 850) {
                        isFaceDown = true;
                        callback.onSensorEvent("FLIP_DOWN", z);
                    }
                } else {
                    faceDownCandidateStart = 0L;
                    if (isFaceDown && z > -4.8f) {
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
