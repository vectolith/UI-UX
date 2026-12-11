import { readFile, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const source = resolve(root, "specs/tokens/core.tokens.json");
const output = resolve(root, "packages/tokens/dist");
const document = JSON.parse(await readFile(source, "utf8"));

if (document.name !== "Vectolith" || !document.tokens || Object.keys(document.tokens).length === 0) {
  throw new Error("Invalid Vectolith token document.");
}

const kebab = (value) => value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
const cssValue = (token) => {
  if (token.type === "fontFamily" && Array.isArray(token.value)) return token.value.map((part) => part.includes(" ") ? `"${part}"` : part).join(", ");
  if (token.type === "cubicBezier" && Array.isArray(token.value) && token.value.length === 4) return `cubic-bezier(${token.value.join(", ")})`;
  if (typeof token.value === "string" || typeof token.value === "number") return String(token.value);
  throw new Error(`Token type "${token.type}" cannot be exported to CSS without an explicit formatter.`);
};

const entries = Object.entries(document.tokens);
const css = [
  "/* Generated from specs/tokens/core.tokens.json. Do not edit by hand. */",
  ":root {",
  ...entries.map(([name, token]) => `  --vl-${kebab(name)}: ${cssValue(token)};`),
  "}",
  ""
].join("\n");

const android = {
  // Android resource names are stable, lowercase, and use underscores.
  resources: Object.fromEntries(entries.map(([name, token]) => [
    kebab(name).replace(/-/g, "_"),
    { type: token.type, value: token.value }
  ]))
};

const swift = {
  // Preserve original token keys for deterministic downstream code generation.
  tokens: Object.fromEntries(entries.map(([name, token]) => [name, { type: token.type, value: token.value }]))
};

await mkdir(output, { recursive: true });
await writeFile(resolve(output, "tokens.css"), css);
await writeFile(resolve(output, "tokens.android.json"), JSON.stringify(android, null, 2) + "\n");
await writeFile(resolve(output, "tokens.swift.json"), JSON.stringify(swift, null, 2) + "\n");
console.log(`Exported ${entries.length} tokens to ${output}`);
