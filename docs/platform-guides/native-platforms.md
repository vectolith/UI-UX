# Native platform adapter guide

Native adapters preserve the Vectolith experience contract while using platform-native controls, accessibility APIs, navigation, lifecycle, and conventions.

## iOS and iPadOS

Use native focus, Dynamic Type, VoiceOver, safe-area, pointer, keyboard, and navigation behavior. Support multitasking and resizable windows where available. Avoid web-like controls when native controls provide better platform integration.

## Android

Use native semantics, TalkBack, font scaling, edge-to-edge and window insets, predictive back behavior, keyboard navigation, and adaptive layouts. Account for a broad range of screen sizes and device capabilities.

## Windows, macOS, and Linux

Support keyboard-first operation, window resizing, platform accessibility APIs, system themes, high contrast, context menus, and expected window/navigation conventions. Desktop density must not compromise focus or target size.

## Adapter conformance

Each adapter publishes supported contract versions, platform deviations, accessibility coverage, tested OS versions, input support, and known limitations. A platform implementation is not conformant merely because it shares token values or screenshots.


## Material adaptation

The shared contract defines semantic surface roles, not a mandatory blur algorithm. Native adapters should use the platform's established materials where they improve context and remain accessible.

| Platform | Preferred implementation direction | Required fallback |
|---|---|---|
| iOS / iPadOS | SwiftUI material styles or UIKit visual-effect materials, selected by hierarchy and context | Opaque semantic surface when Reduce Transparency is enabled or material rendering is unavailable |
| macOS | SwiftUI materials or NSVisualEffectView with the correct blending and window-material context | Opaque surface under accessibility settings or unsupported contexts |
| visionOS | System glass/material surfaces with explicit depth and legibility hierarchy | Stable opaque or less-translucent surface; never rely on depth alone |
| Android | Platform-native blur/material APIs where supported, with restrained tint and elevation | Opaque surface on unsupported devices and when accessibility settings require it |
| Windows | Native system material such as Mica/Acrylic only where appropriate to the host window | Opaque theme-aware surface |
| Linux | Theme-aware surfaces with optional compositor-backed blur only when reliable | Opaque surface independent of compositor effects |

Adapters must map semantic roles such as canvas, surface, elevated surface, and glass surface to native equivalents. They must not promise identical pixels across platforms. Reduce Transparency, high contrast, forced colors, battery/performance constraints, and window context take precedence over decorative fidelity.
