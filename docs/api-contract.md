# Public API and event conventions

## Naming
- Custom elements use the `vl-` prefix.
- Public attributes use lowercase kebab-case.
- DOM properties use JavaScript conventions.
- Custom events use the `vl-` prefix, bubble, are composed, and expose a stable `detail` object.
- Internal shadow parts are not public unless documented.

## Event contract

| Element | Event | Detail |
|---|---|---|
| `vl-button` | `vl-activate` | `{ originalEvent }` |
| `vl-text-field` | `vl-input`, `vl-change` | `{ value }` |
| `vl-checkbox`, `vl-switch` | `vl-change` | `{ checked }` |
| `vl-tabs` | `vl-change` | `{ selectedIndex }` |
| `vl-dialog` | `vl-open`, `vl-close` | `{}` |
| `vl-accordion` | `vl-toggle` | `{ open }` |
| `vl-pagination` | `vl-page-change` | `{ page }` |
| `vl-radio-group`, `vl-select` | `vl-change` | `{ value }` |
| `vl-slider` | `vl-input`, `vl-change` | `{ value }` |

The remaining semantic-shell elements do not currently emit custom events.

## Attribute and property reflection

Attributes configure declarative initial state. Properties are documented only where implemented. Do not assume every observed attribute is fully reactive or that setting an attribute and setting a property have identical event behavior. Consumers must not mutate private shadow elements.

## Compatibility and lifecycle

The adapter is pre-1.0. Breaking changes may occur and must be documented. A formal browser support matrix, server-side rendering, hydration, and reconnection guarantees are not yet provided. The current adapters are not a drop-in replacement for mature platform controls.

## Form integration

Text field, checkbox, switch, select, radio group, and slider are not yet form-associated custom elements. Until form association and browser integration tests are complete, use native controls for production forms requiring `FormData`, constraint validation, autofill, reset behavior, and reliable form submission.

## Accessibility status

Native semantic elements are used where practical, but the adapter has not completed full keyboard, screen-reader, high-contrast, zoom, and assistive-technology verification. Treat the component contract as the normative target and the implementation as provisional.
