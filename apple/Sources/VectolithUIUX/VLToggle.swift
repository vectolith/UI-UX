import SwiftUI

/// On/off switch in the black and white palette.
public struct VLToggle: View {
    private let label: String
    @Binding private var isOn: Bool

    public init(_ label: String, isOn: Binding<Bool>) {
        self.label = label
        self._isOn = isOn
    }

    public var body: some View {
        Toggle(isOn: $isOn) {
            Text(label).font(.system(size: 13)).foregroundStyle(VLColor.white)
        }
        .toggleStyle(.switch)
        .tint(VLColor.white)
    }
}
