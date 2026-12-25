# GLÆ

Apple-style components for Vectolith apps: Liquid Glass surfaces, black and white palette, one contract shared by the Apple and Android implementations.

23 components: GlassSurface, Button, Card, TextField, Toggle, SegmentedTabs, BottomNav, Avatar, Badge, VerifiedMark, LineLoader, ProgressLine, LineScroller, ListRow, ImageTile, Sheet, Toast, EmptyState, Skeleton, Chip, CopyField, QRPanel, Chart.

## Layout

- `specs/tokens/core.tokens.json`: the design tokens (colour, radius, motion, glass).
- `specs/components/*.json`: the component contract.
- `specs/schemas/`: JSON schemas the specs validate against.
- `apple/`: SwiftUI implementation.
- `android/`: Jetpack Compose implementation.
- `assets/`: `tokens.css` and `preview.html`, the page at glae.pages.dev.
- `tools/`: validation and parity checks.

## Checks

```
python3 tools/validate_specs.py
python3 tools/check_platform_parity.py
```
