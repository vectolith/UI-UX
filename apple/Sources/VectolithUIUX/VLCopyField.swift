import SwiftUI

/// Glass capsule holding a monospaced value with a circular copy button.
public struct VLCopyField: View {
    private let value: String
    private let onCopy: ((String) -> Void)?

    public init(_ value: String, onCopy: ((String) -> Void)? = nil) {
        self.value = value
        self.onCopy = onCopy
    }

    public var body: some View {
        HStack(spacing: 10) {
            Text(value)
                .font(.system(size: 12, design: .monospaced))
                .foregroundStyle(VLColor.white)
                .lineLimit(1)
                .truncationMode(.middle)
            Spacer(minLength: 0)
            Button {
                UIPasteboard.general.string = value
                onCopy?(value)
            } label: {
                Image(systemName: "doc.on.doc")
                    .font(.system(size: 12, weight: .semibold))
                    .foregroundStyle(VLColor.black)
                    .frame(width: 28, height: 28)
                    .background(VLColor.white, in: Circle())
            }
            .buttonStyle(.plain)
            .accessibilityLabel("Copy")
        }
        .padding(.leading, 16)
        .padding(.trailing, 5)
        .padding(.vertical, 5)
        .background(.thinMaterial, in: Capsule())
        .overlay { Capsule().strokeBorder(VLColor.line, lineWidth: 1) }
    }
}
