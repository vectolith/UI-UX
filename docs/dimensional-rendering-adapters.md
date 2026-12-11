# Dimensional rendering adapters

Vectolith Library defines dimensional interaction semantics without requiring a specific rendering engine. A platform adapter translates the scene and manipulation contracts into the native capabilities of its target.

## Responsibilities

An adapter owns renderer lifecycle, GPU resource management, scene submission, input-device integration, hit testing, accessibility bridging, and synchronization between rendered state and the product's application state. The shared contracts describe intent; they do not prescribe a renderer's object model or execution loop.

## Rendering backends

| Target | Suitable implementation paths | Adapter responsibilities |
|---|---|---|
| Web | WebGL or WebGPU through a product-selected renderer | Canvas lifecycle, device loss, pointer/touch input, DOM focus and accessible controls |
| iOS / iPadOS | Metal-backed native frameworks and platform 3D APIs | Gesture recognizers, VoiceOver semantics, lifecycle and thermal constraints |
| Android | Vulkan/OpenGL ES or platform-supported rendering APIs | Touch and controller input, TalkBack semantics, lifecycle and device capability tiers |
| Windows / Linux / macOS | Vulkan, Direct3D, Metal, OpenGL or a selected cross-platform renderer | Windowing, input abstraction, GPU capability detection and native accessibility |
| Game / simulation runtimes | Engine-native scene and input systems | Map shared selection, transform, camera and history semantics into engine-native behavior |

These are implementation choices, not dependencies of the core contract. A product may use a 2D or 2.5D presentation even when its platform supports 3D.

## Contract mapping

- `specs/spatial/scene.schema.json` defines scene identity, coordinate convention, units, projection and entity hierarchy.
- `specs/spatial/interaction.schema.json` defines input modality, action, feedback and accessible alternatives.
- `specs/spatial/manipulation.schema.json` defines selection, hit-testing intent, transform modes, axis constraints, snapping, camera controls and history behavior.
- The Figma dimensional component sets define the visual states for object selection, transform handles, camera controls and selection bounds.

## Interaction invariants

1. Selection state is application state; a renderer highlight is only its visual representation.
2. A manipulation gesture is transactional: begin, update, commit or cancel. Continuous pointer movement should not create an unbounded undo history.
3. Camera navigation must not steal focus from semantic controls or make content unreachable.
4. Locked objects communicate why manipulation is unavailable; they must not look identical to an active object.
5. Hit testing must have a deterministic fallback for overlapping or occluded targets.
6. Transform space, pivot and axis constraints must be explicit when ambiguity could change the result.
7. Undo and redo operate on committed semantic operations, not renderer-specific transient frames.

## Accessibility and fallback

Every dimensional action needs a keyboard equivalent and a planar alternative. Runtime adapters must provide stable focus, meaningful object names and state announcements, non-color selection cues, and reduced-motion behavior. Camera movement must never be the only way to reveal essential information. If a device cannot sustain the intended scene, degrade geometry, effects or dimensional depth before removing core task functionality.

## Non-goals

This contract is not a 3D editor implementation, renderer, physics engine, asset pipeline or GPU abstraction. It is a portable interaction boundary that products can implement with the backend appropriate to their platform.
