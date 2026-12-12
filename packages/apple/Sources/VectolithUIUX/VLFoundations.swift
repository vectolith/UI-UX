
import SwiftUI

/// Native checkbox control. The Toggle container preserves platform checkbox semantics.
public struct VLCheckbox<Label: View>: View {
    @Environment(\.vlTheme) private var theme
    @Binding private var isOn: Bool
    private let isMixed: Bool
    private let isEnabled: Bool
    private let label: () -> Label

    public init(
        isOn: Binding<Bool>,
        isMixed: Bool = false,
        isEnabled: Bool = true,
        @ViewBuilder label: @escaping () -> Label
    ) {
        self._isOn = isOn
        self.isMixed = isMixed
        self.isEnabled = isEnabled
        self.label = label
    }

    public var body: some View {
        Toggle(isOn: $isOn) {
            label()
        }
        .toggleStyle(VLCheckboxStyle(isMixed: isMixed, accent: theme.accent, muted: theme.textMuted))
        .disabled(!isEnabled)
    }
}

private struct VLCheckboxStyle: ToggleStyle {
    let isMixed: Bool
    let accent: Color
    let muted: Color

    func makeBody(configuration: Configuration) -> some View {
        Button {
            configuration.isOn.toggle()
        } label: {
            HStack(spacing: 9) {
                Image(systemName: isMixed ? "minus.square.fill" : (configuration.isOn ? "checkmark.square.fill" : "square"))
                    .imageScale(.large)
                    .foregroundStyle(configuration.isOn || isMixed ? accent : muted)
                configuration.label
            }
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .accessibilityValue(isMixed ? "Mixed" : (configuration.isOn ? "Checked" : "Unchecked"))
    }
}

/// Native determinate or indeterminate progress indicator.
public struct VLProgress: View {
    @Environment(\.vlTheme) private var theme

    private let value: Double?
    private let maximum: Double
    private let label: String

    public init(value: Double? = nil, maximum: Double = 100, label: String) {
        self.value = value.map { min(max($0, 0), maximum) }
        self.maximum = max(maximum, 0.0001)
        self.label = label
    }

    public var body: some View {
        if let value {
            ProgressView(label, value: value, total: maximum)
                .progressViewStyle(.linear)
                .tint(theme.accent)
                .accessibilityValue("\(Int((value / maximum) * 100)) percent")
        } else {
            ProgressView(label)
        }
    }
}

/// Compact, non-interactive semantic status label.
public struct VLBadge: View {
    public enum Tone {
        case neutral, info, success, warning, danger
    }

    @Environment(\.vlTheme) private var theme

    private let label: String
    private let tone: Tone
    private let systemImage: String?

    public init(_ label: String, tone: Tone = .neutral, systemImage: String? = nil) {
        self.label = label
        self.tone = tone
        self.systemImage = systemImage
    }

    private var tint: Color {
        switch tone {
        case .neutral: return theme.textMuted
        case .info: return theme.auroraMid
        case .success: return theme.success
        case .warning: return theme.warning
        case .danger: return theme.danger
        }
    }

    private var initialsView: some View {
        Text(initials)
            .font(.system(size: size * 0.34, weight: .semibold))
            .foregroundStyle(theme.textPrimary)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(theme.surfaceElevated)
    }

    public var body: some View {
        Group {
            if let systemImage {
                Label(label, systemImage: systemImage)
            } else {
                Text(label)
            }
        }
            .font(.caption.weight(.semibold))
            .labelStyle(.titleAndIcon)
            .padding(.horizontal, 9)
            .padding(.vertical, 4)
            .foregroundStyle(tint)
            .background(tint.opacity(0.13), in: Capsule())
    }
}

/// Avatar with deterministic initials fallback; image loading is delegated to the host.
public struct VLAvatar: View {
    @Environment(\.vlTheme) private var theme

    private let name: String
    private let image: Image?
    private let imageURL: URL?
    private let size: CGFloat

    public init(name: String, image: Image? = nil, imageURL: URL? = nil, size: CGFloat = 40) {
        self.name = name
        self.image = image
        self.imageURL = imageURL
        self.size = max(size, 1)
    }

    private var initials: String {
        let parts = name.split(whereSeparator: \.isWhitespace)
        let letters = parts.prefix(2).compactMap(\.first)
        return letters.isEmpty ? "?" : String(letters).uppercased()
    }

    private var initialsView: some View {
        Text(initials)
            .font(.system(size: size * 0.34, weight: .semibold))
            .foregroundStyle(theme.textPrimary)
            .frame(maxWidth: .infinity, maxHeight: .infinity)
            .background(theme.surfaceElevated)
    }

    public var body: some View {
        Group {
            if let image {
                image.resizable().scaledToFill()
            } else if let imageURL {
                AsyncImage(url: imageURL) { phase in
                    if let loaded = phase.image {
                        loaded.resizable().scaledToFill()
                    } else {
                        initialsView
                    }
                }
            } else {
                initialsView
            }
        }
        .frame(width: size, height: size)
        .clipShape(Circle())
        .overlay { Circle().strokeBorder(theme.border, lineWidth: 1) }
        .accessibilityLabel(name)
    }
}

/// Semantic divider. Decorative separators are hidden from accessibility.
public struct VLSeparator: View {
    private let vertical: Bool
    private let decorative: Bool

    public init(vertical: Bool = false, decorative: Bool = true) {
        self.vertical = vertical
        self.decorative = decorative
    }

    public var body: some View {
        // Divider is the platform separator: it draws the hairline the current OS
        // uses and takes its orientation from the enclosing stack.
        Divider()
            .frame(maxWidth: vertical ? nil : .infinity, maxHeight: vertical ? .infinity : nil)
            .accessibilityHidden(decorative)
    }
}

/// Persistent contextual message. Severity is also communicated in text by the caller.
public struct VLAlert<Content: View>: View {
    public enum Severity {
        case info, success, warning, error
    }

    @Environment(\.vlTheme) private var theme

    private let severity: Severity
    private let title: String
    private let content: () -> Content

    public init(
        title: String,
        severity: Severity = .info,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.title = title
        self.severity = severity
        self.content = content
    }

    private var tint: Color {
        switch severity {
        case .info: return theme.auroraMid
        case .success: return theme.success
        case .warning: return theme.warning
        case .error: return theme.danger
        }
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title).font(.headline)
            content().font(.subheadline)
        }
        .frame(maxWidth: .infinity, alignment: .leading)
        .padding(12)
        .background(tint.opacity(0.10), in: RoundedRectangle(cornerRadius: theme.cornerRadiusMedium, style: .continuous))
        .overlay(alignment: .leading) {
            Rectangle()
                .fill(tint)
                .frame(width: 3)
        }
        .accessibilityElement(children: .combine)
    }
}
