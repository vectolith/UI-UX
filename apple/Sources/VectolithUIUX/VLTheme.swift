import SwiftUI

/// Black and white palette shared with the Android implementation.
public enum VLColor {
    public static let black = Color(red: 5/255, green: 5/255, blue: 5/255)
    public static let surface = Color(red: 11/255, green: 11/255, blue: 12/255)
    public static let surface2 = Color(red: 20/255, green: 20/255, blue: 22/255)
    public static let white = Color(red: 245/255, green: 245/255, blue: 243/255)
    public static let body = Color(red: 208/255, green: 208/255, blue: 206/255)
    public static let mute = Color(red: 161/255, green: 161/255, blue: 160/255)
    public static let faint = Color(red: 119/255, green: 119/255, blue: 118/255)
    public static let line = Color.white.opacity(0.10)
    public static let lineStrong = Color.white.opacity(0.22)
    public static let danger = Color(red: 1.0, green: 119/255, blue: 119/255)
}

public enum VLRadius {
    public static let small: CGFloat = 4
    public static let medium: CGFloat = 10
    public static let large: CGFloat = 14
    public static let card: CGFloat = 16
    public static let pill: CGFloat = 999
}

public enum VLSpace {
    public static let s1: CGFloat = 4
    public static let s2: CGFloat = 8
    public static let s3: CGFloat = 12
    public static let s4: CGFloat = 16
    public static let s6: CGFloat = 24
    public static let s8: CGFloat = 32
}

public enum VLMotion {
    public static let fast: Double = 0.12
    public static let normal: Double = 0.18
}

public enum VLTypography {
    public static let display: CGFloat = 28
    public static let title: CGFloat = 20
    public static let body: CGFloat = 14
    public static let caption: CGFloat = 12
    public static let numeric: CGFloat = 14
}

public enum VLIcon {
    public static let small: CGFloat = 12
    public static let medium: CGFloat = 16
    public static let large: CGFloat = 20
    public static let xlarge: CGFloat = 24
}

public enum VLOpacity {
    public static let disabled: Double = 0.45
    public static let scrim: Double = 0.65
    public static let thumb: Double = 0.55
}

public enum VLStroke {
    public static let hairline: CGFloat = 1
    public static let underline: CGFloat = 2
}

public enum VLElevation {
    public static let s0: CGFloat = 0
    public static let s1: CGFloat = 4
    public static let s2: CGFloat = 10
    public static let s3: CGFloat = 16
}

public enum VLFocus {
    public static let width: CGFloat = 2
    public static let offset: CGFloat = 3
}

public enum VLZ {
    public static let header = 50
    public static let bottomNav = 40
    public static let sheetScrim = 60
    public static let sheet = 61
    public static let dialog = 70
}
