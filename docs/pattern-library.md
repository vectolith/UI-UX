# Experience pattern library

Patterns describe repeatable end-to-end interaction structures. They are more contextual than components and must include failure, recovery, accessibility, responsive, and acceptance requirements.

## Current patterns

- Application Shell: persistent navigation and product frame.
- Command Palette: keyboard-first action discovery and invocation.
- Data Table: structured record comparison and manipulation.

## Pattern acceptance

A pattern is ready for implementation only when its user problem, usage boundaries, anatomy, primary and alternate flows, failure and recovery behavior, accessibility, responsive behavior, content requirements, and observable acceptance criteria are documented.

## Extending the catalogue

Add a JSON document under specs/patterns/ conforming to specs/schemas/pattern.schema.json. Add representative examples and tests. Avoid treating a visual layout as a pattern unless it captures behavior and task outcomes.
