import SwiftUI

public enum VLDialogSize {
    case small, medium, large, fullscreen
}

/// A native sheet-backed dialog. The host view is supplied as `presenting`.
/// SwiftUI manages modal focus, Escape handling, and focus restoration.
public struct VLDialog<Presenting: View, DialogContent: View>: View {
    @Environment(\.vlTheme) private var theme

    @Binding private var isPresented: Bool
    private let title: String
    private let description: String?
    private let size: VLDialogSize
    private let allowsInteractiveDismissal: Bool
    private let presenting: Presenting
    private let content: () -> DialogContent

    public init(
        isPresented: Binding<Bool>,
        title: String,
        description: String? = nil,
        size: VLDialogSize = .medium,
        allowsInteractiveDismissal: Bool = true,
        @ViewBuilder presenting: () -> Presenting,
        @ViewBuilder content: @escaping () -> DialogContent
    ) {
        self._isPresented = isPresented
        self.title = title
        self.description = description
        self.size = size
        self.allowsInteractiveDismissal = allowsInteractiveDismissal
        self.presenting = presenting()
        self.content = content
    }

    private var dimensions: (CGFloat, CGFloat) {
        switch size {
        case .small: (320, 280)
        case .medium: (480, 420)
        case .large: (720, 640)
        case .fullscreen: (CGFloat.infinity, CGFloat.infinity)
        }
    }

    public var body: some View {
        presenting.sheet(isPresented: $isPresented) {
            VStack(alignment: .leading, spacing: 16) {
                HStack(alignment: .top) {
                    VStack(alignment: .leading, spacing: 5) {
                        Text(title).font(.title2.weight(.semibold))
                        if let description, !description.isEmpty {
                            Text(description).font(.subheadline).foregroundStyle(theme.textMuted)
                        }
                    }
                    Spacer()
                    Button("Close") { isPresented = false }
                        .buttonStyle(.borderless)
                        .accessibilityLabel("Close dialog")
                }
                content()
                Spacer(minLength: 0)
            }
            .padding(24)
            .frame(maxWidth: dimensions.0, maxHeight: dimensions.1, alignment: .topLeading)
            .interactiveDismissDisabled(!allowsInteractiveDismissal)
        }
    }
}

/// A tab item whose content is rendered by the native SwiftUI tab container.
public struct VLTabItem<Selection: Hashable>: Identifiable {
    public let selection: Selection
    public let title: String
    public let isDisabled: Bool
    fileprivate let content: AnyView

    public var id: Selection { selection }

    public init<Content: View>(
        selection: Selection,
        title: String,
        isDisabled: Bool = false,
        @ViewBuilder content: () -> Content
    ) {
        self.selection = selection
        self.title = title
        self.isDisabled = isDisabled
        self.content = AnyView(content())
    }
}

/// Native tab navigation with selection supplied by the host.
public struct VLTabs<Selection: Hashable>: View {
    @Binding private var selection: Selection
    private let tabs: [VLTabItem<Selection>]

    public init(selection: Binding<Selection>, tabs: [VLTabItem<Selection>]) {
        self._selection = selection
        self.tabs = tabs
    }

    public var body: some View {
        TabView(selection: $selection) {
            ForEach(tabs) { tab in
                tab.content
                    .tabItem { Text(tab.title) }
                    .tag(tab.selection)
                    .disabled(tab.isDisabled)
            }
        }
    }
}
