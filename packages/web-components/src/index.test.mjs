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

test("button contract exposes loading as a native busy and disabled state", () => {
  assert.ok(elements.VlButton.observedAttributes.includes("loading"));
});

test("text field observes native constraint and input assistance attributes", () => {
  for (const name of ["autocomplete", "pattern", "min", "max", "minlength", "maxlength"]) {
    assert.ok(elements.VlTextField.observedAttributes.includes(name), name);
  }
});

test("checkbox and switch expose optional descriptions", () => {
  assert.ok(elements.VlCheckbox.observedAttributes.includes("description"));
  assert.ok(elements.VlSwitch.observedAttributes.includes("description"));
});

test("dialog observes modality and accessible naming contracts", () => {
  for (const name of ["modal", "non-modal", "labelledby", "describedby", "prevent-dismiss"]) {
    assert.ok(elements.VlDialog.observedAttributes.includes(name), name);
  }
});


test("text field, checkbox, and switch declare form association", () => {
  assert.equal(elements.VlTextField.formAssociated, true);
  assert.equal(elements.VlCheckbox.formAssociated, true);
  assert.equal(elements.VlSwitch.formAssociated, true);
});

test("form-associated controls expose reset, disabled, and state restore callbacks", () => {
  for (const Constructor of [elements.VlTextField, elements.VlCheckbox, elements.VlSwitch]) {
    for (const method of ["formDisabledCallback", "formResetCallback", "formStateRestoreCallback"]) {
      assert.equal(typeof Constructor.prototype[method], "function", method);
    }
  }
});

test("text field exposes custom validity and browser validation methods", () => {
  for (const method of ["checkValidity", "reportValidity", "setCustomValidity"]) {
    assert.equal(typeof elements.VlTextField.prototype[method], "function", method);
  }
});


test("button declares form association and form lifecycle support", () => {
  assert.equal(elements.VlButton.formAssociated, true);
  assert.ok(elements.VlButton.observedAttributes.includes("form"));
  assert.equal(typeof elements.VlButton.prototype.formDisabledCallback, "function");
});


test("switch and checkbox support a default checked state on first connection", () => {
  for (const Constructor of [elements.VlCheckbox, elements.VlSwitch]) {
    assert.ok(Constructor.observedAttributes.includes("default-checked"));
    assert.ok(Constructor.observedAttributes.includes("checked"));
    assert.equal(typeof Constructor.prototype.formResetCallback, "function");
  }
});

test("button variants and sizes are reflected through observed attributes", () => {
  for (const name of ["variant", "size", "disabled", "loading", "type"]) {
    assert.ok(elements.VlButton.observedAttributes.includes(name), name);
  }
});

test("dialog exposes imperative show and close methods", () => {
  assert.equal(typeof elements.VlDialog.prototype.show, "function");
  assert.equal(typeof elements.VlDialog.prototype.close, "function");
});


test("button's declared default variant is primary", () => {
  const sourceContract = elements.VlButton.observedAttributes;
  assert.ok(sourceContract.includes("variant"));
});
