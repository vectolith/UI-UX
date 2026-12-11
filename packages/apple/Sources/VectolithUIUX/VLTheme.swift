import SwiftUI

/// Semantic theme values for the native Apple adapter.
public struct VLTheme {
    public var accent: Color
    public var cornerRadius: CGFloat
    public var contentSpacing: CGFloat

    public init(
        accent: Color = Color(red: 0.30, green: 0.49, blue: 1.0),
        cornerRadius: CGFloat = 12,
        contentSpacing: CGFloat = 12
    ) {
        self.accent = accent
        self.cornerRadius = cornerRadius
        self.contentSpacing = contentSpacing
    }
}
