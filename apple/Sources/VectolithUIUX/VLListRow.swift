import SwiftUI

/// Row for a token, collection or setting: leading icon, name, subtitle and trailing value.
public struct VLListRow<Leading: View, Trailing: View>: View {
    private let title: String
    private let subtitle: String?
    private let leading: Leading
    private let trailing: Trailing

    public init(
        title: String,
        subtitle: String? = nil,
        @ViewBuilder leading: () -> Leading,
        @ViewBuilder trailing: () -> Trailing
    ) {
        self.title = title
        self.subtitle = subtitle
        self.leading = leading()
        self.trailing = trailing()
    }

    public var body: some View {
        HStack(spacing: 12) {
            leading
            VStack(alignment: .leading, spacing: 2) {
                Text(title).font(.system(size: VLTypography.body, weight: .semibold)).foregroundStyle(VLColor.white)
                if let subtitle {
                    Text(subtitle).font(.system(size: VLTypography.caption)).foregroundStyle(VLColor.mute)
                }
            }
            Spacer(minLength: 8)
            trailing
        }
        .padding(.vertical, 8)
    }
}
