# Apple HIG component layer

The repository ships a second, opt-in web component layer that renders controls in the shape and rhythm of Apple's Human Interface Guidelines. It sits beside the contract-driven elements in `packages/web-components/src/index.js` and shares the package entry point, so one import exposes both.

This layer is a **visual and behavioural approximation written from the published guidance** (typography sizes, 8pt spacing, continuous corner radii, control dimensions, material behaviour, light and dark appearance). It is not a copy of Apple's frameworks: no Apple artwork, no Apple fonts are bundled or downloaded, and no Apple stylesheet is reproduced. Colour, size and motion values live in this repository's own token documents.

## Enabling it

```html
<link rel="stylesheet" href="packages/tokens/dist/tokens.css">
<html data-vl-theme="apple-hig">
<script type="module" src="packages/web-components/src/index.js"></script>
```

Selecting `apple-hig` re-points every existing semantic token (text, separator, accent, material) at platform values and republishes the same names under `prefers-color-scheme: dark`. Without the theme the layer still renders, because every value in it falls back to a HIG-accurate literal.

## Token coverage

`specs/tokens/apple-hig.tokens.json` adds:

- **Typography** — `type.*` sizes and `line-height.*` from large title (34/41) down to caption 2 (11/13), plus the system text and display family stacks in platform preference order.
- **Spacing** — `space.1` … `space.12` on the 8pt grid, starting at a 4pt half step.
- **Radii** — control 10, card 16, sheet 14, pill, plus a 6pt macOS control radius.
- **Materials** — 20px blur, a translucent surface and hairline, with reduced-transparency and forced-colors fallbacks in CSS.
- **Colour** — system blue, green, orange, red, and the label hierarchy (label / secondary / tertiary) in both appearances.

## Controls

| Element | HIG control | Notable behaviour |
| --- | --- | --- |
| `vl-hig-button` | Filled / tinted / gray / plain / destructive | 44pt minimum target, 28pt small, 50pt large, loading spin, `vl-activate` |
| `vl-hig-segmented-control` + `vl-hig-segment` | Segmented control | Single selection, arrow-key traversal, `aria-pressed`, `vl-change` |
| `vl-hig-switch` | Switch | 51×31 track, 42×26 small, native `role="switch"` input, `vl-change` |
| `vl-hig-input` | Text field | Label, hint, invalid and disabled states, focus ring, `vl-input` |
| `vl-hig-card` | Grouped card | Elevated, grouped (hairline) and material variants, 16pt radius |
| `vl-hig-list` + `vl-hig-list-item` | Inset grouped list | 44pt rows, inset separators, chevron accessory, disabled rows |
| `vl-hig-nav-bar` | Navigation bar | Standard 44pt and large title (96pt) treatments, material background, back affordance |
| `vl-hig-sheet` | Sheet | Modal `dialog`, grabber, medium/large detents, backdrop and Escape dismissal |

Every control renders inside a shadow root, so page styles do not leak in, and every control carries a native role or label so assistive technology reads it correctly.

## Appearance and accessibility

- Light and dark come from `prefers-color-scheme`, resolved from tokens first and HIG literals second.
- `prefers-reduced-motion` disables the sheet and button transitions; `prefers-reduced-transparency` replaces blur with an opaque surface; `forced-colors` keeps focus and material boundaries visible.
- Focus rings are 2px on the accent colour with a 2px offset, matching the keyboard expectation in `docs/accessibility.md`.

## What this layer does not claim

- It does not reproduce Apple's motion curves, haptics, or private control internals.
- It is verified by structural unit tests over the rendered contracts; real-browser visual regression, VoiceOver testing and contrast measurement remain tracked in `docs/implementation-status.md`.
- Apple's adaptive layout idioms (split view, sidebar, tab bar) are out of scope: this repository is component-only.
