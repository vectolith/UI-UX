import SwiftUI

public enum VLCardMaterial: String, CaseIterable, Identifiable {
    case solid
    case elevated
    case glass

    public var id: String { rawValue }
}

/// A content container with semantic surface treatments.
/// Glass uses the host platform's material and remains an optional visual treatment.
public struct VLCard<Content: View>: View {
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency
    private let material: VLCardMaterial
    private let content: () -> Content

    public init(
        material: VLCardMaterial = .solid,
        @ViewBuilder content: @escaping () -> Content
    ) {
        self.material = material
        self.content = content
    }

    public var body: some View {
        let shape = RoundedRectangle(cornerRadius: 14, style: .continuous)

        content()
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(16)
            .background {
                switch material {
                case .solid:
                    shape.fill(Color.primary.opacity(0.045))
                case .elevated:
                    shape.fill(Color.primary.opacity(0.075))
                case .glass:
                    if reduceTransparency {
                        shape.fill(Color.primary.opacity(0.08))
                    } else {
                        shape.fill(.ultraThinMaterial)
                    }
                }
            }
            .overlay {
                shape.strokeBorder(Color.primary.opacity(material == .glass ? 0.14 : 0.09), lineWidth: 1)
            }
            .clipShape(shape)
            .shadow(color: .black.opacity(material == .elevated ? 0.10 : 0.035), radius: material == .elevated ? 14 : 5, y: material == .elevated ? 6 : 2)
    }
}
