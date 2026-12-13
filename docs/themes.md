# Token themes

`specs/tokens/core.tokens.json` is the base document. Any other `*.tokens.json`
file in `specs/tokens/` is a **theme**: it declares the same semantic token names
with different values, so a consumer can switch look without touching component
code or renaming a single token.

`tools/validate_specs.py` validates every token document in that directory, and
`packages/tokens/src/build.mjs` exports them all.

The core document follows the Apple Human Interface Guidelines: it carries a light appearance as the default and a `dark` map that the build emits inside `@media (prefers-color-scheme: dark)`, so one stylesheet serves both appearances with no theme attribute.

## Available themes

| Theme | File | Selector |
|---|---|---|
| Base (Vectolith core) | `core.tokens.json` | `:root` |
| Carbon Glass | `carbon-glass.tokens.json` | `:root[data-vl-theme="carbon-glass"]` |

## Applying a theme

```html
<link rel="stylesheet" href="packages/tokens/dist/tokens.css">
<html data-vl-theme="carbon-glass">
```

Custom properties inherit through shadow boundaries, so a themed document styles
the Web Component adapters too. Components keep their own fallbacks for the
unthemed case; nothing breaks if the attribute is absent.

## What Carbon Glass changes

| Token | Core | Carbon Glass |
|---|---|---|
| `color.canvas` | `#FFFFFF` | `#0A0A0A` |
| `color.surface-elevated` | `#FFFFFF` | `#1A1A1A` |
| `color.accent` | `#007AFF` | `#00FF7F` |
| `color.focus` | `#007AFF` | `#00FF7F` |
| `color.surface-glass` | `rgba(255, 255, 255, 0.72)` | `rgba(26, 26, 26, 0.62)` |
| `color.border-glass` | `rgba(0, 0, 0, 0.08)` | `rgba(255, 255, 255, 0.10)` |
| `radius.large` | `14px` | `22px` |
| `dimension.material-blur` | `20px` | `24px` |
| `shadow.material-glass` | `0 16px 48px rgba(0, 0, 0, 0.24)` | `0 24px 64px rgba(0, 0, 0, 0.55)` |

It also adds three aurora stops, `color.aurora-start` (`#00FF7F`),
`color.aurora-mid` (`#00C2A8`) and `color.aurora-end` (`#7C3AED`). The gradient
itself is composed by the consumer, so each stop stays a plain colour token rather
than an unsupported gradient type.

Core values stay as they are and remain provisional pending brand-token
reconciliation; Carbon Glass is additive, not a replacement.

## Native interchange

`tokens.android.json` and `tokens.swift.json` keep their existing top-level
`resources` and `tokens` maps for the base document, and add a `themes` map keyed
by theme slug:

```json
{ "themes": { "carbon-glass": { "resources": { "color_accent": { "type": "color", "value": "#00FF7F" } } } } }
```

## Adding a theme

1. Add `specs/tokens/<slug>.tokens.json` with `name: "Vectolith"` and the semantic
   names you want to override.
2. Run `npm run validate:specs && npm run build:tokens`.
3. The CSS selector, the Android and Swift `themes` entries, and the slug all come
   from the filename.
