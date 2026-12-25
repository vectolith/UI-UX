import SwiftUI

/// Floating composer capsule the size of a search bar: glass surface, attachment button, input, send button.
public struct VLTextField: View {
    private let placeholder: String
    @Binding private var text: String
    private let onAttach: (() -> Void)?
    private let onSend: (() -> Void)?

    public init(
        _ placeholder: String,
        text: Binding<String>,
        onAttach: (() -> Void)? = nil,
        onSend: (() -> Void)? = nil
    ) {
        self.placeholder = placeholder
        self._text = text
        self.onAttach = onAttach
        self.onSend = onSend
    }

    public var body: some View {
        VLGlassSurface(.pill) {
            HStack(spacing: 10) {
                Button { onAttach?() } label: {
                    Image(systemName: "plus")
                        .font(.system(size: 15, weight: .medium))
                        .foregroundStyle(VLColor.mute)
                        .frame(width: 36, height: 36)
                        .background(Color.white.opacity(0.08))
                        .clipShape(Circle())
                }
                .buttonStyle(.plain)

                TextField("", text: $text, prompt: Text(placeholder).foregroundStyle(VLColor.mute))
                    .font(.system(size: 14))
                    .foregroundStyle(VLColor.white)
                    .frame(maxWidth: .infinity, alignment: .leading)

                Button { onSend?() } label: {
                    Image(systemName: "arrow.up")
                        .font(.system(size: 14, weight: .semibold))
                        .foregroundStyle(VLColor.black)
                        .frame(width: 36, height: 36)
                        .background(VLColor.white)
                        .clipShape(Circle())
                }
                .buttonStyle(.plain)
                .opacity(text.trimmingCharacters(in: .whitespaces).isEmpty ? 0.5 : 1)
            }
            .padding(.horizontal, 6)
            .padding(.vertical, 6)
        }
        .frame(minHeight: 48)
    }
}
