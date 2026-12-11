# Figma-first creation workflow

Figma is the primary creation environment for Vectolith Library. Product experience design, visual exploration, spatial composition, component authoring, tokens, motion studies, and design review begin in the Vectolith Figma workspace.

## Source-of-truth boundaries

- **Figma Design** is the authoring environment and canonical source for visual design, component composition, variables, styles, prototypes, and motion studies.
- **Machine-readable specifications** are the portable contract layer. They record component semantics, properties, states, accessibility requirements, responsive behavior, interaction rules, and spatial-scene metadata in versioned form.
- **Platform adapters** implement those contracts with native APIs. They do not become the authority for visual design or redefine shared semantics.
- **Documentation and conformance fixtures** explain and test the relationship between Figma assets, contracts, and runtime implementations.

A screenshot is never a substitute for editable Figma structure. A Figma component is not considered implemented in a runtime until an adapter and its tests exist.

## Creation sequence

1. Explore and author in Figma using the shared foundations and component library.
2. Establish variables, text styles, effect styles, component properties, variants, and prototype interactions.
3. Specify the component or experience contract, including accessibility and responsive behavior.
4. Map Figma assets to portable contracts and implementation names. Preserve stable Figma node IDs and library keys in mapping metadata where available.
5. Implement platform-native adapters from the contract.
6. Validate visual fidelity against Figma, then test behavior, accessibility, localization, performance, and platform conventions.
7. Record drift and feed approved changes back into Figma before changing downstream adapters.

## Spatial authoring principles

Spatial UI is not a conventional flat dashboard with a few floating cards. It is an authoring environment that makes space, depth, hierarchy, motion, and relationships first-class design dimensions.

- Compose in a manipulable world with selectable objects, depth-aware grouping, spatial constraints, anchors, and reference planes.
- Make the camera model explicit: perspective or orthographic projection, orbit, pan, dolly, focus, and reset.
- Expose transforms as inspectable values: position, rotation, scale, pivot, and coordinate space.
- Treat depth as semantic information. Layering must remain understandable in a 2D fallback and must not obscure essential controls.
- Make motion authored, previewable, scrubbable, and inspectable; reduced-motion behavior is a designed state, not a disabled afterthought.
- Provide keyboard and non-spatial alternatives for every essential spatial action.
- Support selection, hierarchy, snapping, alignment, grouping, constraints, history, and scene diagnostics.
- Distinguish design-time spatial authoring from runtime rendering. Figma's spatial scene studies are editable design artifacts; they are not themselves a 3D runtime.

## Spatial comfort and accessibility

Avoid forced camera motion, disorienting depth changes, rapid parallax, and motion that follows pointer movement without user control. Provide stable focus, predictable navigation, depth labels, high-contrast selection, reduced-motion previews, and a planar mode. Do not encode state through depth or color alone.

## Change management

Changes to Figma foundations should be reconciled with token specifications and platform contracts in the same change set. If a Figma asset cannot be represented in the portable contract, document the gap rather than silently approximating it.
