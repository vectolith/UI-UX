import SwiftUI

public enum VLTextFieldSize: String, CaseIterable, Identifiable {
    case small
    case medium
    case large

    public var id: String { rawValue }

    var controlSize: ControlSize {
        switch self {
        case .small: .small
        case .medium: .regular
        case .large: .large
        }
    }
}

/// States a text field can be in. `focused`, `filled` and `read-only` are supplied by
/// the live control or the host; `invalid` is driven by the error message.
public enum VLTextFieldState: String, CaseIterable, Identifiable {
    case `default`
    case focused
    case filled
    case invalid
    case disabled
    case readOnly = "read-only"

    public var id: String { rawValue }

    var isDisabled: Bool { self == .disabled || self == .readOnly }
}

/// A labeled native text field with persistent help and validation content.
public struct VLTextField: View {
    @Environment(\.vlTheme) private var theme

    private let title: String
    private let description: String?
    private let error: String?
    private let size: VLTextFieldSize
    private let state: VLTextFieldState
    @Binding private var text: String

    public init(
        _ title: String,
        text: Binding<String>,
        description: String? = nil,
        error: String? = nil,
        size: VLTextFieldSize = .medium,
        state: VLTextFieldState = .default
    ) {
        self.title = title
        self.size = size
        self.state = state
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
                .controlSize(size.controlSize)
                .disabled(state.isDisabled)
                .accessibilityLabel(Text(title))
                .accessibilityHint(Text(error ?? description ?? ""))

            if let error, !error.isEmpty {
                Text(error)
                    .font(.footnote)
                    .foregroundStyle(theme.danger)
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
