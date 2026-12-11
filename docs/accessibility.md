# Accessibility Standard

Accessibility is a release requirement, not an optional enhancement. Each component and user flow must document its semantics, keyboard behavior, focus behavior, state announcements, contrast requirements, text scaling behavior, and reduced-motion behavior.

## Baseline

Use WCAG 2.2 Level AA as the baseline target for applicable web experiences. Native platforms must also follow their platform accessibility APIs and conventions. Conformance claims require testing; this document alone does not establish conformance.

## Interaction

- All essential functionality must be operable without a pointer.
- Focus order must follow a meaningful sequence.
- Focus must remain visible and must not be obscured by sticky or overlay content.
- Provide keyboard alternatives for pointer-driven interactions.
- Do not create keyboard traps except where a documented modal interaction requires contained focus, with predictable entry and exit.

## Semantics

- Prefer native platform controls and semantic elements.
- Provide programmatic names, roles, values, and relationships.
- Associate labels, descriptions, instructions, and validation feedback with their controls.
- Announce important asynchronous status changes without repeatedly interrupting users.

## Visual presentation

- Validate text and non-text contrast against the applicable criteria.
- Do not use color as the only indicator of state or meaning.
- Support text resizing and user display preferences.
- Avoid clipping essential content at increased text sizes and narrow viewports.

## Motion and sensory considerations

- Respect operating-system and browser reduced-motion preferences.
- Avoid flashing content that can trigger photosensitive responses.
- Do not make essential information available only through animation, sound, or spatial depth.

## Verification

Every release candidate should include automated accessibility checks and manual keyboard and assistive-technology review. Automated checks are necessary but do not prove accessibility.
