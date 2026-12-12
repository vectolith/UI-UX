import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { setTimeout as delay } from "node:timers/promises";
import { chromium } from "playwright";

const root = process.cwd();
const output = resolve(root, "assets/components");
await mkdir(output, { recursive: true });
const server = spawn("python3", ["-m", "http.server", "4173", "--bind", "127.0.0.1"], { cwd: root, stdio: "ignore" });
let browser;
try {
  let ready = false;
  for (let attempt = 0; attempt < 40; attempt++) {
    try { const response = await fetch("http://127.0.0.1:4173/examples/web/showcase.html"); if (response.ok) { ready = true; break; } } catch {}
    await delay(250);
  }
  if (!ready) throw new Error("The local showcase server did not become ready.");
  browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1100 }, deviceScaleFactor: 1 });
  await page.goto("http://127.0.0.1:4173/examples/web/showcase.html", { waitUntil: "networkidle" });
  await page.evaluate(async () => {
    await document.fonts.ready;
    const tags = [...new Set([...document.querySelectorAll(".component")].flatMap(card => [...card.querySelectorAll("*")].map(el => el.localName).filter(name => name.startsWith("vl-"))))];
    await Promise.all(tags.map(tag => customElements.whenDefined(tag)));
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
  const groups = [
    ["actions.png", "Actions"],
    ["form-controls.png", "Form controls"],
    ["feedback.png", "Feedback"],
    ["surfaces.png", "Surfaces & identity"],
    ["navigation.png", "Navigation"],
    ["disclosure.png", "Disclosure"]
  ];
  for (const [file, heading] of groups) {
    const section = page.locator(".group").filter({ has: page.getByRole("heading", { name: heading, exact: true }) });
    if (await section.count() !== 1) throw new Error(`Expected exactly one showcase group: ${heading}`);
    await section.screenshot({ path: resolve(output, file), animations: "disabled" });
  }
  console.log("Captured six component groups from the live Web Component showcase.");
} finally {
  if (browser) await browser.close();
  server.kill("SIGTERM");
}
