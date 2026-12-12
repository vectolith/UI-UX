import SwiftUI

/// A native on/off setting. Use for immediate settings, not deferred form choices.
public struct VLToggle<Label: View>: View {
    @Environment(\.vlTheme) private var theme
    @Binding private var isOn: Bool
    private let label: () -> Label

    public init(
        isOn: Binding<Bool>,
        @ViewBuilder label: @escaping () -> Label
    ) {
        self._isOn = isOn
        self.label = label
    }

    public var body: some View {
        Toggle(isOn: $isOn, label: label)
            .toggleStyle(.switch)
            .tint(theme.accent)
    }
}
