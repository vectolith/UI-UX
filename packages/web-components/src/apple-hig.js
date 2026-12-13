/**
 * Apple HIG component layer (clean room).
 *
 * These elements render the control shapes, spacing and materials described by
 * Apple's Human Interface Guidelines using only this repository's own tokens and
 * hand-written CSS: no Apple artwork, fonts, or stylesheets are bundled. Every
 * value falls back to a HIG-accurate literal, so the layer works with or without
 * specs/tokens/apple-hig.tokens.json being loaded.
 *
 * Load the token export and select the theme for full fidelity:
 *   <link rel="stylesheet" href="packages/tokens/dist/tokens.css">
 *   <html data-vl-theme="apple-hig">
 */
const HTMLElementBase = globalThis.HTMLElement ?? class {};

const HIG_TOKENS = `
  :host {
    color-scheme: light dark;
    --vl-hig-font: var(--vl-font-family-interface, -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", "Segoe UI", Roboto, sans-serif);
    --vl-hig-radius: var(--vl-radius-medium, 10px);
    --vl-hig-radius-card: var(--vl-radius-card, 16px);
    --vl-hig-radius-sheet: var(--vl-radius-large, 14px);
    --vl-hig-blue: var(--vl-color-accent, #007AFF);
    --vl-hig-blue-pressed: var(--vl-color-accent-strong, #0062CC);
    --vl-hig-red: var(--vl-color-danger, #FF3B30);
    --vl-hig-green: var(--vl-color-success, #34C759);
    --vl-hig-orange: var(--vl-color-warning, #FF9500);
    --vl-hig-label: var(--vl-color-text, #000000);
    --vl-hig-label-2: var(--vl-color-text-muted, rgba(60, 60, 67, .6));
    --vl-hig-label-3: var(--vl-color-text-subtle, rgba(60, 60, 67, .3));
    --vl-hig-separator: var(--vl-color-border, rgba(60, 60, 67, .29));
    --vl-hig-fill: var(--vl-color-surface, #F2F2F7);
    --vl-hig-background: var(--vl-color-canvas, #FFFFFF);
    --vl-hig-elevated: var(--vl-color-surface-elevated, #FFFFFF);
    --vl-hig-blur: var(--vl-dimension-material-blur, 20px);
    --vl-hig-material: var(--vl-color-surface-glass, rgba(255, 255, 255, .72));
    --vl-hig-material-line: var(--vl-color-border-glass, rgba(0, 0, 0, .08));
    --vl-hig-focus: var(--vl-color-focus, #007AFF);
    --vl-hig-fast: var(--vl-motion-duration-fast, 150ms);
    --vl-hig-normal: var(--vl-motion-duration-normal, 250ms);
    --vl-hig-space-1: var(--vl-space-1, 4px);
    --vl-hig-space-2: var(--vl-space-2, 8px);
    --vl-hig-space-3: var(--vl-space-3, 16px);
    --vl-hig-space-4: var(--vl-space-4, 24px);
    --vl-hig-space-5: var(--vl-space-5, 32px);
    --vl-hig-body: var(--vl-type-body, 17px);
    --vl-hig-footnote: var(--vl-type-footnote, 13px);
    --vl-hig-caption: var(--vl-type-caption-1, 12px);
    display: block;
    font-family: var(--vl-hig-font);
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
    color: var(--vl-hig-label);
  }
  @media (prefers-color-scheme: dark) {
    :host {
      --vl-hig-label: var(--vl-color-text, #FFFFFF);
      --vl-hig-label-2: var(--vl-color-text-muted, rgba(235, 235, 245, .6));
      --vl-hig-label-3: var(--vl-color-text-subtle, rgba(235, 235, 245, .3));
      --vl-hig-separator: var(--vl-color-border, rgba(84, 84, 88, .6));
      --vl-hig-fill: var(--vl-color-surface, #1C1C1E);
      --vl-hig-background: var(--vl-color-canvas, #000000);
      --vl-hig-elevated: var(--vl-color-surface-elevated, #2C2C2E);
      --vl-hig-material: var(--vl-color-surface-glass, rgba(28, 28, 30, .72));
      --vl-hig-material-line: var(--vl-color-border-glass, rgba(255, 255, 255, .12));
      --vl-hig-blue: var(--vl-color-accent, #0A84FF);
      --vl-hig-red: var(--vl-color-danger, #FF453A);
      --vl-hig-green: var(--vl-color-success, #30D158);
      --vl-hig-orange: var(--vl-color-warning, #FF9F0A);
    }
  }
  .material {
    background: var(--vl-hig-material);
    border: 1px solid var(--vl-hig-material-line);
    -webkit-backdrop-filter: saturate(180%) blur(var(--vl-hig-blur));
    backdrop-filter: saturate(180%) blur(var(--vl-hig-blur));
  }
  :focus-visible {
    outline: 2px solid var(--vl-hig-focus);
    outline-offset: 2px;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after { transition: none !important; animation: none !important; }
  }
  @media (prefers-reduced-transparency: reduce) {
    .material { background: var(--vl-hig-elevated); -webkit-backdrop-filter: none; backdrop-filter: none; }
  }
  @media (forced-colors: active) {
    :focus-visible { outline: 2px solid Highlight; }
    .material { background: Canvas; border: 1px solid CanvasText; }
  }
`;

function shadowFor(element) {
  if (!element.shadowRoot) element.attachShadow({ mode: "open" });
  const root = element.shadowRoot;
  if (!root.querySelector("style[data-vl-hig]")) {
    const style = document.createElement("style");
    style.dataset.vlHig = "";
    style.textContent = HIG_TOKENS;
    root.append(style);
  }
  return root;
}

function fire(element, type, detail) {
  element.dispatchEvent(new CustomEvent(type, { bubbles: true, composed: true, detail }));
}

/* ---------------------------------------------------------------- Button */

export class VlHigButton extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["variant", "size", "disabled", "loading", "type", "aria-label"];
  constructor() {
    super();
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  connectedCallback() { this._render(); }
  disconnectedCallback() { this._control?.remove(); this._control = null; }
  attributeChangedCallback() { if (this._control) this._sync(); }
  _render() {
    if (!globalThis.document || this._control) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: inline-block; }
      button {
        min-height: 44px;
        padding: 0 var(--vl-hig-space-3);
        border: 0;
        border-radius: var(--vl-hig-radius);
        font: 600 var(--vl-hig-body)/1.2 var(--vl-hig-font);
        letter-spacing: -0.01em;
        color: var(--vl-hig-blue);
        background: color-mix(in srgb, var(--vl-hig-blue) 12%, transparent);
        cursor: pointer;
        transition: transform var(--vl-hig-fast) ease, background-color var(--vl-hig-fast) ease, opacity var(--vl-hig-fast) ease;
        -webkit-tap-highlight-color: transparent;
      }
      button:active:not(:disabled) { transform: scale(0.97); background: color-mix(in srgb, var(--vl-hig-blue) 20%, transparent); }
      :host([variant="filled"]) button { color: #fff; background: var(--vl-hig-blue); }
      :host([variant="filled"]) button:active:not(:disabled) { background: var(--vl-hig-blue-pressed); }
      :host([variant="gray"]) button { color: var(--vl-hig-label); background: color-mix(in srgb, var(--vl-hig-label) 8%, transparent); }
      :host([variant="plain"]) button { padding: 0 var(--vl-hig-space-1); background: transparent; }
      :host([variant="destructive"]) button { color: var(--vl-hig-red); background: color-mix(in srgb, var(--vl-hig-red) 12%, transparent); }
      :host([size="small"]) button { min-height: 28px; padding: 0 var(--vl-hig-space-2); font-size: var(--vl-hig-footnote); border-radius: 7px; }
      :host([size="large"]) button { min-height: 50px; padding: 0 var(--vl-hig-space-4); font-size: var(--vl-type-title-3, 20px); border-radius: var(--vl-hig-radius-sheet); }
      button:disabled { opacity: .35; cursor: default; }
      button[data-loading="true"] { cursor: progress; }
      button[data-loading="true"]::after {
        content: ""; display: inline-block; width: .9em; height: .9em; margin-inline-start: .5em;
        border: 2px solid currentColor; border-inline-end-color: transparent; border-radius: 50%;
        vertical-align: -.1em; animation: vl-hig-spin .7s linear infinite;
      }
      @keyframes vl-hig-spin { to { transform: rotate(360deg); } }
    `;
    root.append(style);
    const button = document.createElement("button");
    button.append(document.createElement("slot"));
    button.addEventListener("click", (event) => {
      if (this.hasAttribute("disabled") || this.hasAttribute("loading")) {
        event.preventDefault();
        event.stopImmediatePropagation();
        return;
      }
      fire(this, "vl-activate", { originalEvent: event });
    });
    this._control = button;
    root.append(button);
    this._sync();
  }
  _sync() {
    const button = this._control;
    if (!button) return;
    button.disabled = this.hasAttribute("disabled");
    button.dataset.loading = this.hasAttribute("loading") ? "true" : "false";
    button.setAttribute("aria-busy", this.hasAttribute("loading") ? "true" : "false");
    button.type = this.getAttribute("type") === "submit" ? "submit" : "button";
    const label = this.getAttribute("aria-label");
    if (label) button.setAttribute("aria-label", label);
    else button.removeAttribute("aria-label");
  }
}

/* ------------------------------------------------------ Segmented control */

export class VlHigSegmentedControl extends HTMLElementBase {
  static observedAttributes = ["value", "disabled"];
  constructor() { super(); this._index = 0; }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this._root) this._sync(); }
  get value() {
    const options = this._options();
    return options[this._index]?.value ?? this.getAttribute("value") ?? "";
  }
  set value(next) {
    this.setAttribute("value", String(next));
    const index = this._options().findIndex((option) => option.value === String(next));
    if (index >= 0) this._select(index, { emit: false });
  }
  _options() {
    return [...this.querySelectorAll("vl-hig-segment")].map((node) => ({
      value: node.getAttribute("value") ?? node.textContent.trim(),
      label: node.textContent.trim()
    }));
  }
  _render() {
    if (!globalThis.document || this._root) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; }
      .track {
        display: flex;
        gap: 2px;
        padding: 2px;
        border-radius: 9px;
        background: color-mix(in srgb, var(--vl-hig-label) 7%, transparent);
      }
      .segment {
        flex: 1 1 0;
        min-height: 32px;
        border: 0;
        border-radius: 7px;
        padding: 0 var(--vl-hig-space-2);
        font: 500 var(--vl-hig-footnote)/1 var(--vl-hig-font);
        color: var(--vl-hig-label);
        background: transparent;
        cursor: pointer;
        transition: background-color var(--vl-hig-fast) ease, box-shadow var(--vl-hig-fast) ease;
      }
      .segment[aria-pressed="true"] {
        background: var(--vl-hig-elevated);
        box-shadow: 0 1px 3px rgba(0, 0, 0, .12), 0 0 0 .5px rgba(0, 0, 0, .04);
      }
      :host([disabled]) .segment { opacity: .45; cursor: default; }
    `;
    root.append(style);
    const track = document.createElement("div");
    track.className = "track";
    track.setAttribute("role", "group");
    this._root = track;
    root.append(track);
    this._sync();
    track.addEventListener("click", (event) => {
      const button = event.target.closest(".segment");
      if (!button || this.hasAttribute("disabled")) return;
      this._select(Number(button.dataset.index));
    });
    track.addEventListener("keydown", (event) => {
      const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
      if (!step || this.hasAttribute("disabled")) return;
      event.preventDefault();
      const options = this._options();
      if (!options.length) return;
      this._select((this._index + step + options.length) % options.length);
      this._root.querySelectorAll(".segment")[this._index]?.focus();
    });
  }
  _sync() {
    const track = this._root;
    if (!track) return;
    const options = this._options();
    if (track.children.length !== options.length) {
      track.replaceChildren(...options.map((option, index) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "segment";
        button.dataset.index = String(index);
        button.textContent = option.label;
        button.setAttribute("aria-pressed", "false");
        return button;
      }));
    }
    const desired = this.getAttribute("value");
    const index = desired ? options.findIndex((option) => option.value === desired) : -1;
    this._index = Math.min(Math.max(index >= 0 ? index : this._index, 0), Math.max(options.length - 1, 0));
    [...track.children].forEach((button, position) => {
      button.setAttribute("aria-pressed", position === this._index ? "true" : "false");
      button.disabled = this.hasAttribute("disabled");
    });
  }
  _select(index, { emit = true } = {}) {
    const options = this._options();
    if (!options.length) return;
    this._index = index;
    this.setAttribute("value", options[index].value);
    this._sync();
    if (emit) fire(this, "vl-change", { value: options[index].value, index });
  }
}

export class VlHigSegment extends HTMLElementBase {
  connectedCallback() { this.setAttribute("role", "presentation"); }
}

/* ---------------------------------------------------------------- Switch */

export class VlHigSwitch extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["checked", "disabled", "label", "value", "name", "size"];
  constructor() {
    super();
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  get checked() { return this.hasAttribute("checked"); }
  set checked(next) { this.toggleAttribute("checked", Boolean(next)); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this._input) this._sync(); }
  _render() {
    if (!globalThis.document || this._input) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: inline-flex; }
      label { display: inline-flex; align-items: center; gap: var(--vl-hig-space-2); font: 400 var(--vl-hig-body)/1.25 var(--vl-hig-font); }
      input {
        appearance: none;
        position: relative;
        flex: none;
        width: 51px;
        height: 31px;
        margin: 0;
        border-radius: 999px;
        background: color-mix(in srgb, var(--vl-hig-label) 16%, transparent);
        cursor: pointer;
        transition: background-color var(--vl-hig-normal) ease;
      }
      input::before {
        content: "";
        position: absolute;
        top: 2px;
        left: 2px;
        width: 27px;
        height: 27px;
        border-radius: 50%;
        background: #fff;
        box-shadow: 0 3px 8px rgba(0, 0, 0, .15), 0 1px 1px rgba(0, 0, 0, .16);
        transition: transform var(--vl-hig-normal) cubic-bezier(.25, .1, .25, 1);
      }
      input:checked { background: var(--vl-hig-green); }
      input:checked::before { transform: translateX(20px); }
      input:disabled { opacity: .45; cursor: default; }
      input:focus-visible { outline: 2px solid var(--vl-hig-focus); outline-offset: 2px; }
      :host([size="small"]) input { width: 42px; height: 26px; }
      :host([size="small"]) input::before { width: 22px; height: 22px; }
      :host([size="small"]) input:checked::before { transform: translateX(16px); }
    `;
    root.append(style);
    const label = document.createElement("label");
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("role", "switch");
    input.addEventListener("change", () => {
      this.toggleAttribute("checked", input.checked);
      fire(this, "vl-change", { checked: input.checked });
    });
    const text = document.createElement("span");
    text.append(document.createElement("slot"));
    label.append(input, text);
    this._input = input;
    this._text = text;
    root.append(label);
    this._sync();
  }
  _sync() {
    const input = this._input;
    if (!input) return;
    input.checked = this.hasAttribute("checked");
    input.disabled = this.hasAttribute("disabled");
    input.setAttribute("aria-label", this.getAttribute("label") ?? this.textContent.trim() ?? "Switch");
    input.name = this.getAttribute("name") ?? "";
    input.value = this.getAttribute("value") ?? "on";
  }
}

/* ----------------------------------------------------------------- Input */

export class VlHigInput extends HTMLElementBase {
  static formAssociated = true;
  static observedAttributes = ["label", "value", "placeholder", "type", "disabled", "invalid", "hint", "autocomplete", "name", "size"];
  constructor() {
    super();
    try { this._internals = this.attachInternals?.() ?? null; } catch { this._internals = null; }
  }
  get value() { return this._input?.value ?? this.getAttribute("value") ?? ""; }
  set value(next) { this.setAttribute("value", String(next)); }
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this._input) this._sync(); }
  _render() {
    if (!globalThis.document || this._input) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; }
      .field { display: grid; gap: var(--vl-hig-space-1); }
      .label { font: 500 var(--vl-hig-footnote)/1.2 var(--vl-hig-font); color: var(--vl-hig-label-2); letter-spacing: .01em; }
      input {
        min-height: 44px;
        padding: 0 var(--vl-hig-space-3);
        border: 1px solid var(--vl-hig-separator);
        border-radius: var(--vl-hig-radius);
        background: var(--vl-hig-fill);
        color: var(--vl-hig-label);
        font: 400 var(--vl-hig-body)/1.3 var(--vl-hig-font);
        transition: border-color var(--vl-hig-fast) ease, box-shadow var(--vl-hig-fast) ease;
      }
      input::placeholder { color: var(--vl-hig-label-3); }
      input:focus { outline: none; border-color: var(--vl-hig-blue); box-shadow: 0 0 0 3px color-mix(in srgb, var(--vl-hig-blue) 22%, transparent); }
      input:disabled { opacity: .45; }
      :host([invalid]) input { border-color: var(--vl-hig-red); }
      .hint { font: 400 var(--vl-hig-caption)/1.4 var(--vl-hig-font); color: var(--vl-hig-label-2); }
      :host([invalid]) .hint { color: var(--vl-hig-red); }
      :host([size="large"]) input { min-height: 52px; font-size: var(--vl-type-title-3, 20px); }
    `;
    root.append(style);
    const field = document.createElement("div");
    field.className = "field";
    const label = document.createElement("label");
    label.className = "label";
    const input = document.createElement("input");
    const hint = document.createElement("span");
    hint.className = "hint";
    const id = "vl-hig-input-" + Math.random().toString(36).slice(2, 9);
    input.id = id;
    label.htmlFor = id;
    input.addEventListener("input", () => fire(this, "vl-input", { value: input.value }));
    input.addEventListener("change", () => {
      this.setAttribute("value", input.value);
      fire(this, "vl-change", { value: input.value });
    });
    field.append(label, input, hint);
    this._input = input;
    this._label = label;
    this._hint = hint;
    root.append(field);
    this._sync();
  }
  _sync() {
    const input = this._input;
    if (!input) return;
    input.type = this.getAttribute("type") ?? "text";
    input.value = this.getAttribute("value") ?? "";
    input.placeholder = this.getAttribute("placeholder") ?? "";
    input.disabled = this.hasAttribute("disabled");
    input.setAttribute("autocomplete", this.getAttribute("autocomplete") ?? "off");
    input.setAttribute("aria-invalid", this.hasAttribute("invalid") ? "true" : "false");
    input.name = this.getAttribute("name") ?? "";
    this._label.textContent = this.getAttribute("label") ?? "";
    this._label.hidden = !this._label.textContent;
    this._hint.textContent = this.getAttribute("hint") ?? "";
    this._hint.hidden = !this._hint.textContent;
    input.setAttribute("aria-label", this.getAttribute("label") ?? this.getAttribute("placeholder") ?? "Text field");
  }
}

/* ------------------------------------------------------------------ Card */

export class VlHigCard extends HTMLElementBase {
  static observedAttributes = ["variant", "padded"];
  connectedCallback() { this._render(); }
  _render() {
    if (!globalThis.document || this._box) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; }
      .card {
        border-radius: var(--vl-hig-radius-card);
        background: var(--vl-hig-elevated);
        box-shadow: 0 1px 2px rgba(0, 0, 0, .04), 0 8px 24px rgba(0, 0, 0, .06);
        padding: var(--vl-hig-space-3);
        overflow: hidden;
      }
      :host([padded="false"]) .card { padding: 0; }
      :host([variant="grouped"]) .card { box-shadow: none; border: .5px solid var(--vl-hig-separator); }
      :host([variant="material"]) .card {
        background: var(--vl-hig-material);
        border: .5px solid var(--vl-hig-material-line);
        box-shadow: 0 10px 30px rgba(0, 0, 0, .12);
        -webkit-backdrop-filter: saturate(180%) blur(var(--vl-hig-blur));
        backdrop-filter: saturate(180%) blur(var(--vl-hig-blur));
      }
      @media (prefers-reduced-transparency: reduce) {
        :host([variant="material"]) .card { background: var(--vl-hig-elevated); -webkit-backdrop-filter: none; backdrop-filter: none; }
      }
    `;
    root.append(style);
    const box = document.createElement("div");
    box.className = "card";
    box.append(document.createElement("slot"));
    this._box = box;
    root.append(box);
  }
}

/* -------------------------------------------------------------- List rows */

export class VlHigList extends HTMLElementBase {
  connectedCallback() { this._render(); }
  _render() {
    if (!globalThis.document || this._list) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; }
      ul {
        margin: 0;
        padding: 0;
        list-style: none;
        border-radius: var(--vl-hig-radius-card);
        background: var(--vl-hig-elevated);
        overflow: hidden;
      }
      :host([grouped]) ul { border: .5px solid var(--vl-hig-separator); }
    `;
    root.append(style);
    const list = document.createElement("ul");
    list.append(document.createElement("slot"));
    this._list = list;
    root.append(list);
  }
}

export class VlHigListItem extends HTMLElementBase {
  static observedAttributes = ["label", "description", "chevron", "disabled"];
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this._row) this._sync(); }
  _render() {
    if (!globalThis.document || this._row) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; }
      .row {
        display: grid;
        grid-template-columns: 1fr auto;
        align-items: center;
        gap: var(--vl-hig-space-2);
        min-height: 44px;
        padding: var(--vl-hig-space-2) var(--vl-hig-space-3);
        border-bottom: .5px solid var(--vl-hig-separator);
        background: var(--vl-hig-elevated);
        font: 400 var(--vl-hig-body)/1.3 var(--vl-hig-font);
      }
      :host(:last-child) .row { border-bottom: 0; }
      :host([disabled]) .row { opacity: .45; pointer-events: none; }
      .text { display: grid; gap: 2px; min-width: 0; }
      .description { font: 400 var(--vl-hig-footnote)/1.35 var(--vl-hig-font); color: var(--vl-hig-label-2); }
      .accessory { display: inline-flex; align-items: center; gap: var(--vl-hig-space-2); color: var(--vl-hig-label-3); }
      .chevron { width: 7px; height: 7px; border-top: 2px solid currentColor; border-right: 2px solid currentColor; transform: rotate(45deg); border-radius: 1px; }
    `;
    root.append(style);
    const row = document.createElement("div");
    row.className = "row";
    row.setAttribute("role", "listitem");
    const text = document.createElement("div");
    text.className = "text";
    const label = document.createElement("span");
    label.className = "label";
    const description = document.createElement("span");
    description.className = "description";
    const accessory = document.createElement("span");
    accessory.className = "accessory";
    accessory.append(document.createElement("slot"));
    text.append(label, description);
    row.append(text, accessory);
    this._row = row;
    this._labelNode = label;
    this._descriptionNode = description;
    this._accessory = accessory;
    root.append(row);
    this._sync();
  }
  _sync() {
    const label = this.getAttribute("label") ?? this.textContent.trim();
    this._labelNode.textContent = label;
    this._labelNode.hidden = !label;
    const description = this.getAttribute("description") ?? "";
    this._descriptionNode.textContent = description;
    this._descriptionNode.hidden = !description;
    if (this.hasAttribute("chevron") && !this._chevron) {
      this._chevron = document.createElement("span");
      this._chevron.className = "chevron";
      this._chevron.setAttribute("aria-hidden", "true");
      this._accessory.append(this._chevron);
    } else if (!this.hasAttribute("chevron") && this._chevron) {
      this._chevron.remove();
      this._chevron = null;
    }
    this._row.setAttribute("aria-disabled", this.hasAttribute("disabled") ? "true" : "false");
  }
}

/* --------------------------------------------------------------- Nav bar */

export class VlHigNavBar extends HTMLElementBase {
  static observedAttributes = ["title", "large", "back"];
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this._bar) this._sync(); }
  _render() {
    if (!globalThis.document || this._bar) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: block; position: sticky; top: 0; z-index: 10; }
      .bar {
        display: flex;
        align-items: center;
        gap: var(--vl-hig-space-2);
        min-height: 44px;
        padding: var(--vl-hig-space-2) var(--vl-hig-space-3);
        background: var(--vl-hig-material);
        border-bottom: .5px solid var(--vl-hig-separator);
        -webkit-backdrop-filter: saturate(180%) blur(var(--vl-hig-blur));
        backdrop-filter: saturate(180%) blur(var(--vl-hig-blur));
      }
      .back {
        border: 0;
        background: transparent;
        color: var(--vl-hig-blue);
        font: 400 var(--vl-hig-body)/1 var(--vl-hig-font);
        cursor: pointer;
        padding: 0;
        display: inline-flex;
        align-items: center;
        gap: 3px;
      }
      .back::before {
        content: "";
        width: 9px; height: 9px;
        border-left: 2px solid currentColor;
        border-bottom: 2px solid currentColor;
        transform: rotate(45deg);
        border-radius: 1px;
      }
      .title { font: 600 var(--vl-hig-body)/1.2 var(--vl-hig-font); letter-spacing: -0.01em; }
      :host([large]) .bar { align-items: flex-end; min-height: 96px; }
      :host([large]) .title { font: 700 var(--vl-type-large-title, 34px)/1.2 var(--vl-hig-font); letter-spacing: -0.02em; }
      .spacer { flex: 1; }
      ::slotted(*) { flex: none; }
      @media (prefers-reduced-transparency: reduce) {
        .bar { background: var(--vl-hig-elevated); -webkit-backdrop-filter: none; backdrop-filter: none; }
      }
    `;
    root.append(style);
    const bar = document.createElement("div");
    bar.className = "bar";
    bar.setAttribute("role", "banner");
    const back = document.createElement("button");
    back.type = "button";
    back.className = "back";
    back.textContent = "Back";
    back.addEventListener("click", () => fire(this, "vl-back", {}));
    const title = document.createElement("span");
    title.className = "title";
    const spacer = document.createElement("span");
    spacer.className = "spacer";
    const slot = document.createElement("slot");
    bar.append(back, title, spacer, slot);
    this._bar = bar;
    this._back = back;
    this._title = title;
    root.append(bar);
    this._sync();
  }
  _sync() {
    this._title.textContent = this.getAttribute("title") ?? "";
    this._back.hidden = !this.hasAttribute("back");
    this._bar.setAttribute("aria-label", this.getAttribute("title") ?? "Navigation");
  }
}

/* ----------------------------------------------------------------- Sheet */

export class VlHigSheet extends HTMLElementBase {
  static observedAttributes = ["open", "title", "detent"];
  connectedCallback() { this._render(); }
  attributeChangedCallback() { if (this._sheet) this._sync(); }
  show() { this.setAttribute("open", ""); }
  close() {
    if (!this.hasAttribute("open")) return;
    this.removeAttribute("open");
    fire(this, "vl-close", {});
  }
  _render() {
    if (!globalThis.document || this._sheet) return;
    const root = shadowFor(this);
    const style = document.createElement("style");
    style.textContent = `
      :host { display: contents; }
      dialog {
        position: fixed;
        inset: auto 0 0 0;
        width: min(540px, calc(100vw - 16px));
        max-width: 540px;
        margin: 0 auto;
        padding: 0;
        border: 0;
        border-radius: var(--vl-hig-radius-sheet) var(--vl-hig-radius-sheet) 0 0;
        color: var(--vl-hig-label);
        background: var(--vl-hig-elevated);
        box-shadow: 0 -12px 48px rgba(0, 0, 0, .22);
        transform: translateY(100%);
        transition: transform var(--vl-hig-normal) cubic-bezier(.32, .72, 0, 1);
        overflow: hidden;
      }
      dialog[open] { transform: translateY(0); }
      dialog::backdrop { background: rgba(0, 0, 0, .32); -webkit-backdrop-filter: blur(2px); backdrop-filter: blur(2px); }
      .grabber { width: 36px; height: 5px; margin: var(--vl-hig-space-2) auto; border-radius: 999px; background: var(--vl-hig-label-3); }
      header { display: flex; align-items: center; justify-content: space-between; padding: 0 var(--vl-hig-space-3) var(--vl-hig-space-2); }
      h2 { margin: 0; font: 600 var(--vl-type-headline, 17px)/1.3 var(--vl-hig-font); }
      .close { border: 0; background: transparent; color: var(--vl-hig-blue); font: 400 var(--vl-hig-body)/1 var(--vl-hig-font); cursor: pointer; padding: var(--vl-hig-space-1); }
      .body { padding: var(--vl-hig-space-3); padding-bottom: calc(var(--vl-hig-space-4) + env(safe-area-inset-bottom, 0px)); max-height: 70vh; overflow: auto; }
      :host([detent="medium"]) .body { max-height: 50vh; }
      :host([detent="large"]) .body { max-height: 85vh; }
      @media (prefers-reduced-motion: reduce) {
        dialog { transition: none; transform: none; }
      }
    `;
    root.append(style);
    const dialog = document.createElement("dialog");
    dialog.setAttribute("aria-modal", "true");
    dialog.setAttribute("role", "dialog");
    const grabber = document.createElement("div");
    grabber.className = "grabber";
    grabber.setAttribute("aria-hidden", "true");
    const header = document.createElement("header");
    const heading = document.createElement("h2");
    const close = document.createElement("button");
    close.type = "button";
    close.className = "close";
    close.textContent = "Done";
    close.addEventListener("click", () => this.close());
    header.append(heading, close);
    const body = document.createElement("div");
    body.className = "body";
    body.append(document.createElement("slot"));
    dialog.append(grabber, header, body);
    dialog.addEventListener("cancel", (event) => { event.preventDefault(); this.close(); });
    dialog.addEventListener("click", (event) => { if (event.target === dialog) this.close(); });
    this._sheet = dialog;
    this._heading = heading;
    root.append(dialog);
    this._sync();
  }
  _sync() {
    const dialog = this._sheet;
    if (!dialog) return;
    this._heading.textContent = this.getAttribute("title") ?? "";
    const open = this.hasAttribute("open");
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }
}

export function defineAppleHigElements(registry = globalThis.customElements) {
  if (!registry) return;
  const elements = [
    ["vl-hig-button", VlHigButton],
    ["vl-hig-segmented-control", VlHigSegmentedControl],
    ["vl-hig-segment", VlHigSegment],
    ["vl-hig-switch", VlHigSwitch],
    ["vl-hig-input", VlHigInput],
    ["vl-hig-card", VlHigCard],
    ["vl-hig-list", VlHigList],
    ["vl-hig-list-item", VlHigListItem],
    ["vl-hig-nav-bar", VlHigNavBar],
    ["vl-hig-sheet", VlHigSheet]
  ];
  for (const [name, constructor] of elements) {
    if (!registry.get(name)) registry.define(name, constructor);
  }
}

if (globalThis.customElements) defineAppleHigElements();
