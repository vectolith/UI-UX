import SwiftUI

public enum VLToggleSize: String, CaseIterable, Identifiable {
    case small
    case medium

    public var id: String { rawValue }

    var controlSize: ControlSize { self == .small ? .small : .regular }
}

/// A native on/off setting. Use for immediate settings, not deferred form choices.
public struct VLToggle<Label: View>: View {
    @Environment(\.vlTheme) private var theme
    @Binding private var isOn: Bool
    private let size: VLToggleSize
    private let label: () -> Label

    public init(
        isOn: Binding<Bool>,
        size: VLToggleSize = .medium,
        @ViewBuilder label: @escaping () -> Label
    ) {
        self._isOn = isOn
        self.size = size
        self.label = label
    }

    public var body: some View {
        Toggle(isOn: $isOn, label: label)
            .toggleStyle(.switch)
            .controlSize(size.controlSize)
            .tint(theme.accent)
    }
}
