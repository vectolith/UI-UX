# Figma artifact map

Figma is the primary visual creation environment for Vectolith Library. This map connects the authored Figma assets to their portable repository contracts. Node IDs refer to the current Figma file and must be rechecked if assets are moved or recreated.

File: [Vectolith Library](https://www.figma.com/design/UJi92DooJ0sdaUgNwBtw0I)

## Creation environment

| Artifact | Figma node | Purpose |
|---|---:|---|
| Spatial authoring environment | `55:3` | Main spatial workspace composition: creation rail, perspective viewport, inspector, scene graph and motion timeline |
| Spatial interaction kit page | `55:179` | Reusable spatial interaction component families |

## Spatial interaction component sets

| Family | Figma node | Variants |
|---|---:|---|
| Spatial Node | `55:189` | Default, Selected, Locked |
| Depth Marker | `55:196` | Default, Mid, Far |
| Viewport Tool | `55:203` | Default, Active, Disabled |
| Transform Axis | `56:15` | Default, Active, Disabled |
| Scene Entity | `56:23` | Default, Selected, Locked |
| Camera Control | `56:31` | Default, Active, Disabled |
| Timeline Keyframe | `56:39` | Default, Selected, Muted |
| Spatial Anchor | `56:47` | Default, Active, Resolved |
| Scene Tree Row | `57:16` | Default, Selected, Hidden |
| View Gizmo | `57:32` | Perspective, Top, Side |

The last two families bind their color fills to the existing Vectolith semantic variables. They provide reusable hierarchy and camera-orientation controls.\n\n## Prototype wiring\n\nThirty native Figma interactions are attached across all 30 component variants. Each three-state family cycles through its defined states on click; scene-tree rows toggle Default → Selected → Hidden → Default, and the view gizmo cycles Perspective → Top → Side → Perspective. Each transition uses Smart Animate with a 180 ms ease-out. All 30 source variants were read back and verified with one interaction each.

## Portable contract mapping

| Figma concern | Repository contract |
|---|---|
| Scene graph and object hierarchy | `specs/spatial/scene.schema.json` |
| Local position, rotation, scale and pivot | `SpatialTransform` in `packages/core-spec/src/index.ts` |
| Camera projection | Scene `projection` contract |
| Orbit, pan, dolly, focus, selection and manipulation | `specs/spatial/interaction.schema.json` |
| Keyboard, non-spatial and reduced-motion alternatives | Interaction `accessibility` contract |
| Motion tracks and keyframes | `docs/interaction-and-motion.md` and `docs/spatial-interaction-model.md` |

## Maintenance rules

- Figma owns visual decisions, component composition, variants, prototypes and authored motion.
- JSON Schemas and TypeScript contracts define portable semantics and validation boundaries; they do not replace Figma authoring.
- Runtime adapters must preserve semantic behavior while using idiomatic platform controls.
- A Figma component or 3D study is not evidence of a production runtime implementation.
- Revalidate node IDs and variant inventories after moving or renaming Figma assets.
