import test from "node:test";
import assert from "node:assert/strict";
import { VlButton, defineVectolithElements } from "./index.js";

test("exports a custom element constructor without requiring a DOM at import time", () => {
  assert.equal(typeof VlButton, "function");
});

test("registration is idempotent and supports an injected registry", () => {
  const registered = new Map();
  const registry = {
    get: (name) => registered.get(name),
    define: (name, value) => registered.set(name, value)
  };
  defineVectolithElements(registry);
  defineVectolithElements(registry);
  assert.equal(registered.get("vl-button"), VlButton);
  assert.equal(registered.size, 1);
});
