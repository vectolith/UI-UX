# UI-UX

A standalone, component-only UI/UX framework by Vectolith Labs.

![VECTOLITH UI-UX component gallery](assets/component-gallery.svg)

*Visual overview of the component system. The [interactive component showcase](examples/web/showcase.html) lets you try the controls, flip between light and dark, filter components, and inspect markup.*

### Component screenshots

The repository includes a Playwright capture script at `tools/capture-component-previews.mjs`. It renders the actual Web Component showcase and captures each component group into `assets/components/`. Run it after building tokens and installing Playwright:

```sh
node packages/tokens/src/build.mjs
npm install --no-save playwright
npx playwright install chromium
node tools/capture-component-previews.mjs
```

The GitHub Actions workflow at `.github/workflows/component-previews.yml` can commit refreshed screenshots when a runner is available. No live-rendered PNGs are currently published; the earlier illustrative mockups have been removed.

UI-UX is a reusable component library. It defines component contracts, semantic design tokens, interaction and accessibility behavior, platform adapters, and visual examples. It is not an application, dashboard, application shell, product-specific interface, or shared runtime dependency of another Vectolith project.

## Scope

- **Component foundations:** semantic tokens for typography, color, spacing, shape, density, elevation, materials, and motion.
- **Component contracts:** anatomy, properties, variants, states, events, accessibility, responsive behavior, motion, and acceptance tests.
- **Web implementation:** framework-neutral Web Components as the first reference adapter.
- **Native adapters:** independent implementations of the same component contracts using platform-native APIs.
- **Composite components:** reusable combinations of components, such as command palettes, data tables, tabs, and pagination. These remain components—not application layouts or product workflows.
- **Design and verification:** portable JSON/TypeScript contracts, visual previews, automated tests, accessibility checks, and platform conformance evidence.

## Architecture

**Web components are the foundation, not the universal runtime.** The web adapter uses browser-native semantics. Native adapters implement the same component contracts with platform-native rendering, input, lifecycle, and accessibility APIs; they do not embed or depend on the web runtime.

See [Architecture](docs/architecture.md), [Component authoring](docs/component-authoring.md), [Figma-first workflow](docs/figma-first-workflow.md), and [Platform adapter contract](docs/platform-adapter-contract.md).

## Repository map

```text
docs/                       Component, accessibility, design and platform guidance
specs/schemas/              JSON Schemas for tokens and component contracts
specs/tokens/               Canonical semantic token source
specs/components/           Machine-readable component contracts
specs/patterns/             Optional composite-component contracts
specs/spatial/              Optional spatial component interaction contracts
packages/core-spec/         TypeScript types and structural validators
packages/tokens/            CSS and native interchange token exporters
packages/web-components/    Framework-neutral web reference adapter
packages/apple/             Experimental native SwiftUI component adapter
packages/android/           Experimental Android Jetpack Compose component adapter
examples/web/               Runnable component lab and visual showcase
tools/                       Local specification validation
```

## Apple appearance

The web components are styled as their own Apple-lookalike controls — there is no second layer and no parallel set of elements. `vl-button`, `vl-switch`, `vl-text-field`, `vl-tabs`, `vl-card`, `vl-dialog`, `vl-select`, `vl-slider` and the rest render with HIG proportions and materials out of the box: a 44pt minimum hit target, 51x31 switches, segmented-control tabs, filled 10px-radius fields, 16px cards and a blurred sheet dialog.

There is one token document (`specs/tokens/core.tokens.json`) carrying light values and a dark map, and every component reads it directly — no theme layer, no override pass. Light and dark appearances follow `prefers-color-scheme` — a white canvas in light, black in dark — and either one can be pinned with `data-vl-appearance` on any ancestor so a page and the components inside it always match. Reduced-transparency and forced-colors fallbacks are included. Clean-room code: no Apple assets, fonts or stylesheets.

## Implemented

- Canonical semantic token source, token schema, and CSS/native interchange exporters.
- Twenty foundational component contracts: Button, Text Field, Checkbox, Switch, Dialog, Tabs, Tooltip, Radio Group, Select, Slider, Progress, Alert, Toast, Accordion, Breadcrumbs, Pagination, Badge, Card, Avatar, and Separator.
- TypeScript contract types and structural validators.
- Initial Web Component adapters registered for all twenty foundational contracts.
- Optional Card materials (solid, elevated, glass) with semantic tokens and opaque, reduced-transparency, and forced-colors fallbacks.
- Experimental SwiftUI and Android Compose adapters. Both remain incomplete and have not passed full platform conformance.
- Button loading/disabled states and associated-form participation hooks for selected web controls.
- A browser component lab and responsive visual showcase covering the foundational components, materials, both appearances, and interactive examples.
- Component authoring, accessibility, localization, responsive behavior, motion, and QA guidance.

## Not yet complete

- Full browser-level verification of form submission, reset, validation, autofill, and fallback behavior.
- Complete runtime parity and interaction coverage across all twenty web components.
- Native platform compilation and full Apple/Android conformance verification. Windows and Linux adapters are not implemented.
- Visual regression, cross-browser, screen-reader, and end-to-end usability verification.
- SSR/hydration strategy, package release/publishing, compatibility policy, and finalized token values.

A component is not production-ready merely because its contract or custom element exists. Runtime behavior, tests, accessibility, responsive behavior, examples, and documentation must agree.

## Development

From the repository root:

```sh
npm run verify
```

The command installs the core-spec development dependency, validates specifications, type-checks and tests the core contracts, builds and tests token exports, and runs web component tests. It requires Python 3, npm, and Node.js 22+.

Individual package commands:

```sh
cd packages/core-spec && npm test
cd packages/tokens && npm test && npm run build
cd packages/web-components && npm test
python3 tools/validate_specs.py
```

To preview the browser examples, build tokens first, then serve the repository root over HTTP:

```sh
node packages/tokens/src/build.mjs
python3 -m http.server 8000
```

Open `examples/web/showcase.html` for the 20-component visual showcase or `examples/web/basic.html` for the compact lab.

## Status

Active development. UI-UX is standalone and component-first. Contracts and adapters are versioned independently while the framework is pre-1.0. Native adapters are experimental; their presence does not imply verified compilation or production readiness.
