import SwiftUI

/// Floating Liquid Glass pill of destinations with one active item.
public struct VLBottomNav: View {
    public struct Item: Identifiable {
        public let id = UUID()
        public let title: String
        public let symbol: String
        public init(title: String, symbol: String) { self.title = title; self.symbol = symbol }
    }

    private let items: [Item]
    @Binding private var selection: Int

    public init(items: [Item], selection: Binding<Int>) {
        self.items = items
        self._selection = selection
    }

    public var body: some View {
        VLGlassSurface(.pill) {
            HStack(spacing: 4) {
                ForEach(items.indices, id: \.self) { index in
                    Button {
                        selection = index
                    } label: {
                        VStack(spacing: 2) {
                            Image(systemName: items[index].symbol)
                            Text(items[index].title).font(.system(size: 10))
                        }
                        .foregroundStyle(selection == index ? VLColor.white : VLColor.mute)
                        .padding(.vertical, 8).frame(minWidth: 62)
                        .background(selection == index ? Color.white.opacity(0.10) : Color.clear)
                        .clipShape(Capsule())
                    }
                    .buttonStyle(.plain)
                }
            }
            .padding(6)
        }
    }
}
