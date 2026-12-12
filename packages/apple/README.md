# @vectolith/apple

Experimental native Apple adapter for the standalone UI-UX component system.

This SwiftUI package is an independent renderer for the shared component contracts. It does not depend on the Web Component runtime.

## Current components

- `VLButton`: primary, secondary, tertiary, and destructive actions; loading and disabled states.
- `VLCard`: solid, elevated, and glass surfaces that use Apple's glass effect where available.
- `VLTextField`: persistent label, description, and validation feedback.
- `VLToggle`: native switch control with a bound Boolean state.
- `VLCheckbox`: native checkbox-style selection control with mixed-state presentation.
- `VLProgress`: determinate and indeterminate progress.
- `VLBadge`: compact semantic status label.
- `VLAvatar`: initials fallback avatar; host supplies any loaded image.
- `VLSeparator`: decorative or semantic divider.
- `VLAlert`: persistent contextual message.
- `VLDialog`: sheet-backed modal dialog using native presentation and focus behavior.
- `VLTabs`: native tab container with selection-driven content.
- `VLTooltip`: platform-native supplementary help.
- `VLRadioGroup`: native single-choice picker.
- `VLSelect`: native menu-style finite selection.
- `VLSlider`: bounded native numeric slider.
- `VLToast`: non-blocking status feedback with hover-aware dismissal.
- `VLAccordion`: native disclosure groups with single/multiple expansion.
- `VLBreadcrumbs`: hierarchical navigation trail.
- `VLPagination`: boundary-safe page navigation.

## Platform components

Each contract renders through the Apple control that already provides the behaviour,
so accessibility, focus, keyboard handling and platform look come from the system
rather than from a redrawn imitation.

| Contract | Apple component |
|---|---|
| Button | `Button` with a custom `ButtonStyle` |
| Text field | `TextField` |
| Toggle, Checkbox | `Toggle` |
| Radio group, Select | `Picker` (menu style for Select) |
| Slider | `Slider` |
| Progress | `ProgressView`, linear style when determinate |
| Tabs | `TabView` with `Label` tab items and `.badge(count)` |
| Dialog | `sheet` with `presentationDetents`, `fullScreenCover` for fullscreen |
| Accordion | `DisclosureGroup` |
| Separator | `Divider` |
| Badge | `Label` |
| Avatar | `AsyncImage` with an initials placeholder |
| Tooltip | `.help(_:)` |
| Card | `VLCard` surface plus `.glassEffect` on 26 or later, system material before |
| Toast, Breadcrumbs | No Apple equivalent; composed from `Text`, `Button` and overlays |

## Theming

`VLTheme.carbonGlass` is the default: obsidian canvas (`#0A0A0A`), mint accent
(`#00FF7F`), 22pt large radius, 24pt glass blur, stronger glass shadow and the
aurora stops. It mirrors `specs/tokens/carbon-glass.tokens.json`, so the SwiftUI
renderer and the web renderer describe the same design.

```swift
ContentView()
    .vlTheme(.carbonGlass)   // default; explicit for clarity
```

`VLTheme.core` keeps the earlier blue palette for hosts that have not adopted
Carbon Glass. Components read the theme from the SwiftUI environment, so a subtree
can override it the way `data-vl-theme` does on the web.

`VLCanvasBackground` paints the obsidian base and the mint and violet aurora wash;
it is hidden from accessibility and drops the wash under reduced transparency.

## Apple controls and materials

Every component is built on a native control rather than a redrawn imitation:
`Button`, `TextField`, `Toggle`, `Picker`, `Slider`, `ProgressView`,
`DisclosureGroup`, `TabView` and `sheet`. Glass surfaces use Apple's glass effect
(`.glassEffect(_:in:)`) on iOS 26, macOS 26 and visionOS 26, and the system
material on earlier versions. Both paths fall back to an opaque themed surface
when `accessibilityReduceTransparency` or increased contrast is requested.

## Build and test caveat

The Swift sources are reviewed but not compiled in CI. The UI-UX workflows cannot
start while the account's Actions billing is blocked, and SwiftUI needs a macOS
runner in any case. `swift build` and `swift test` on a Mac remain the first real
verification step.

## Platforms

- iOS 17+
- iPadOS 17+
- macOS 14+
- visionOS 1+

The package uses SwiftUI and system materials. Material appearance follows the host platform and is not expected to be pixel-identical to the web adapter.

## Build and test

```sh
swift test --package-path packages/apple
```

## Maturity

Status: **experimental**. This is an initial native component slice, not a production-complete adapter. Full keyboard/focus review, VoiceOver testing, Dynamic Type verification, reduced-transparency checks, localization, and contract-conformance coverage are still required before a stable release.
