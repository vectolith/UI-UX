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
  assert.match(css, /--vl-color-canvas: #0B0D12;/);
  assert.ok(android.resources.color_canvas);
  assert.ok(swift.tokens["color.canvas"]);
});
