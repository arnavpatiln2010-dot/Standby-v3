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
    private boolean parallaxEnabled = false;
    private boolean flipFaceDownEnabled = false;
    private boolean isRegistered = false;

    private float waveSensitivity = 0.75f;
    private float tapSensitivity = 0.75f;
    private boolean debugStream = false;
    private long lastDebugEmitTime = 0L;
    private float lastLux = 100f;
    private float peakTapDelta = 0f;

    private boolean wasNear = false;
    private long nearStartTime = 0L;

    private float baselineLux = -1f;
    private boolean inShadow = false;
    private long shadowStartTime = 0L;

    private long firstWaveTime = 0L;
    private long lastWaveTriggerTime = 0L;

    private float slowMag = 9.81f;
    private int accelWarmup = 0;
    private long firstTapTime = 0L;
    private long lastTapTriggerTime = 0L;
    private long lastTabletMoveTime = 0L;

    private boolean isFaceDown = false;
    private long faceDownCandidateStart = 0L;

    private float smoothTiltX = 0f;
    private float smoothTiltY = 0f;
    private long lastParallaxEmitTime = 0L;
    private float lastSentX = 99f;
    private float lastSentY = 99f;

    public StandBySensorManager(Context ctx, SensorCallback callback) {
        this.callback = callback;
        this.sensorManager = (SensorManager) ctx.getSystemService(Context.SENSOR_SERVICE);
        this.proximitySensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY) : null;
        this.lightSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT) : null;
        this.accelSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER) : null;
    }

    public void configure(boolean airWave, boolean deskTap, boolean parallax, boolean flipFaceDown) {
        boolean changed = (this.airWaveEnabled != airWave)
                || (this.deskTapEnabled != deskTap)
                || (this.parallaxEnabled != parallax)
                || (this.flipFaceDownEnabled != flipFaceDown);
        this.airWaveEnabled = airWave;
        this.deskTapEnabled = deskTap;
        this.parallaxEnabled = parallax;
        this.flipFaceDownEnabled = flipFaceDown;

        if (!changed && isRegistered) return;

        this.baselineLux = -1f;
        this.inShadow = false;
        this.wasNear = false;
        this.firstWaveTime = 0L;
        this.firstTapTime = 0L;
        this.accelWarmup = 0;

        stop();
        start();
    }

    public void setSensorTuning(float waveSens, float tapSens, boolean debug) {
        this.waveSensitivity = clamp(waveSens, 0.2f, 1.5f);
        this.tapSensitivity = clamp(tapSens, 0.2f, 1.5f);
        if (this.debugStream != debug) {
            this.debugStream = debug;
            stop();
            start();
        }
    }

    public void start() {
        if (sensorManager == null || isRegistered) return;
        boolean needLight = airWaveEnabled || debugStream;
        boolean needAccel = airWaveEnabled || deskTapEnabled || parallaxEnabled || flipFaceDownEnabled || debugStream;
        if (needLight) {
            if (proximitySensor != null) {
                sensorManager.registerListener(this, proximitySensor, SensorManager.SENSOR_DELAY_UI);
            } else if (lightSensor != null) {
                sensorManager.registerListener(this, lightSensor, SensorManager.SENSOR_DELAY_UI);
            }
        }
        if (needAccel && accelSensor != null) {
            sensorManager.registerListener(this, accelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
        isRegistered = needLight || needAccel;
    }

    public void stop() {
        if (sensorManager != null) sensorManager.unregisterListener(this);
        isRegistered = false;
    }

    private void processWaveRelease(long now, long durMs, float value) {
        if (now - lastTabletMoveTime < 1000L || now - lastWaveTriggerTime < 1200L) {
            firstWaveTime = 0L;
            return;
        }
        if (durMs >= 80L && durMs <= 480L) {
            if (firstWaveTime == 0L || (now - firstWaveTime) > 1200L) {
                firstWaveTime = now;
            } else if ((now - firstWaveTime) >= 160L) {
                firstWaveTime = 0L;
                lastWaveTriggerTime = now;
                callback.onSensorEvent("AIR_DOUBLE_WAVE", value);
            }
        } else if (durMs >= 650L && durMs <= 1450L) {
            firstWaveTime = 0L;
            lastWaveTriggerTime = now;
            callback.onSensorEvent("AIR_HOLD_BACK", durMs);
        } else {
            firstWaveTime = 0L;
        }
    }

    private static float clamp(float v, float min, float max) {
        return Math.max(min, Math.min(max, v));
    }

    @Override
    public void onSensorChanged(SensorEvent event) {
        if (event == null || callback == null) return;
        long now = System.currentTimeMillis();
        int type = event.sensor.getType();

        if (type == Sensor.TYPE_PROXIMITY && (airWaveEnabled || debugStream)) {
            float dist = event.values[0];
            float maxR = event.sensor.getMaximumRange();
            boolean isNear = dist < maxR && dist < 5.0f;
            lastLux = isNear ? 8f : 100f;
            if (airWaveEnabled) {
                if (isNear && !wasNear) {
                    wasNear = true;
                    nearStartTime = now;
                } else if (!isNear && wasNear) {
                    wasNear = false;
                    processWaveRelease(now, now - nearStartTime, dist);
                } else if (wasNear && (now - nearStartTime) > 1600L) {
                    wasNear = false;
                    firstWaveTime = 0L;
                }
            }
        } else if (type == Sensor.TYPE_LIGHT && (airWaveEnabled || debugStream) && proximitySensor == null) {
            float lux = event.values[0];
            if (baselineLux < 0f) {
                baselineLux = Math.max(lux, 6f);
                return;
            }
            lastLux = baselineLux > 1f ? clamp((lux / baselineLux) * 100f, 0f, 100f) : 100f;

            // Proper hysteresis: enter shadow at enterRatio, exit only after rising +18% above enterRatio
            float enterRatio = clamp(0.28f + (0.28f * waveSensitivity), 0.22f, 0.68f);
            float exitRatio = Math.min(0.84f, enterRatio + 0.18f);

            if (!inShadow) {
                if (airWaveEnabled && baselineLux >= 6f && lux < baselineLux * enterRatio && (now - lastTabletMoveTime) > 1000L) {
                    inShadow = true;
                    shadowStartTime = now;
                } else {
                    baselineLux = 0.92f * baselineLux + 0.08f * Math.max(lux, 6f);
                }
            } else {
                long dur = now - shadowStartTime;
                if (dur > 1600L) {
                    inShadow = false;
                    firstWaveTime = 0L;
                    baselineLux = Math.max(lux, 6f);
                    return;
                }
                if (lux > baselineLux * exitRatio) {
                    inShadow = false;
                    processWaveRelease(now, dur, lux);
                }
            }
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            float x = event.values[0], y = event.values[1], z = event.values[2];
            float mag = (float) Math.sqrt(x * x + y * y + z * z);

            if (accelWarmup < 14) {
                slowMag = 0.85f * slowMag + 0.15f * mag;
                smoothTiltX = clamp(x / 9.81f, -1f, 1f);
                smoothTiltY = clamp(y / 9.81f, -1f, 1f);
                accelWarmup++;
                return;
            }

            slowMag = 0.94f * slowMag + 0.06f * mag;
            float delta = Math.abs(mag - slowMag);
            if (delta > peakTapDelta) peakTapDelta = delta;

            if (delta > 2.8f) {
                lastTabletMoveTime = now;
                firstTapTime = 0L;
            }

            float tapThresh = clamp(0.55f / tapSensitivity, 0.32f, 1.80f);
            if (deskTapEnabled && (now - lastTabletMoveTime) > 550L && (now - lastTapTriggerTime) > 1200L) {
                if (delta >= tapThresh && delta <= 2.6f) {
                    if (firstTapTime == 0L || (now - firstTapTime) > 600L) {
                        firstTapTime = now;
                    } else if ((now - firstTapTime) >= 140L) {
                        firstTapTime = 0L;
                        lastTapTriggerTime = now;
                        callback.onSensorEvent("DESK_TAP", delta);
                    }
                }
            }

            if (parallaxEnabled && (now - lastParallaxEmitTime) >= 60L) {
                float nx = clamp(x / 9.81f, -1f, 1f);
                float ny = clamp(y / 9.81f, -1f, 1f);
                smoothTiltX = 0.82f * smoothTiltX + 0.18f * nx;
                smoothTiltY = 0.82f * smoothTiltY + 0.18f * ny;
                if (Math.abs(smoothTiltX - lastSentX) > 0.015f || Math.abs(smoothTiltY - lastSentY) > 0.015f) {
                    lastSentX = smoothTiltX;
                    lastSentY = smoothTiltY;
                    lastParallaxEmitTime = now;
                    int px = Math.round((smoothTiltX + 1f) * 500f);
                    int py = Math.round((smoothTiltY + 1f) * 500f);
                    callback.onSensorEvent("PARALLAX_XY", px * 10000f + py);
                }
            }

            if (flipFaceDownEnabled) {
                if (z < -7.4f) {
                    if (faceDownCandidateStart == 0L) faceDownCandidateStart = now;
                    if (!isFaceDown && (now - faceDownCandidateStart) > 850L) {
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

            if (debugStream && (now - lastDebugEmitTime) >= 120L) {
                lastDebugEmitTime = now;
                int lightVal = Math.round(clamp(lastLux, 0f, 100f));
                int tapVal = Math.round(clamp((peakTapDelta / 1.2f) * 100f, 0f, 100f));
                peakTapDelta = 0f;
                callback.onSensorEvent("SENSOR_DEBUG", lightVal * 1000f + tapVal);
            }
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {}
}
