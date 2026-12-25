import SwiftUI

/// Round image or initial badge for a person or account.
public struct VLAvatar: View {
    private let initial: String
    private let imageURL: URL?
    private let size: CGFloat

    public init(initial: String, imageURL: URL? = nil, size: CGFloat = 32) {
        self.initial = initial
        self.imageURL = imageURL
        self.size = size
    }

    public var body: some View {
        Group {
            if let imageURL {
                AsyncImage(url: imageURL) { image in image.resizable().scaledToFill() } placeholder: { Color.clear }
            } else {
                Text(String(initial.prefix(1)).uppercased())
                    .font(.system(size: size * 0.4, weight: .semibold))
                    .foregroundStyle(VLColor.white)
            }
        }
        .frame(width: size, height: size)
        .background(VLColor.surface2)
        .clipShape(Circle())
        .overlay { Circle().strokeBorder(VLColor.line, lineWidth: 1) }
    }
}
