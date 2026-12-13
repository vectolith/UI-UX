# Design tokens

`specs/tokens/core.tokens.json` is the only token document. There is no theme layer: the palette, radii, material and type values live in that one file, the build exports them to CSS, Swift and Android, and the components style themselves from the resulting custom properties.

## Appearances

The document carries two appearances in the same file:

- `tokens` — the light appearance, which is also what `:root` gets.
- `dark` — the same token names with dark values, which `packages/tokens/src/build.mjs` emits inside `@media (prefers-color-scheme: dark)` and again as an explicit `[data-vl-appearance="dark"]` block.

Light resolves to a white canvas and dark to a black one, and the dark media block is written as `:root:not([data-vl-appearance="light"])` so pinning the light appearance on a dark system still wins. Any host page can pin one appearance with `<html data-vl-appearance="light">` (or `dark`) and every component inside follows, which is how the showcase page keeps its own background and the components on the same ground.

So one stylesheet serves both appearances with no attribute and no second file. A host that wants a different look overrides the custom properties directly on `:root` or a wrapper; nothing has to be re-registered.

## Values

The palette follows the Apple Human Interface Guidelines, so the components read as their own Apple-style controls rather than a skin over something else.

| Token | Light | Dark |
|---|---|---|
| `color.canvas` | `#FFFFFF` | `#000000` |
| `color.surface` | `#F2F2F7` | `#1C1C1E` |
| `color.surface-elevated` | `#FFFFFF` | `#2C2C2E` |
| `color.border` | `rgba(60, 60, 67, 0.29)` | `rgba(84, 84, 88, 0.6)` |
| `color.text` | `#000000` | `#FFFFFF` |
| `color.accent` | `#007AFF` | `#0A84FF` |
| `color.success` | `#34C759` | `#30D158` |
| `color.warning` | `#FF9500` | `#FF9F0A` |
| `color.danger` | `#FF3B30` | `#FF453A` |
| `color.surface-glass` | `rgba(255, 255, 255, 0.72)` | `rgba(28, 28, 30, 0.72)` |
| `radius.medium` | `10px` | same |
| `radius.large` | `14px` | same |
| `radius.card` | `16px` | same |
| `dimension.material-blur` | `20px` | same |

Spacing follows the 4pt grid (`space.1` to `space.12`), and `font.family.interface` resolves to the system UI stack.

## Verifying

`python3 tools/validate_specs.py` checks the document against `specs/schemas/design-token.schema.json`, and `npm test` in `packages/tokens` rebuilds the exports and asserts the CSS and native output.
