// Renders the 1200×630 cards shown when the site is shared: public/og.png
// (English) and public/og-es.png (Spanish). Each one is a screenshot of the
// unlisted /og/<lang>/ page, so its copy and figures come from the site data.
// Run with `pnpm og` (it builds the site first).
import { chromium } from "playwright";
import { build, preview } from "astro";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const cards = [
  ["en", "public/og.png"],
  ["es", "public/og-es.png"],
];

await build({ root, logLevel: "error" });
const server = await preview({ root, server: { host: "127.0.0.1", port: 4391 }, logLevel: "error" });
let browser;
try {
  // Prefer the installed Chrome; fall back to Playwright's own Chromium.
  browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
  for (const [lang, path] of cards) {
    await page.goto(`http://127.0.0.1:${server.port}/og/${lang}/`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: fileURLToPath(new URL(`../${path}`, import.meta.url)), type: "png" });
    console.log(`Generated ${path}`);
  }
} finally {
  await browser?.close();
  await server.stop();
}
