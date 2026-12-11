# Web platform guide

The web adapter uses semantic HTML and browser platform capabilities as its foundation. Web Components are the initial framework-neutral reference implementation, not the canonical definition of the entire system.

## Requirements

- Use native elements before custom elements when they provide the required semantics.
- Preserve keyboard operation and visible focus.
- Associate labels, descriptions, validation, and errors programmatically.
- Expose state through native attributes or ARIA only when native semantics are insufficient.
- Support browser zoom, text scaling, high contrast, reduced motion, and forced colors.
- Avoid blocking the main thread and measure interaction latency on representative devices.
- Treat server rendering and hydration as adapter concerns; do not make them assumptions in the component contract.

## Custom element conventions

Use the `vl-` prefix. Components must not reset global styles. Shadow DOM is optional and should be chosen only when encapsulation is valuable; slots and CSS custom properties must remain documented. Registration must be safe to import once and must not require a framework.

## Forms

Prefer native form controls and form participation. Preserve constraint validation, autofill, autocomplete, input modes, and browser password managers. Custom visuals must not hide the actual focusable control from assistive technology.

## Browser support

The package should declare its supported browser matrix at release time. Until that matrix is published, do not claim universal browser support.


## Optional translucent materials

The reference adapter exposes the `material="glass"` attribute on `vl-card` as progressive enhancement. The base surface remains usable without backdrop-filter support. The adapter must disable blur and use an opaque semantic surface for reduced-transparency and forced-colors modes. Consumers should import generated token CSS and must not assume that all browsers or embedded webviews implement backdrop filters consistently.
