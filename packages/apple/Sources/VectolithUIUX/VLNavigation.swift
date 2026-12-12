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

    /// Sheet sizes come from the platform's detents; only the fullscreen case needs
    /// the separate presentation API.
    private var detents: Set<PresentationDetent> {
        switch size {
        case .small: return [.height(280)]
        case .medium: return [.medium]
        case .large, .fullscreen: return [.large]
        }
    }

    public var body: some View {
        switch size {
        case .fullscreen:
            presenting.fullScreenCover(isPresented: $isPresented) { dialogBody }
        case .small, .medium, .large:
            presenting.sheet(isPresented: $isPresented) { dialogBody }
        }
    }

    private var dialogBody: some View {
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
        .presentationDetents(detents)
        .presentationDragIndicator(.visible)
        .presentationBackground(theme.surfaceElevated)
        .interactiveDismissDisabled(!allowsInteractiveDismissal)
    }
}

/// A tab item whose content is rendered by the native SwiftUI tab container.
public struct VLTabItem<Selection: Hashable>: Identifiable {
    public let selection: Selection
    public let title: String
    public let systemImage: String?
    public let badgeCount: Int?
    public let isDisabled: Bool
    fileprivate let content: AnyView

    public var id: Selection { selection }

    public init<Content: View>(
        selection: Selection,
        title: String,
        systemImage: String? = nil,
        badgeCount: Int? = nil,
        isDisabled: Bool = false,
        @ViewBuilder content: () -> Content
    ) {
        self.selection = selection
        self.title = title
        self.systemImage = systemImage
        self.badgeCount = badgeCount
        self.isDisabled = isDisabled
        self.content = AnyView(content())
    }
}

/// Native tab navigation with selection supplied by the host.
public enum VLTabsOrientation: String, CaseIterable, Identifiable {
    case horizontal
    case vertical

    public var id: String { rawValue }
}

public struct VLTabs<Selection: Hashable>: View {
    @Binding private var selection: Selection
    private let tabs: [VLTabItem<Selection>]
    private let orientation: VLTabsOrientation

    public init(
        selection: Binding<Selection>,
        tabs: [VLTabItem<Selection>],
        orientation: VLTabsOrientation = .horizontal
    ) {
        self._selection = selection
        self.tabs = tabs
        self.orientation = orientation
    }

    public var body: some View {
        TabView(selection: $selection) {
            ForEach(tabs) { tab in
                tab.content
                    .tabItem {
                        if let systemImage = tab.systemImage {
                            Label(tab.title, systemImage: systemImage)
                        } else {
                            Text(tab.title)
                        }
                    }
                    .badge(tab.badgeCount ?? 0)
                    .tag(tab.selection)
                    .disabled(tab.isDisabled)
            }
        }
        .modifier(VLTabsOrientationModifier(orientation: orientation))
    }
}

/// Vertical tab bars use the sidebar-adaptable tab style, which the platform renders as
/// a leading sidebar; horizontal keeps the default bar. Older systems keep the bar.
private struct VLTabsOrientationModifier: ViewModifier {
    let orientation: VLTabsOrientation

    func body(content: Content) -> some View {
        if orientation == .vertical {
            if #available(iOS 18.0, macOS 15.0, visionOS 2.0, *) {
                content.tabViewStyle(.sidebarAdaptable)
            } else {
                content
            }
        } else {
            content
        }
    }
}
