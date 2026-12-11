# Public API and event conventions

## Naming

- Custom elements use the vl- prefix.
- Public attributes use lowercase kebab-case.
- DOM properties use JavaScript conventions.
- Custom events use the vl- prefix and expose a stable detail object.
- Internal shadow parts are not public unless documented.

## Event contract

Events emitted by the web adapter bubble and are composed across shadow boundaries. Consumers should use event.detail rather than inspect internal shadow DOM.

| Element | Event | Detail |
|---|---|---|
| vl-button | vl-activate | originalEvent |
| vl-text-field | vl-input | value |
| vl-text-field | vl-change | value |
| vl-checkbox | vl-change | checked |
| vl-switch | vl-change | checked |
| vl-tabs | vl-change | selectedIndex |
| vl-dialog | vl-open | empty object |
| vl-dialog | vl-close | empty object |

## Attribute and property reflection

Attributes configure declarative initial state. Where a JavaScript property is exposed, it must reflect to the documented state without creating duplicate events. Consumers should not mutate private shadow elements.

## Compatibility

The adapter is pre-1.0. Breaking changes may occur between minor versions and must be documented. The package does not yet publish a formal browser support matrix or guarantee server-side rendering.

## Form integration

Text field, checkbox, and switch are not yet form-associated custom elements. Until that work is complete, use native input controls for production forms requiring FormData, constraint validation, autofill, and form reset behavior.
