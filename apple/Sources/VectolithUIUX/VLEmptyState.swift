import SwiftUI

/// Empty list state: a reason icon, one muted line and one glass button that carries its own icon.
public struct VLEmptyState: View {
    public enum Reason { case noResults, noHoldings, noActivity, allClear }
    public enum Action { case explore, create }
    private let reason: Reason
    private let message: String
    private let action: Action?
    private let actionTitle: String
    private let onAction: (() -> Void)?

    public init(reason: Reason, message: String, action: Action? = nil, actionTitle: String = "Explore", onAction: (() -> Void)? = nil) {
        self.reason = reason
        self.message = message
        self.action = action
        self.actionTitle = actionTitle
        self.onAction = onAction
    }

    private var symbol: String {
        switch reason {
        case .noResults: return "magnifyingglass"
        case .noHoldings: return "wallet.pass"
        case .noActivity: return "clock"
        case .allClear: return "tray"
        }
    }

    private var actionSymbol: String { action == .create ? "plus" : "safari" }

    public var body: some View {
        VStack(spacing: 12) {
            Image(systemName: symbol)
                .font(.system(size: 24, weight: .regular))
                .foregroundStyle(VLColor.mute)
            Text(message).font(.system(size: 12)).foregroundStyle(VLColor.mute)
            if let action, let onAction {
                Button(action: onAction) {
                    HStack(spacing: 6) {
                        Image(systemName: actionSymbol).font(.system(size: 12, weight: .semibold))
                        Text(actionTitle).font(.system(size: 13, weight: .semibold))
                    }
                    .foregroundStyle(VLColor.white)
                    .padding(.horizontal, 18)
                    .padding(.vertical, 10)
                    .background(.thinMaterial, in: Capsule())
                    .overlay { Capsule().strokeBorder(VLColor.line, lineWidth: 1) }
                }
                .buttonStyle(.plain)
            }
        }
        .frame(maxWidth: .infinity)
        .padding(.vertical, 24)
    }
}
