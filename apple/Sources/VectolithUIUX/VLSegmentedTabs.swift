import SwiftUI

/// Row of tabs with an underline marking the active one.
public struct VLSegmentedTabs: View {
    private let items: [String]
    @Binding private var selection: Int

    public init(items: [String], selection: Binding<Int>) {
        self.items = items
        self._selection = selection
    }

    public var body: some View {
        HStack(spacing: 20) {
            ForEach(items.indices, id: \.self) { index in
                Button(items[index]) { selection = index }
                    .font(.system(size: 13, weight: selection == index ? .semibold : .regular))
                    .foregroundStyle(selection == index ? VLColor.white : VLColor.mute)
                    .padding(.bottom, 8)
                    .overlay(alignment: .bottom) {
                        if selection == index { Rectangle().fill(VLColor.white).frame(height: 2) }
                    }
                    .buttonStyle(.plain)
            }
        }
        .overlay(alignment: .bottom) { Rectangle().fill(VLColor.line).frame(height: 1) }
    }
}
