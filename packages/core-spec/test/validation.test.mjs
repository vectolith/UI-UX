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

test("accepts a spatial scene with valid transforms and parent references", async () => {
  const { validateSpatialScene } = await import("../dist/index.js");
  const vector = { x: 0, y: 0, z: 0 };
  const result = validateSpatialScene({
    schemaVersion: "1.0.0",
    id: "scene",
    coordinateSystem: "right-handed-y-up",
    units: "unitless",
    projection: { mode: "perspective", fieldOfView: 42, near: 0.1, far: 1000 },
    entities: [
      { id: "root", role: "group", parentId: null, transform: { position: vector, rotation: vector, scale: { x: 1, y: 1, z: 1 }, pivot: vector } },
      { id: "child", role: "object", parentId: "root", transform: { position: vector, rotation: vector, scale: { x: 1, y: 1, z: 1 }, pivot: vector } }
    ]
  });
  assert.deepEqual(result, { valid: true, errors: [] });
});

test("rejects spatial scenes with missing parents and non-finite transforms", async () => {
  const { validateSpatialScene } = await import("../dist/index.js");
  const vector = { x: 0, y: 0, z: 0 };
  const result = validateSpatialScene({
    schemaVersion: "1.0.0",
    id: "scene",
    coordinateSystem: "right-handed-y-up",
    units: "unitless",
    projection: { mode: "perspective", fieldOfView: 42 },
    entities: [
      { id: "child", role: "object", parentId: "missing", transform: { position: { x: Infinity, y: 0, z: 0 }, rotation: vector, scale: vector, pivot: vector } }
    ]
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("parentId")));
  assert.ok(result.errors.some((error) => error.includes("position")));
});

test("accepts spatial interactions with keyboard, planar, and reduced-motion alternatives", async () => {
  const { validateSpatialInteraction } = await import("../dist/index.js");
  const result = validateSpatialInteraction({
    id: "viewport-orbit",
    trigger: ["pointer", "keyboard"],
    action: "orbit",
    feedback: ["Camera orientation changes."],
    alternatives: ["Enter camera values."],
    accessibility: {
      keyboardEquivalent: "Arrow keys orbit.",
      nonSpatialEquivalent: "Edit camera values in the inspector.",
      reducedMotion: "Apply increments immediately without inertia."
    }
  });
  assert.deepEqual(result, { valid: true, errors: [] });
});

test("rejects spatial interactions without a non-spatial alternative", async () => {
  const { validateSpatialInteraction } = await import("../dist/index.js");
  const result = validateSpatialInteraction({
    id: "viewport-orbit",
    trigger: ["pointer"],
    action: "orbit",
    feedback: ["Camera moves."],
    alternatives: ["Use the orbit tool."],
    accessibility: {
      keyboardEquivalent: "Arrow keys.",
      nonSpatialEquivalent: "",
      reducedMotion: "Disable inertia."
    }
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("nonSpatialEquivalent")));
});

test("rejects cyclic spatial hierarchies and incomplete projection settings", async () => {
  const { validateSpatialScene } = await import("../dist/index.js");
  const vector = { x: 0, y: 0, z: 0 };
  const entity = (id, parentId) => ({
    id, parentId, role: "group",
    transform: { position: vector, rotation: vector, scale: { x: 1, y: 1, z: 1 }, pivot: vector }
  });
  const result = validateSpatialScene({
    schemaVersion: "1.0.0",
    id: "cyclic",
    coordinateSystem: "right-handed-y-up",
    units: "unitless",
    projection: { mode: "perspective" },
    entities: [entity("a", "b"), entity("b", "a")]
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("parent cycle")));
  assert.ok(result.errors.some((error) => error.includes("fieldOfView")));
});


test("rejects unsupported coordinate systems, units, and clipping planes", async () => {
  const { validateSpatialScene } = await import("../dist/index.js");
  const vector = { x: 0, y: 0, z: 0 };
  const result = validateSpatialScene({
    schemaVersion: "1.0.0",
    id: "invalid-scene",
    coordinateSystem: "screen-ish",
    units: "furlongs",
    projection: { mode: "perspective", fieldOfView: 180, near: -1, far: 0 },
    entities: [{
      id: "root",
      parentId: null,
      role: "group",
      transform: { position: vector, rotation: vector, scale: { x: 1, y: 1, z: 1 }, pivot: vector }
    }]
  });
  assert.equal(result.valid, false);
  assert.ok(result.errors.some((error) => error.includes("coordinateSystem")));
  assert.ok(result.errors.some((error) => error.includes("units")));
  assert.ok(result.errors.some((error) => error.includes("fieldOfView")));
  assert.ok(result.errors.some((error) => error.includes("projection.near")));
  assert.ok(result.errors.some((error) => error.includes("projection.far")));
});
