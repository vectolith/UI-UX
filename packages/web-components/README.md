# @vectolith/web-components

Framework-neutral Web Component reference adapter for Vectolith Library. All 20 foundational custom elements are now registered by the package entry point; registration is idempotent and covered by Node tests.

## Elements

| Element | Purpose |
|---|---|
| `vl-button` | Action trigger |
| `vl-text-field` | Text and typed input |
| `vl-checkbox` | Boolean selection |
| `vl-switch` | Immediate on/off setting |
| `vl-tabs` | In-page tab navigation |
| `vl-dialog` | Modal or non-modal dialog |
| `vl-tooltip` | Supplemental hover/focus description |
| `vl-badge` | Compact status or category label |
| `vl-progress` | Native progress indicator |
| `vl-alert` | Persistent inline message |
| `vl-toast` | Short-lived status message surface |
| `vl-accordion` | Disclosure content |
| `vl-breadcrumbs` | Hierarchical location |
| `vl-pagination` | Page navigation |
| `vl-card` | Content grouping surface with solid, elevated, and optional glass materials |
| `vl-avatar` | Person or entity representation |
| `vl-separator` | Thematic divider |
| `vl-radio-group` | Single-choice group wrapper |
| `vl-select` | Select control |
| `vl-slider` | Numeric range control |

## Usage

```html
<script type="module" src="./src/index.js"></script>
<vl-button variant="primary">Save changes</vl-button>\n<vl-button variant="primary" loading>Saving…</vl-button>
<vl-text-field label="Project name" name="project" autocomplete="organization" required></vl-text-field>\n<vl-text-field label="Email" type="email" name="email" required description="Use your work email." autocomplete="email"></vl-text-field>
<vl-checkbox description="Receive product and security updates.">Enable notifications</vl-checkbox>
<vl-switch checked description="Install updates when they become available.">Automatic updates</vl-switch>
<vl-alert variant="info">Changes saved.</vl-alert>
<vl-card material="glass">Optional translucent surface with an opaque accessibility fallback.</vl-card>
<vl-progress value="60" max="100" label="Upload progress"></vl-progress>
```

## Events

Events are composed custom events prefixed with `vl-`. The current event surface includes:

- `vl-activate`: button, with `originalEvent`; submit and reset types delegate to the associated form. Disabled and loading buttons do not activate; loading exposes `aria-busy` and prevents repeated activation.
- `vl-input` and `vl-change`: text field, with `value`.
- `vl-change`: checkbox and switch, with `checked`.
- `vl-change`: tabs, with `selectedIndex`.
- `vl-open` and `vl-close`: dialog.
- `vl-toggle`: accordion, with `open`.
- `vl-page-change`: pagination, with `page`.
- `vl-change`: radio group and select, with `value`.
- `vl-input` and `vl-change`: slider, with numeric `value`.

## Local development

Run the dependency-free constructor and registration tests (including complete 20-element registration and idempotency):

```sh
npm test
```

The repository-level specification check is:

```sh
python3 tools/validate_specs.py
```

## Maturity and limitations

This is an early reference adapter, not a production-complete design system. Several elements currently provide semantic shells around native controls rather than full parity with every contract. Native form association is implemented for text fields, checkboxes, and switches through form-associated custom elements where ElementInternals is supported. Browser-level form submission, reset, constraint-validation, autofill, and assistive-technology verification are still required. Robust controlled-state synchronization, complete keyboard behavior, browser compatibility policy, SSR/hydration, and exhaustive DOM and assistive-technology tests remain incomplete.

Text fields now forward common native constraint and input-assistance attributes (`pattern`, `min`, `max`, length limits, `autocomplete`, and `inputmode`). Checkbox and switch descriptions are associated with their native controls. Dialogs are modal by default; set `modal="false"` or `non-modal` for a non-modal dialog. Use native HTML form controls where native form submission, constraint validation, autofill, reset, and accessibility behavior are required. Do not assume an element is production-ready solely because it registers successfully. Provide accessible names and descriptions, and do not communicate status through color alone.


## Surface materials

`vl-card` accepts `material="solid"` (default), `material="elevated"`, or `material="glass"`. Glass is opt-in progressive enhancement: it uses generated semantic tokens, falls back to an opaque surface when backdrop filtering is unavailable, and disables blur for reduced-transparency and forced-colors modes. Import the generated token stylesheet when using token-based styling. Native adapters should use platform materials rather than copying this CSS treatment.


## Native form participation

`vl-text-field`, `vl-checkbox`, and `vl-switch` declare form-associated custom element support. In browsers that implement `ElementInternals`, they participate in form submission and expose reset, disabled, state-restore, and constraint-validation callbacks. Text fields accept `default-value`; checkbox and switch accept `default-checked` for reset state. Browser-level integration tests remain required, and older browsers without form-associated custom elements need a documented fallback.


### Button form behavior

`vl-button` is form-associated. A `type="submit"` activation requests form submission, and `type="reset"` resets the associated form. Loading and disabled states suppress activation. The adapter requests form submission from the associated form, but does not yet reproduce all native submitter semantics (including submitter-specific name/value contribution and per-button form overrides). Use a native button when those semantics are required.


## Interaction styling

The web adapter uses native controls for keyboard and assistive-technology semantics. Switches receive a compact, direction-aware track-and-thumb treatment while retaining a native checkbox input with `role="switch"`. Button variants, pressed feedback, focus indicators, and dialog surfaces use semantic tokens with system-color fallbacks. Forced-colors and reduced-motion preferences take precedence over decorative effects.
