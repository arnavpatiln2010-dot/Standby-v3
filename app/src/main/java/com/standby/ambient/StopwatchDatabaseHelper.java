package com.standby.ambient;

import android.content.ContentValues;
import android.content.Context;
import android.database.Cursor;
import android.database.sqlite.SQLiteDatabase;
import android.database.sqlite.SQLiteOpenHelper;

import org.json.JSONArray;
import org.json.JSONObject;

public class StopwatchDatabaseHelper extends SQLiteOpenHelper {

    private static final String DB_NAME = "standby_engine.db";
    private static final int DB_VERSION = 1;
    public static final String TABLE_HISTORY = "stopwatch_history";
    public static final String TABLE_STATE = "app_state";

    public StopwatchDatabaseHelper(Context context) {
        super(context, DB_NAME, null, DB_VERSION);
    }

    @Override
    public void onCreate(SQLiteDatabase db) {
        db.execSQL("CREATE TABLE " + TABLE_HISTORY + " (" +
                "id INTEGER PRIMARY KEY AUTOINCREMENT, session_date TEXT, " +
                "total_ms INTEGER, best_lap_ms INTEGER, slowest_lap_ms INTEGER, " +
                "avg_lap_ms INTEGER, laps_json TEXT)");
        db.execSQL("CREATE TABLE " + TABLE_STATE + " (state_key TEXT PRIMARY KEY, state_value TEXT)");
    }

    @Override
    public void onUpgrade(SQLiteDatabase db, int oldV, int newV) {
        db.execSQL("DROP TABLE IF EXISTS " + TABLE_HISTORY);
        db.execSQL("DROP TABLE IF EXISTS " + TABLE_STATE);
        onCreate(db);
    }

    public long insertSession(String date, long totalMs, long bestLap, long slowestLap, long avgLap, String lapsJson) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues cv = new ContentValues();
        cv.put("session_date", date);
        cv.put("total_ms", totalMs);
        cv.put("best_lap_ms", bestLap);
        cv.put("slowest_lap_ms", slowestLap);
        cv.put("avg_lap_ms", avgLap);
        cv.put("laps_json", lapsJson);
        return db.insert(TABLE_HISTORY, null, cv);
    }

    public String getAllHistoryJson() {
        JSONArray array = new JSONArray();
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.rawQuery("SELECT * FROM " + TABLE_HISTORY + " ORDER BY id DESC", null);
        try {
            while (c.moveToNext()) {
                JSONObject obj = new JSONObject();
                obj.put("id", c.getLong(c.getColumnIndexOrThrow("id")));
                obj.put("date", c.getString(c.getColumnIndexOrThrow("session_date")));
                obj.put("totalMs", c.getLong(c.getColumnIndexOrThrow("total_ms")));
                obj.put("bestLapMs", c.getLong(c.getColumnIndexOrThrow("best_lap_ms")));
                obj.put("slowestLapMs", c.getLong(c.getColumnIndexOrThrow("slowest_lap_ms")));
                obj.put("avgLapMs", c.getLong(c.getColumnIndexOrThrow("avg_lap_ms")));
                obj.put("laps", new JSONArray(c.getString(c.getColumnIndexOrThrow("laps_json"))));
                array.put(obj);
            }
        } catch (Exception e) {
            e.printStackTrace();
        } finally {
            c.close();
        }
        return array.toString();
    }

    public void deleteSession(long id) {
        SQLiteDatabase db = this.getWritableDatabase();
        db.delete(TABLE_HISTORY, "id = ?", new String[]{String.valueOf(id)});
    }

    public void saveState(String key, String value) {
        SQLiteDatabase db = this.getWritableDatabase();
        ContentValues cv = new ContentValues();
        cv.put("state_key", key);
        cv.put("state_value", value);
        db.insertWithOnConflict(TABLE_STATE, null, cv, SQLiteDatabase.CONFLICT_REPLACE);
    }

    public String loadState(String key, String defaultValue) {
        SQLiteDatabase db = this.getReadableDatabase();
        Cursor c = db.query(TABLE_STATE, new String[]{"state_value"}, "state_key = ?", new String[]{key}, null, null, null);
        try {
            if (c.moveToFirst()) return c.getString(0);
        } finally {
            c.close();
        }
        return defaultValue;
    }
                  }
