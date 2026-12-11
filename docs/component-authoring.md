# Component authoring standard

A component is a reusable interaction contract, not merely a styled element.

## Required contract

1. User problem, purpose, and explicit non-goals.
2. Anatomy and semantic element or role.
3. Public properties, events, slots, and defaults.
4. Variants and composition rules.
5. States, transitions, and state persistence.
6. Keyboard, pointer, touch, and alternative-input behavior.
7. Accessible name, description, role, value, and announcements.
8. Responsive, localization, and content-overflow behavior.
9. Motion, reduced-motion behavior, and performance limits.
10. Examples, acceptance criteria, and test cases.
11. Platform deviations and migration notes.

## API design

Prefer controlled and uncontrolled modes only when both have clear semantics. Avoid boolean property proliferation and ambiguous names. Events should describe completed user intent and expose stable, documented detail. Do not emit duplicate change events for one interaction.

## Composition

Expose slots or composition APIs where they improve flexibility. Do not require consumers to reach into private implementation details. Document whether nested interactive elements are valid.

## Visual states

At minimum consider rest, hover, focus-visible, pressed, selected, disabled, read-only, loading, invalid, and success where relevant. Not every component uses every state; document why a state is inapplicable.

## Deprecation

Deprecate before removal when feasible. Document replacement, first deprecated version, removal target, and migration path. Breaking changes require a major version.
