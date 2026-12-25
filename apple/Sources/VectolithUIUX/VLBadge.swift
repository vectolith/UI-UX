import SwiftUI

/// Small count or status pill over a dark edge.
public struct VLBadge: View {
    private let text: String
    private let danger: Bool

    public init(_ text: String, danger: Bool = false) {
        self.text = text
        self.danger = danger
    }

    public var body: some View {
        Text(text)
            .font(.system(size: 10, weight: .semibold))
            .foregroundStyle(danger ? VLColor.danger : VLColor.white)
            .padding(.horizontal, 6).padding(.vertical, 2)
            .background(VLColor.surface2)
            .clipShape(Capsule())
            .overlay { Capsule().strokeBorder(VLColor.line, lineWidth: 1) }
    }
}
