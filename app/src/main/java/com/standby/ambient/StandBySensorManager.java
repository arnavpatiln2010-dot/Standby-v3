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

    private float waveSensitivity = 1.0f; // 0.5..1.5
    private float tapSensitivity = 1.0f;  // 0.5..1.5
    private boolean debugStream = false;
    private long lastDebugEmitTime = 0L;
    private float lastLuxPct = 75f;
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

    public StandBySensorManager(Context ctx, SensorCallback callback) {
        this.callback = callback;
        this.sensorManager = (SensorManager) ctx.getSystemService(Context.SENSOR_SERVICE);
        this.proximitySensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_PROXIMITY) : null;
        this.lightSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_LIGHT) : null;
        this.accelSensor = sensorManager != null ? sensorManager.getDefaultSensor(Sensor.TYPE_ACCELEROMETER) : null;
    }

    public void configure(boolean airWave, boolean deskTap, boolean unusedParallax, boolean flipFaceDown) {
        this.airWaveEnabled = airWave;
        this.deskTapEnabled = deskTap;
        this.flipFaceDownEnabled = flipFaceDown;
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
        this.waveSensitivity = clamp(waveSens, 0.5f, 1.5f);
        this.tapSensitivity = clamp(tapSens, 0.5f, 1.5f);
        boolean restartNeeded = (this.debugStream != debug);
        this.debugStream = debug;
        if (restartNeeded) {
            stop();
            start();
        }
    }

    public void start() {
        if (sensorManager == null) return;
        if (airWaveEnabled || debugStream) {
            if (proximitySensor != null) {
                sensorManager.registerListener(this, proximitySensor, SensorManager.SENSOR_DELAY_UI);
            } else if (lightSensor != null) {
                sensorManager.registerListener(this, lightSensor, SensorManager.SENSOR_DELAY_UI);
            }
        }
        if ((airWaveEnabled || deskTapEnabled || flipFaceDownEnabled || debugStream) && accelSensor != null) {
            sensorManager.registerListener(this, accelSensor, SensorManager.SENSOR_DELAY_GAME);
        }
    }

    public void stop() {
        if (sensorManager != null) sensorManager.unregisterListener(this);
    }

    private void processWaveRelease(long now, long durMs, float value) {
        if (now - lastTabletMoveTime < 1200L || now - lastWaveTriggerTime < 900L) {
            firstWaveTime = 0L;
            return;
        }
        if (durMs >= 70L && durMs <= 460L) {
            if (firstWaveTime == 0L || (now - firstWaveTime) > 1300L) {
                firstWaveTime = now;
            } else if ((now - firstWaveTime) >= 140L) {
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
            lastLuxPct = isNear ? 8f : 92f;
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
                baselineLux = Math.max(lux, 8f);
                lastLuxPct = 85f;
                return;
            }
            lastLuxPct = clamp((lux / Math.max(8f, baselineLux)) * 100f, 0f, 100f);

            if (airWaveEnabled) {
                float dropRatio = clamp(0.28f * waveSensitivity, 0.14f, 0.52f);
                if (!inShadow) {
                    if (baselineLux >= 12f && lux < baselineLux * dropRatio && (now - lastTabletMoveTime) > 1000L) {
                        inShadow = true;
                        shadowStartTime = now;
                    } else {
                        baselineLux = 0.90f * baselineLux + 0.10f * Math.max(lux, 8f);
                    }
                } else {
                    long dur = now - shadowStartTime;
                    if (dur > 1600L) {
                        inShadow = false;
                        firstWaveTime = 0L;
                        baselineLux = Math.max(lux, 8f);
                        return;
                    }
                    if (lux > baselineLux * 0.72f) {
                        inShadow = false;
                        processWaveRelease(now, dur, lux);
                    }
                }
            } else {
                baselineLux = 0.90f * baselineLux + 0.10f * Math.max(lux, 8f);
            }
        } else if (type == Sensor.TYPE_ACCELEROMETER) {
            float x = event.values[0], y = event.values[1], z = event.values[2];
            float mag = (float) Math.sqrt(x * x + y * y + z * z);

            if (accelWarmup < 10) {
                slowMag = 0.85f * slowMag + 0.15f * mag;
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

            float tapThresh = clamp(0.28f / tapSensitivity, 0.14f, 0.62f);
            if (deskTapEnabled && (now - lastTabletMoveTime) > 450L && (now - lastTapTriggerTime) > 1000L) {
                if (delta >= tapThresh && delta <= 2.6f) {
                    if (firstTapTime == 0L || (now - firstTapTime) > 650L) {
                        firstTapTime = now;
                    } else if ((now - firstTapTime) >= 120L) {
                        firstTapTime = 0L;
                        lastTapTriggerTime = now;
                        callback.onSensorEvent("DESK_TAP", delta);
                    }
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

            if (debugStream && (now - lastDebugEmitTime) >= 110L) {
                lastDebugEmitTime = now;
                int lightVal = Math.round(clamp(lastLuxPct, 0f, 100f));
                // Scale tap bar so 50% = exact trigger threshold
                int tapVal = Math.round(clamp((peakTapDelta / tapThresh) * 50f, 0f, 100f));
                peakTapDelta = 0f;
                callback.onSensorEvent("SENSOR_DEBUG", lightVal * 1000f + tapVal);
            }
        }
    }

    @Override
    public void onAccuracyChanged(Sensor sensor, int accuracy) {}
}
