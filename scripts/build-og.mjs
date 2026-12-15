// Renders public/og.png (1200×630), the card shown when the site is shared.
// Uses the site's own fonts and tokens through headless Chromium.
// Run with `pnpm og`.
import { chromium } from "playwright";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = new URL("../", import.meta.url);
const file = (path) => fileURLToPath(new URL(path, root));
const dataUrl = async (path, type) =>
  `data:${type};base64,${(await readFile(file(path))).toString("base64")}`;

const geist = await dataUrl("node_modules/@fontsource-variable/geist/files/geist-latin-wght-normal.woff2", "font/woff2");
const mono = await dataUrl("node_modules/@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2", "font/woff2");
const portrait = await dataUrl("public/assets/sergi-hero.jpg", "image/jpeg");

const outcomes = [
  ["+60%", "operational efficiency (estimate)"],
  ["+80%", "new customers in 12 months"],
  ["Shipped", "macOS app on Homebrew"],
];

const html = /* html */ `<!doctype html>
<html><head><style>
  @font-face { font-family: Geist; src: url(${geist}) format("woff2"); font-weight: 100 900; }
  @font-face { font-family: GeistMono; src: url(${mono}) format("woff2"); font-weight: 100 900; }
  * { margin: 0; box-sizing: border-box; }
  body {
    width: 1200px; height: 630px; overflow: hidden; position: relative;
    background: #08090a; color: #f7f8f8;
    font-family: Geist, sans-serif; font-feature-settings: "ss01", "ss03";
    -webkit-font-smoothing: antialiased;
  }
  .beam {
    position: absolute; inset: 0;
    background:
      radial-gradient(40% 60% at 80% 0%, rgb(154 169 255 / 0.22), transparent 72%),
      radial-gradient(30% 50% at 82% 35%, rgb(255 255 255 / 0.05), transparent 70%);
  }
  .wrap { position: relative; display: flex; height: 100%; padding: 76px 80px; gap: 56px; }
  .copy { flex: 1; display: flex; flex-direction: column; }
  .name { font-size: 26px; color: #a4a8b0; letter-spacing: -0.01em; }
  h1 { margin-top: 22px; font-size: 76px; font-weight: 500; line-height: 1.02; letter-spacing: -0.038em; }
  .stack { margin-top: 14px; font-size: 34px; color: #a4a8b0; letter-spacing: -0.022em; }
  .outcomes { margin-top: auto; display: flex; gap: 36px; padding-top: 28px; border-top: 1px solid rgb(255 255 255 / 0.09); }
  .fig { font-size: 34px; font-weight: 500; color: #9aa9ff; letter-spacing: -0.03em; font-variant-numeric: tabular-nums; }
  .cap { margin-top: 6px; font-size: 17px; color: #a4a8b0; max-width: 17ch; line-height: 1.25; }
  .portrait {
    align-self: center; width: 300px; padding: 7px; border-radius: 26px;
    background: #0f1011; border: 1px solid rgb(255 255 255 / 0.07);
    box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.05), 0 40px 80px -40px rgb(0 0 0 / 0.9);
  }
  .portrait img { display: block; width: 100%; aspect-ratio: 4 / 4.6; object-fit: cover; object-position: center 18%; border-radius: 19px; }
  .url { padding: 12px 8px 4px; font-family: GeistMono, monospace; font-size: 15px; color: #7d828a; }
</style></head>
<body>
  <div class="beam"></div>
  <div class="wrap">
    <div class="copy">
      <p class="name">Sergi Rivero</p>
      <h1>Senior Backend<br>Engineer</h1>
      <p class="stack">Java and Spring Boot</p>
      <div class="outcomes">
        ${outcomes.map(([fig, cap]) => `<div><p class="fig">${fig}</p><p class="cap">${cap}</p></div>`).join("")}
      </div>
    </div>
    <figure class="portrait">
      <img src="${portrait}" alt="">
      <figcaption class="url">sergirivero.dev</figcaption>
    </figure>
  </div>
</body></html>`;

// Prefer the installed Chrome; fall back to Playwright's own Chromium.
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html, { waitUntil: "load" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: file("public/og.png"), type: "png" });
await browser.close();

console.log("Generated public/og.png");
