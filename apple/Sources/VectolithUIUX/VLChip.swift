import SwiftUI

/// Filter pill with a leading icon: filled white when selected, glass outline when not.
public struct VLChip: View {
    public enum Icon { case grid, image, music, tag }
    private let title: String
    private let icon: Icon
    private let selected: Bool

    public init(_ title: String, icon: Icon = .tag, selected: Bool = false) {
        self.title = title
        self.icon = icon
        self.selected = selected
    }

    private var symbol: String {
        switch icon {
        case .grid: return "square.grid.2x2"
        case .image: return "photo"
        case .music: return "music.note"
        case .tag: return "tag"
        }
    }

    public var body: some View {
        HStack(spacing: 5) {
            Image(systemName: symbol).font(.system(size: 11, weight: .semibold))
            Text(title).font(.system(size: 12, weight: .semibold))
        }
        .foregroundStyle(selected ? VLColor.black : VLColor.white)
        .padding(.horizontal, 12)
        .padding(.vertical, 7)
        .background(selected ? VLColor.white : VLColor.surface2, in: Capsule())
        .overlay { Capsule().strokeBorder(selected ? Color.clear : VLColor.line, lineWidth: 1) }
        .accessibilityAddTraits(selected ? .isSelected : [])
    }
}
