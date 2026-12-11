# Platform coverage matrix

This matrix distinguishes current implementation from intended adapter scope. A platform is not supported merely because the shared specification is portable.

| Platform | Adapter status | Required native integration |
|---|---|---|
| Web | Early reference adapter | Semantic HTML, Web Components, browser accessibility APIs |
| React | Not implemented | React wrapper and controlled-state integration |
| Vue | Not implemented | Vue wrapper and reactivity integration |
| Svelte | Not implemented | Svelte wrapper and event/action integration |
| Angular | Not implemented | Angular package, forms and change detection |
| iOS / iPadOS | Experimental SwiftUI adapter in `packages/apple` | SwiftUI, VoiceOver, Dynamic Type; partial component coverage |
| Android | Experimental Jetpack Compose adapter in `packages/android` | Compose, TalkBack, font scaling; partial component coverage |
| Windows | Not implemented | WinUI/native controls, UI Automation |
| macOS | Experimental SwiftUI adapter in `packages/apple` | SwiftUI/AppKit integration, VoiceOver; partial component coverage |
| Linux | Not implemented | GTK/Qt accessibility and desktop conventions |
| Game engines | Not implemented | Engine-native input, focus, controller and rendering |
| Spatial / 3D | Figma spatial authoring studies and reusable interaction primitives; runtime adapter not implemented | Spatial accessibility, depth, motion, camera controls, and comfort settings |
| Embedded | Not implemented | Constrained rendering, input and memory budgets |

Each adapter must document tested versions, supported input modalities, accessibility coverage, known deviations, performance budgets, and conformance results before being advertised as supported.


Material support is a semantic capability, not a promise of pixel-identical rendering. Each adapter documents which native material APIs it uses, its opaque fallback, and how it honors reduced transparency, forced colors, and high-contrast settings. Web glass treatment is optional and progressively enhanced.


The Apple adapter currently implements an initial SwiftUI slice (Button, Card, Text Field, and Toggle) for iOS/iPadOS, macOS, and visionOS. Its manifest is `packages/apple/adapter.json`; status remains experimental until the platform-specific conformance gates pass.


The Android adapter currently implements an initial Compose slice (Button, Card, Text Field, and Toggle). Its manifest is `packages/android/adapter.json`; status remains experimental pending TalkBack, Switch Access, large-text, keyboard, and conformance verification.
