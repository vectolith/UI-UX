import SwiftUI

public enum VLCardDensity: String, CaseIterable, Identifiable {
    case comfortable
    case compact

    public var id: String { rawValue }

    var padding: CGFloat { self == .compact ? 12 : 16 }
    var spacing: CGFloat { self == .compact ? 8 : 12 }
}

public enum VLCardMaterial: String, CaseIterable, Identifiable {
    case solid
    case elevated
    case glass

    public var id: String { rawValue }
}

/// A content container with semantic surface treatments.
///
/// Glass uses Apple's own glass effect where the platform provides it (iOS 26 and
/// later) and the system material everywhere else. Either way it degrades to an
/// opaque surface when the host asks for reduced transparency or increased
/// contrast, so the card never depends on translucency for legibility.
public struct VLCard<Content: View>: View {
    @Environment(\.vlTheme) private var theme
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency
    @Environment(\.accessibilityContrast) private var contrast

    private let material: VLCardMaterial
    private let density: VLCardDensity
    private let content: () -> Content

    public init(
        material: VLCardMaterial = .solid,
        density: VLCardDensity = .comfortable,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.material = material
        self.density = density
        self.content = content
    }

    private var shape: RoundedRectangle {
        RoundedRectangle(cornerRadius: theme.cornerRadius, style: .continuous)
    }

    private var wantsOpaqueSurface: Bool {
        reduceTransparency || contrast == .increased
    }

    @ViewBuilder
    private var backdrop: some View {
        switch material {
        case .solid:
            shape.fill(theme.surface)
        case .elevated:
            shape.fill(theme.surfaceElevated)
        case .glass:
            if wantsOpaqueSurface {
                shape.fill(theme.surfaceElevated)
            } else {
                glassBackdrop
            }
        }
    }

    @ViewBuilder
    private var glassBackdrop: some View {
        if #available(iOS 26.0, macOS 26.0, visionOS 26.0, *) {
            shape
                .fill(theme.glassSurface)
                .glassEffect(.regular.tint(theme.accent.opacity(0.10)), in: shape)
        } else {
            shape.fill(.ultraThinMaterial)
        }
    }

    private var strokeColor: Color {
        material == .glass ? theme.glassBorder : theme.border
    }

    public var body: some View {
        content()
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(density.padding)
            .background { backdrop }
            .overlay { shape.strokeBorder(strokeColor, lineWidth: 1) }
            .clipShape(shape)
            .shadow(
                color: material == .glass ? theme.glassShadow : theme.glassShadow.opacity(material == .elevated ? 0.18 : 0.08),
                radius: material == .glass ? theme.glassBlur : (material == .elevated ? 14 : 5),
                y: material == .elevated ? 6 : 2
            )
    }
}
