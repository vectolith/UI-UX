package com.vectolith.uiux

import androidx.compose.ui.graphics.Color

/** Black and white palette shared with the Apple implementation. */
object VLColor {
    val black = Color(0xFF050505)
    val surface = Color(0xFF0B0B0C)
    val surface2 = Color(0xFF141416)
    val white = Color(0xFFF5F5F3)
    val body = Color(0xFFD0D0CE)
    val mute = Color(0xFFA1A1A0)
    val faint = Color(0xFF777776)
    val line = Color(0x1AFFFFFF)
    val lineStrong = Color(0x38FFFFFF)
    val danger = Color(0xFFFF7777)
}

object VLRadius {
    const val small = 4
    const val medium = 10
    const val large = 14
    const val card = 16
    const val pill = 999
}

object VLSpace {
    const val s1 = 4
    const val s2 = 8
    const val s3 = 12
    const val s4 = 16
    const val s6 = 24
    const val s8 = 32
}

object VLMotion {
    const val fast = 120
    const val normal = 180
}

object VLTypography {
    const val display = 28
    const val title = 20
    const val body = 14
    const val caption = 12
    const val numeric = 14
}

object VLIcon {
    const val small = 12
    const val medium = 16
    const val large = 20
    const val xlarge = 24
}

object VLOpacity {
    const val disabled = 0.45f
    const val scrim = 0.65f
    const val thumb = 0.55f
}

object VLStroke {
    const val hairline = 1
    const val underline = 2
}

object VLElevation {
    const val s0 = 0
    const val s1 = 4
    const val s2 = 10
    const val s3 = 16
}

object VLFocus {
    const val width = 2
    const val offset = 3
}

object VLZ {
    const val header = 50
    const val bottomNav = 40
    const val sheetScrim = 60
    const val sheet = 61
    const val dialog = 70
}

object VLGlass {
    const val blur = 14
    const val scrollThumbAlpha = 0.55f
    val fill: List<Color> = listOf(Color(0x12FFFFFF), Color(0x08FFFFFF))
    val edge = Color(0x1FFFFFFF)
    val sheen = Color(0x24FFFFFF)
}
