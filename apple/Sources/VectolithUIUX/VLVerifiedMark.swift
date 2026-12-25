import SwiftUI

/// Seal with a check marking a verified account or asset.
public struct VLVerifiedMark: View {
    private let size: CGFloat
    private let muted: Bool

    public init(size: CGFloat = 14, muted: Bool = false) {
        self.size = size
        self.muted = muted
    }

    public var body: some View {
        Image(systemName: "checkmark.seal.fill")
            .font(.system(size: size))
            .foregroundStyle(muted ? VLColor.mute : VLColor.white)
            .accessibilityLabel("Verified")
    }
}
