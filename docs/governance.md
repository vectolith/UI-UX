# Design-system governance

## Sources of truth

- Token values and semantics: specs/tokens.
- Component behavior and APIs: specs/components.
- Experience patterns: specs/patterns.
- UX methods and quality requirements: docs.
- Platform-specific implementation: packages and platform adapter repositories.

Figma is the visual exploration and review surface. A Figma component does not supersede a machine-readable contract unless the contract is deliberately updated and reviewed.

## Change classes

- Patch: correction that does not change public behavior or meaning.
- Minor: additive token, property, variant, component, or pattern capability.
- Major: removal or incompatible change to public behavior, semantics, or contract.

## Proposal requirements

Every change includes rationale, affected users and platforms, alternatives considered, accessibility impact, localization impact, responsive impact, migration impact, and test evidence.

## Review gates

1. Specification and schema validation.
2. UX and content review.
3. Accessibility review.
4. Platform adapter review.
5. Automated tests and relevant manual verification.
6. Documentation and migration updates.

A design change is not complete when only its visual treatment changes. Contracts, implementation, tests, and documentation must remain aligned.

## Deprecation

Deprecations identify the affected version, replacement, migration path, and intended removal version. Do not silently change semantics in a patch release.

## Release readiness

A release candidate must publish supported platform and browser matrices, known limitations, accessibility verification scope, package compatibility, migration notes, and reproducible test results. Do not claim certification based only on automated checks.
