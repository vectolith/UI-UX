import SwiftUI

/// Small floating glass capsule confirming an action: leading icon plus one short line.
public struct VLToast: View {
    public enum Kind { case success, error, sent }
    private let text: String
    private let kind: Kind

    public init(_ text: String, kind: Kind = .success) {
        self.text = text
        self.kind = kind
    }

    private var symbol: String {
        switch kind {
        case .success: return "checkmark.circle"
        case .error: return "xmark.circle"
        case .sent: return "arrow.up"
        }
    }

    public var body: some View {
        HStack(spacing: 6) {
            Image(systemName: symbol).font(.system(size: 13, weight: .semibold))
            Text(text).font(.system(size: 12, weight: .semibold))
        }
        .foregroundStyle(kind == .error ? VLColor.danger : VLColor.white)
        .padding(.horizontal, 16)
        .padding(.vertical, 10)
        .background(.thinMaterial, in: Capsule())
        .overlay { Capsule().strokeBorder(VLColor.line, lineWidth: 1) }
        .accessibilityLabel(text)
    }
}
