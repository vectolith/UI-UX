# Vectolith UI/UX

A cross-platform UI/UX engineering system by Vectolith Labs.

Vectolith Library is the shared design language, UX methodology, machine-readable interface specification, reusable pattern system, and native implementation ecosystem for Vectolith products.

It covers web, mobile, desktop, developer tools, AI and agent interfaces, cloud infrastructure, games, 3D and immersive experiences, and embedded interfaces. It is not React-only and does not prescribe a single language or rendering engine.

## What is in this repository

- **UX methodology:** discovery, research operations, information architecture, journeys, task flows, interaction design, evaluation and handoff.
- **Design foundations:** semantic tokens, typography, color, spacing, shape, density and motion.
- **Component and experience-pattern contracts:** machine-readable definitions for anatomy, properties, variants, states, accessibility, motion, failure modes and acceptance criteria.
- **Platform guidance:** responsive/adaptive behavior, localization, web implementation and native platform adapter requirements.
- **Reference implementation:** framework-neutral Web Components as the first web adapter.
- **Dimensional and immersive capabilities:** optional 2.5D/3D scene and interaction contracts, Figma interaction primitives, perspective studies and TypeScript validators. 2D, 3D and hybrid representations are all supported; no product is required to use 3D.
- **Tooling:** TypeScript contract validation and canonical token exporters.

## Creation environment and architecture

**Figma is the primary creation environment.** Visual systems, components, variants, variables, dimensional compositions, prototypes and motion are authored there. Portable JSON/TypeScript contracts describe semantics and behavior; native platform adapters implement those contracts. [Open the Vectolith Library Figma workspace](https://www.figma.com/design/UJi92DooJ0sdaUgNwBtw0I). See [Figma-first workflow](docs/figma-first-workflow.md), [immersive and dimensional interaction model](docs/spatial-interaction-model.md), and [dimensional rendering adapters](docs/dimensional-rendering-adapters.md).

See:
- [Architecture](docs/architecture.md)
- [UX methodology](docs/ux-methodology.md)
- [Design principles](docs/design-principles.md)
- [Component authoring](docs/component-authoring.md)
- [Accessibility](docs/accessibility.md)
- [Responsive and adaptive design](docs/responsive-and-adaptive-design.md)
- [Localization and content](docs/localization-and-content.md)
- [Design QA](docs/design-qa.md)
- [Governance](docs/governance.md)
- [Platform coverage matrix](docs/platform-matrix.md)
- [API and event contract](docs/api-contract.md)
- [Implementation status](docs/implementation-status.md)
- [Pattern library](docs/pattern-library.md)
- [Research plan template](docs/ux-artifacts/research-plan.template.md)
- [Journey map template](docs/ux-artifacts/journey-map.template.md)
- [Usability test template](docs/ux-artifacts/usability-test.template.md)
- [Interaction and motion](docs/interaction-and-motion.md)
- [Contributing](CONTRIBUTING.md)

## Repository map

```text
docs/                       UX, accessibility, design, platform and governance guides
specs/schemas/              JSON Schemas for tokens and component contracts
specs/tokens/               Canonical semantic token source
specs/components/           Machine-readable component contracts
specs/patterns/             Machine-readable experience-pattern contracts
specs/spatial/              Optional dimensional scene, interaction and manipulation contracts
packages/core-spec/         TypeScript types and structural validators
packages/tokens/            CSS and native interchange token exporters
packages/web-components/    Framework-neutral web reference adapter
examples/web/               Runnable browser example
tools/                       Local specification validation
```

## Current implementation

Implemented:
- Token and component JSON Schemas.
- Initial semantic token document (values remain provisional pending final brand-source reconciliation).
- Button, Text Field, Checkbox, Switch, Dialog, Tabs, Tooltip, Radio Group, Select, Slider, Progress, Alert, Toast, Accordion, Breadcrumbs, Pagination, Badge, Card, Avatar and Separator contracts.
- Application Shell, Command Palette and Data Table experience patterns.
- Optional dimensional scene, interaction and manipulation contracts, with TypeScript validation for scene, interaction and manipulation semantics.
- Figma immersive interaction kit with ten reusable interaction sets (30 variants), four dimensional component sets (12 variants), native click-to-state prototypes, and editable 3D composition studies.
- TypeScript contract types and structural validation.
- Token export to CSS custom properties and native interchange JSON.
- Initial Web Component adapters for all 20 foundational component contracts; several are semantic shells and remain early-stage.
- Opt-in Card surface materials (solid, elevated, glass) with semantic tokens, opaque fallback, reduced-transparency handling, and forced-colors handling.
- Platform adapter conformance contract defining independent native implementations, capability manifests, and release gates.
- Browser example and documented event conventions.
- UX, accessibility, responsive, localization, component authoring, QA, motion, governance, platform coverage and research artifact templates.
- Dependency-free Python validation of JSON specifications and contracts.
- Dependency-free local specification validation and Node-based package tests.

Not yet complete:
- Complete runtime coverage for all specified components and experience patterns.
- Native iOS, Android, Windows, macOS, Linux, game-engine, 3D and embedded adapters.
- Production-ready form-associated controls, full dialog/tab implementations, SSR/hydration strategy and browser compatibility matrix.
- Automated visual regression, full accessibility automation and manual assistive-technology verification.
- Package release/publishing, compatibility policy and finalized brand tokens.
- Production-grade 3D rendering, scene editing and interaction runtime; Figma studies and portable contracts do not provide that runtime.

Figma is the creation environment and visual source of truth. Figma 3D studies and components are editable design assets, not proof that corresponding runtime adapters exist. A passing build does not establish WCAG conformance or usability.

The initial experience-pattern schema and contracts define application shell, command palette and data table patterns. Research-plan, journey-map and usability-test templates provide repeatable UX artifacts.

## Development

Each package contains its own scripts and local instructions. Run all configured local checks from the repository root (after installing TypeScript in the core package):

```sh
cd packages/core-spec && npm install
cd ../..
sh tools/verify-local.sh
```

For only the dependency-free contract check:

```sh
python3 tools/validate_specs.py
```

## Status

Active implementation. Contracts and packages are versioned independently while the system is pre-1.0. Breaking contract changes must be documented and tested.
