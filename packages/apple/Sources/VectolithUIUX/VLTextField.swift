import SwiftUI

/// A labeled native text field with persistent help and validation content.
public struct VLTextField: View {
    @Environment(\.vlTheme) private var theme

    private let title: String
    private let description: String?
    private let error: String?
    @Binding private var text: String

    public init(
        _ title: String,
        text: Binding<String>,
        description: String? = nil,
        error: String? = nil
    ) {
        self.title = title
        self._text = text
        self.description = description
        self.error = error
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Text(title)
                .font(.subheadline.weight(.medium))

            TextField(title, text: $text)
                .textFieldStyle(.roundedBorder)
                .accessibilityLabel(Text(title))
                .accessibilityHint(Text(error ?? description ?? ""))

            if let error, !error.isEmpty {
                Text(error)
                    .font(.footnote)
                    .foregroundStyle(.red)
                    .accessibilityLabel("Error: \(error)")
            } else if let description, !description.isEmpty {
                Text(description)
                    .font(.footnote)
                    .foregroundStyle(theme.textMuted)
            }
        }
        .accessibilityElement(children: .contain)
    }
}
