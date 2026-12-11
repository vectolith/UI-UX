import test from "node:test";
import assert from "node:assert/strict";
import {
  validateComponentContract,
  validateDesignTokens
} from "../dist/index.js";

test("accepts the canonical token document shape", () => {
  const result = validateDesignTokens({
    $schema: "schema.json",
    name: "Vectolith",
    version: "0.1.0",
    tokens: {
      "color.canvas": { type: "color", value: "#000000" }
    }
  });
  assert.deepEqual(result, { valid: true, errors: [] });
});

test("rejects token documents with missing values", () => {
  const result = validateDesignTokens({
    $schema: "schema.json",
    name: "Vectolith",
    version: "0.1.0",
    tokens: {
      "color.canvas": { type: "color" }
    }
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("value is required")));
});

test("rejects unsupported token types", () => {
  const result = validateDesignTokens({
    $schema: "schema.json",
    name: "Vectolith",
    version: "0.1.0",
    tokens: {
      "color.canvas": { type: "unknown", value: "#000000" }
    }
  });
  assert.equal(result.valid, false);
});

test("accepts a minimal valid component contract", () => {
  const result = validateComponentContract({
    $schema: "schema.json",
    id: "sample-control",
    name: "Sample Control",
    version: "0.1.0",
    purpose: "A test control.",
    anatomy: ["root"],
    properties: [],
    states: ["rest"],
    accessibility: {
      role: "button",
      keyboard: ["Enter activates."],
      nameAndDescription: "A visible name."
    },
    tests: ["Has an accessible name."]
  });
  assert.deepEqual(result, { valid: true, errors: [] });
});

test("rejects component contracts without accessible semantics", () => {
  const result = validateComponentContract({
    $schema: "schema.json",
    id: "sample-control",
    name: "Sample Control",
    version: "0.1.0",
    purpose: "A test control.",
    anatomy: ["root"],
    properties: [],
    states: ["rest"],
    accessibility: {},
    tests: ["Has an accessible name."]
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("accessibility.role")));
});
