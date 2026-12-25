import SwiftUI

/// Liquid Glass surface: translucent fill, blurred backdrop, hairline edge, a single soft top highlight.
public struct VLGlassSurface<Content: View>: View {
    private let style: Style
    private let content: Content

    public enum Style { case surface, bar, pill }

    public init(_ style: Style = .surface, @ViewBuilder content: () -> Content) {
        self.style = style
        self.content = content()
    }

    public var body: some View {
        content
            .background(.thinMaterial)
            .background(
                LinearGradient(
                    colors: [Color.white.opacity(0.07), Color.white.opacity(0.03)],
                    startPoint: .top, endPoint: .bottom
                )
            )
            .overlay(alignment: .top) { Color.white.opacity(0.14).frame(height: 1) }
            .overlay { shape.strokeBorder(Color.white.opacity(0.12), lineWidth: 1) }
            .clipShape(shape)
            .shadow(color: Color.black.opacity(0.30), radius: 9, y: 6)
    }

    private var shape: AnyShape {
        switch style {
        case .surface: return AnyShape(RoundedRectangle(cornerRadius: VLRadius.card, style: .continuous))
        case .bar: return AnyShape(Capsule())
        case .pill: return AnyShape(Capsule())
        }
    }
}

struct AnyShape: Shape {
    private let pathFor: (CGRect) -> Path
    init<S: Shape>(_ shape: S) { pathFor = { shape.path(in: $0) } }
    func path(in rect: CGRect) -> Path { pathFor(rect) }
}
