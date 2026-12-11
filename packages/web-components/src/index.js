const HTMLElementBase = globalThis.HTMLElement ?? class {};

export class VlButton extends HTMLElementBase {
  static observedAttributes = ["disabled", "variant", "size", "type"];

  constructor() {
    super();
    this.attachShadow?.({ mode: "open" });
  }

  connectedCallback() {
    if (!this.shadowRoot || this.shadowRoot.childElementCount) return;
    const style = document.createElement("style");
    style.textContent = `
      :host { display: inline-block; }
      button { font: inherit; min-height: 2.5rem; padding: .625rem 1rem; border: 1px solid var(--vl-color-border, #46546A); border-radius: var(--vl-radius-medium, 8px); color: var(--vl-color-text, #F2F5FA); background: var(--vl-color-surface, #141923); cursor: pointer; }
      button[data-variant="primary"] { color: white; background: var(--vl-color-accent-strong, #0033CC); border-color: transparent; }
      button[data-variant="danger"] { color: white; background: var(--vl-color-danger, #B42332); border-color: transparent; }
      button:focus-visible { outline: 2px solid var(--vl-color-focus, #8FB0FF); outline-offset: 2px; }
      button:disabled { opacity: .55; cursor: not-allowed; }
      @media (prefers-reduced-motion: no-preference) { button { transition: background-color 120ms ease, border-color 120ms ease; } }
      @media (prefers-reduced-motion: reduce) { button { transition: none; } }
    `;
    this._button = document.createElement("button");
    this._button.type = this.getAttribute("type") || "button";
    this._button.dataset.variant = this.getAttribute("variant") || "secondary";
    this._button.disabled = this.hasAttribute("disabled");
    const slot = document.createElement("slot");
    this._button.append(slot);
    this.shadowRoot.append(style, this._button);
    this._syncAttributes();
  }

  attributeChangedCallback() {
    this._syncAttributes();
  }

  _syncAttributes() {
    if (!this._button) return;
    this._button.disabled = this.hasAttribute("disabled");
    this._button.type = this.getAttribute("type") || "button";
    this._button.dataset.variant = this.getAttribute("variant") || "secondary";
    this._button.dataset.size = this.getAttribute("size") || "medium";
  }

  focus(options) {
    this._button?.focus(options);
  }
}

export function defineVectolithElements(registry = globalThis.customElements) {
  if (!registry) return;
  if (!registry.get("vl-button")) registry.define("vl-button", VlButton);
}

if (globalThis.customElements) defineVectolithElements();
