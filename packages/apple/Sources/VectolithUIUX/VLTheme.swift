import SwiftUI

/// Semantic theme for the native Apple adapter.
///
/// `carbonGlass` is the default: obsidian canvas, mint accent, aurora gradient
/// stops, translucent glass panels and 22pt corner radii. `core` keeps the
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
        canvas: Color = VLTheme.hex(0x0A0A0A),
        surface: Color = VLTheme.hex(0x141414),
        surfaceElevated: Color = VLTheme.hex(0x1A1A1A),
        border: Color = VLTheme.hex(0x262626),
        borderStrong: Color = VLTheme.hex(0x3A3A3A),
        textPrimary: Color = VLTheme.hex(0xF5F5F5),
        textMuted: Color = VLTheme.hex(0xA3A3A3),
        textSubtle: Color = VLTheme.hex(0x737373),
        accent: Color = VLTheme.hex(0x00FF7F),
        accentStrong: Color = VLTheme.hex(0x00D86B),
        focus: Color = VLTheme.hex(0x00FF7F),
        success: Color = VLTheme.hex(0x00FF7F),
        warning: Color = VLTheme.hex(0xFFB020),
        danger: Color = VLTheme.hex(0xFF5C5C),
        auroraStart: Color = VLTheme.hex(0x00FF7F),
        auroraMid: Color = VLTheme.hex(0x00C2A8),
        auroraEnd: Color = VLTheme.hex(0x7C3AED),
        glassSurface: Color = VLTheme.hex(0x1A1A1A, opacity: 0.62),
        glassBorder: Color = VLTheme.hex(0xFFFFFF, opacity: 0.10),
        glassShadow: Color = VLTheme.hex(0x000000, opacity: 0.55),
        glassOpacity: Double = 0.62,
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

    /// The approved Carbon Glass theme.
    public static let carbonGlass = VLTheme()

    /// The earlier blue palette, kept so a host can opt back in explicitly.
    public static let core = VLTheme(
        canvas: hex(0x0B0D12),
        surface: hex(0x141923),
        surfaceElevated: hex(0x1B2330),
        border: hex(0x2B3545),
        borderStrong: hex(0x46546A),
        textPrimary: hex(0xF2F5FA),
        textMuted: hex(0xA4AFBF),
        textSubtle: hex(0x758196),
        accent: hex(0x4D7CFF),
        accentStrong: hex(0x0033CC),
        focus: hex(0x8FB0FF),
        success: hex(0x39B980),
        warning: hex(0xE8B45B),
        danger: hex(0xF06B72),
        auroraStart: hex(0x4D7CFF),
        auroraMid: hex(0x8FB0FF),
        auroraEnd: hex(0x0033CC),
        glassSurface: hex(0x182030, opacity: 0.68),
        glassBorder: hex(0xFFFFFF, opacity: 0.18),
        glassShadow: hex(0x000000, opacity: 0.24),
        glassOpacity: 0.68,
        glassBlur: 18,
        cornerRadiusSmall: 4,
        cornerRadiusMedium: 8,
        cornerRadius: 12,
        contentSpacing: 12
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
