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

/// Disclosure groups with controlled single- or multi-expand behavior.
public struct VLAccordion: View {
    private let items: [VLAccordionItem]
    private let allowsMultipleExpanded: Bool
    private let isCollapsible: Bool
    @State private var expandedIDs: Set<String>

    public init(
        items: [VLAccordionItem],
        allowsMultipleExpanded: Bool = false,
        isCollapsible: Bool = true,
        initiallyExpanded: Set<String> = []
    ) {
        self.items = items
        self.allowsMultipleExpanded = allowsMultipleExpanded
        self.isCollapsible = isCollapsible
        self._expandedIDs = State(initialValue: initiallyExpanded)
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 10) {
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
                    item.content.padding(.top, 8)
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

public enum VLBreadcrumbSeparator: Equatable { case slash, chevron }

/// Hierarchical navigation trail; the current page is text, not a link.
public struct VLBreadcrumbs: View {
    private let items: [VLBreadcrumbItem]
    private let separator: VLBreadcrumbSeparator
    private let label: String

    public init(items: [VLBreadcrumbItem], separator: VLBreadcrumbSeparator = .chevron, label: String = "Breadcrumb") {
        self.items = items
        self.separator = separator
        self.label = label
    }

    public var body: some View {
        HStack(spacing: 8) {
            ForEach(items.indices, id: \.self) { index in
                let item = items[index]
                if index > 0 {
                    Text(separator == .slash ? "/" : "›").foregroundStyle(theme.textSubtle).accessibilityHidden(true)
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

/// Compact page navigation with boundary-safe controls and a small page window.
public struct VLPagination: View {
    @Binding private var page: Int
    private let pageCount: Int
    private let visiblePageCount: Int

    public init(page: Binding<Int>, pageCount: Int, visiblePageCount: Int = 5) {
        self._page = page
        self.pageCount = max(pageCount, 1)
        self.visiblePageCount = max(visiblePageCount, 3)
    }

    private var currentPage: Int { min(max(page, 1), pageCount) }

    public var body: some View {
        let halfWindow = visiblePageCount / 2
        let start = max(1, min(currentPage - halfWindow, pageCount - visiblePageCount + 1))
        let end = min(pageCount, start + visiblePageCount - 1)

        HStack(spacing: 6) {
            Button("Previous") { page = max(1, currentPage - 1) }
                .disabled(currentPage == 1)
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
                .disabled(currentPage == pageCount)
        }
        .onAppear { page = currentPage }
    }
}
