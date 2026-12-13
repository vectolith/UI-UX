const HTMLElementBase = globalThis.HTMLElement ?? class {};

const styles = `
:host {
  --vl-interface-font: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Helvetica Neue", "Segoe UI", Roboto, sans-serif;
  --vl-hig-blue: var(--vl-color-accent, #007AFF);
  --vl-hig-blue-pressed: var(--vl-color-accent-strong, #0066D6);
  --vl-hig-red: var(--vl-color-danger, #FF3B30);
  --vl-hig-green: var(--vl-color-success, #34C759);
  --vl-hig-orange: var(--vl-color-warning, #FF9500);
  --vl-hig-label: var(--vl-color-text, #000000);
  --vl-hig-label-2: var(--vl-color-text-muted, rgba(60, 60, 67, .6));
  --vl-hig-label-3: var(--vl-color-text-subtle, rgba(60, 60, 67, .3));
  --vl-hig-separator: var(--vl-color-border, rgba(60, 60, 67, .29));
  --vl-hig-fill: var(--vl-color-surface, #F2F2F7);
  --vl-hig-fill-2: var(--vl-color-surface-sunken, #EFEFF4);
  --vl-hig-background: var(--vl-color-canvas, #FFFFFF);
  --vl-hig-elevated: var(--vl-color-surface-elevated, #FFFFFF);
  --vl-hig-material: var(--vl-color-surface-glass, rgba(255, 255, 255, .72));
  --vl-hig-material-line: var(--vl-color-border-glass, rgba(0, 0, 0, .08));
  --vl-hig-blur: var(--vl-dimension-material-blur, 20px);
  --vl-hig-focus: var(--vl-color-focus, #007AFF);
  --vl-hig-radius-control: var(--vl-radius-medium, 10px);
  --vl-hig-radius-card: var(--vl-radius-card, 16px);
  --vl-hig-radius-sheet: var(--vl-radius-large, 14px);
  --vl-hig-type-body: var(--vl-type-body, 17px);
  --vl-hig-type-footnote: var(--vl-type-footnote, 13px);
  --vl-hig-type-caption: var(--vl-type-caption-1, 12px);
  --vl-hig-space-1: var(--vl-space-1, 4px);
  --vl-hig-space-2: var(--vl-space-2, 8px);
  --vl-hig-space-3: var(--vl-space-3, 16px);
  --vl-hig-space-4: var(--vl-space-4, 24px);
  --vl-hig-space-5: var(--vl-space-5, 32px);
  --vl-hig-fast: var(--vl-motion-duration-fast, 150ms);
  --vl-hig-normal: var(--vl-motion-duration-normal, 250ms);
  --vl-hig-ease: cubic-bezier(.32, .72, 0, 1);
  --vl-hig-shadow-1: 0 1px 3px rgba(0, 0, 0, .08), 0 1px 1px rgba(0, 0, 0, .04);
  --vl-hig-shadow-2: 0 8px 28px rgba(0, 0, 0, .12);
  --vl-hig-shadow-3: 0 24px 64px rgba(0, 0, 0, .24);
  color: var(--vl-hig-label);
  font-family: var(--vl-interface-font);
  font-size: var(--vl-hig-type-body);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}
@media (prefers-color-scheme: dark) {
  :host {
    --vl-hig-blue: var(--vl-color-accent, #0A84FF);
    --vl-hig-blue-pressed: var(--vl-color-accent-strong, #0A6FD8);
    --vl-hig-red: var(--vl-color-danger, #FF453A);
    --vl-hig-green: var(--vl-color-success, #30D158);
    --vl-hig-orange: var(--vl-color-warning, #FF9F0A);
    --vl-hig-label: var(--vl-color-text, #FFFFFF);
    --vl-hig-label-2: var(--vl-color-text-muted, rgba(235, 235, 245, .6));
    --vl-hig-label-3: var(--vl-color-text-subtle, rgba(235, 235, 245, .3));
    --vl-hig-separator: var(--vl-color-border, rgba(84, 84, 88, .6));
    --vl-hig-fill: var(--vl-color-surface, #1C1C1E);
    --vl-hig-fill-2: var(--vl-color-surface-sunken, #2C2C2E);
    --vl-hig-background: var(--vl-color-canvas, #000000);
    --vl-hig-elevated: var(--vl-color-surface-elevated, #1C1C1E);
    --vl-hig-material: var(--vl-color-surface-glass, rgba(28, 28, 30, .72));
    --vl-hig-material-line: var(--vl-color-border-glass, rgba(255, 255, 255, .12));
    --vl-hig-shadow-1: 0 1px 3px rgba(0, 0, 0, .5);
    --vl-hig-shadow-2: 0 8px 28px rgba(0, 0, 0, .6);
    --vl-hig-shadow-3: 0 24px 64px rgba(0, 0, 0, .7);
  }
}
*, *::before, *::after { box-sizing: border-box; }
button, input, select, textarea { font: inherit; color: inherit; }
:focus-visible { outline: 3px solid color-mix(in srgb, var(--vl-hig-focus) 55%, transparent); outline-offset: 2px; }

/* Buttons: filled, tinted, plain. */
button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--vl-hig-space-2);
  min-height: 44px;
  padding: 0 var(--vl-hig-space-3);
  border: 1px solid transparent;
  border-radius: var(--vl-hig-radius-control);
  font-size: var(--vl-hig-type-body);
  font-weight: 590;
  letter-spacing: -0.01em;
  color: var(--vl-hig-blue);
  background: color-mix(in srgb, var(--vl-hig-blue) 12%, var(--vl-hig-elevated));
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: background-color var(--vl-hig-fast) var(--vl-hig-ease), transform var(--vl-hig-fast) var(--vl-hig-ease), opacity var(--vl-hig-fast) var(--vl-hig-ease);
}
button:hover:not(:disabled) { background: color-mix(in srgb, var(--vl-hig-blue) 18%, var(--vl-hig-elevated)); }
button:active:not(:disabled) { transform: scale(.98); }
button:disabled, input:disabled, select:disabled { opacity: .4; cursor: not-allowed; }
button[data-variant="primary"] { color: #FFFFFF; background: var(--vl-hig-blue); }
button[data-variant="primary"]:hover:not(:disabled) { background: var(--vl-hig-blue-pressed); }
button[data-variant="secondary"] { color: var(--vl-hig-blue); background: color-mix(in srgb, var(--vl-hig-blue) 12%, var(--vl-hig-elevated)); }
button[data-variant="tertiary"] { color: var(--vl-hig-blue); background: transparent; padding-inline: var(--vl-hig-space-2); }
button[data-variant="tertiary"]:hover:not(:disabled) { background: color-mix(in srgb, var(--vl-hig-blue) 10%, transparent); }
button[data-variant="danger"] { color: #FFFFFF; background: var(--vl-hig-red); }
button[data-variant="danger"]:hover:not(:disabled) { background: color-mix(in srgb, var(--vl-hig-red) 86%, #000); }
button[data-size="small"] { min-height: 32px; padding-inline: var(--vl-hig-space-2); font-size: var(--vl-hig-type-footnote); border-radius: 8px; }
button[data-size="large"] { min-height: 52px; padding-inline: var(--vl-hig-space-4); font-size: 19px; }
button[data-loading="true"] { cursor: progress; }
button[data-loading="true"]::after { content: ""; display: inline-block; width: 1em; height: 1em; border: 2px solid currentColor; border-inline-end-color: transparent; border-radius: 50%; animation: vl-spin .8s linear infinite; }
@keyframes vl-spin { to { transform: rotate(360deg); } }

/* Text fields and selects: 44pt row, filled, grouped look. */
input:not([type="checkbox"]):not([type="radio"]):not([type="range"]), select {
  min-height: 44px;
  max-width: 100%;
  padding: 0 var(--vl-hig-space-3);
  color: var(--vl-hig-label);
  background: var(--vl-hig-fill);
  border: 1px solid transparent;
  border-radius: var(--vl-hig-radius-control);
  font-size: var(--vl-hig-type-body);
  transition: background-color var(--vl-hig-fast) var(--vl-hig-ease), border-color var(--vl-hig-fast) var(--vl-hig-ease);
}
input:not([type="checkbox"]):not([type="radio"]):not([type="range"]):focus, select:focus {
  border-color: var(--vl-hig-blue);
  background: var(--vl-hig-elevated);
  outline: none;
}
input::placeholder { color: var(--vl-hig-label-3); }
input[aria-invalid="true"] { border-color: var(--vl-hig-red); }
input[type="checkbox"], input[type="radio"] { accent-color: var(--vl-hig-blue); width: 1.25rem; height: 1.25rem; }
#error { color: var(--vl-hig-red); font-size: var(--vl-hig-type-footnote); margin-top: var(--vl-hig-space-1); }
#description { color: var(--vl-hig-label-2); font-size: var(--vl-hig-type-footnote); margin-top: var(--vl-hig-space-1); }
#error:empty, #description:empty { display: none; }
label { display: inline-flex; align-items: center; gap: var(--vl-hig-space-2); }

/* Switch: 51x31 iOS proportions. */
input[type="checkbox"][role="switch"] {
  appearance: none;
  position: relative;
  width: 51px;
  min-width: 51px;
  height: 31px;
  min-height: 31px;
  padding: 0;
  border: none;
  border-radius: 999px;
  background: var(--vl-hig-label-3);
  cursor: pointer;
  vertical-align: middle;
  transition: background-color var(--vl-hig-normal) var(--vl-hig-ease);
}
input[type="checkbox"][role="switch"]::before {
  content: "";
  position: absolute;
  top: 2px;
  inset-inline-start: 2px;
  width: 27px;
  height: 27px;
  border-radius: 50%;
  background: #FFFFFF;
  box-shadow: 0 3px 8px rgba(0, 0, 0, .15), 0 1px 1px rgba(0, 0, 0, .16);
  transition: inset-inline-start var(--vl-hig-normal) var(--vl-hig-ease);
}
input[type="checkbox"][role="switch"]:checked { background: var(--vl-hig-green); }
input[type="checkbox"][role="switch"]:checked::before { inset-inline-start: 22px; }
input[type="checkbox"][role="switch"]:disabled { opacity: .4; cursor: not-allowed; }

/* Range: 4pt track, 28pt knob. */
input[type="range"] {
  appearance: none;
  width: 100%;
  height: 28px;
  background: transparent;
  cursor: pointer;
}
input[type="range"]::-webkit-slider-runnable-track { height: 4px; border-radius: 999px; background: var(--vl-hig-label-3); }
input[type="range"]::-moz-range-track { height: 4px; border-radius: 999px; background: var(--vl-hig-label-3); }
input[type="range"]::-webkit-slider-thumb { appearance: none; width: 28px; height: 28px; margin-top: -12px; border-radius: 50%; background: #FFFFFF; box-shadow: var(--vl-hig-shadow-1); }
input[type="range"]::-moz-range-thumb { width: 28px; height: 28px; border: none; border-radius: 50%; background: #FFFFFF; box-shadow: var(--vl-hig-shadow-1); }

/* Cards and sheets. */
article {
  padding: var(--vl-hig-space-3);
  border-radius: var(--vl-hig-radius-card);
  background: var(--vl-hig-elevated);
  box-shadow: var(--vl-hig-shadow-1);
}
:host([material="elevated"]) article { box-shadow: var(--vl-hig-shadow-2); }
:host([material="glass"]) article {
  background: var(--vl-hig-material);
  border: 1px solid var(--vl-hig-material-line);
  box-shadow: var(--vl-hig-shadow-2);
}
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  :host([material="glass"]) article {
    -webkit-backdrop-filter: blur(var(--vl-hig-blur)) saturate(180%);
    backdrop-filter: blur(var(--vl-hig-blur)) saturate(180%);
  }
}
@media (prefers-reduced-transparency: reduce) {
  :host([material="glass"]) article { background: var(--vl-hig-elevated); -webkit-backdrop-filter: none; backdrop-filter: none; }
}

/* Dialog: centred sheet with a dimmed, blurred backdrop. */
dialog {
  width: min(34rem, calc(100vw - 2rem));
  max-width: calc(100vw - 2rem);
  max-height: min(80vh, 48rem);
  overflow: auto;
  padding: var(--vl-hig-space-4);
  color: var(--vl-hig-label);
  background: var(--vl-hig-elevated);
  border: none;
  border-radius: var(--vl-hig-radius-sheet);
  box-shadow: var(--vl-hig-shadow-3);
}
dialog::backdrop { background: rgba(0, 0, 0, .28); backdrop-filter: blur(6px); }

/* Tabs: segmented control. */
[role="tablist"] {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border-radius: 9px;
  background: var(--vl-hig-fill);
}
[role="tablist"] button {
  min-height: 32px;
  padding: 0 var(--vl-hig-space-3);
  border: none;
  border-radius: 7px;
  font-size: var(--vl-hig-type-footnote);
  font-weight: 590;
  color: var(--vl-hig-label);
  background: transparent;
}
[role="tablist"] button[aria-selected="true"] {
  background: var(--vl-hig-elevated);
  box-shadow: 0 1px 3px rgba(0, 0, 0, .12);
  color: var(--vl-hig-blue);
}
[role="tablist"] button:hover:not([aria-selected="true"]) { background: color-mix(in srgb, var(--vl-hig-label) 6%, transparent); }

/* Badges, alerts, toasts. */
[part="badge"] {
  display: inline-flex;
  align-items: center;
  min-height: 22px;
  padding: 0 var(--vl-hig-space-2);
  border-radius: 999px;
  font-size: var(--vl-hig-type-caption);
  font-weight: 600;
  color: var(--vl-hig-blue);
  background: color-mix(in srgb, var(--vl-hig-blue) 14%, transparent);
}
[part="badge"][data-variant="success"] { color: var(--vl-hig-green); background: color-mix(in srgb, var(--vl-hig-green) 16%, transparent); }
[part="badge"][data-variant="warning"] { color: var(--vl-hig-orange); background: color-mix(in srgb, var(--vl-hig-orange) 18%, transparent); }
[part="badge"][data-variant="danger"] { color: var(--vl-hig-red); background: color-mix(in srgb, var(--vl-hig-red) 16%, transparent); }
[part="badge"][data-variant="neutral"] { color: var(--vl-hig-label-2); background: color-mix(in srgb, var(--vl-hig-label) 8%, transparent); }
[part="alert"] {
  display: flex;
  gap: var(--vl-hig-space-2);
  padding: var(--vl-hig-space-3);
  border-radius: 12px;
  font-size: var(--vl-hig-type-footnote);
  color: var(--vl-hig-label);
  background: color-mix(in srgb, var(--vl-hig-blue) 10%, var(--vl-hig-elevated));
}
[part="alert"][data-variant="success"] { background: color-mix(in srgb, var(--vl-hig-green) 12%, var(--vl-hig-elevated)); }
[part="alert"][data-variant="warning"] { background: color-mix(in srgb, var(--vl-hig-orange) 14%, var(--vl-hig-elevated)); }
[part="alert"][data-variant="error"] { background: color-mix(in srgb, var(--vl-hig-red) 12%, var(--vl-hig-elevated)); }
[part="toast"] {
  display: flex;
  align-items: center;
  gap: var(--vl-hig-space-2);
  padding: var(--vl-hig-space-3) var(--vl-hig-space-4);
  border-radius: 999px;
  font-size: var(--vl-hig-type-footnote);
  background: var(--vl-hig-material);
  border: 1px solid var(--vl-hig-material-line);
  box-shadow: var(--vl-hig-shadow-2);
}
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  [part="toast"] { -webkit-backdrop-filter: blur(var(--vl-hig-blur)) saturate(180%); backdrop-filter: blur(var(--vl-hig-blur)) saturate(180%); }
}

/* Disclosure, navigation, separators, avatars. */
details { border-bottom: 1px solid var(--vl-hig-separator); }
summary {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 44px;
  padding: var(--vl-hig-space-2) 0;
  font-size: var(--vl-hig-type-body);
  font-weight: 400;
  color: var(--vl-hig-label);
  cursor: pointer;
  list-style: none;
}
summary::-webkit-details-marker { display: none; }
summary::after {
  content: "";
  width: 8px;
  height: 8px;
  margin-inline-end: 4px;
  border-inline-end: 2px solid var(--vl-hig-label-3);
  border-block-end: 2px solid var(--vl-hig-label-3);
  transform: rotate(45deg);
  transition: transform var(--vl-hig-normal) var(--vl-hig-ease);
}
details[open] > summary::after { transform: rotate(-135deg); }
ol { display: flex; flex-wrap: wrap; gap: var(--vl-hig-space-2); margin: 0; padding: 0; list-style: none; font-size: var(--vl-hig-type-footnote); color: var(--vl-hig-label-2); }
hr { border: none; border-top: 1px solid var(--vl-hig-separator); margin: var(--vl-hig-space-2) 0; }
hr[data-orientation="vertical"] { border-top: none; border-inline-start: 1px solid var(--vl-hig-separator); height: 100%; margin: 0 var(--vl-hig-space-2); }
[part="avatar"] {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  overflow: hidden;
  border-radius: 50%;
  font-size: var(--vl-hig-type-footnote);
  font-weight: 600;
  color: #FFFFFF;
  background: linear-gradient(180deg, #8E8E93, #636366);
}
[part="avatar"] img { width: 100%; height: 100%; object-fit: cover; }
progress { appearance: none; width: 100%; height: 4px; border: none; border-radius: 999px; background: var(--vl-hig-label-3); }
progress::-webkit-progress-bar { border-radius: 999px; background: var(--vl-hig-label-3); }
progress::-webkit-progress-value { border-radius: 999px; background: var(--vl-hig-blue); }
progress::-moz-progress-bar { border-radius: 999px; background: var(--vl-hig-blue); }
[role="tooltip"] {
  display: inline-block;
  max-width: 18rem;
  padding: 6px var(--vl-hig-space-2);
  border-radius: 8px;
  font-size: var(--vl-hig-type-caption);
  color: #FFFFFF;
  background: rgba(0, 0, 0, .82);
}
[part="panel"] { padding-top: var(--vl-hig-space-3); }
[part="group"] { border: none; margin: 0; padding: 0; }
fieldset legend { padding: 0; margin-bottom: var(--vl-hig-space-2); font-size: var(--vl-hig-type-footnote); color: var(--vl-hig-label-2); }
[aria-current="page"] { color: #FFFFFF; background: var(--vl-hig-blue); }

@media (prefers-reduced-motion: reduce) { *, *::before, *::after { scroll-behavior: auto !important; transition: none !important; animation: none !important; } }
@media (forced-colors: active) {
  :host([material="glass"]) article { background: Canvas; color: CanvasText; border: 1px solid CanvasText; box-shadow: none; -webkit-backdrop-filter: none; backdrop-filter: none; }
  input[type="checkbox"][role="switch"] { forced-color-adjust: none; border: 1px solid ButtonText; background: Canvas; }
  input[type="checkbox"][role="switch"]:checked { background: Highlight; }
  dialog { border: 2px solid CanvasText; }
  button { border: 1px solid ButtonText; }
}
`;

function rootFor(element) {
  if (!element.shadowRoot) element.attachShadow({ mode: "open" });
  if (!element.shadowRoot.querySelector("style[data-vl]")) {
    const style = document.createElement("style");
    style.dataset.vl = "";
    style.textContent = styles;
    element.shadowRoot.append(style);
  }
  return element.shadowRoot;
}

function emit(element, name, detail) {
  element.dispatchEvent(new CustomEvent(name, { bubbles: true, composed: true, detail }));
}

export class VlButton extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["disabled", "loading", "variant", "size", "type", "name", "value", "form"];
  constructor() {
    super();
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  connectedCallback() {
    if (!globalThis.document || this._button) return;
    const root = rootFor(this);
    this._button = document.createElement("button");
    this._button.append(document.createElement("slot"));
    this._button.addEventListener("click", (event) => {
      if (this.hasAttribute("disabled") || this.hasAttribute("loading")) return;
      emit(this, "vl-activate", { originalEvent: event });
      const form = this._internals?.form ?? this.closest?.("form");
      const type = this._button.type;
      if (type === "submit") form?.requestSubmit?.();
      else if (type === "reset") form?.reset?.();
    });
    root.append(this._button);
    this._sync();
  }
  attributeChangedCallback() { this._sync(); }
  _sync() {
    if (!this._button) return;
    const loading = this.hasAttribute("loading");
    this._button.disabled = this.hasAttribute("disabled") || loading;
    this._button.type = ["button", "submit", "reset"].includes(this.getAttribute("type")) ? this.getAttribute("type") : "button";
    this._button.setAttribute("aria-busy", String(loading));
    this._button.dataset.loading = String(loading);
    this._button.dataset.variant = ["primary", "secondary", "tertiary", "danger"].includes(this.getAttribute("variant")) ? this.getAttribute("variant") : "primary";
    this._button.dataset.size = ["small", "medium", "large"].includes(this.getAttribute("size")) ? this.getAttribute("size") : "medium";
    const accessibleName = this.getAttribute("aria-label");
    if (accessibleName) this._button.setAttribute("aria-label", accessibleName);
    else this._button.removeAttribute("aria-label");
    this._button.setAttribute("part", "button");
  }
  formDisabledCallback(disabled) { if (this._button) this._button.disabled = disabled || this.hasAttribute("disabled") || this.hasAttribute("loading"); }
  focus(options) { this._button?.focus(options); }
}
class VlSimpleElement extends HTMLElementBase {
  static observedAttributes = ["variant", "label", "value", "max", "min", "disabled", "open", "current", "total", "src", "alt", "orientation"];
  connectedCallback() { this.render(); }
  attributeChangedCallback() { if (this.isConnected) this.render(); }
  render() {}
}

export class VlTextField extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["disabled", "required", "readonly", "type", "value", "default-value", "placeholder", "name", "label", "description", "invalid", "error-message", "inputmode", "autocomplete", "pattern", "min", "max", "minlength", "maxlength"];
  constructor() {
    super();
    this._value = undefined;
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  connectedCallback() {
    if (!globalThis.document || this._input) return;
    const root = rootFor(this);
    this._value ??= this.getAttribute("value") ?? this.getAttribute("default-value") ?? "";
    this._label = document.createElement("label");
    this._input = document.createElement("input");
    this._input.id = "control";
    this._label.htmlFor = this._input.id;
    this._description = document.createElement("div");
    this._description.id = "description";
    this._error = document.createElement("div");
    this._error.id = "error";
    this._input.addEventListener("input", () => {
      this._value = this._input.value;
      this._syncFormValue();
      this._syncValidity();
      emit(this, "vl-input", { value: this._input.value });
    });
    this._input.addEventListener("change", () => {
      this._value = this._input.value;
      this._syncFormValue();
      emit(this, "vl-change", { value: this._input.value });
    });
    root.append(this._label, this._input, this._description, this._error);
    this._sync();
  }
  attributeChangedCallback(name) {
    if (name === "value" && this._input) this._value = this.getAttribute("value") ?? "";
    this._sync();
  }
  _sync() {
    if (!this._input) return;
    this._input.type = this.getAttribute("type") || "text";
    this._input.disabled = this.hasAttribute("disabled");
    this._input.required = this.hasAttribute("required");
    this._input.readOnly = this.hasAttribute("readonly");
    this._input.placeholder = this.getAttribute("placeholder") || "";
    this._input.inputMode = this.getAttribute("inputmode") || "";
    this._input.autocomplete = this.getAttribute("autocomplete") || "off";
    for (const attribute of ["pattern", "min", "max", "minlength", "maxlength"]) {
      if (this.hasAttribute(attribute)) this._input.setAttribute(attribute, this.getAttribute(attribute));
      else this._input.removeAttribute(attribute);
    }
    const value = this._value ?? this.getAttribute("value") ?? this.getAttribute("default-value") ?? "";
    if (this._input.value !== value) this._input.value = value;
    this._label.textContent = this.getAttribute("label") || "";
    this._label.hidden = !this._label.textContent;
    const description = this.getAttribute("description") || "";
    const error = this.getAttribute("error-message") || "";
    this._description.textContent = description;
    this._description.hidden = !description;
    this._error.textContent = error;
    this._error.hidden = !error;
    const invalid = this.hasAttribute("invalid") || Boolean(error);
    this._input.setAttribute("aria-invalid", String(invalid));
    this._input.setAttribute("aria-required", String(this.hasAttribute("required")));
    const describedBy = [description && "description", error && "error"].filter(Boolean).join(" ");
    if (describedBy) this._input.setAttribute("aria-describedby", describedBy);
    else this._input.removeAttribute("aria-describedby");
    this._syncFormValue();
    this._syncValidity();
  }
  _syncFormValue() { this._internals?.setFormValue?.(this.value, this.value); }
  _syncValidity() {
    if (!this._internals || !this._input) return;
    const flags = {};
    for (const key of ["valueMissing", "typeMismatch", "patternMismatch", "tooLong", "tooShort", "rangeUnderflow", "rangeOverflow", "stepMismatch", "badInput"]) {
      if (this._input.validity?.[key]) flags[key] = true;
    }
    const error = this.getAttribute("error-message") || "";
    if (this.hasAttribute("invalid") || error) flags.customError = true;
    if (Object.keys(flags).length) this._internals.setValidity(flags, error || this._input.validationMessage || "Enter a valid value.", this._input);
    else this._internals.setValidity({});
  }
  get value() { return this._input?.value ?? this._value ?? this.getAttribute("value") ?? ""; }
  set value(value) {
    this._value = String(value);
    if (this._input) this._input.value = this._value;
    this._syncFormValue();
    this._syncValidity();
  }
  formDisabledCallback(disabled) { if (this._input) this._input.disabled = disabled || this.hasAttribute("disabled"); }
  formResetCallback() { this.value = this.getAttribute("default-value") ?? this.getAttribute("value") ?? ""; }
  formStateRestoreCallback(state) { if (typeof state === "string") this.value = state; }
  checkValidity() { return this._internals?.checkValidity?.() ?? this._input?.checkValidity?.() ?? true; }
  reportValidity() { return this._internals?.reportValidity?.() ?? this._input?.reportValidity?.() ?? true; }
  setCustomValidity(message) { this._input?.setCustomValidity(message); this._syncValidity(); }
  focus(options) { this._input?.focus(options); }
}

export class VlCheckbox extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["checked", "default-checked", "disabled", "required", "name", "value", "indeterminate", "description"];
  constructor() {
    super();
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  connectedCallback() {
    if (!globalThis.document || this._input) return;
    const root = rootFor(this);
    if (!this.hasAttribute("checked") && this.hasAttribute("default-checked")) this.setAttribute("checked", "");
    this._label = document.createElement("label");
    this._input = document.createElement("input");
    this._input.type = "checkbox";
    this._text = document.createElement("span");
    this._text.append(document.createElement("slot"));
    this._description = document.createElement("span");
    this._description.id = "description";
    this._description.hidden = true;
    this._label.append(this._input, this._text);
    root.append(this._label, this._description);
    this._input.addEventListener("change", () => {
      this.toggleAttribute("checked", this._input.checked);
      this._syncFormValue();
      emit(this, "vl-change", { checked: this._input.checked });
    });
    this._sync();
  }
  attributeChangedCallback() { this._sync(); }
  _sync() {
    if (!this._input) return;
    this._input.checked = this.hasAttribute("checked");
    this._input.indeterminate = this.hasAttribute("indeterminate");
    this._input.disabled = this.hasAttribute("disabled");
    this._input.required = this.hasAttribute("required");
    this._input.name = "";
    this._input.value = this.getAttribute("value") || "on";
    this._input.setAttribute("aria-checked", this._input.indeterminate ? "mixed" : String(this._input.checked));
    const description = this.getAttribute("description") || "";
    this._description.textContent = description;
    this._description.hidden = !description;
    if (description) this._input.setAttribute("aria-describedby", "description");
    else this._input.removeAttribute("aria-describedby");
    this._syncFormValue();
  }
  _syncFormValue() {
    const checked = this._input?.checked ?? this.hasAttribute("checked");
    this._internals?.setFormValue?.(checked ? (this.getAttribute("value") || "on") : null, checked ? "checked" : "unchecked");
    if (this._internals) {
      if (this.hasAttribute("required") && !checked) this._internals.setValidity({ valueMissing: true }, "Select this option.", this._input);
      else this._internals.setValidity({});
    }
  }
  formDisabledCallback(disabled) { if (this._input) this._input.disabled = disabled || this.hasAttribute("disabled"); }
  formResetCallback() { this.checked = this.hasAttribute("default-checked"); this.indeterminate = false; }
  formStateRestoreCallback(state) { this.checked = state === "checked"; }
  get checked() { return this._input?.checked ?? this.hasAttribute("checked"); }
  set checked(value) { this.toggleAttribute("checked", Boolean(value)); }
  get indeterminate() { return this._input?.indeterminate ?? this.hasAttribute("indeterminate"); }
  set indeterminate(value) { this.toggleAttribute("indeterminate", Boolean(value)); }
  focus(options) { this._input?.focus(options); }
}

export class VlSwitch extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["checked", "default-checked", "disabled", "required", "name", "description", "value"];
  constructor() {
    super();
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  connectedCallback() {
    if (!globalThis.document || this._input) return;
    const root = rootFor(this);
    if (!this.hasAttribute("checked") && this.hasAttribute("default-checked")) this.setAttribute("checked", "");
    this._label = document.createElement("label");
    this._input = document.createElement("input");
    this._input.type = "checkbox";
    this._input.setAttribute("role", "switch");
    this._text = document.createElement("span");
    this._text.append(document.createElement("slot"));
    this._description = document.createElement("span");
    this._description.id = "description";
    this._description.hidden = true;
    this._label.append(this._input, this._text);
    root.append(this._label, this._description);
    this._input.addEventListener("change", () => {
      this.toggleAttribute("checked", this._input.checked);
      this._syncFormValue();
      emit(this, "vl-change", { checked: this._input.checked });
    });
    this._sync();
  }
  attributeChangedCallback() { this._sync(); }
  _sync() {
    if (!this._input) return;
    this._input.checked = this.hasAttribute("checked");
    this._input.disabled = this.hasAttribute("disabled");
    this._input.required = this.hasAttribute("required");
    this._input.name = "";
    const description = this.getAttribute("description") || "";
    this._description.textContent = description;
    this._description.hidden = !description;
    if (description) this._input.setAttribute("aria-describedby", "description");
    else this._input.removeAttribute("aria-describedby");
    this._syncFormValue();
  }
  _syncFormValue() {
    const checked = this._input?.checked ?? this.hasAttribute("checked");
    this._internals?.setFormValue?.(checked ? (this.getAttribute("value") || "on") : null, checked ? "checked" : "unchecked");
    if (this._internals) {
      if (this.hasAttribute("required") && !checked) this._internals.setValidity({ valueMissing: true }, "Enable this setting to continue.", this._input);
      else this._internals.setValidity({});
    }
  }
  formDisabledCallback(disabled) { if (this._input) this._input.disabled = disabled || this.hasAttribute("disabled"); }
  formResetCallback() { this.checked = this.hasAttribute("default-checked"); }
  formStateRestoreCallback(state) { this.checked = state === "checked"; }
  get checked() { return this._input?.checked ?? this.hasAttribute("checked"); }
  set checked(value) { this.toggleAttribute("checked", Boolean(value)); }
  focus(options) { this._input?.focus(options); }
}

export class VlTabs extends HTMLElementBase {
  connectedCallback() {
    if (!globalThis.document || this._ready) return;
    this._ready = true;
    const root = rootFor(this);
    this._list = document.createElement("div");
    this._list.setAttribute("role", "tablist");
    this._list.setAttribute("aria-label", this.getAttribute("label") || "Sections");
    this._panel = document.createElement("div");
    this._panel.setAttribute("part", "panel");
    this._tabs = [...this.querySelectorAll("[data-tab]")];
    this._panels = [...this.querySelectorAll("[data-panel]")];
    this._tabs.forEach((source, index) => {
      const tab = document.createElement("button");
      tab.type = "button";
      tab.id = `vl-tab-${index}`;
      tab.setAttribute("role", "tab");
      tab.textContent = source.textContent.trim();
      tab.setAttribute("aria-controls", `vl-panel-${index}`);
      tab.addEventListener("click", () => this.select(index));
      tab.addEventListener("keydown", (event) => this._key(event, index));
      this._list.append(tab);
    });
    this._panels.forEach((panel, index) => {
      panel.id = `vl-panel-${index}`;
      panel.setAttribute("role", "tabpanel");
      panel.setAttribute("aria-labelledby", `vl-tab-${index}`);
      panel.slot = `panel-${index}`;
      const panelSlot = document.createElement("slot");
      panelSlot.name = `panel-${index}`;
      this._panel.append(panelSlot);
    });
    root.append(this._list, this._panel);
    this.select(Math.max(0, Number(this.getAttribute("selected") || 0)));
  }
  select(index) {
    if (!this._list) return;
    const tabs = [...this._list.children];
    if (!tabs.length) return;
    const next = Math.min(Math.max(0, index), tabs.length - 1);
    tabs.forEach((tab, i) => {
      tab.setAttribute("aria-selected", String(i === next));
      tab.tabIndex = i === next ? 0 : -1;
      if (this._panels[i]) {
        this._panels[i].setAttribute("aria-hidden", String(i !== next));
        this._panels[i].hidden = i !== next;
      }
    });
    this.setAttribute("selected", String(next));
    emit(this, "vl-change", { selectedIndex: next });
  }
  _key(event, index) {
    const horizontal = this.getAttribute("orientation") !== "vertical";
    const forward = horizontal ? "ArrowRight" : "ArrowDown";
    const backward = horizontal ? "ArrowLeft" : "ArrowUp";
    let next = index;
    if (event.key === forward) next = (index + 1) % this._tabs.length;
    else if (event.key === backward) next = (index - 1 + this._tabs.length) % this._tabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = this._tabs.length - 1;
    else return;
    event.preventDefault();
    this.select(next);
    this._list.children[next]?.focus();
  }
}

export class VlDialog extends HTMLElementBase {
  static observedAttributes = ["open", "label", "modal", "non-modal", "labelledby", "describedby", "prevent-dismiss"];
  connectedCallback() {
    if (!globalThis.document || this._dialog) return;
    const root = rootFor(this);
    this._dialog = document.createElement("dialog");
    this._dialog.setAttribute("part", "dialog");
    this._syncDialogAttributes();
    const content = document.createElement("slot");
    this._dialog.append(content);
    this._dialog.addEventListener("cancel", (event) => {
      if (this.hasAttribute("prevent-dismiss")) event.preventDefault();
    });
    this._dialog.addEventListener("close", () => {
      this.removeAttribute("open");
      this._previousFocus?.focus?.();
      emit(this, "vl-close", {});
    });
    root.append(this._dialog);
    if (this.hasAttribute("open")) this.show();
  }
  attributeChangedCallback(name) {
    if (!this._dialog) return;
    this._syncDialogAttributes();
    if (name === "open") {
      if (this.hasAttribute("open")) this.show();
      else if (this._dialog.open) this._dialog.close();
    }
  }
  _syncDialogAttributes() {
    if (!this._dialog) return;
    const label = this.getAttribute("label");
    const labelledBy = this.getAttribute("labelledby");
    const describedBy = this.getAttribute("describedby");
    if (labelledBy) this._dialog.setAttribute("aria-labelledby", labelledBy);
    else this._dialog.removeAttribute("aria-labelledby");
    if (describedBy) this._dialog.setAttribute("aria-describedby", describedBy);
    else this._dialog.removeAttribute("aria-describedby");
    if (label && !labelledBy) this._dialog.setAttribute("aria-label", label);
    else this._dialog.removeAttribute("aria-label");
  }
  show() {
    if (!this._dialog || this._dialog.open) return;
    this._previousFocus = this.ownerDocument?.activeElement;
    const modal = this.getAttribute("modal") !== "false" && !this.hasAttribute("non-modal");
    if (modal && this._dialog.showModal) this._dialog.showModal();
    else this._dialog.show();
    this._dialog.querySelector("button, input, [tabindex]:not([tabindex='-1'])")?.focus();
    emit(this, "vl-open", {});
  }
  close() {
    if (!this._dialog?.open) return;
    this._dialog.close();
  }
}

export class VlTooltip extends HTMLElementBase {
  static observedAttributes = ["content"];
  connectedCallback() {
    if (!globalThis.document || this._tooltip) return;
    const root = rootFor(this);
    this._tooltip = document.createElement("span");
    this._tooltip.setAttribute("role", "tooltip");
    this._tooltip.textContent = this.getAttribute("content") || "";
    this._tooltip.hidden = true;
    this._tooltip.id = "tooltip";
    const slot = document.createElement("slot");
    slot.addEventListener("slotchange", () => this._wire());
    root.append(slot, this._tooltip);
    this._wire();
  }
  attributeChangedCallback() {
    if (this._tooltip) this._tooltip.textContent = this.getAttribute("content") || "";
  }
  _wire() {
    const trigger = this.shadowRoot?.querySelector("slot")?.assignedElements({ flatten: true })[0];
    if (!trigger || trigger.dataset.vlTooltipWired) return;
    trigger.dataset.vlTooltipWired = "true";
    trigger.setAttribute("aria-describedby", this._tooltip.id);
    const show = () => { this._tooltip.hidden = false; };
    const hide = () => { this._tooltip.hidden = true; };
    trigger.addEventListener("mouseenter", show);
    trigger.addEventListener("mouseleave", hide);
    trigger.addEventListener("focus", show);
    trigger.addEventListener("blur", hide);
    trigger.addEventListener("keydown", (event) => { if (event.key === "Escape") hide(); });
  }
}

export function defineVectolithElements(registry = globalThis.customElements) {
  if (!registry) return;
  const elements = [
    ["vl-button", VlButton],
    ["vl-text-field", VlTextField],
    ["vl-checkbox", VlCheckbox],
    ["vl-switch", VlSwitch],
    ["vl-tabs", VlTabs],
    ["vl-dialog", VlDialog],
    ["vl-tooltip", VlTooltip],
    ["vl-badge", VlBadge],
    ["vl-progress", VlProgress],
    ["vl-alert", VlAlert],
    ["vl-toast", VlToast],
    ["vl-accordion", VlAccordion],
    ["vl-breadcrumbs", VlBreadcrumbs],
    ["vl-pagination", VlPagination],
    ["vl-card", VlCard],
    ["vl-avatar", VlAvatar],
    ["vl-separator", VlSeparator],
    ["vl-radio-group", VlRadioGroup],
    ["vl-select", VlSelect],
    ["vl-slider", VlSlider]
  ];
  for (const [name, constructor] of elements) {
    if (!registry.get(name)) registry.define(name, constructor);
  }
}

/* Remaining foundational contracts: native semantic elements are preferred where possible. */
export class VlBadge extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._node) {
      this._node.dataset.variant = this.getAttribute("variant") || "neutral";
      return;
    }
    this._node = document.createElement("span");
    this._node.setAttribute("part", "badge");
    this._node.dataset.variant = this.getAttribute("variant") || "neutral";
    this._node.append(document.createElement("slot"));
    root.append(this._node);
  }
}

export class VlProgress extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._node) {
      this._node.max = Number(this.getAttribute("max") || 100);
      if (this.hasAttribute("value")) this._node.value = Number(this.getAttribute("value"));
      else this._node.removeAttribute("value");
      this._node.setAttribute("aria-label", this.getAttribute("label") || "Progress");
      return;
    }
    this._node = document.createElement("progress");
    this._node.setAttribute("part", "progress");
    this._node.setAttribute("aria-label", this.getAttribute("label") || "Progress");
    root.append(this._node);
    this.render();
  }
}

export class VlAlert extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._node) {
      const variant = this.getAttribute("variant") || "info";
      this._node.setAttribute("role", variant === "error" ? "alert" : "status");
      this._node.dataset.variant = variant;
      return;
    }
    this._node = document.createElement("div");
    this._node.setAttribute("part", "alert");
    this._node.setAttribute("role", this.getAttribute("variant") === "error" ? "alert" : "status");
    this._node.dataset.variant = this.getAttribute("variant") || "info";
    this._node.append(document.createElement("slot"));
    root.append(this._node);
  }
}

export class VlToast extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._node) {
      const error = this.getAttribute("variant") === "error";
      this._node.setAttribute("role", error ? "alert" : "status");
      this._node.setAttribute("aria-live", error ? "assertive" : "polite");
      return;
    }
    this._node = document.createElement("div");
    this._node.setAttribute("part", "toast");
    this._node.setAttribute("role", this.getAttribute("variant") === "error" ? "alert" : "status");
    this._node.setAttribute("aria-live", this.getAttribute("variant") === "error" ? "assertive" : "polite");
    this._node.append(document.createElement("slot"));
    root.append(this._node);
  }
}

export class VlAccordion extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._details) {
      this._details.open = this.hasAttribute("open");
      this._summary.textContent = this.getAttribute("label") || "Details";
      return;
    }
    this._details = document.createElement("details");
    this._details.open = this.hasAttribute("open");
    const summary = document.createElement("summary");
    summary.textContent = this.getAttribute("label") || "Details";
    this._summary = summary;
    const content = document.createElement("div");
    content.append(document.createElement("slot"));
    this._details.append(summary, content);
    this._details.addEventListener("toggle", () => {
      this.toggleAttribute("open", this._details.open);
      emit(this, "vl-toggle", { open: this._details.open });
    });
    root.append(this._details);
  }
}

export class VlBreadcrumbs extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._nav) {
      this._nav.setAttribute("aria-label", this.getAttribute("label") || "Breadcrumb");
      return;
    }
    this._nav = document.createElement("nav");
    this._nav.setAttribute("aria-label", this.getAttribute("label") || "Breadcrumb");
    const list = document.createElement("ol");
    list.append(document.createElement("slot"));
    this._nav.append(list);
    root.append(this._nav);
  }
}

export class VlPagination extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._nav) {
      this._nav.setAttribute("aria-label", this.getAttribute("label") || "Pagination");
      this._update();
      return;
    }
    this._nav = document.createElement("nav");
    this._nav.setAttribute("aria-label", this.getAttribute("label") || "Pagination");
    this._list = document.createElement("div");
    this._nav.append(this._list);
    root.append(this._nav);
    this._update();
  }
  _update() {
    const rawTotal = Number(this.getAttribute("total") || 1);
    const total = Number.isFinite(rawTotal) ? Math.max(1, Math.floor(rawTotal)) : 1;
    const rawCurrent = Number(this.getAttribute("current") || 1);
    const current = Math.min(total, Math.max(1, Number.isFinite(rawCurrent) ? Math.floor(rawCurrent) : 1));
    this._list.replaceChildren();
    const add = (label, page, disabled, currentPage = false) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.disabled = disabled;
      button.setAttribute("aria-label", label === "Previous" ? "Previous page" : label === "Next" ? "Next page" : `Page ${page}`);
      if (currentPage) {
        button.setAttribute("aria-current", "page");
        button.setAttribute("aria-label", `Page ${page}, current page`);
      }
      button.addEventListener("click", () => {
        if (disabled || page === current) return;
        this.setAttribute("current", String(page));
        emit(this, "vl-page-change", { page });
      });
      this._list.append(button);
    };
    const addGap = () => {
      const gap = document.createElement("span");
      gap.textContent = "…";
      gap.setAttribute("aria-hidden", "true");
      this._list.append(gap);
    };
    add("Previous", current - 1, current === 1);
    const pages = new Set([1, total]);
    for (let page = Math.max(1, current - 2); page <= Math.min(total, current + 2); page += 1) pages.add(page);
    const ordered = [...pages].sort((a, b) => a - b);
    let previous = 0;
    for (const page of ordered) {
      if (previous && page - previous > 1) addGap();
      add(String(page), page, false, page === current);
      previous = page;
    }
    add("Next", current + 1, current === total);
  }
}

export class VlCard extends VlSimpleElement {
  static observedAttributes = [...VlSimpleElement.observedAttributes, "material"];
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    const material = ["solid", "elevated", "glass"].includes(this.getAttribute("material"))
      ? this.getAttribute("material")
      : "solid";
    if (this._article) {
      this._article.dataset.material = material;
      return;
    }
    this._article = document.createElement("article");
    this._article.setAttribute("part", "card");
    this._article.dataset.material = material;
    this._article.append(document.createElement("slot"));
    root.append(this._article);
  }
}

export class VlAvatar extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._node) {
      const src = this.getAttribute("src");
      let img = this._node.querySelector("img");
      if (src && !img) {
        img = document.createElement("img");
        this._node.replaceChildren(img);
      } else if (!src && img) {
        this._node.replaceChildren(document.createElement("slot"));
        img = null;
      }
      if (img) {
        img.src = src;
        img.alt = this.getAttribute("alt") || "";
      }
      if (!src) this._node.setAttribute("aria-label", this.getAttribute("label") || "Avatar");
      else this._node.removeAttribute("aria-label");
      return;
    }
    this._node = document.createElement("span");
    this._node.setAttribute("part", "avatar");
    const src = this.getAttribute("src");
    if (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = this.getAttribute("alt") || "";
      this._node.append(img);
    } else {
      this._node.append(document.createElement("slot"));
      this._node.setAttribute("aria-label", this.getAttribute("label") || "Avatar");
    }
    root.append(this._node);
  }
}

export class VlSeparator extends VlSimpleElement {
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._node) {
      const orientation = this.getAttribute("orientation") || "horizontal";
      this._node.setAttribute("aria-orientation", orientation);
      this._node.setAttribute("data-orientation", orientation);
      return;
    }
    this._node = document.createElement("hr");
    this._node.setAttribute("part", "separator");
    const orientation = this.getAttribute("orientation") || "horizontal";
    this._node.setAttribute("aria-orientation", orientation);
    this._node.setAttribute("data-orientation", orientation);
    root.append(this._node);
  }
}

export class VlRadioGroup extends VlSimpleElement {
  static observedAttributes = [...VlSimpleElement.observedAttributes, "orientation", "name"];
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._fieldset) {
      this._legend.textContent = this.getAttribute("label") || "Choose an option";
      this._fieldset.disabled = this.hasAttribute("disabled");
      this._syncRadios();
      return;
    }
    this._fieldset = document.createElement("fieldset");
    this._fieldset.setAttribute("part", "group");
    this._fieldset.setAttribute("role", "radiogroup");
    const legend = document.createElement("legend");
    legend.textContent = this.getAttribute("label") || "Choose an option";
    this._legend = legend;
    this._fieldset.append(legend);
    this._slot = document.createElement("slot");
    this._slot.addEventListener("slotchange", () => this._syncRadios());
    this._fieldset.append(this._slot);
    root.append(this._fieldset);
    this.addEventListener("change", (event) => {
      const target = event.target;
      if (target?.type === "radio" && target.checked) {
        this.setAttribute("value", target.value);
        emit(this, "vl-change", { value: target.value });
      }
    });
    this.addEventListener("keydown", (event) => this._handleRadioKey(event));
    this._syncRadios();
  }
  _radios() {
    return [...this.querySelectorAll('input[type="radio"]')];
  }
  _syncRadios() {
    if (!this._fieldset) return;
    this._fieldset.disabled = this.hasAttribute("disabled");
    const name = this.getAttribute("name") || this.id || "vl-radio-group";
    const value = this.getAttribute("value");
    for (const radio of this._radios()) {
      radio.name = name;
      radio.disabled = this.hasAttribute("disabled") || radio.hasAttribute("disabled");
      if (value !== null) radio.checked = radio.value === value;
    }
  }
  _handleRadioKey(event) {
    const keys = ["ArrowRight", "ArrowDown", "ArrowLeft", "ArrowUp", "Home", "End"];
    if (!keys.includes(event.key)) return;
    const enabled = this._radios().filter(radio => !radio.disabled);
    if (!enabled.length) return;
    const current = enabled.indexOf(event.target);
    let next = current;
    if (event.key === "Home") next = 0;
    else if (event.key === "End") next = enabled.length - 1;
    else if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (Math.max(0, current) + 1) % enabled.length;
    else next = (Math.max(0, current - 1) + enabled.length) % enabled.length;
    event.preventDefault();
    enabled[next].checked = true;
    enabled[next].focus();
    const EventCtor = this.ownerDocument?.defaultView?.Event;
    if (EventCtor) enabled[next].dispatchEvent(new EventCtor("change", { bubbles: true }));
  }
}

export class VlSelect extends VlSimpleElement {
  static observedAttributes = [...VlSimpleElement.observedAttributes, "required", "name", "placeholder"];
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._select) {
      this._select.disabled = this.hasAttribute("disabled");
      this._select.required = this.hasAttribute("required");
      this._select.name = this.getAttribute("name") || "";
      this._labelText.textContent = this.getAttribute("label") || "";
      if (this.hasAttribute("value") && this._select.value !== this.getAttribute("value")) {
        this._select.value = this.getAttribute("value");
      }
      return;
    }
    this._label = document.createElement("label");
    this._labelText = document.createElement("span");
    this._labelText.textContent = this.getAttribute("label") || "";
    this._select = document.createElement("select");
    this._select.disabled = this.hasAttribute("disabled");
    this._select.required = this.hasAttribute("required");
    this._select.name = this.getAttribute("name") || "";
    this._select.setAttribute("part", "select");
    const placeholder = this.getAttribute("placeholder");
    if (placeholder) {
      const option = document.createElement("option");
      option.value = "";
      option.textContent = placeholder;
      option.disabled = true;
      option.selected = !this.hasAttribute("value");
      this._select.append(option);
    }
    // Clone option groups into the native select: a slot is not valid select content.
    for (const child of [...this.children]) {
      if (["OPTION", "OPTGROUP", "HR"].includes(child.tagName)) this._select.append(child.cloneNode(true));
    }
    this._select.addEventListener("change", () => {
      this.setAttribute("value", this._select.value);
      emit(this, "vl-change", { value: this._select.value });
    });
    this._label.append(this._labelText, this._select);
    root.append(this._label);
    if (this.hasAttribute("value")) this._select.value = this.getAttribute("value");
  }
  get value() { return this._select?.value ?? this.getAttribute("value") ?? ""; }
  set value(value) {
    const next = String(value);
    this.setAttribute("value", next);
    if (this._select) this._select.value = next;
  }
}

export class VlSlider extends VlSimpleElement {
  static observedAttributes = [...VlSimpleElement.observedAttributes, "step"];
  render() {
    if (!globalThis.document) return;
    const root = rootFor(this);
    if (this._input) {
      this._sync();
      return;
    }
    this._label = document.createElement("label");
    const text = document.createElement("span");
    text.textContent = this.getAttribute("label") || "Value";
    this._labelText = text;
    this._input = document.createElement("input");
    this._input.type = "range";
    this._input.addEventListener("input", () => emit(this, "vl-input", { value: Number(this._input.value) }));
    this._input.addEventListener("change", () => {
      this.setAttribute("value", this._input.value);
      emit(this, "vl-change", { value: Number(this._input.value) });
    });
    this._label.append(text, this._input);
    root.append(this._label);
    this._sync();
  }
  _sync() {
    const minValue = Number(this.getAttribute("min") ?? 0);
    const maxValue = Number(this.getAttribute("max") ?? 100);
    const min = Number.isFinite(minValue) ? minValue : 0;
    const max = Number.isFinite(maxValue) ? Math.max(min, maxValue) : Math.max(min, 100);
    const stepValue = Number(this.getAttribute("step") ?? 1);
    const step = Number.isFinite(stepValue) && stepValue > 0 ? stepValue : 1;
    const rawValue = Number(this.getAttribute("value") ?? min);
    const value = Math.min(max, Math.max(min, Number.isFinite(rawValue) ? rawValue : min));
    this._labelText.textContent = this.getAttribute("label") || "Value";
    this._input.min = String(min);
    this._input.max = String(max);
    this._input.step = String(step);
    this._input.value = String(value);
    this._input.disabled = this.hasAttribute("disabled");
    this._input.setAttribute("aria-valuetext", String(value));
  }
  get value() { return Number(this._input?.value ?? this.getAttribute("value") ?? 0); }
  set value(value) { this.setAttribute("value", String(value)); }
}


if (globalThis.customElements) defineVectolithElements();
