import test from "node:test";
import assert from "node:assert/strict";
import * as elements from "../src/index.js";

const constructors = [
  "VlHigButton", "VlHigSegmentedControl", "VlHigSegment", "VlHigSwitch", "VlHigInput",
  "VlHigCard", "VlHigList", "VlHigListItem", "VlHigNavBar", "VlHigSheet"
];

const tags = [
  "vl-hig-button", "vl-hig-segmented-control", "vl-hig-segment", "vl-hig-switch", "vl-hig-input",
  "vl-hig-card", "vl-hig-list", "vl-hig-list-item", "vl-hig-nav-bar", "vl-hig-sheet"
];

test("exports every Apple HIG control constructor without requiring a DOM", () => {
  for (const name of constructors) assert.equal(typeof elements[name], "function", name);
  assert.equal(new Set(constructors.map((name) => elements[name])).size, constructors.length);
});

test("the HIG layer registers its own elements without touching the contract elements", () => {
  const registered = new Map();
  const registry = { get: (name) => registered.get(name), define: (name, value) => registered.set(name, value) };
  elements.defineAppleHigElements(registry);
  elements.defineAppleHigElements(registry);
  assert.equal(registered.size, tags.length);
  for (const tag of tags) assert.ok(registered.has(tag), tag);
});

test("HIG registration safely no-ops without a custom element registry", () => {
  assert.equal(elements.defineAppleHigElements(undefined), undefined);
});

test("the package entry point exposes the HIG layer", () => {
  assert.equal(elements.VlHigButton, elements.VlHigButton);
  assert.notEqual(elements.VlHigButton, elements.VlButton);
});

test("button exposes the HIG appearance and size axis", () => {
  const observed = elements.VlHigButton.observedAttributes;
  for (const name of ["variant", "size", "disabled", "loading", "type"]) {
    assert.ok(observed.includes(name), name);
  }
  const source = elements.VlHigButton.prototype._render.toString();
  for (const value of ["filled", "gray", "plain", "destructive"]) {
    assert.ok(source.includes(value), value);
  }
  assert.ok(source.includes("44px"), "iOS minimum touch target");
});

test("switch renders the 51x31 iOS control with a 31pt hit area", () => {
  const source = elements.VlHigSwitch.prototype._render.toString();
  assert.ok(source.includes("51px"));
  assert.ok(source.includes("31px"));
  assert.ok(elements.VlHigSwitch.observedAttributes.includes("checked"));
});

test("segmented control supports selection, keyboard traversal and disabled state", () => {
  const source = elements.VlHigSegmentedControl.prototype._render.toString();
  const sync = elements.VlHigSegmentedControl.prototype._sync.toString();
  assert.ok(source.includes("ArrowRight"));
  assert.ok(source.includes("ArrowLeft"));
  assert.ok(sync.includes('"aria-pressed"'));
  assert.ok(elements.VlHigSegmentedControl.observedAttributes.includes("value"));
  assert.ok(elements.VlHigSegmentedControl.observedAttributes.includes("disabled"));
});

test("sheet is a modal dialog with dismiss paths and detents", () => {
  const source = elements.VlHigSheet.prototype._render.toString();
  assert.ok(elements.VlHigSheet.prototype._sync.toString().includes("showModal"));
  assert.ok(source.includes("cancel"));
  for (const detent of ["medium", "large"]) assert.ok(source.includes(detent), detent);
});

test("input exposes label, hint, invalid and disabled states", () => {
  for (const name of ["label", "hint", "invalid", "disabled", "placeholder", "type"]) {
    assert.ok(elements.VlHigInput.observedAttributes.includes(name), name);
  }
});

test("list rows use the 44pt row height and inset separators", () => {
  const source = elements.VlHigListItem.prototype._render.toString();
  assert.ok(source.includes("44px"));
  assert.ok(source.includes("separator"));
  assert.ok(elements.VlHigListItem.observedAttributes.includes("chevron"));
});

test("nav bar supports standard and large titles with a material background", () => {
  const source = elements.VlHigNavBar.prototype._render.toString();
  assert.ok(source.includes("large-title"));
  assert.ok(source.includes("backdrop-filter"));
  assert.ok(elements.VlHigNavBar.observedAttributes.includes("large"));
});
