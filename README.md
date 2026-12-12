# UI-UX

A standalone, component-only UI/UX framework by Vectolith Labs.


![VECTOLITH UI-UX component gallery](assets/component-gallery.svg)

*Visual overview of the component system. The [interactive component showcase](examples/web/showcase.html) lets you try the controls, switch themes, filter components, and inspect markup.*

UI-UX defines reusable interface components, design tokens, interaction contracts, accessibility behavior, and platform adapters. It is an independent framework—not an application, dashboard, product-specific interface, or shared runtime dependency of another Vectolith project. It can be adopted by any product or used on its own.

The framework uses a web-native component foundation and independent native adapters. Components share semantic contracts and design foundations while each platform uses its own rendering, input, lifecycle, and accessibility APIs.

## Scope

- **Component foundations:** semantic tokens for typography, color, spacing, shape, density, elevation, materials, and motion.
- **Component contracts:** anatomy, properties, variants, states, events, accessibility, responsive behavior, motion, and acceptance tests.
- **Web implementation:** framework-neutral Web Components as the first reference adapter.
- **Native adapters:** independent implementations for Apple platforms, Android, Windows, macOS, Linux, and other targets.
- **Component compositions:** optional recipes such as tabs, command palettes, and data tables. These are component compositions, not shipped applications or product-specific workflows.
- **Design and verification:** Figma-authored visual assets, portable JSON/TypeScript contracts, automated tests, accessibility checks, and conformance evidence.

## Architecture

**Web components are the foundation, not the universal runtime.** The web adapter uses browser-native semantics. Desktop and mobile adapters implement the same contracts with platform-native technologies; they do not embed or depend on the web runtime.

Figma is the primary visual authoring environment. Portable specifications describe component semantics and behavior, while platform adapters implement them. See [Architecture](docs/architecture.md), [Figma-first workflow](docs/figma-first-workflow.md), and [Platform adapter contract](docs/platform-adapter-contract.md).

## Repository map

```text
docs/                       Component, accessibility, design and platform guidance
specs/schemas/              JSON Schemas for tokens and component contracts
specs/tokens/               Canonical semantic token source
specs/components/           Machine-readable component contracts
specs/patterns/             Optional reusable component compositions
specs/spatial/              Optional dimensional interaction contracts
packages/core-spec/         TypeScript types and structural validators
packages/tokens/            CSS and native interchange token exporters
packages/web-components/    Framework-neutral web reference adapter
packages/apple/             Experimental native SwiftUI adapter (iOS/iPadOS/macOS/visionOS)
packages/android/           Experimental Android Jetpack Compose adapter
examples/web/               Runnable component lab and visual showcase
tools/                       Local specification validation
```

## Implemented

- Canonical semantic token source, token schema, and CSS/native interchange exporters.
- Twenty foundational component contracts: Button, Text Field, Checkbox, Switch, Dialog, Tabs, Tooltip, Radio Group, Select, Slider, Progress, Alert, Toast, Accordion, Breadcrumbs, Pagination, Badge, Card, Avatar, and Separator.
- TypeScript contract types and structural validators.
- Initial Web Component adapters for all twenty contracts.
- Optional Card materials (solid, elevated, glass) with semantic tokens and opaque, reduced-transparency, and forced-colors fallbacks.
- Independent native adapter requirements and conformance/release gates.
- Experimental SwiftUI and Android Compose adapters with initial implementations for all twenty foundational component contracts. Both adapters are incomplete and have not yet passed full platform conformance.
- Button loading/disabled states and associated-form submit/reset behavior.
- ElementInternals-based form participation hooks for Text Field, Checkbox, and Switch where supported.
- A browser component lab and a responsive visual showcase covering the foundational components, themes, materials, and interactive examples.
- Figma component assets and optional dimensional interaction studies.
- Component authoring, accessibility, localization, responsive behavior, motion, and QA guidance.

## Not yet complete

- Full browser-level verification of form submission, reset, validation, autofill, and fallback behavior.
- Complete runtime parity and interaction coverage across all twenty web components.
- Native platform compilation and full Apple/Android conformance verification. Windows, Linux, and other platform adapters are not implemented.
- Visual regression, cross-browser, screen-reader, and end-to-end usability verification.
- SSR/hydration strategy, package release/publishing, compatibility policy, and finalized token values.

A component is not considered production-ready because its contract or custom element exists. Its runtime behavior, tests, accessibility, responsive behavior, examples, and documentation must agree.

## Development

Build canonical token exports:

```sh
cd packages/tokens
npm test
npm run build
```

Run Web Component contract tests:

```sh
cd packages/web-components
npm test
```

Validate specifications:

```sh
python3 tools/validate_specs.py
```

To preview the browser examples, build tokens first, then serve the repository root over HTTP. Open `examples/web/showcase.html` for the full 20-component visual showcase (light/dark theme and interactive examples), or `examples/web/basic.html` for the compact lab.

## Status

Active development. UI-UX is standalone and component-first. Contracts and adapters are versioned independently while the framework is pre-1.0. The native adapters are experimental; their presence does not imply verified compilation or production readiness.
