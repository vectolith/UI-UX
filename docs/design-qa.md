# Design quality assurance

Quality is evaluated at the contract, implementation, and user-outcome levels.

## Contract review

- Purpose and non-goals are explicit.
- Anatomy, semantics, properties, variants, and states are complete.
- Keyboard, touch, alternative input, and focus behavior are documented.
- Responsive, localization, content, and failure states are covered.
- Motion, reduced motion, and performance budgets are specified.
- Tests and acceptance criteria are observable.

## Implementation review

- Native semantics are used where possible.
- No inaccessible custom interaction replaces a native control without justification.
- Focus order and focus restoration are correct.
- Loading, empty, error, disabled, and read-only states are implemented.
- User input is preserved on recoverable errors.
- No critical information is conveyed by color or motion alone.
- Layout works with zoom, text scaling, localization, and dynamic content.
- Runtime cost and bundle impact are measured.

## Verification layers

1. Schema and static validation.
2. Unit and state-transition tests.
3. Keyboard and interaction tests.
4. Automated accessibility checks.
5. Manual assistive-technology review.
6. Responsive and visual regression tests.
7. Usability evaluation with representative tasks.

Automated accessibility tools find only a subset of issues. A passing automated scan is not an accessibility certification.

## Defect severity

- Blocker: prevents a critical task or creates serious accessibility or data-loss risk.
- Critical: major workflow failure with no reasonable workaround.
- Major: substantial friction or a common failure.
- Minor: limited usability or visual inconsistency.
- Informational: polish or documentation issue.

Release notes must disclose unresolved blockers and known limitations.
