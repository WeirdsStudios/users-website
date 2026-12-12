package mx.users.agencia;

import android.app.PendingIntent;
import android.appwidget.AppWidgetManager;
import android.appwidget.AppWidgetProvider;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.widget.RemoteViews;
import java.time.Duration;
import java.time.Instant;
import org.json.JSONObject;

public final class TodayWidget extends AppWidgetProvider {
    private static final String KEY = "snapshot";

    static void save(Context context, String value) {
        if (value != null && parse(value) == null) return;
        android.content.SharedPreferences.Editor prefs = context.getSharedPreferences("today", Context.MODE_PRIVATE).edit();
        if (value == null) prefs.remove(KEY);
        else prefs.putString(KEY, value);
        prefs.apply();
        AppWidgetManager manager = AppWidgetManager.getInstance(context);
        render(context, manager, manager.getAppWidgetIds(new ComponentName(context, TodayWidget.class)));
    }

    private static JSONObject parse(String value) {
        if (value == null) return null;
        try {
            JSONObject snapshot = new JSONObject(value);
            Instant refreshed = Instant.parse(snapshot.getString("refreshedAt"));
            if (refreshed.plus(Duration.ofDays(1)).isBefore(Instant.now()) || snapshot.getInt("pendingTasks") < 0) return null;
            return snapshot;
        } catch (Exception invalid) { return null; }
    }

    @Override public void onUpdate(Context context, AppWidgetManager manager, int[] ids) {
        render(context, manager, ids);
    }

    private static void render(Context context, AppWidgetManager manager, int[] ids) {
        RemoteViews views = new RemoteViews(context.getPackageName(), R.layout.today_widget);
        JSONObject snapshot = parse(context.getSharedPreferences("today", Context.MODE_PRIVATE).getString(KEY, null));
        if (snapshot != null) {
            int count = snapshot.optInt("pendingTasks");
            JSONObject next = snapshot.optJSONObject("commitment");
            views.setTextViewText(R.id.widget_tasks, count + (count == 1 ? " tarea pendiente" : " tareas pendientes"));
            views.setTextViewText(R.id.widget_commitment, next == null ? "Sin compromisos próximos" :
                next.optString("label") + " · " + next.optString("date"));
        } else {
            views.setTextViewText(R.id.widget_tasks, "Abrir agenda");
            views.setTextViewText(R.id.widget_commitment, "Actualiza al entrar a USERS");
        }
        Intent intent = new Intent(context, MainActivity.class).putExtra("agenda", true);
        views.setOnClickPendingIntent(R.id.widget_root, PendingIntent.getActivity(context, 1, intent,
            PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT));
        manager.updateAppWidget(ids, views);
    }
}
