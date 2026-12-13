# Implementation status

This document records repository artifacts separately from planned work. UI-UX is a component library: application shells, dashboards, product screens, and product-specific workflows are out of scope.

## Implemented in the repository

- One canonical semantic token document (`specs/tokens/core.tokens.json`) and its schema. It carries the light values plus a dark map; there is no theme document and no override layer.
- Component and composite-component schemas.
- Component contracts for button, text field, checkbox, switch, dialog, tabs, tooltip, radio group, select, slider, progress, alert, toast, accordion, breadcrumbs, pagination, badge, card, avatar, and separator.
- Composite-component contracts for command palette and data table.
- TypeScript structural validators and type definitions.
- CSS and native interchange token export from that single document, with the dark map emitted as a `prefers-color-scheme` block and either appearance pinnable through `[data-vl-appearance]`.
- Web Component adapters registered for all 20 foundational contracts. Registration tests cover exports, completeness, idempotency, registry absence, and selected component attributes. Several elements remain semantic/native shells and are not yet contract-complete.
- Opt-in Card material variants (solid, elevated, glass) backed by semantic tokens, with opaque, reduced-transparency, and forced-colors fallbacks.
- Web adapter improvements for button loading/disabled/busy semantics, text-field native constraint and autocomplete attributes, checkbox/switch description association, and dialog modal-by-default behavior with accessible naming references.
- Platform adapter contract documenting independent native implementations, capability manifests, conformance evidence, and release status vocabulary.
- Python structural validation script for JSON specifications.
- UX methodology, accessibility, responsive, localization, governance, platform, component-authoring, and QA documentation.
- Figma-first component authoring workflow and optional spatial component interaction specifications.
- Experimental SwiftUI and Android Compose component adapters, manifests, initial implementations, and CI jobs. Both adapters remain incomplete. The SwiftUI adapter now renders its Carbon Glass palette (obsidian canvas, mint accent, 22pt radius, aurora stops), defined in `VLTheme` inside the adapter rather than in a token theme, on native Apple controls, with Apple's glass effect on iOS 26 and later and a system-material fallback before that.

- The web adapters themselves render Apple-lookalike controls: one stylesheet in `packages/web-components/src/index.js` styles every element (buttons, segmented-control tabs, switches, filled fields, cards, sheets, badges, alerts, toasts, disclosure rows, avatars, sliders) with HIG proportions, materials and a light/dark appearance published through `prefers-color-scheme`, all driven by `--vl-*` tokens. The components read the tokens directly: no theme override, no separate component layer.
- Dark-appearance support in the token build: the document publishes a `dark` map for the same token names, exported as a `prefers-color-scheme: dark` block plus an explicit `[data-vl-appearance="dark"]` block in CSS, and as `dark` maps in the Android and Swift interchange files. A page that pins `[data-vl-appearance]` on an ancestor pins every component inside it, so components never sit on the opposite ground.
- `tools/check_platform_parity.py`: the same contract-variant conformance rule the Apple adapter already enforces, applied to the web and Android adapters. It reports by default and fails with `--strict` while the inventory below is being closed.

## Known incomplete work

- The Web Component adapter remains early-stage. Text field, checkbox, and switch declare form-associated custom element support with ElementInternals submission, reset, disabled, state-restore, and validity hooks. Static tests do not establish real browser form submission, constraint validation, autofill, or complete keyboard/assistive-technology behavior. Full component parity, browser compatibility, SSR/hydration, and comprehensive DOM/assistive-technology tests remain incomplete.
- React, Vue, Svelte, Angular, Windows, Linux, game-engine, spatial-runtime, and embedded runtime adapters are not implemented. The Apple SwiftUI and Android Compose adapters are experimental and require platform compilation, accessibility, and conformance verification.
- No complete live documentation site or hosted interactive playground has been verified.
- Visual regression, cross-browser, manual screen-reader, and end-to-end usability verification are incomplete.
- Base token values are provisional pending authoritative brand-token reconciliation. The Carbon Glass theme carries the obsidian and mint palette and is the only themed document in the repository so far; it has not been reviewed against a live product surface.
- Generated Android and Swift JSON remain interchange artifacts; they are not automatically consumed by the experimental SwiftUI package.
- A passing CI run and real-browser behavior still need to be established. Every UI-UX workflow run since 11 December has failed before starting (`runner_id` 0, no steps, 'job was not started because recent account payments have failed or your spending limit needs to be increased'), so the suites are verified locally with `npm run verify`, not in CI.

## Definition of done

A component is complete only when its contract, platform implementation, examples, automated tests, accessibility verification, responsive behavior, localization behavior, and documentation agree. A Figma frame or schema alone does not satisfy this definition.

## Web adapter implementation notes

- Button styling includes a distinct tertiary treatment, pressed feedback, token-driven sizing, and the contract-defined primary default.
- Switch thumb positioning uses logical inline coordinates and adapts to right-to-left layouts.
- Switches retain native checkbox semantics and use a dedicated track/thumb treatment with focus and forced-colors behavior.
- Dialog surfaces have a constrained responsive width, bounded height, visible boundary, and backdrop treatment.
- Checkbox and switch initialize live state from `default-checked` when no explicit `checked` attribute is present; form reset returns to that default.
- Remaining web-runtime gaps include full submitter-specific button semantics, native browser integration coverage, and real-browser accessibility verification.

## Experimental Apple adapter

- Added a Swift Package supporting iOS 17+, iPadOS 17+, macOS 14+, and visionOS 1+.
- Includes initial SwiftUI implementations for the foundational component set.
- Glass Card uses the host platform's material and falls back to an opaque surface when Reduce Transparency is enabled.
- Button press animation respects Reduce Motion.
- The adapter is not production-ready: VoiceOver, Switch Control, Dynamic Type, keyboard/focus, localization, UI automation, and platform conformance verification remain outstanding.

## Experimental Android adapter

- Added an Android library package using Kotlin 2.1.20, Jetpack Compose, and Material 3.
- Includes initial native Compose implementations for the foundational component set.
- Glass Card is a restrained tint, not a claim of background blur, and accepts an explicit opaque reduced-transparency fallback.
- Toggle exposes row-level switch semantics and clears duplicate semantics from the nested visual Switch.
- The adapter is not production-ready: TalkBack, Switch Access, large font/display scaling, keyboard/focus, localization, UI automation, and platform conformance verification remain outstanding.
