# Immersive and dimensional interaction model

Vectolith Library supports conventional 2D interfaces, dimensional 2.5D compositions, full 3D scenes, and hybrid experiences. These are design capabilities—not separate products or mandatory presentation modes. Choose the least complex representation that communicates the task clearly. Use 3D when physical relationships, depth, manipulation, simulation, orientation, or immersion materially improve the experience.

## Representation model

- **2D:** planar layouts, documents, forms, tables, navigation, dashboards and other information-dense tasks.
- **2.5D:** layered surfaces, parallax, perspective, depth cues and dimensional transitions while retaining a primarily planar interaction model.
- **3D:** navigable scenes, objects with volume, camera projection, transforms, lighting/materials and direct spatial manipulation.
- **Hybrid:** a 3D viewport or object paired with conventional panels, forms, timelines, inspectors, lists or accessible hierarchy views.

The choice is contextual. A product may combine these modes, and a single workflow may move between them without losing selection, context or task state.

## Scene model

When a task needs a real scene, represent it as a versioned graph of entities. Entities have stable IDs, parent relationships, local transforms, optional geometry/material references, semantic roles, constraints and interaction capabilities. World transforms are derived from the parent chain; local transforms remain editable.

Coordinate systems must be declared. A scene may use a right-handed or left-handed basis, but adapters must not silently mix conventions. Units must be explicit or declared at the scene root.

## Camera and projection

A camera contract includes projection mode, field of view or orthographic scale, near/far clipping, position, orientation, target and navigation limits. Camera operations may include orbit, pan, dolly/zoom, focus selection, frame all and reset. Expose the current projection and a reliable recovery action whenever camera navigation is part of the task.

Perspective is not mandatory. Orthographic projection is appropriate for technical, diagrammatic, CAD-like or isometric work where stable scale and parallel edges matter.

## Selection and manipulation

Where direct scene editing is required, selection supports single, additive, range and hierarchical selection as appropriate. A transform gizmo may expose translation, rotation and scale axes with screen-reader and keyboard alternatives. Snapping, axis constraints, numeric entry, pivot editing and undoable operations must be explicit behaviors.

Do not add editor controls to experiences that only need to display or explore a 3D object. Viewer, configurator, simulation, game, and authoring workflows have different interaction requirements.

## Depth semantics

Depth is both geometry and information hierarchy. Components that overlap must retain legible labels and selection affordances. Depth labels, layer ordering and an accessible hierarchy view provide a planar representation. Avoid using depth alone to signal status, ownership or urgency.

Layering must not hide essential controls or make important content unreachable. Maintain stable hit targets and predictable focus order even when objects overlap visually.

## Motion and spatial comfort

Motion may be represented as timelines, tracks, keyframes, easing and constraints when authoring requires it. Runtime motion should honor reduced-motion settings and avoid forced camera movement.

Avoid disorienting depth changes, rapid parallax and motion that follows pointer movement without user control. Provide controls for motion intensity, camera speed, field of view where applicable, depth effects and planar fallback. Never make a fast camera movement the only way to reach important content.

## Accessibility and fallback

Every essential 3D task must have an accessible path. Depending on the task, provide:
- Keyboard operation and equivalent commands.
- Screen-reader names, roles, state and hierarchy.
- A planar list, tree, table, inspector or structured detail view.
- Reduced-motion behavior and a way to disable nonessential parallax.
- Stable focus and selection indicators that do not rely on color or depth alone.
- Alternatives to precision gestures, drag-only operations and camera-dependent navigation.

A fallback must preserve the task's meaning and available actions, not merely show a static screenshot.

## Collaboration, history and performance

Scene edits are undoable. Selection and camera state are distinct from document state. Collaboration should distinguish shared document edits from local viewport preferences. Conflict resolution must not silently discard transform or hierarchy changes.

Profile rendering and interaction on representative devices. Do not promise frame rates without measurement. Degrade expensive visual effects before reducing input responsiveness or hiding semantic content. Provide conventional 2D rendering paths for constrained devices and workflows.

## Figma relationship

Figma is the primary creation environment for Vectolith Library. Figma components, variables, prototypes, 3D transforms and motion studies define authored design intent. Figma's spatial and 3D studies are editable design artifacts; they are not themselves a production 3D runtime.
