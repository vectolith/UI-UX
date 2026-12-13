# Platform adapter contract

## Purpose

A platform adapter implements the platform-neutral component and experience contracts using idiomatic native rendering, input, lifecycle, navigation, and accessibility APIs. Adapters are independent implementations; the web runtime is not a dependency of native targets.

## Required adapter manifest

Each adapter release must publish a machine-readable manifest with:

- `id`: stable adapter identifier (for example, `web-components`, `ios-swiftui`, or `android-compose`).
- `platform`: target platform and supported OS family.
- `contractVersion`: exact component-contract version range implemented.
- `implementation`: language, rendering technology, and package entry point.
- `status`: `planned`, `experimental`, `beta`, or `stable`.
- `inputModalities`: pointer, touch, keyboard, controller, switch, voice, or platform-specific input actually tested.
- `accessibility`: supported platform APIs, automated coverage, and manual assistive-technology verification.
- `capabilities`: form participation, server rendering, dynamic type/text scaling, native materials, reduced motion, and other capabilities, each explicitly true, false, or not applicable.
- `deviations`: documented differences from the shared contract, with rationale and user-visible impact.
- `verification`: tested OS/browser versions, conformance suite revision, last verification date, and known gaps.

A capability must never be marked supported solely because a token or design asset exists.

## Dependency rules

1. Adapters depend on versioned contracts and semantic tokens.
2. Contracts do not depend on adapter implementations.
3. Native adapters do not embed or require the web runtime.
4. Shared behavior is preserved where possible; platform-native conventions take precedence when they improve usability or accessibility.
5. Platform-specific APIs remain behind the adapter boundary.

## Conformance gates

A release cannot be marked stable until it has:

- Contract and schema validation.
- Component-level unit and interaction tests.
- Keyboard, pointer, touch, and other claimed input tests.
- Platform accessibility automation plus documented manual assistive-technology checks.
- High-contrast, text-scaling, reduced-motion, and reduced-transparency verification where applicable.
- Responsive/adaptive layout and localization checks.
- Visual regression coverage for both appearances and every state.
- Documented browser/OS versions, deviations, and known limitations.

## Material capabilities

Materials are semantic roles with platform-specific rendering. An adapter may use native blur, vibrancy, glass, mica, elevation, or an opaque surface. It must expose a reliable opaque fallback and respect accessibility and performance settings. Pixel parity is not a conformance requirement; semantic hierarchy, legibility, and behavior are.

## Status vocabulary

- **Planned:** contract or design work exists; no usable runtime implementation.
- **Experimental:** implementation exists but is incomplete and not recommended for production.
- **Beta:** feature-complete for declared scope, with known limitations and active verification.
- **Stable:** all conformance gates pass for the declared versions and supported scope.

Never describe an adapter as supported or production-ready without a published manifest and passing evidence.
