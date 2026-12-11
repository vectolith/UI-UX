# @vectolith/android

Experimental Android Jetpack Compose adapter for the standalone UI-UX component system.

The package implements shared component contracts with native Compose controls. It does not embed or depend on the Web Component runtime. Components are designed to be hosted inside an application-level `MaterialTheme`; the adapter does not impose a global app theme.

## Components

- `VLButton`: primary, secondary, tertiary, and destructive variants; disabled and loading states.
- `VLCard`: solid, elevated, and optional tinted-glass surfaces.
- `VLTextField`: controlled value, persistent label, supporting description, and validation feedback.
- `VLToggle`: native switch with a merged row-level switch semantic.
- `VLCheckbox`: row-level checkbox semantics, optional mixed state, and supporting description.
- `VLProgress`: bounded determinate and indeterminate progress.
- `VLBadge`: compact semantic status label.
- `VLAvatar`: initials fallback avatar; host supplies any loaded image.
- `VLSeparator`: decorative or semantic divider.
- `VLAlert`: persistent contextual message.
- `VLDialog`: modal Compose dialog with size variants and explicit dismissal/confirmation actions.
- `VLTabs`: horizontal or vertical tab navigation with selected-panel content.
- `VLTooltip`: Material tooltip for supplementary help.
- `VLRadioGroup`: exactly-one selection with radio semantics.
- `VLSelect`: Material exposed dropdown for finite option sets.
- `VLSlider`: bounded numeric slider with visible value output.
- `VLToast`: polite live-region feedback with focus/hover-aware dismissal.
- `VLAccordion`: controlled single/multiple disclosure sections.
- `VLBreadcrumbs`: hierarchical navigation trail.
- `VLPagination`: boundary-safe page navigation.

## Platform

- Android API 26+.
- Kotlin 2.1.20, Jetpack Compose, Material 3.

## Build and test

```sh
gradle test
gradle assemble
```

## Material behavior

The glass variant uses a restrained translucent tint and does not claim backdrop blur. The host should pass `reduceTransparency = true` when the system accessibility preference requires opaque surfaces. Material appearance follows the host Material 3 color scheme.

## Maturity

Status: **experimental**. TalkBack, large font/display scaling, keyboard, Switch Access, reduced-transparency integration, UI automation, localization, and full contract conformance still require verification.
