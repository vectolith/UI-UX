import SwiftUI

/// Semantic theme for the native Apple adapter.
///
/// `carbonGlassLight` is the default: white ground, ink text, a mint fill for
/// primary actions and a deep green accent that stays readable on light surfaces.
/// `carbonGlassDark` is the obsidian counterpart. `core` keeps the
/// earlier blue palette for hosts that have not adopted Carbon Glass yet.
///
/// Every value here mirrors a token in `specs/tokens/`, so the SwiftUI renderer
/// and the web renderer describe the same design.
public struct VLTheme {
    // Surfaces
    public var canvas: Color
    public var surface: Color
    public var surfaceElevated: Color
    public var border: Color
    public var borderStrong: Color

    // Text
    public var textPrimary: Color
    public var textMuted: Color
    public var textSubtle: Color

    // Accent and status
    public var accent: Color
    public var accentStrong: Color
    /// Fill for primary actions; carries `onAccentFill` at AA contrast.
    public var accentFill: Color
    /// Label colour that sits on `accentFill`.
    public var onAccentFill: Color
    public var focus: Color
    public var success: Color
    public var warning: Color
    public var danger: Color

    // Aurora gradient stops
    public var auroraStart: Color
    public var auroraMid: Color
    public var auroraEnd: Color

    // Glass material
    public var glassSurface: Color
    public var glassBorder: Color
    public var glassShadow: Color
    public var glassOpacity: Double
    public var glassBlur: CGFloat

    // Metrics
    public var cornerRadiusSmall: CGFloat
    public var cornerRadiusMedium: CGFloat
    /// Large radius; cards and panels. 22pt in Carbon Glass.
    public var cornerRadius: CGFloat
    public var contentSpacing: CGFloat

    public init(
        canvas: Color = VLTheme.hex(0xFFFFFF),
        surface: Color = VLTheme.hex(0xF2F2F7),
        surfaceElevated: Color = VLTheme.hex(0xFFFFFF),
        border: Color = VLTheme.hex(0x3C3C43, opacity: 0.29),
        borderStrong: Color = VLTheme.hex(0x3C3C43, opacity: 0.45),
        textPrimary: Color = VLTheme.hex(0x000000),
        textMuted: Color = VLTheme.hex(0x3C3C43, opacity: 0.80),
        textSubtle: Color = VLTheme.hex(0x3C3C43, opacity: 0.72),
        accent: Color = VLTheme.hex(0x067647),
        accentStrong: Color = VLTheme.hex(0x00563A),
        accentFill: Color = VLTheme.hex(0x00FF7F),
        onAccentFill: Color = VLTheme.hex(0x0A0A0A),
        focus: Color = VLTheme.hex(0x067647),
        success: Color = VLTheme.hex(0x067A46),
        warning: Color = VLTheme.hex(0xB45309),
        danger: Color = VLTheme.hex(0xB42318),
        auroraStart: Color = VLTheme.hex(0x00FF7F),
        auroraMid: Color = VLTheme.hex(0x0E7C86),
        auroraEnd: Color = VLTheme.hex(0x6D4AD8),
        glassSurface: Color = VLTheme.hex(0xFFFFFF, opacity: 0.72),
        glassBorder: Color = VLTheme.hex(0x000000, opacity: 0.08),
        glassShadow: Color = VLTheme.hex(0x000000, opacity: 0.12),
        glassOpacity: Double = 0.72,
        glassBlur: CGFloat = 24,
        cornerRadiusSmall: CGFloat = 8,
        cornerRadiusMedium: CGFloat = 14,
        cornerRadius: CGFloat = 22,
        contentSpacing: CGFloat = 12
    ) {
        self.canvas = canvas
        self.surface = surface
        self.surfaceElevated = surfaceElevated
        self.border = border
        self.borderStrong = borderStrong
        self.textPrimary = textPrimary
        self.textMuted = textMuted
        self.textSubtle = textSubtle
        self.accent = accent
        self.accentStrong = accentStrong
        self.focus = focus
        self.success = success
        self.warning = warning
        self.danger = danger
        self.auroraStart = auroraStart
        self.auroraMid = auroraMid
        self.auroraEnd = auroraEnd
        self.glassSurface = glassSurface
        self.glassBorder = glassBorder
        self.glassShadow = glassShadow
        self.glassOpacity = glassOpacity
        self.glassBlur = glassBlur
        self.cornerRadiusSmall = cornerRadiusSmall
        self.cornerRadiusMedium = cornerRadiusMedium
        self.cornerRadius = cornerRadius
        self.contentSpacing = contentSpacing
    }

    /// Builds a colour from a 24-bit hex literal, so the Swift values stay
    /// readable next to the token documents they mirror.
    public static func hex(_ value: UInt32, opacity: Double = 1) -> Color {
        Color(
            .sRGB,
            red: Double((value >> 16) & 0xFF) / 255,
            green: Double((value >> 8) & 0xFF) / 255,
            blue: Double(value & 0xFF) / 255,
            opacity: opacity
        )
    }

    /// Aurora sweep used for accents and hero surfaces.
    public var aurora: LinearGradient {
        LinearGradient(
            colors: [auroraStart, auroraMid, auroraEnd],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
    }

    /// The approved Carbon Glass theme: white ground in light.
    public static let carbonGlassLight = VLTheme()

    /// Kept for hosts that already reference it; resolves to the daylight theme.
    public static let carbonGlass = carbonGlassLight

    /// The obsidian counterpart, for dark interfaces and OLED surfaces.
    public static let carbonGlassDark = VLTheme(
        canvas: hex(0x000000), surface: hex(0x1C1C1E), surfaceElevated: hex(0x2C2C2E),
        border: hex(0x545458, opacity: 0.6), borderStrong: hex(0x787880, opacity: 0.7),
        textPrimary: hex(0xFFFFFF), textMuted: hex(0xEBEBF5, opacity: 0.6),
        textSubtle: hex(0xEBEBF5, opacity: 0.55),
        accent: hex(0x00FF7F), accentStrong: hex(0x00D86B),
        accentFill: hex(0x00FF7F), onAccentFill: hex(0x0A0A0A),
        focus: hex(0x00FF7F), success: hex(0x30D158), warning: hex(0xFF9F0A), danger: hex(0xFF453A),
        auroraStart: hex(0x00FF7F), auroraMid: hex(0x00C2A8), auroraEnd: hex(0x7C3AED),
        glassSurface: hex(0x1C1C1E, opacity: 0.72), glassBorder: hex(0xFFFFFF, opacity: 0.12),
        glassShadow: hex(0x000000, opacity: 0.5),
        glassOpacity: 0.72, glassBlur: 20,
        cornerRadiusSmall: 8, cornerRadiusMedium: 14, cornerRadius: 22, contentSpacing: 12
    )

    /// The canonical palette: the light appearance of the core tokens, which
    /// follow the Apple Human Interface Guidelines and resolve to the matching
    /// dark values through the generated token exports.
    public static let core = VLTheme(
        canvas: hex(0xFFFFFF),
        surface: hex(0xF2F2F7),
        surfaceElevated: hex(0xFFFFFF),
        border: hex(0x3C3C43, opacity: 0.29),
        borderStrong: hex(0x3C3C43, opacity: 0.45),
        textPrimary: hex(0x000000),
        textMuted: hex(0x3C3C43, opacity: 0.60),
        textSubtle: hex(0x3C3C43, opacity: 0.30),
        accent: hex(0x007AFF),
        accentStrong: hex(0x0066D6),
        focus: hex(0x007AFF),
        success: hex(0x34C759),
        warning: hex(0xFF9500),
        danger: hex(0xFF3B30),
        auroraStart: hex(0x007AFF),
        auroraMid: hex(0x64D2FF),
        auroraEnd: hex(0x0066D6),
        glassSurface: hex(0xFFFFFF, opacity: 0.72),
        glassBorder: hex(0x000000, opacity: 0.08),
        glassShadow: hex(0x000000, opacity: 0.12),
        glassOpacity: 0.72,
        glassBlur: 20,
        cornerRadiusSmall: 6,
        cornerRadiusMedium: 10,
        cornerRadius: 14,
        contentSpacing: 16
    )
}

private struct VLThemeKey: EnvironmentKey {
    static let defaultValue = VLTheme.carbonGlass
}

public extension EnvironmentValues {
    var vlTheme: VLTheme {
        get { self[VLThemeKey.self] }
        set { self[VLThemeKey.self] = newValue }
    }
}

public extension View {
    /// Applies a theme to this subtree, the SwiftUI equivalent of
    /// `data-vl-theme` on the web adapter.
    func vlTheme(_ theme: VLTheme) -> some View {
        environment(\.vlTheme, theme)
    }
}

/// Obsidian canvas with the aurora wash. Use as the root background so every
/// surface sits on the same base the token document describes.
public struct VLCanvasBackground: View {
    @Environment(\.vlTheme) private var theme
    @Environment(\.accessibilityReduceTransparency) private var reduceTransparency

    public init() {}

    public var body: some View {
        ZStack {
            theme.canvas
            if !reduceTransparency {
                RadialGradient(
                    colors: [theme.auroraStart.opacity(0.16), theme.auroraStart.opacity(0)],
                    center: .topLeading,
                    startRadius: 0,
                    endRadius: 420
                )
                RadialGradient(
                    colors: [theme.auroraEnd.opacity(0.14), theme.auroraEnd.opacity(0)],
                    center: .bottomTrailing,
                    startRadius: 0,
                    endRadius: 380
                )
            }
        }
        .ignoresSafeArea()
        .accessibilityHidden(true)
    }
}
