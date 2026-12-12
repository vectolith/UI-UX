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
    let theme: VLTheme
    let reduceMotion: Bool

    private var foreground: Color {
        switch variant {
        case .primary: return theme.canvas
        case .secondary, .tertiary: return theme.textPrimary
        case .destructive: return theme.canvas
        }
    }

    @ViewBuilder
    private var background: some View {
        let shape = RoundedRectangle(cornerRadius: theme.cornerRadiusMedium, style: .continuous)
        switch variant {
        case .primary:
            shape.fill(theme.accent)
        case .secondary:
            shape.fill(theme.surfaceElevated)
        case .tertiary:
            shape.fill(Color.clear)
        case .destructive:
            shape.fill(theme.danger)
        }
    }

    private var borderColor: Color {
        switch variant {
        case .primary, .destructive, .tertiary: return .clear
        case .secondary: return theme.border
        }
    }

    private var shape: RoundedRectangle {
        RoundedRectangle(cornerRadius: theme.cornerRadiusMedium, style: .continuous)
    }

    func makeBody(configuration: Configuration) -> some View {
        configuration.label
            .font(.body.weight(.semibold))
            .foregroundStyle(foreground)
            .padding(.horizontal, 16)
            .padding(.vertical, 10)
            .background { background.opacity(configuration.isPressed ? 0.82 : 1) }
            .overlay { shape.strokeBorder(borderColor, lineWidth: 1) }
            .scaleEffect(configuration.isPressed && !reduceMotion ? 0.985 : 1)
            .animation(reduceMotion ? nil : .easeOut(duration: 0.12), value: configuration.isPressed)
            .contentShape(shape)
    }
}

/// A native button that keeps its label visible while work is in progress.
public struct VLButton<Label: View>: View {
    @Environment(\.vlTheme) private var theme
    @Environment(\.accessibilityReduceMotion) private var reduceMotion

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
                        .tint(variant == .primary || variant == .destructive ? theme.canvas : theme.accent)
                        .accessibilityLabel("In progress")
                }
            }
        }
        .buttonStyle(VLButtonStyle(variant: variant, theme: theme, reduceMotion: reduceMotion))
        .disabled(isDisabled || isLoading)
        .accessibilityValue(isLoading ? "In progress" : "")
    }
}
