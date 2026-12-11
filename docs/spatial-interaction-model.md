# Spatial interaction model

Vectolith Library treats spatial interaction as a first-class interface domain for 2D, 2.5D, 3D, and immersive environments.

## Scene model

A scene is a versioned graph of entities. Entities have stable IDs, parent relationships, local transforms, optional geometry/material references, semantic roles, constraints, and interaction capabilities. World transforms are derived from the parent chain; local transforms remain editable.

Coordinate systems must be declared. A scene may use a right-handed or left-handed basis, but adapters must not silently mix conventions. Units must be explicit or declared at the scene root.

## Camera and projection

A camera contract includes projection mode, field of view or orthographic scale, near/far clipping, position, orientation, target, and navigation limits. Camera operations include orbit, pan, dolly/zoom, focus selection, frame all, and reset. The UI must expose the current projection and a reliable recovery action.

## Selection and manipulation

Selection supports single, additive, range, and hierarchical selection where appropriate. A transform gizmo exposes translation, rotation, and scale axes with screen-reader and keyboard alternatives. Snapping, axis constraints, numeric entry, pivot editing, and undoable operations are explicit behaviors.

## Depth semantics

Depth is both geometry and information hierarchy. Components that overlap must retain legible labels and selection affordances. Depth labels, layer ordering, and an accessible hierarchy view provide a non-spatial representation. Avoid using depth alone to signal status, ownership, or urgency.

## Motion authoring

Motion is represented as timelines, tracks, keyframes, easing, and constraints. The editor supports scrubbing, playback, pause, step, loop preview, track selection, and duration changes. Runtime motion should honor reduced-motion settings and avoid forced camera movement.

## Spatial comfort

Provide controls for motion intensity, camera speed, field of view where applicable, depth effects, and planar fallback. Respect user preferences and platform comfort guidance. Never make a fast camera movement the only way to reach important content.

## Collaboration and history

Scene edits are undoable. Selection and camera state are distinct from document state. Collaboration should distinguish shared document edits from local viewport preferences. Conflict resolution must not silently discard transform or hierarchy changes.

## Performance budgets

The authoring UI should expose scene complexity and render diagnostics. Runtime targets must be profiled on representative devices; do not promise frame rates without measurement. Degrade visual effects before reducing input responsiveness or hiding semantic content.

## Figma relationship

Figma is the primary creation environment for Vectolith Library. Figma components, variables, prototypes, and motion studies define the authored design language. The spatial scene contract below is the portable bridge to native and web runtime adapters; it does not claim Figma is a runtime 3D engine.
