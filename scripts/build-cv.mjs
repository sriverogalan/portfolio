// Renders public/Sergi_Rivero_CV.pdf from the site's printable CV (English),
// so links to the old PDF keep working and match the site's data.
// Run with `pnpm cv` (it builds the site first).
import { chromium } from "playwright";
import { preview } from "astro";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = fileURLToPath(new URL("../public/Sergi_Rivero_CV.pdf", import.meta.url));

const server = await preview({ root, server: { host: "127.0.0.1", port: 4390 }, logLevel: "error" });
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
try {
  const page = await browser.newPage();
  await page.goto(`http://127.0.0.1:${server.port}/`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  // Chrome uses the document title as the PDF title.
  await page.evaluate(() => { document.title = "Sergi Rivero Galán · CV"; });
  await page.emulateMedia({ media: "print" });
  await page.pdf({ path: output, preferCSSPageSize: true });
} finally {
  await browser.close();
  await server.stop();
}

console.log("Generated public/Sergi_Rivero_CV.pdf");
