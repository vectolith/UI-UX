# Implementation status

This document records shipped repository artifacts separately from planned work.

## Implemented in the repository

- Canonical semantic token JSON document and token schema.
- Component and experience-pattern schemas.
- Component contracts for button, text field, checkbox, switch, dialog, tabs, tooltip, radio group, select, slider, progress, alert, toast, accordion, breadcrumbs, pagination, badge, card, avatar, and separator.
- Experience patterns for application shell, command palette, and data table.
- TypeScript structural validators and type definitions.
- CSS and native interchange token export.
- Web Component adapters registered for all 20 foundational contracts. The package now registers the full set, with a Node test covering exports, registration completeness, idempotency, registry absence, and the Card material attribute contract. Several elements remain semantic/native shells and are not yet contract-complete.
- Opt-in Card material variants (solid, elevated, glass) backed by semantic tokens, with opaque, reduced-transparency, and forced-colors fallbacks.
- Web adapter improvements: button loading/disabled/busy semantics, text-field native constraint and autocomplete attributes, checkbox/switch description association, and dialog modal-by-default behavior with accessible naming references.
- Platform adapter contract documenting independent native implementations, capability manifests, conformance evidence, and release status vocabulary.
- Python structural validation script for JSON specifications.
- UX methodology, accessibility, responsive, localization, governance, platform, component-authoring, and QA documentation.
- Research plan, journey map, and usability test templates.
- Figma-first creation workflow and spatial interaction model.
- Spatial scene and interaction JSON Schemas with example scene and orbit interaction contracts.
- TypeScript spatial scene and interaction types and structural validators.
- Figma spatial authoring environment with editable 3D scene, perspective viewport, transform inspector, scene timeline, and restrained 6-second 3D idle motion.
- Figma spatial interaction kit with ten component sets and 30 variants across object states, depth markers, viewport tools, transform axes, scene entities, camera controls, timeline keyframes, spatial anchors, scene-tree rows, and camera view presets. The scene-tree and view-gizmo families bind to existing semantic color variables. All 30 variants have native Figma click-to-change-state prototype interactions, verified on the source variants.

## Known incomplete work

- The Web Component adapter remains early-stage. Text field, checkbox, and switch declare form-associated custom element support with ElementInternals submission, reset, disabled, state-restore, and validity hooks. Static tests do not establish real browser form submission, constraint validation, autofill, or complete keyboard/assistive-technology behavior. Full component parity, browser compatibility, SSR/hydration, and comprehensive DOM/assistive-technology tests remain incomplete.
- React, Vue, Svelte, Angular, Windows, Linux, game-engine, spatial-runtime, and embedded runtime adapters are not implemented. The Apple SwiftUI and Android Compose adapters are experimental. Both currently implement Button, Card, Text Field, Toggle, Checkbox, Progress, Badge, Avatar, Separator, Alert, Dialog, and Tabs; other overlays and navigation components remain outstanding. The Figma spatial studio is an editable design artifact, not a running 3D application.
- No complete live documentation site or interactive playground is implemented.
- Visual regression, cross-browser, manual screen-reader, and end-to-end usability verification are incomplete.
- Token values are provisional pending authoritative brand-token reconciliation.
- Generated Android and Swift JSON remain interchange artifacts; they are not automatically consumed by the experimental SwiftUI package.
- Local tests and browser behavior still require execution in a real development environment; this session has not established a passing test result.

## Definition of done

A component or pattern is complete only when its contract, platform implementation, examples, automated tests, accessibility verification, responsive behavior, localization behavior, and documentation agree. A Figma frame or schema alone does not satisfy this definition.


## Web adapter implementation update

- Button styling now includes a distinct tertiary treatment, pressed feedback, token-driven sizing, and the contract-defined primary default.
- Switch thumb positioning uses logical inline coordinates and adapts to right-to-left layouts.
- Switches retain native checkbox semantics and now have a dedicated track/thumb treatment with focus and forced-colors behavior.
- Dialog surfaces have a constrained responsive width, bounded height, visible boundary, and backdrop treatment.
- Checkbox and switch initialize their live state from `default-checked` when no explicit `checked` attribute is present; form reset returns to that default.
- Remaining web-runtime gaps include full submitter-specific button semantics, native browser integration coverage, and real-browser accessibility verification.


## Experimental Apple adapter

- Added a Swift Package supporting iOS 17+, iPadOS 17+, macOS 14+, and visionOS 1+.
- Implemented native SwiftUI Button, Card, Text Field, Toggle, Checkbox, Progress, Badge, Avatar, Separator, Alert, Dialog, Tabs, Tooltip, Radio Group, Select, Slider, Toast, Accordion, Breadcrumbs, and Pagination components.
- Glass Card uses the host platform's ultra-thin material and falls back to an opaque surface when Reduce Transparency is enabled.
- Button press animation respects Reduce Motion.
- Added a machine-readable experimental adapter manifest and a macOS GitHub Actions test job.
- The adapter is not production-ready: VoiceOver, Switch Control, Dynamic Type, keyboard/focus, localization, UI automation, and platform conformance verification remain outstanding.


## Experimental Android adapter

- Added an Android library package using Kotlin 2.1.20, Jetpack Compose, and Material 3.
- Implemented native Compose Button, Card, Text Field, Toggle, Checkbox, Progress, Badge, Avatar, Separator, Alert, Dialog, Tabs, Tooltip, Radio Group, Select, Slider, Toast, Accordion, Breadcrumbs, and Pagination components.
- Button variants include primary, secondary, tertiary, and destructive treatments; loading suppresses repeated activation.
- Card materials use semantic solid/elevated/glass roles. Glass is a restrained tint, not a claim of background blur, and accepts an explicit opaque reduced-transparency fallback.
- Toggle exposes a row-level switch semantic and clears duplicate semantics from the nested visual Switch.
- Added an experimental adapter manifest, unit contract tests, and a Gradle build/test CI job.
- The adapter is not production-ready: TalkBack, Switch Access, large font/display scaling, keyboard/focus, localization, UI automation, and full platform conformance verification remain outstanding.
