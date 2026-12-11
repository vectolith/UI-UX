import SwiftUI

public enum VLButtonVariant: String, CaseIterable, Identifiable {
    case primary
    case secondary
    case tertiary
    case destructive

    public var id: String { rawValue }
}

private struct VLButtonStyle: ButtonStyle {
    let variant: VLButtonVariant
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

    func makeBody(configuration: Configuration) -> some View {
        let foreground: Color = {
            switch variant {
            case .primary, .destructive: return .white
            case .secondary, .tertiary: return .primary
            }
        }()
        let background: Color = {
            switch variant {
            case .primary: return Color.accentColor
            case .secondary: return Color.primary.opacity(0.08)
            case .tertiary: return .clear
            case .destructive: return .red
            }
        }()
        let border: Color = variant == .tertiary ? .clear : Color.primary.opacity(0.12)

        configuration.label
            .font(.body.weight(.semibold))
            .foregroundStyle(foreground)
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .background(background.opacity(configuration.isPressed ? 0.82 : 1), in: RoundedRectangle(cornerRadius: 10, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: 10, style: .continuous)
                    .strokeBorder(border, lineWidth: 1)
            }
            .scaleEffect(configuration.isPressed && !reduceMotion ? 0.985 : 1)
            .animation(reduceMotion ? nil : .easeOut(duration: 0.12), value: configuration.isPressed)
            .contentShape(RoundedRectangle(cornerRadius: 10, style: .continuous))
    }
}

/// A native button that keeps its label visible while work is in progress.
public struct VLButton<Label: View>: View {
    private let variant: VLButtonVariant
    private let isLoading: Bool
    private let isDisabled: Bool
    private let action: () -> Void
    private let label: () -> Label

    public init(
        variant: VLButtonVariant = .primary,
        isLoading: Bool = false,
        isDisabled: Bool = false,
        action: @escaping () -> Void,
        @ViewBuilder label: @escaping () -> Label
    ) {
        self.variant = variant
        self.isLoading = isLoading
        self.isDisabled = isDisabled
        self.action = action
        self.label = label
    }

    public var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                label()
                if isLoading {
                    ProgressView()
                        .controlSize(.small)
                        .tint(variant == .primary || variant == .destructive ? .white : .primary)
                        .accessibilityLabel("In progress")
                }
            }
        }
        .buttonStyle(VLButtonStyle(variant: variant))
        .disabled(isDisabled || isLoading)
    }
}
