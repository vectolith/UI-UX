# Figma-first creation workflow

Figma is the primary creation environment for Vectolith Library. Product experience design, visual exploration, 2D and 3D composition, component authoring, tokens, motion studies and design review begin in the Vectolith Figma workspace.

## Source-of-truth boundaries

- **Figma Design** is the authoring environment and canonical source for visual design, component composition, variables, styles, prototypes, 3D studies and motion studies.
- **Machine-readable specifications** are the portable contract layer. They record component semantics, properties, states, accessibility requirements, responsive behavior, interaction rules and optional dimensional-scene metadata in versioned form.
- **Platform adapters** implement those contracts with native APIs. They do not become the authority for visual design or redefine shared semantics.
- **Documentation and conformance fixtures** explain and test the relationship between Figma assets, contracts and runtime implementations.

A screenshot is never a substitute for editable Figma structure. A Figma component is not considered implemented in a runtime until an adapter and its tests exist.

## Choose the right representation

Design each experience around its task, platform and users—not around a preferred visual effect.

- Use **2D** for information density, forms, settings, documents, tables, navigation and precise workflows.
- Use **2.5D** for layered hierarchy, subtle perspective, parallax and dimensional transitions when they clarify relationships.
- Use **3D** when users need to inspect, orient, configure, manipulate or understand objects and environments in three dimensions.
- Use **hybrid composition** when a 3D canvas benefits from conventional controls, inspectors, lists, timelines or structured detail panels.

Do not turn every screen into a 3D scene. Do not flatten workflows whose core task depends on volume, depth or spatial relationships. Provide an equivalent planar path for essential tasks where 3D is used.

## Creation sequence

1. Define user goals, task constraints, platform capabilities and accessibility requirements.
2. Choose 2D, 2.5D, 3D or hybrid representation and document why it serves the task.
3. Explore and author in Figma using shared foundations, components and relevant 3D/immersive studies.
4. Establish variables, text styles, effect styles, component properties, variants and prototype interactions.
5. Specify the component or experience contract, including accessibility, responsive behavior, interaction states and planar alternatives.
6. Map Figma assets to portable contracts and implementation names. Preserve stable Figma node IDs and library keys in mapping metadata where available.
7. Implement platform-native adapters from the contract.
8. Validate visual fidelity against Figma, then test behavior, accessibility, localization, performance and platform conventions.
9. Record drift and feed approved changes back into Figma before changing downstream adapters.

## 3D and immersive composition principles

- Use actual depth, perspective, transforms, camera behavior, geometry and materials only where the experience benefits from them.
- Maintain a coherent coordinate system, projection model and hierarchy when a true scene is required.
- Keep essential controls discoverable; pair scenes with inspectors, lists, trees or other conventional controls when useful.
- Distinguish a 3D viewer, configurator, simulation, game and authoring tool. They do not need the same controls.
- Make camera movement user-controlled, reversible and predictable.
- Treat depth as semantic information. Layering must remain understandable in a planar alternative and must not obscure essential controls.
- Make authored motion previewable and inspectable; reduced-motion behavior is a designed state, not a disabled afterthought.
- Provide keyboard and non-spatial alternatives for every essential 3D action.
- Distinguish design-time scene composition from runtime rendering. Figma's 3D studies are editable design artifacts, not themselves a 3D runtime.

## Accessibility and comfort

Avoid forced camera motion, disorienting depth changes, rapid parallax and motion that follows pointer movement without user control. Provide stable focus, predictable navigation, depth labels, high-contrast selection, reduced-motion behavior and a planar mode. Do not encode state through depth or color alone.

## Change management

Changes to Figma foundations should be reconciled with token specifications and platform contracts in the same change set. If a Figma asset cannot be represented in the portable contract, document the gap rather than silently approximating it.
