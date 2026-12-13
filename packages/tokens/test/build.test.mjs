import test from "node:test";
import assert from "node:assert/strict";
import { readFile, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";

test("exports CSS and native interchange formats from canonical tokens", async () => {
  const run = spawnSync(process.execPath, ["src/build.mjs"], { cwd: new URL("..", import.meta.url), encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  const css = await readFile(new URL("../dist/tokens.css", import.meta.url), "utf8");
  const android = JSON.parse(await readFile(new URL("../dist/tokens.android.json", import.meta.url), "utf8"));
  const swift = JSON.parse(await readFile(new URL("../dist/tokens.swift.json", import.meta.url), "utf8"));
      assert.match(css, /:root,\n\[data-vl-appearance="light"\] \{\n  color-scheme: light;\n  --vl-color-canvas: #FFFFFF;/);
      assert.match(css, /--vl-color-surface-glass: rgba\(255, 255, 255, 0\.72\);/);
      assert.match(css, /--vl-dimension-material-blur: 20px;/);
      // Dark follows the system by default, and can be pinned explicitly.
      assert.match(css, /@media \(prefers-color-scheme: dark\) \{\n  :root:not\(\[data-vl-appearance="light"\]\) \{\n    color-scheme: dark;\n    --vl-color-canvas: #000000;/);
      assert.match(css, /\[data-vl-appearance="dark"\] \{\n  color-scheme: dark;\n  --vl-color-canvas: #000000;/);
  assert.ok(android.resources.color_canvas);
  assert.ok(android.resources.color_surface_glass);
      assert.equal(android.resources.dimension_material_blur.value, "20px");
  assert.ok(swift.tokens["color.canvas"]);
  assert.ok(swift.tokens["color.surface-glass"]);
  assert.ok(swift.tokens["shadow.material-glass"]);
});
