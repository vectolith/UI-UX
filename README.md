# UI-UX

Apple-style components for Vectolith apps: Liquid Glass surfaces, black and white palette, one contract shared by the Apple and Android implementations.

## Layout

- `specs/tokens/core.tokens.json`: the design tokens (colour, radius, motion, glass).
- `specs/components/*.json`: the component contract.
- `specs/schemas/`: JSON schemas the specs validate against.
- `packages/apple/`: SwiftUI implementation.
- `packages/android/`: Jetpack Compose implementation.
- `tools/`: validation and parity checks.

## Checks

```
python3 tools/validate_specs.py
python3 tools/check_platform_parity.py
```
