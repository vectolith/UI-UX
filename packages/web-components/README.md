# @vectolith/web-components

Framework-neutral Web Component reference adapter for Vectolith Library.

## Elements

- vl-button
- vl-text-field
- vl-checkbox
- vl-switch
- vl-tabs
- vl-dialog
- vl-tooltip

## Usage

```html
<script type="module" src="./src/index.js"></script>
<vl-button variant="primary">Save changes</vl-button>
<vl-text-field label="Project name" name="project" required></vl-text-field>
<vl-checkbox>Enable notifications</vl-checkbox>
<vl-switch checked>Automatic updates</vl-switch>
```

Events are composed custom events prefixed with vl-. Inputs emit vl-input and vl-change; checkbox and switch emit vl-change with a checked property; tabs emit vl-change with selectedIndex.

## Contract and limitations

This is an early reference adapter, not a production-complete design system. The controls do not yet implement full form association, every ARIA pattern nuance, server rendering/hydration, browser support policy, or exhaustive assistive-technology testing. Prefer native HTML controls for forms until form association and integration tests are complete.

Consumers should provide labels and descriptions. Do not depend on visual styling alone for status or validation.
