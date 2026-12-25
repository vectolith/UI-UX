import SwiftUI

/// Square artwork tile with rounded edges and a hairline border.
public struct VLImageTile: View {
    private let url: URL?

    public init(url: URL?) {
        self.url = url
    }

    public var body: some View {
        Color.clear
            .aspectRatio(1, contentMode: .fit)
            .overlay {
                if let url {
                    AsyncImage(url: url) { image in image.resizable().scaledToFill() } placeholder: { Color.clear }
                }
            }
            .background(VLColor.surface2)
            .clipShape(RoundedRectangle(cornerRadius: VLRadius.large, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: VLRadius.large, style: .continuous)
                    .strokeBorder(VLColor.line, lineWidth: VLStroke.hairline)
            }
            .clipped()
    }
}
