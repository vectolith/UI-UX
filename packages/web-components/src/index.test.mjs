import test from "node:test";
import assert from "node:assert/strict";
import * as elements from "./index.js";

const constructors = [
  "VlButton", "VlTextField", "VlCheckbox", "VlSwitch", "VlTabs", "VlDialog", "VlTooltip",
  "VlBadge", "VlProgress", "VlAlert", "VlToast", "VlAccordion", "VlBreadcrumbs",
  "VlPagination", "VlCard", "VlAvatar", "VlSeparator", "VlRadioGroup", "VlSelect", "VlSlider"
];

test("exports all specified foundational web adapter constructors without requiring a DOM", () => {
  for (const name of constructors) assert.equal(typeof elements[name], "function", name);
});

test("every custom element has a unique constructor", () => {
  const values = constructors.map((name) => elements[name]);
  assert.equal(new Set(values).size, values.length);
});

test("registration is idempotent and registers all twenty foundational elements", () => {
  const registered = new Map();
  const registry = {
    get: (name) => registered.get(name),
    define: (name, value) => registered.set(name, value)
  };
  elements.defineVectolithElements(registry);
  elements.defineVectolithElements(registry);
  assert.equal(registered.size, 20);
  for (const name of [
    "vl-button", "vl-text-field", "vl-checkbox", "vl-switch", "vl-tabs", "vl-dialog", "vl-tooltip",
    "vl-badge", "vl-progress", "vl-alert", "vl-toast", "vl-accordion", "vl-breadcrumbs",
    "vl-pagination", "vl-card", "vl-avatar", "vl-separator", "vl-radio-group", "vl-select", "vl-slider"
  ]) assert.ok(registered.has(name), name);
});

test("registration safely no-ops without a custom element registry", () => {
  assert.equal(elements.defineVectolithElements(undefined), undefined);
});


test("card adapter observes the opt-in material attribute", () => {
  assert.ok(elements.VlCard.observedAttributes.includes("material"));
});
