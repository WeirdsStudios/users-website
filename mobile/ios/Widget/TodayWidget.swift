import SwiftUI
import WidgetKit

struct TodayEntry: TimelineEntry {
    let date: Date
    let snapshot: TodaySnapshot?
}

struct TodayTimeline: TimelineProvider {
    func placeholder(in context: Context) -> TodayEntry { TodayEntry(date: .now, snapshot: nil) }

    func getSnapshot(in context: Context, completion: @escaping (TodayEntry) -> Void) {
        completion(TodayEntry(date: .now, snapshot: TodaySnapshot.read()))
    }

    func getTimeline(in context: Context, completion: @escaping (Timeline<TodayEntry>) -> Void) {
        let snapshot = TodaySnapshot.read()
        let current = TodayEntry(date: .now, snapshot: snapshot)
        var entries = [current]
        if let refreshed = snapshot?.date {
            entries.append(TodayEntry(date: refreshed.addingTimeInterval(24 * 3600), snapshot: nil))
        }
        completion(Timeline(entries: entries, policy: .never))
    }
}

@main
struct TodayWidget: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "UsersToday", provider: TodayTimeline()) { entry in
            VStack(alignment: .leading, spacing: 5) {
                Label("USERS · Hoy", systemImage: "calendar").font(.caption.bold()).foregroundStyle(Color(red: 0.60, green: 0.97, blue: 0.49))
                if let snapshot = entry.snapshot {
                    Text("\(snapshot.pendingTasks)").font(.title.bold()).contentTransition(.numericText())
                    Text(snapshot.pendingTasks == 1 ? "Tarea pendiente" : "Tareas pendientes").font(.caption)
                    if let next = snapshot.commitment {
                        Text("\(next.label) · \(next.date)").font(.caption2).lineLimit(2)
                    } else {
                        Text("Sin compromisos próximos").font(.caption2)
                    }
                } else {
                    Text("Abrir agenda").font(.headline)
                    Text("Actualiza al entrar a USERS").font(.caption2)
                }
            }
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            .foregroundStyle(.white)
            .containerBackground(Color(red: 0.07, green: 0.12, blue: 0.08), for: .widget)
            .widgetURL(URL(string: "users-agencia://hoy"))
        }
        .configurationDisplayName("Hoy en USERS")
        .description("Consulta tus tareas pendientes y el siguiente compromiso.")
        .supportedFamilies([.systemSmall, .systemMedium])
    }
}
