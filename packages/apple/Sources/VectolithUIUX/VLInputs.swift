import SwiftUI

public struct VLTooltip<Trigger: View>: View {
    public enum Placement { case top, right, bottom, left }
    private let message: String
    private let trigger: Trigger
    private let placement: Placement

    public init(
        _ message: String,
        placement: Placement = .top,
        @ViewBuilder trigger: () -> Trigger
    ) {
        self.message = message
        self.placement = placement
        self.trigger = trigger()
    }

    public var body: some View {
        trigger
            .help(message)
            .accessibilityHint(message)
    }
}

public struct VLChoiceOption: Identifiable, Hashable {
    public let id: String
    public let title: String
    public let value: String
    public let description: String?
    public let isDisabled: Bool

    public init(id: String, title: String, value: String, description: String? = nil, isDisabled: Bool = false) {
        self.id = id
        self.title = title
        self.value = value
        self.description = description
        self.isDisabled = isDisabled
    }
}

/// Native single-choice picker. The operating system supplies radio/selection semantics and keyboard behavior.
public struct VLRadioGroup: View {
    @Environment(\.vlTheme) private var theme
    private let title: String
    private let description: String?
    private let options: [VLChoiceOption]
    @Binding private var selection: String

    public init(
        _ title: String,
        selection: Binding<String>,
        options: [VLChoiceOption],
        description: String? = nil
    ) {
        self.title = title
        self._selection = selection
        self.options = options
        self.description = description
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Picker(title, selection: $selection) {
                ForEach(options) { option in
                    Text(option.title)
                        .tag(option.value)
                        .disabled(option.isDisabled)
                }
            }
            .tint(theme.accent)
            if let description, !description.isEmpty {
                Text(description).font(.footnote).foregroundStyle(theme.textMuted)
            }
        }
    }
}

/// Native menu-style select. Use for finite option sets; searchable large lists need a dedicated picker flow.
public enum VLSelectSize: String, CaseIterable, Identifiable {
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

public struct VLSelect: View {
    @Environment(\.vlTheme) private var theme
    private let title: String
    private let size: VLSelectSize
    private let options: [VLChoiceOption]
    private let placeholder: String?
    private let isDisabled: Bool
    private let isRequired: Bool
    private let description: String?
    private let error: String?
    @Binding private var selection: String

    public init(
        _ title: String,
        selection: Binding<String>,
        options: [VLChoiceOption],
        size: VLSelectSize = .medium,
        placeholder: String? = nil,
        isDisabled: Bool = false,
        isRequired: Bool = false,
        description: String? = nil,
        error: String? = nil
    ) {
        self.title = title
        self.size = size
        self._selection = selection
        self.options = options
        self.placeholder = placeholder
        self.isDisabled = isDisabled
        self.isRequired = isRequired
        self.description = description
        self.error = error
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            Picker(title, selection: $selection) {
                if let placeholder, !placeholder.isEmpty {
                    Text(placeholder).tag("")
                }
                ForEach(options) { option in
                    Text(option.title).tag(option.value).disabled(option.isDisabled)
                }
            }
            .pickerStyle(.menu)
            .tint(theme.accent)
            .disabled(isDisabled)
            .accessibilityHint(error ?? description ?? (isRequired ? "Required" : ""))
            if let error, !error.isEmpty {
                Text(error).font(.footnote).foregroundStyle(theme.danger)
            } else if let description, !description.isEmpty {
                Text(description).font(.footnote).foregroundStyle(theme.textMuted)
            }
        }
    }
}

/// Native bounded slider. Invalid ranges and non-positive steps are normalized defensively.
public struct VLSlider: View {
    @Environment(\.vlTheme) private var theme
    private let title: String
    private let range: ClosedRange<Double>
    private let step: Double
    private let valueDescription: (Double) -> String
    @Binding private var value: Double

    public init(
        _ title: String,
        value: Binding<Double>,
        minimum: Double,
        maximum: Double,
        step: Double = 1,
        valueDescription: @escaping (Double) -> String = { String(format: "%.2f", $0) }
    ) {
        let safeStep = step > 0 ? step : 1
        let safeMaximum = maximum > minimum ? maximum : minimum + safeStep
        self.title = title
        self.range = minimum...safeMaximum
        self.step = safeStep
        self.valueDescription = valueDescription
        self._value = Binding(
            get: { min(max(value.wrappedValue, minimum), safeMaximum) },
            set: { value.wrappedValue = min(max($0, minimum), safeMaximum) }
        )
    }

    public var body: some View {
        VStack(alignment: .leading, spacing: 6) {
            HStack {
                Text(title)
                Spacer()
                Text(valueDescription(value)).foregroundStyle(theme.textMuted).monospacedDigit()
            }
            Slider(value: $value, in: range, step: step)
                .tint(theme.accent)
                .accessibilityLabel(Text(title))
                .accessibilityValue(Text(valueDescription(value)))
        }
    }
}
