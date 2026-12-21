// Renders the site's printable CV as PDF in each language:
// public/Sergi_Rivero_CV.pdf (English, so links to the old PDF keep working)
// and public/Sergi_Rivero_CV_ES.pdf (Spanish). Both match the site's data.
// Run with `pnpm cv` (it builds the site first).
import { chromium } from "playwright";
import { preview } from "astro";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const cvs = [
  ["/", "public/Sergi_Rivero_CV.pdf"],
  ["/es/", "public/Sergi_Rivero_CV_ES.pdf"],
];

const server = await preview({ root, server: { host: "127.0.0.1", port: 4390 }, logLevel: "error" });
const browser = await chromium.launch({ channel: "chrome" }).catch(() => chromium.launch());
try {
  const page = await browser.newPage();
  for (const [pathname, path] of cvs) {
    await page.goto(`http://127.0.0.1:${server.port}${pathname}`, { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    // Chrome uses the document title as the PDF title.
    await page.evaluate(() => { document.title = "Sergi Rivero Galán · CV"; });
    await page.emulateMedia({ media: "print" });
    await page.pdf({ path: fileURLToPath(new URL(`../${path}`, import.meta.url)), preferCSSPageSize: true });
    console.log(`Generated ${path}`);
  }
} finally {
  await browser.close();
  await server.stop();
}
