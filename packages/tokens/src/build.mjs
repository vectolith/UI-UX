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

const themeFiles = (await readdir(tokenDir))
  .filter((file) => file.endsWith(".tokens.json"))
  .sort();
if (!themeFiles.includes(CORE)) throw new Error(`Missing ${CORE} in specs/tokens.`);

const document = await load(CORE);
const themes = [];
for (const file of themeFiles.filter((file) => file !== CORE)) {
  const slug = file.replace(/\.tokens\.json$/, "");
  themes.push({ slug, document: await load(file) });
}

const kebab = (value) => value.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/[^a-zA-Z0-9]+/g, "-").replace(/^-|-$/g, "").toLowerCase();
const cssValue = (token) => {
  if (token.type === "fontFamily" && Array.isArray(token.value)) return token.value.map((part) => part.includes(" ") ? `"${part}"` : part).join(", ");
  if (token.type === "cubicBezier" && Array.isArray(token.value) && token.value.length === 4) return `cubic-bezier(${token.value.join(", ")})`;
  if (typeof token.value === "string" || typeof token.value === "number") return String(token.value);
  throw new Error(`Token type "${token.type}" cannot be exported to CSS without an explicit formatter.`);
};

const entries = Object.entries(document.tokens);
const block = (selector, list) => [
  `${selector} {`,
  ...list.map(([name, token]) => `  --vl-${kebab(name)}: ${cssValue(token)};`),
  "}"
];
    // A theme may carry a "dark" map: the same token names with values for a
    // dark appearance. It is emitted as a prefers-color-scheme block so a single
    // theme selection follows the system appearance without a second attribute.
    const darkBlock = (slug, dark) =>
      dark && Object.keys(dark).length > 0
        ? [
            "",
            `@media (prefers-color-scheme: dark) {`,
            ...block(`:root[data-vl-theme="${slug}"]`, Object.entries(dark)).map((line) => (line ? `  ${line}` : line)),
            "}"
          ]
        : [];

        // Core tokens may carry a dark map too: the canonical palette ships a light
        // default and follows the system appearance through the same mechanism.
        const coreDark = document.dark && Object.keys(document.dark).length > 0
          ? [
              "",
              "@media (prefers-color-scheme: dark) {",
              ...block(":root", Object.entries(document.dark)).map((line) => (line ? `  ${line}` : line)),
              "}"
            ]
          : [];

        const css = [
          "/* Generated from specs/tokens/*.tokens.json. Do not edit by hand. */",
          ...block(":root", entries),
          ...coreDark,
      ...themes.flatMap(({ slug, document: theme }) => [
        "",
        `/* Theme: ${slug}. Apply with data-vl-theme="${slug}" on html or body. */`,
        ...block(`:root[data-vl-theme="${slug}"]`, Object.entries(theme.tokens)),
        ...darkBlock(slug, theme.dark)
      ]),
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
    const hasDark = (theme) => theme.dark && Object.keys(theme.dark).length > 0;
    if (themes.length > 0) {
      android.themes = Object.fromEntries(themes.map(({ slug, document: theme }) => [
        slug,
        {
          resources: toAndroid(Object.entries(theme.tokens)),
          ...(hasDark(theme) ? { dark: { resources: toAndroid(Object.entries(theme.dark)) } } : {})
        }
      ]));
      swift.themes = Object.fromEntries(themes.map(({ slug, document: theme }) => [
        slug,
        {
          tokens: toSwift(Object.entries(theme.tokens)),
          ...(hasDark(theme) ? { dark: { tokens: toSwift(Object.entries(theme.dark)) } } : {})
        }
      ]));
    }

await mkdir(output, { recursive: true });
await writeFile(resolve(output, "tokens.css"), css);
await writeFile(resolve(output, "tokens.android.json"), JSON.stringify(android, null, 2) + "\n");
await writeFile(resolve(output, "tokens.swift.json"), JSON.stringify(swift, null, 2) + "\n");
console.log(`Exported ${entries.length} base tokens and ${themes.length} theme(s) [${themes.map((t) => t.slug).join(", ") || "none"}] to ${output}`);
