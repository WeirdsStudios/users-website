import Foundation

struct TodaySnapshot: Codable {
    struct Commitment: Codable {
        let label: String
        let date: String
    }

    let pendingTasks: Int
    let commitment: Commitment?
    let refreshedAt: String

    static let storageKey = "widget-today"
    static let appGroup = "group.mx.users.agencia"

    var date: Date? {
        try? Date.ISO8601FormatStyle(includingFractionalSeconds: true).parse(refreshedAt)
    }

    static func read() -> Self? {
        guard let data = UserDefaults(suiteName: appGroup)?.data(forKey: storageKey),
              let snapshot = try? JSONDecoder().decode(Self.self, from: data),
              let refreshed = snapshot.date,
              refreshed.addingTimeInterval(24 * 3600) > .now else { return nil }
        return snapshot
    }
}
