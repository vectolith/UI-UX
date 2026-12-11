# @vectolith/android

Experimental Android Jetpack Compose adapter for the standalone UI-UX component system.

The package implements shared component contracts with native Compose controls. It does not embed or depend on the Web Component runtime. Components are designed to be hosted inside an application-level `MaterialTheme`; the adapter does not impose a global app theme.

## Components

- `VLButton`: primary, secondary, tertiary, and destructive variants; disabled and loading states.
- `VLCard`: solid, elevated, and optional tinted-glass surfaces.
- `VLTextField`: controlled value, persistent label, supporting description, and validation feedback.
- `VLToggle`: native switch with a merged row-level switch semantic.\n- `VLCheckbox`: row-level checkbox semantics, optional mixed state, and supporting description.\n- `VLProgress`: bounded determinate and indeterminate progress.\n- `VLBadge`: compact semantic status label.\n- `VLAvatar`: initials fallback avatar; host supplies any loaded image.\n- `VLSeparator`: decorative or semantic divider.\n- `VLAlert`: persistent contextual message.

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
