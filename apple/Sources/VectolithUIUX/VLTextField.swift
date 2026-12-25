import SwiftUI

/// Single-line input on the dark surface.
public struct VLTextField: View {
    private let placeholder: String
    @Binding private var text: String

    public init(_ placeholder: String, text: Binding<String>) {
        self.placeholder = placeholder
        self._text = text
    }

    public var body: some View {
        TextField("", text: $text, prompt: Text(placeholder).foregroundStyle(VLColor.mute))
            .font(.system(size: 13))
            .foregroundStyle(VLColor.white)
            .padding(.horizontal, 12)
            .frame(minHeight: 40)
            .background(VLColor.surface)
            .clipShape(RoundedRectangle(cornerRadius: VLRadius.medium, style: .continuous))
            .overlay {
                RoundedRectangle(cornerRadius: VLRadius.medium, style: .continuous)
                    .strokeBorder(VLColor.lineStrong, lineWidth: 1)
            }
    }
}
