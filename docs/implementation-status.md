# Implementation status

This document records shipped repository artifacts separately from planned work.

## Implemented in the repository

- Canonical semantic token JSON document and token schema.
- Component and experience-pattern schemas.
- Component contracts for button, text field, checkbox, switch, dialog, tabs, tooltip, radio group, select, slider, progress, alert, toast, accordion, breadcrumbs, pagination, badge, card, avatar, and separator.
- Experience patterns for application shell, command palette, and data table.
- TypeScript structural validators and type definitions.
- CSS and native interchange token export.
- Initial Web Component adapters registered for all 20 foundational contracts. Several are semantic/native shells and are not yet contract-complete.
- Python structural validation script for JSON specifications.
- UX methodology, accessibility, responsive, localization, governance, platform, component-authoring, and QA documentation.
- Research plan, journey map, and usability test templates.\n- Figma-first creation workflow and spatial interaction model.\n- Spatial scene and interaction JSON Schemas with example scene and orbit interaction contracts.\n- TypeScript spatial scene and interaction types and structural validators.\n- Figma spatial authoring environment with editable 3D scene, perspective viewport, transform inspector, scene timeline, and restrained 6-second 3D idle motion.\n- Figma spatial interaction kit with eight component sets and 24 variants across object states, depth markers, viewport tools, transform axes, scene entities, camera controls, timeline keyframes, and spatial anchors.\n- Figma spatial interaction kit with three reusable component sets and nine state variants, bound to existing semantic variables.

## Known incomplete work

- The Web Component adapter remains early-stage. Form association, robust state synchronization, full component parity, browser compatibility, SSR/hydration, and comprehensive DOM/assistive-technology tests are not complete. Registration tests do not verify rendered browser behavior.
- No React, Vue, Svelte, Angular, iOS, Android, desktop, game-engine, spatial-runtime, or embedded runtime adapters are implemented. The new Figma spatial studio is an editable design artifact, not a running 3D application.
- No complete live documentation site or interactive playground is implemented.
- Visual regression, cross-browser, manual screen-reader, and end-to-end usability verification are incomplete.
- Token values are provisional pending authoritative brand-token reconciliation.
- Generated Android and Swift JSON are interchange artifacts, not compiled native resource or Swift packages.
- Local tests and browser behavior still require execution in a real development environment; this session has not established a passing test result.

## Definition of done

A component or pattern is complete only when its contract, platform implementation, examples, automated tests, accessibility verification, responsive behavior, localization behavior, and documentation agree. A Figma frame or schema alone does not satisfy this definition.
