# Figma artifact map

Figma is the primary visual creation environment for Vectolith Library. This map connects authored Figma assets to portable repository contracts. Node IDs refer to the current Figma file and must be rechecked if assets are moved or recreated.

File: [Vectolith Library](https://www.figma.com/design/UJi92DooJ0sdaUgNwBtw0I)

## Current pages and studies

| Artifact | Figma node | Purpose |
|---|---:|---|
| VECTOLITH LIBRARY | `0:1` | Shared foundations, components, patterns, graphics, tokens and documentation |
| Immersive interaction kit | `55:179` | Reusable interaction primitives for dimensional and immersive experiences |
| 3D interface composition | `62:3` | Native 3D perspective study with layered content, context and navigation planes |
| 3D object study / isometric cube | `63:2` | Three-face isometric volumetric object with exact orthographic transforms |
| Form controls / accessible states | `60:2` | Form-control specimens and accessible interaction states |

There is no standalone spatial creation environment. Spatial techniques are part of the broader immersive design capability and are applied only when they serve the product and task.

## Immersive interaction component sets

| Family | Figma node | Variants |
|---|---:|---|
| Immersive Node | `55:189` | Default, Selected, Locked |
| Depth Marker | `55:196` | Default, Mid, Far |
| Viewport Tool | `55:203` | Default, Active, Disabled |
| Transform Axis | `56:15` | Default, Active, Disabled |
| Scene Entity | `56:23` | Default, Selected, Locked |
| Camera Control | `56:31` | Default, Active, Disabled |
| Timeline Keyframe | `56:39` | Default, Selected, Muted |
| Immersive Anchor | `56:47` | Default, Active, Resolved |
| Scene Tree Row | `57:16` | Default, Selected, Hidden |
| View Gizmo | `57:32` | Perspective, Top, Side |

The Scene Tree Row and View Gizmo families bind their color fills to existing Vectolith semantic variables. They provide reusable hierarchy and camera-orientation controls.

## Prototype wiring

Thirty native Figma interactions are attached across the 30 variants. Three-state families cycle through their defined states; Scene Tree Row cycles Default → Selected → Hidden → Default, and View Gizmo cycles Perspective → Top → Side → Perspective. Transitions use Smart Animate with a 180 ms ease-out. The source variants were read back and verified with one interaction each.

## Dimensional interaction component library

The dimensional interaction board is authored on the existing Immersive interaction kit page. It contains four reusable Figma component sets, each with three state variants:

| Family | Figma node | Variants |
|---|---:|---|
| 3D Object | `65:19` | Idle, Selected, Locked |
| Transform Handle | `65:44` | Idle, Active, Disabled |
| Camera Control | `65:64` | Idle, Active, Disabled |
| Selection Bounds | `65:96` | Idle, Selected, Locked |

The board is `65:2`. These are reusable visual state components, not a renderer or working 3D manipulation engine. The components define visual feedback; product runtime state and actual hit-testing/manipulation remain the responsibility of platform adapters.

## 3D study

The 3D interface composition (`62:3`) contains a shared perspective scene (`62:5`) and three independently posed interface planes (`62:7`, `62:11`, `62:15`). The isometric object study (`63:2`) contains a three-face cube assembly (`63:5`) with independently transformed front, left and top faces (`63:6`–`63:8`). Both demonstrate native Figma 3D transforms rather than flat illustrations. They are visual studies, not a production 3D runtime or a complete 3D component library.

## Portable contract mapping

| Figma concern | Repository contract |
|---|---|
| Scene graph and object hierarchy | `specs/spatial/scene.schema.json` |
| Local position, rotation, scale and pivot | `SpatialTransform` in `packages/core-spec/src/index.ts` |
| Camera projection | Scene `projection` contract |
| Orbit, pan, dolly, focus, selection and manipulation | `specs/spatial/interaction.schema.json` and `specs/spatial/manipulation.schema.json` |
| Selection bounds, transform handles, camera controls and undo/redo behavior | `specs/spatial/manipulation.schema.json` and `docs/dimensional-rendering-adapters.md` |
| Keyboard, planar and reduced-motion alternatives | Interaction `accessibility` contract |
| Motion tracks and keyframes | `docs/interaction-and-motion.md` and `docs/spatial-interaction-model.md` |

These contracts describe optional dimensional capabilities within a cross-platform UI/UX system. They do not require every product or screen to use 3D.

## Maintenance rules

- Figma owns visual decisions, component composition, variants, prototypes and authored motion.
- JSON Schemas and TypeScript contracts define portable semantics and validation boundaries; they do not replace Figma authoring.
- Runtime adapters must preserve semantic behavior while using idiomatic platform controls.
- A Figma component or 3D study is not evidence of a production runtime implementation.
- Revalidate node IDs and variant inventories after moving or renaming Figma assets.
