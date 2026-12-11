# Contributing

## Contribution standard

Contributions should improve the quality, consistency, accessibility, or implementation clarity of the Vectolith UI/UX system.

## Before proposing a change

- Identify the user problem or design-system gap.
- State affected platforms and input modalities.
- Check existing foundations, patterns, and component contracts.
- Distinguish evidence from assumptions.
- Consider accessibility, localization, responsive behavior, and failure states.

## Component and pattern proposals

A proposal should include purpose and non-goals; anatomy and semantic structure; variants and configuration; interaction states and transitions; keyboard, touch, and alternative-input behavior; accessibility requirements; responsive and localization behavior; motion and reduced-motion behavior; examples and acceptance criteria; and test and documentation requirements.

## Implementation expectations

- Prefer semantic, maintainable, platform-idiomatic code.
- Keep specifications independent of implementation frameworks.
- Avoid introducing dependencies without a clear need.
- Include tests for behavior, edge cases, and accessibility.
- Document platform-specific deviations and their rationale.
- Do not claim conformance without running the relevant checks.

## Review checklist

- Does the change solve a defined user problem?
- Is it consistent with the Vectolith design language?
- Are all meaningful states represented?
- Are keyboard and assistive-technology interactions covered?
- Does it work with responsive layouts and text scaling?
- Are motion and performance implications documented?
- Are examples and migration implications clear?
