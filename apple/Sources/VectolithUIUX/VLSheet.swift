import SwiftUI

/// Liquid Glass bottom sheet over a scrim, with a grabber and a title row.
public struct VLSheet<Content: View>: View {
    @Binding private var isPresented: Bool
    private let title: String
    private let content: Content

    public init(title: String, isPresented: Binding<Bool>, @ViewBuilder content: () -> Content) {
        self.title = title
        self._isPresented = isPresented
        self.content = content()
    }

    public var body: some View {
        if isPresented {
            ZStack(alignment: .bottom) {
                Color.black.opacity(VLOpacity.scrim).ignoresSafeArea()
                    .onTapGesture { isPresented = false }
                VLGlassSurface(.surface) {
                    VStack(spacing: 12) {
                        Capsule().fill(VLColor.mute).frame(width: 36, height: 4).padding(.top, 8)
                        HStack {
                            Text(title).font(.system(size: VLTypography.title, weight: .semibold)).foregroundStyle(VLColor.white)
                            Spacer()
                        }
                        content
                    }
                    .padding(.horizontal, 16)
                    .padding(.bottom, 24)
                }
            }
            .zIndex(Double(VLZ.sheet))
        }
    }
}
