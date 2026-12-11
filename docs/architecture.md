# Architecture

## Purpose

Define a stable, framework-independent contract for Vectolith UI/UX and allow each target platform to implement that contract using native conventions. **Figma is the primary creation environment** for visual design, design-system assets, component composition, prototypes, and motion. Portable specifications and runtime adapters are synchronized from that authored design system; they do not displace Figma as the creation surface.

## System layers

### 1. Design language

The design language defines identity, semantic color, typography, spacing, sizing, shape, elevation, iconography, density, and motion principles. Product surfaces consume semantic roles rather than inventing unrelated local values.

### 2. Experience specifications

Experience specifications describe user goals and complete flows: entry conditions, navigation, states, actions, feedback, validation, errors, recovery, permissions, and completion criteria.

### 3. Component and pattern contracts

Each component or pattern has a machine-readable and human-readable contract covering purpose, appropriate use, anatomy, semantic structure, properties, variants, responsive behavior, states, transitions, input modalities, accessibility, motion, validation, performance, and tests.

### 4. Platform adapters

Adapters translate the canonical contract into idiomatic platform implementations. They may differ internally where platform conventions require it, but must preserve specified user-facing semantics and behavior.

Potential targets include browser DOM, web component systems, major web frameworks, iOS, Android, Windows, macOS, Linux, game engines, spatial runtimes, and embedded environments.

### 5. Verification

Verification combines schema validation, unit and interaction tests, accessibility checks, visual regression, platform conformance, and usability evidence. Visual resemblance alone is not proof of usability or accessibility.

## Dependency direction

Platform adapters depend on specifications and shared design foundations. Specifications must not depend on a specific adapter. Documentation describes the contract and records platform deviations.

## Canonical data

Where practical, tokens, component metadata, and conformance cases should use versioned machine-readable formats. Human-readable documentation remains required; machine-readable files do not replace explanation.

## Initial implementation sequence

1. Establish token and component schemas.
2. Define naming, versioning, and compatibility rules.
3. Implement framework-neutral reference fixtures and conformance tests.
4. Build the first web adapter.
5. Validate the adapter against accessibility and interaction contracts.
6. Add further adapters based on tested demand.

## Non-goals

- Forcing every platform into a web runtime.
- Translating one language's source code mechanically into another.
- Treating visual similarity as proof of usability or accessibility.
- Making speculative 3D effects mandatory for ordinary product interfaces.
