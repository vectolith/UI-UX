# Composite component library

This catalogue documents reusable components assembled from foundational UI-UX components. It does not define application shells, page layouts, product workflows, or complete screens.

## Current composite components

- **Command Palette:** keyboard-first component for searching and invoking available actions.
- **Data Table:** structured component for comparing, sorting, selecting, and manipulating tabular data.

Tabs, pagination, dialogs, and other compositions are specified alongside their foundational component contracts where appropriate.

## Component acceptance

A composite component is ready for implementation only when its purpose, usage boundaries, anatomy, properties, states, events, keyboard and pointer behavior, accessibility, responsive behavior, content requirements, and observable acceptance criteria are documented.

## Extending the catalogue

Add a JSON document under `specs/patterns/` conforming to `specs/schemas/pattern.schema.json`. The document must describe a reusable component composition with explicit behavior and acceptance criteria. Do not add application frames, navigation shells, product-specific workflows, or prescribed product screens.
