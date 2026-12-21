import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { chromium } from "playwright";
import { preview } from "astro";
import { AxeBuilder } from "@axe-core/playwright";

let server, browser;
before(async () => {
  server = await preview({ server: { host: "127.0.0.1", port: 4389 }, logLevel: "silent" });
  browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : { channel: "chrome" });
});
after(async () => {
  await browser?.close();
  await server?.stop();
});

async function visit(t, width, height, options = {}, path = "/es/") {
  const page = await browser.newPage({
    baseURL: "http://127.0.0.1:" + server.port,
    viewport: { width, height }, reducedMotion: "reduce", ...options,
  });
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));
  t.after(async () => { await page.close(); assert.deepEqual(errors, []); });
  page.setDefaultTimeout(5000);
  await page.goto(path);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  return page;
}

for (const javaScriptEnabled of [true, false]) {
  test("short desktop, JS " + javaScriptEnabled, async t => {
    const page = await visit(t, 1024, 550, { javaScriptEnabled });
    await page.click('#top a[href="#work"]');
    await page.waitForFunction(() => document.querySelector("#work").getBoundingClientRect().top < 100);
    await page.click('header a[href="#contact"]');
    await page.waitForFunction(() => document.querySelector("#contact").getBoundingClientRect().bottom <= innerHeight);
    assert.match(await page.getAttribute('#contact a', 'href'), /^mailto:/);
    if (!javaScriptEnabled) assert.ok(await page.isHidden("[data-copy]"));
  });
}

test("failed scripts leave the content and mobile contact usable", async t => {
  const page = await visit(t, 320, 568, { reducedMotion: "no-preference" });
  await page.route("**/*.js", route => route.abort());
  await page.reload();
  assert.ok(await page.isVisible("[data-mobile-fallback]"));
  assert.ok(await page.evaluate(() => [...document.querySelectorAll("[data-reveal]")].every(el => getComputedStyle(el).opacity === "1")));
});

test("mobile menu animates open", async t => {
  const page = await visit(t, 390, 844, { reducedMotion: "no-preference" });
  await page.click("[data-mobile-menu-toggle]");
  const transitions = await page.evaluate(() =>
    document.querySelector("[data-mobile-nav]").getAnimations({ subtree: true }).length);
  assert.ok(transitions > 0, "opening the menu starts its transitions");
});

test("mobile menu keeps focus and restores it", async t => {
  const page = await visit(t, 390, 844);
  await page.click("[data-mobile-menu-toggle]");
  for (let i = 0; i < 10; i++) {
    await page.keyboard.press("Tab");
    assert.ok(await page.evaluate(() => Boolean(document.activeElement.closest("header"))));
  }
  await page.keyboard.press("Escape");
  assert.ok(await page.evaluate(() => document.activeElement.matches("[data-mobile-menu-toggle]")));
  await page.click("[data-mobile-menu-toggle]");
  await page.click('#mobile-nav a[href="#experience"]');
  await page.waitForFunction(() => scrollY > 500 && !document.querySelector("main").inert);
});

for (const width of [390, 1366]) {
  test("localized project and case at width " + width, async t => {
    const page = await visit(t, width, 768);
    await page.click("#top figure a");
    await page.waitForFunction(() => document.querySelector("[data-lang-switch]").hash === "#work-better-screenshoot");
    await page.click("[data-lang-switch]");
    await page.waitForURL("**/#work-better-screenshoot");
    await page.waitForFunction(() => Math.abs(document.querySelector("#work-better-screenshoot").getBoundingClientRect().top - 80) < 10);
    await page.click('[data-case="better-screenshoot"] summary');
    assert.equal(await page.locator('[data-case="better-screenshoot"] dt').count(), 5);
    assert.equal(await page.getAttribute("html", "lang"), "en");
    assert.equal(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior), "auto");
  });
}

test("native scroll updates language and contact", async t => {
  const page = await visit(t, 1366, 768, { reducedMotion: "no-preference" });
  await page.evaluate(() => document.querySelector("#work-bohemi40").scrollIntoView({ behavior: "instant" }));
  await page.waitForFunction(() => location.hash === "#work-bohemi40");
  assert.equal(await page.locator("[data-lang-switch]").evaluate(a => a.pathname + a.hash), "/#work-bohemi40");
  await page.click('header a[href="#contact"]');
  await page.waitForSelector('header a[href="#contact"][aria-current="location"]');
  assert.ok(await page.evaluate(() => document.querySelector("#contact").getBoundingClientRect().bottom <= innerHeight));
});

test("CV prints on one page in both languages", async t => {
  const page = await visit(t, 1280, 800);
  for (const path of ["/", "/es/"]) {
    await page.goto(path);
    await page.emulateMedia({ media: "print" });
    assert.ok(await page.isVisible(".cv"));
    assert.ok(await page.isHidden("main"));
    const pdf = await page.pdf({ preferCSSPageSize: true });
    assert.equal(pdf.toString("latin1").match(/\/Type\s*\/Page\b/g)?.length, 1);
  }
  // Older applications link to this file.
  const saved = await page.request.get("/Sergi_Rivero_CV.pdf");
  assert.equal(saved.headers()["content-type"], "application/pdf");
  assert.equal((await saved.body()).toString("latin1").match(/\/Type\s*\/Page\b/g)?.length, 1);
});

test("console greets developers in the page language", async t => {
  const page = await visit(t, 1280, 800);
  for (const [path, greeting] of [["/", "Hi there"], ["/es/", "Hola"]]) {
    const [message] = await Promise.all([
      page.waitForEvent("console", m => m.text().includes("github.com/sriverogalan/portfolio")),
      page.goto(path),
    ]);
    assert.ok(message.text().includes(greeting));
    assert.ok(message.text().includes(await page.getAttribute("[data-copy]", "data-copy")));
  }
});

test("analytics distinguishes reading from passing through, copy tracks success", async t => {
  const page = await visit(t, 1366, 768);
  await page.addInitScript(() => {
    window.__portfolioAnalyticsLog = [];
    window.umami = { track: (event, data) => window.__portfolioAnalyticsLog.push([event, data?.project]) };
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText: async value => { window.copied = value; } },
    });
  });
  await page.reload();
  await page.click('#top a[href="#work"]');
  await page.waitForFunction(() => window.__portfolioAnalyticsLog.some(([event]) => event === "project-view"));
  await page.click('[data-case="wurth-ppe"] summary');
  await page.click('header a[href="#contact"]');
  await page.click('[data-copy]');
  await page.waitForFunction(() => window.__portfolioAnalyticsLog.some(([event]) => event === "contact-view"));
  const events = await page.evaluate(() => window.__portfolioAnalyticsLog);
  assert.deepEqual(events.filter(([name]) => name.startsWith("project-")), [
    ["project-view", "wurth-ppe"], ["project-case-open", "wurth-ppe"],
  ]);
  assert.ok(events.some(([event]) => event === "email-copy"));
  assert.equal(await page.evaluate(() => window.copied), await page.getAttribute("[data-copy]", "data-copy"));
});

test("pages have no serious or critical accessibility violations", async t => {
  // axe opens helper pages, which needs a browser context of its own.
  const context = await browser.newContext({ baseURL: "http://127.0.0.1:" + server.port, viewport: { width: 1280, height: 800 }, reducedMotion: "reduce" });
  t.after(() => context.close());
  const page = await context.newPage();
  for (const path of ["/", "/es/", "/404.html", "/es/404.html"]) {
    await page.goto(path);
    const { violations, passes } = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    assert.ok(passes.length > 0, `axe ran on ${path}`);
    const severe = violations.filter(v => ["serious", "critical"].includes(v.impact))
      .map(v => `${v.id} (${v.nodes.length})`);
    assert.deepEqual(severe, [], path);
  }
});

test("counters start at zero instead of flashing their final value", async t => {
  const page = await visit(t, 1366, 768, { reducedMotion: "no-preference" }, "/");
  const first = await page.locator("[data-count]").first().textContent();
  assert.match(first.trim(), /^[+-]?0%?$/);
});

test("counters show their final value with reduced motion", async t => {
  const page = await visit(t, 1366, 768, {}, "/");
  const values = await page.locator("[data-count]").evaluateAll(els => els.map(el => [el.textContent.trim(), el.dataset.countPrefix + el.dataset.count + el.dataset.countSuffix]));
  for (const [shown, final] of values) assert.equal(shown, final);
});

test("the footer shows the current year", async t => {
  const page = await browser.newPage({ baseURL: "http://127.0.0.1:" + server.port });
  t.after(() => page.close());
  await page.clock.setFixedTime(new Date("2031-06-01T12:00:00Z"));
  await page.goto("/");
  assert.equal((await page.locator("footer [data-year]").textContent()).trim(), "2031");
});
