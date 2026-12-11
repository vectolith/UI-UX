import test from "node:test";
import assert from "node:assert/strict";
import * as elements from "../src/index.js";

const expected = [
  "vl-button",
  "vl-text-field",
  "vl-checkbox",
  "vl-switch",
  "vl-tabs",
  "vl-dialog",
  "vl-tooltip",
  "vl-badge",
  "vl-progress",
  "vl-alert",
  "vl-toast",
  "vl-accordion",
  "vl-breadcrumbs",
  "vl-pagination",
  "vl-card",
  "vl-avatar",
  "vl-separator",
  "vl-radio-group",
  "vl-select",
  "vl-slider"
];

test("exports every foundational contract constructor", () => {
  for (const name of expected) {
    const exportName = name
      .split("-")
      .slice(1)
      .map((part) => part[0].toUpperCase() + part.slice(1))
      .join("");
    assert.equal(typeof elements[exportName], "function", `missing export ${exportName}`);
  }
});

test("registers all foundational custom elements", () => {
  const definitions = new Map();
  const registry = {
    get(name) { return definitions.get(name); },
    define(name, constructor) {
      if (definitions.has(name)) throw new Error(`duplicate definition: ${name}`);
      definitions.set(name, constructor);
    }
  };

  elements.defineVectolithElements(registry);
  assert.deepEqual([...definitions.keys()], expected);
  for (const [name, constructor] of definitions) {
    assert.equal(typeof constructor, "function", `${name} constructor must be callable`);
  }
});

test("registration is idempotent and preserves existing definitions", () => {
  const existing = class ExistingButton {};
  const definitions = new Map([["vl-button", existing]]);
  const registry = {
    get(name) { return definitions.get(name); },
    define(name, constructor) {
      if (definitions.has(name)) throw new Error(`duplicate definition: ${name}`);
      definitions.set(name, constructor);
    }
  };

  elements.defineVectolithElements(registry);
  elements.defineVectolithElements(registry);
  assert.equal(definitions.get("vl-button"), existing);
  assert.equal(definitions.size, expected.length);
});

test("registration safely no-ops without a registry", () => {
  assert.doesNotThrow(() => elements.defineVectolithElements(undefined));
});
