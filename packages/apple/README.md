# @vectolith/apple

Experimental native Apple adapter for the standalone UI-UX component system.

This SwiftUI package is an independent renderer for the shared component contracts. It does not depend on the Web Component runtime.

## Current components

- `VLButton`: primary, secondary, tertiary, and destructive actions; loading and disabled states.
- `VLCard`: solid, elevated, and optional system-material glass surfaces.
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
