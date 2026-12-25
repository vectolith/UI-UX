import SwiftUI

/// Content card on the black canvas: hairline border, or the Liquid Glass surface.
public struct VLCard<Content: View>: View {
    private let glass: Bool
    private let content: Content

    public init(glass: Bool = false, @ViewBuilder content: () -> Content) {
        self.glass = glass
        self.content = content()
    }

    public var body: some View {
        if glass {
            VLGlassSurface(.surface) { content.padding(16) }
        } else {
            content
                .padding(16)
                .background(VLColor.surface)
                .clipShape(RoundedRectangle(cornerRadius: VLRadius.card, style: .continuous))
                .overlay {
                    RoundedRectangle(cornerRadius: VLRadius.card, style: .continuous)
                        .strokeBorder(VLColor.line, lineWidth: 1)
                }
        }
    }
}
