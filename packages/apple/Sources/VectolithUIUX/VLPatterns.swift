import SwiftUI

/// Non-blocking status feedback. Hover pauses its auto-dismiss timer; zero duration is persistent.
public struct VLToast: View {
    public enum Severity { case info, success, warning, error }

    @Environment(\.vlTheme) private var theme
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency

    private let message: String
    private let severity: Severity
    private let durationMilliseconds: Int
    private let actionTitle: String?
    private let action: (() -> Void)?
    private let onDismiss: () -> Void
    @State private var isHovered = false

    public init(
        _ message: String,
        severity: Severity = .info,
        durationMilliseconds: Int = 5000,
        actionTitle: String? = nil,
        action: (() -> Void)? = nil,
        onDismiss: @escaping () -> Void
    ) {
        self.message = message
        self.severity = severity
        self.durationMilliseconds = max(durationMilliseconds, 0)
        self.actionTitle = actionTitle
        self.action = action
        self.onDismiss = onDismiss
    }

    private var tint: Color {
        switch severity {
        case .info: return theme.auroraMid
        case .success: return theme.success
        case .warning: return theme.warning
        case .error: return theme.danger
        }
    }

    @ViewBuilder
    private var backdrop: some View {
        let shape = RoundedRectangle(cornerRadius: theme.cornerRadiusMedium, style: .continuous)
        if reduceTransparency {
            shape.fill(theme.surfaceElevated)
        } else {
            shape.fill(.regularMaterial)
        }
    }

    public var body: some View {
        HStack(spacing: 12) {
            Circle().fill(tint).frame(width: 8, height: 8)
                .accessibilityHidden(true)
            Text(message).font(.subheadline).frame(maxWidth: .infinity, alignment: .leading)
            if let actionTitle, let action {
                Button(actionTitle, action: action).buttonStyle(.borderless)
            }
            Button("Dismiss", action: onDismiss)
                .accessibilityLabel("Dismiss notification")
        }
        .padding(14)
        .background { backdrop }
        .overlay {
            RoundedRectangle(cornerRadius: theme.cornerRadiusMedium, style: .continuous)
                .strokeBorder(tint.opacity(0.25), lineWidth: 1)
        }
        .onHover { isHovered = $0 }
        .task(id: isHovered) {
            guard durationMilliseconds > 0, !isHovered else { return }
            try? await Task.sleep(for: .milliseconds(durationMilliseconds))
            if !Task.isCancelled { onDismiss() }
        }
        .accessibilityElement(children: .contain)
        .accessibilityAddTraits(.updatesFrequently)
    }
}

public struct VLAccordionItem: Identifiable {
    public let id: String
    public let title: String
    public let isDisabled: Bool
    fileprivate let content: AnyView

    public init<Content: View>(
        id: String,
        title: String,
        isDisabled: Bool = false,
        @ViewBuilder content: () -> Content
    ) {
        self.id = id
        self.title = title
        self.isDisabled = isDisabled
        self.content = AnyView(content())
    }
}

public enum VLAccordionDensity: String, CaseIterable, Identifiable {
    case comfortable
    case compact

    public var id: String { rawValue }

    var rowSpacing: CGFloat { self == .compact ? 6 : 10 }
    var contentTopPadding: CGFloat { self == .compact ? 6 : 8 }
}

/// Disclosure groups with controlled single- or multi-expand behavior.
/// A row is collapsed when its id is absent from `expandedIDs`, and expanded when present.
public struct VLAccordion: View {
    private let items: [VLAccordionItem]
    private let allowsMultipleExpanded: Bool
    private let isCollapsible: Bool
    private let density: VLAccordionDensity
    @State private var expandedIDs: Set<String>

    public init(
        items: [VLAccordionItem],
        allowsMultipleExpanded: Bool = false,
        isCollapsible: Bool = true,
        density: VLAccordionDensity = .comfortable,
        initiallyExpanded: Set<String> = []
    ) {
        self.items = items
        self.density = density
        self.allowsMultipleExpanded = allowsMultipleExpanded
        self.isCollapsible = isCollapsible
        self._expandedIDs = State(initialValue: initiallyExpanded)
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: density.rowSpacing) {
            ForEach(items) { item in
                DisclosureGroup(
                    isExpanded: Binding(
                        get: { expandedIDs.contains(item.id) },
                        set: { expanded in
                            if expanded {
                                if !allowsMultipleExpanded { expandedIDs.removeAll() }
                                expandedIDs.insert(item.id)
                            } else if isCollapsible {
                                expandedIDs.remove(item.id)
                            }
                        }
                    )
                ) {
                    item.content.padding(.top, density.contentTopPadding)
                } label: {
                    Text(item.title).font(.body.weight(.medium))
                }
                .disabled(item.isDisabled)
            }
        }
    }
}

public struct VLBreadcrumbItem: Identifiable {
    public let id: String
    public let title: String
    public let isCurrent: Bool
    public let action: (() -> Void)?

    public init(id: String, title: String, isCurrent: Bool = false, action: (() -> Void)? = nil) {
        self.id = id
        self.title = title
        self.isCurrent = isCurrent
        self.action = action
    }
}

public enum VLBreadcrumbSeparator: Equatable {
    case slash
    case chevron
    /// A host-supplied separator view, passed as `customSeparator`.
    case custom
}

/// Hierarchical navigation trail; the current page is text, not a link.
public struct VLBreadcrumbs: View {
    @Environment(\.vlTheme) private var theme

    private let items: [VLBreadcrumbItem]
    private let separator: VLBreadcrumbSeparator
    private let customSeparator: AnyView?
    private let maxVisible: Int
    private let label: String

    public init(
        items: [VLBreadcrumbItem],
        separator: VLBreadcrumbSeparator = .chevron,
        customSeparator: AnyView? = nil,
        maxVisible: Int = 4,
        label: String = "Breadcrumb"
    ) {
        self.items = items
        self.separator = separator
        self.customSeparator = customSeparator
        self.maxVisible = max(maxVisible, 3)
        self.label = label
    }

    /// Beyond `maxVisible`, the trail collapses to first, an ellipsis and the current
    /// item. The ellipsis is the overflow state.
    private var visibleItems: [VLBreadcrumbItem] {
        guard items.count > maxVisible, let first = items.first, let last = items.last else {
            return items
        }
        return [first, VLBreadcrumbItem(id: "vl-breadcrumb-overflow", title: "…"), last]
    }

    @ViewBuilder
    private var separatorView: some View {
        switch separator {
        case .slash:
            Text("/")
        case .chevron:
            Text("›")
        case .custom:
            if let customSeparator {
                customSeparator
            } else {
                Text("›")
            }
        }
    }

    public var body: some View {
        HStack(spacing: 8) {
            ForEach(visibleItems.indices, id: \.self) { index in
                let item = visibleItems[index]
                if index > 0 {
                    separatorView
                        .foregroundStyle(theme.textSubtle)
                        .accessibilityHidden(true)
                }
                if item.isCurrent || item.action == nil {
                    Text(item.title)
                        .foregroundStyle(item.isCurrent ? .primary : .secondary)
                        .accessibilityAddTraits(item.isCurrent ? .isSelected : [])
                } else if let action = item.action {
                    Button(item.title, action: action).buttonStyle(.plain)
                }
            }
        }
        .accessibilityElement(children: .contain)
        .accessibilityLabel(label)
    }
}

public enum VLPaginationDensity: String, CaseIterable, Identifiable {
    case compact
    case comfortable

    public var id: String { rawValue }

    var spacing: CGFloat { self == .compact ? 4 : 6 }
}

/// Compact page navigation with boundary-safe controls and a small page window.
public struct VLPagination: View {
    @Binding private var page: Int
    private let pageCount: Int
    private let visiblePageCount: Int
    private let density: VLPaginationDensity

    public init(
        page: Binding<Int>,
        pageCount: Int,
        visiblePageCount: Int = 5,
        density: VLPaginationDensity = .comfortable
    ) {
        self._page = page
        self.pageCount = max(pageCount, 1)
        self.visiblePageCount = max(visiblePageCount, 3)
        self.density = density
    }

    private var currentPage: Int { min(max(page, 1), pageCount) }
    private var firstPage: Bool { currentPage == 1 }
    private var lastPage: Bool { currentPage == pageCount }

    public var body: some View {
        let halfWindow = visiblePageCount / 2
        let start = max(1, min(currentPage - halfWindow, pageCount - visiblePageCount + 1))
        let end = min(pageCount, start + visiblePageCount - 1)

        HStack(spacing: density.spacing) {
            Button("Previous") { page = max(1, currentPage - 1) }
                .disabled(firstPage)
            ForEach(Array(start...end), id: \.self) { number in
                if number == currentPage {
                    Button("\(number)") { page = number }
                        .buttonStyle(.borderedProminent)
                        .accessibilityLabel("Page \(number)")
                        .accessibilityAddTraits(.isSelected)
                } else {
                    Button("\(number)") { page = number }
                        .buttonStyle(.bordered)
                        .accessibilityLabel("Page \(number)")
                }
            }
            Button("Next") { page = min(pageCount, currentPage + 1) }
                .disabled(lastPage)
        }
        .onAppear { page = currentPage }
    }
}
