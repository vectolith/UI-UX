import SwiftUI

/// Pill button on the Liquid Glass surface.
public struct VLButton: View {
    public enum Variant { case primary, secondary, ghost }

    private let title: String
    private let variant: Variant
    private let action: () -> Void
    @Environment(\.isEnabled) private var isEnabled

    public init(_ title: String, variant: Variant = .primary, action: @escaping () -> Void) {
        self.title = title
        self.variant = variant
        self.action = action
    }

    public var body: some View {
        Button(action: action) {
            Text(title)
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(variant == .ghost ? VLColor.mute : VLColor.white)
                .padding(.horizontal, 18)
                .frame(minHeight: 42)
                .background {
                    switch variant {
                    case .primary, .secondary:
                        VLGlassSurface(.pill) { Color.clear }
                    case .ghost:
                        Color.clear
                    }
                }
        }
        .buttonStyle(.plain)
        .opacity(isEnabled ? 1 : 0.45)
    }
}
