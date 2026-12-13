import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../../..");
const tokenDir = resolve(root, "specs/tokens");
const output = resolve(root, "packages/tokens/dist");
const CORE = "core.tokens.json";

const load = async (file) => {
  const document = JSON.parse(await readFile(resolve(tokenDir, file), "utf8"));
  if (document.name !== "Vectolith" || !document.tokens || Object.keys(document.tokens).length === 0) {
    throw new Error(`Invalid Vectolith token document: ${file}`);
  }
  return document;
};

// One token document, no theme layer. Anything else in specs/tokens is either a
// mistake or a second override layer, and both fail the build.
const tokenFiles = (await readdir(tokenDir)).filter((file) => file.endsWith(".tokens.json")).sort();
if (!tokenFiles.includes(CORE)) throw new Error(`Missing ${CORE} in specs/tokens.`);
const extra = tokenFiles.filter((file) => file !== CORE);
if (extra.length > 0) {
  throw new Error(`Unexpected token document(s): ${extra.join(", ")}. Components read ${CORE} directly; there is no theme layer.`);
}

const document = await load(CORE);

const kebab = (value) => value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
const cssValue = (token) => {
  if (token.type === "fontFamily" && Array.isArray(token.value)) return token.value.map((part) => part.includes(" ") ? `"${part}"` : part).join(", ");
  if (token.type === "cubicBezier" && Array.isArray(token.value) && token.value.length === 4) return `cubic-bezier(${token.value.join(", ")})`;
  if (typeof token.value === "string" || typeof token.value === "number") return String(token.value);
  throw new Error(`Token type "${token.type}" cannot be exported to CSS without an explicit formatter.`);
};

const entries = Object.entries(document.tokens);
const darkEntries = Object.entries(document.dark ?? {});
const block = (selector, list, scheme) => [
  `${selector} {`,
  `  color-scheme: ${scheme};`,
  ...list.map(([name, token]) => `  --vl-${kebab(name)}: ${cssValue(token)};`),
  "}"
];

// Light is the default on :root. The dark map applies on prefers-color-scheme,
// and either appearance can be pinned with [data-vl-appearance] on any ancestor
// so a host page and the components inside it always agree.
const FORCED_LIGHT = '[data-vl-appearance="light"]';
const FORCED_DARK = '[data-vl-appearance="dark"]';
const css = [
  "/* Generated from specs/tokens/core.tokens.json. Do not edit by hand. */",
  ...block(`:root,\n${FORCED_LIGHT}`, entries, "light"),
  ...(darkEntries.length > 0
    ? [
        "",
        "@media (prefers-color-scheme: dark) {",
        ...block(`:root:not(${FORCED_LIGHT})`, darkEntries, "dark").map((line) => (line ? `  ${line}` : line)),
        "}",
        "",
        ...block(FORCED_DARK, darkEntries, "dark")
      ]
    : []),
  ""
].join("\n");

const toAndroid = (list) => Object.fromEntries(list.map(([name, token]) => [
  // Android resource names are stable, lowercase, and use underscores.
  kebab(name).replace(/-/g, "_"),
  { type: token.type, value: token.value }
]));
const toSwift = (list) => Object.fromEntries(list.map(([name, token]) => [
  // Preserve original token keys for deterministic downstream code generation.
  name, { type: token.type, value: token.value }
]));

const android = { resources: toAndroid(entries) };
const swift = { tokens: toSwift(entries) };
if (darkEntries.length > 0) {
  android.dark = { resources: toAndroid(darkEntries) };
  swift.dark = { tokens: toSwift(darkEntries) };
}

await mkdir(output, { recursive: true });
await writeFile(resolve(output, "tokens.css"), css);
await writeFile(resolve(output, "tokens.android.json"), JSON.stringify(android, null, 2) + "\n");
await writeFile(resolve(output, "tokens.swift.json"), JSON.stringify(swift, null, 2) + "\n");
console.log(`Exported ${entries.length} tokens and a ${darkEntries.length}-token dark map to ${output}`);
