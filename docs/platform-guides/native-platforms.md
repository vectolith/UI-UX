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
