import test from "node:test";
import assert from "node:assert/strict";
import {
  VlButton, VlTextField, VlCheckbox, VlSwitch, VlTabs, VlDialog, VlTooltip,
  defineVectolithElements
} from "./index.js";

test("exports all initial adapter constructors without requiring a DOM at import time", () => {
  for (const Constructor of [VlButton, VlTextField, VlCheckbox, VlSwitch, VlTabs, VlDialog, VlTooltip]) {
    assert.equal(typeof Constructor, "function");
  }
});

test("custom element constructors are unique", () => {
  const constructors = new Set([VlButton, VlTextField, VlCheckbox, VlSwitch, VlTabs, VlDialog, VlTooltip]);
  assert.equal(constructors.size, 7);
});

test("registration is idempotent and registers every initial element", () => {
  const registered = new Map();
  const registry = {
    get: (name) => registered.get(name),
    define: (name, value) => registered.set(name, value)
  };
  defineVectolithElements(registry);
  defineVectolithElements(registry);
  assert.deepEqual([...registered.keys()], [
    "vl-button", "vl-text-field", "vl-checkbox", "vl-switch", "vl-tabs", "vl-dialog", "vl-tooltip"
  ]);
});
