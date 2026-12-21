// Checks the static build output (run `pnpm build` first). No browser needed.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
const read = (path) => readFile(new URL(path, dist), "utf8");
const site = "https://sergirivero.dev";

function jsonLd(html) {
  const match = html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(match, "page has JSON-LD");
  return JSON.parse(match[1])["@graph"];
}

test("both languages describe the same person", async () => {
  const people = [];
  for (const path of ["index.html", "es/index.html"]) {
    const graph = jsonLd(await read(path));
    const person = graph.find((node) => node["@type"] === "Person");
    const website = graph.find((node) => node["@type"] === "WebSite");
    assert.equal(website.publisher["@id"], person["@id"]);
    people.push(person["@id"]);
  }
  assert.deepEqual(people, [`${site}/#person`, `${site}/#person`]);
});

test("sitemap links each page to its other language", async () => {
  const sitemap = await read("sitemap-0.xml");
  for (const url of [`${site}/`, `${site}/es/`]) {
    const entry = sitemap.match(new RegExp(`<url><loc>${url}</loc>(.*?)</url>`, "s"));
    assert.ok(entry, `sitemap lists ${url}`);
    assert.match(entry[1], new RegExp(`hreflang="en" href="${site}/"`));
    assert.match(entry[1], new RegExp(`hreflang="es" href="${site}/es/"`));
  }
  assert.doesNotMatch(sitemap, /404/);
});

test("the 404 page exists in each language", async () => {
  const cases = [
    ["404.html", "en", "This page wandered off. Let's get you back.", 'href="/"'],
    ["es/404.html", "es", "Esta página se ha perdido. Volvamos al inicio.", 'href="/es/"'],
  ];
  for (const [path, lang, body, home] of cases) {
    const html = (await read(path)).replaceAll("&#39;", "'");
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.ok(html.includes(body), `${path} says "${body}"`);
    assert.ok(html.includes(home), `${path} links home`);
    assert.match(html, /<meta name="robots" content="noindex"/);
  }
});

const pages = [["index.html", "en"], ["es/index.html", "es"]];

test("every mail link reports one event name and where it was clicked", async () => {
  for (const [path] of pages) {
    // The printable CV is paper: its links are never clicked on screen.
    const html = (await read(path)).replace(/<article class="cv".*?<\/article>/s, "");
    const links = [...html.matchAll(/<a [^>]*href="mailto:[^"]*"[^>]*>/g)].map(([tag]) => tag);
    assert.ok(links.length >= 2, `${path} has mail links`);
    const from = links.map((tag) => {
      assert.match(tag, /data-umami-event="mail-click"/);
      return tag.match(/data-umami-event-from="([^"]+)"/)?.[1];
    });
    assert.ok(from.every(Boolean), `${path}: every mail link names its origin`);
    assert.equal(new Set(from).size, from.length, `${path}: origins are distinct`);
  }
});

test("current jobs are marked in both languages", async () => {
  for (const [path, lang] of pages) {
    const html = await read(path);
    const label = lang === "es" ? "Actual" : "Current";
    assert.equal(html.match(new RegExp(`class="current-dot[^"]*" role="img" aria-label="${label}"`, "g"))?.length, 2);
    const person = jsonLd(html).find((node) => node["@type"] === "Person");
    assert.deepEqual(person.worksFor, { "@type": "Organization", name: "Next Digital" });
  }
});

test("each case study shows its diagram under the approach step", async () => {
  for (const [path, lang] of pages) {
    const html = await read(path);
    const approach = lang === "es" ? "Enfoque" : "Approach";
    const figures = html.match(/<figure[^>]*data-architecture/g) ?? [];
    const underApproach = html.match(new RegExp(`<dt[^>]*>${approach}</dt>\\s*<dd[^>]*>(?:(?!</dd>).)*data-architecture`, "gs")) ?? [];
    assert.ok(figures.length > 0, `${path} has diagrams`);
    assert.equal(underApproach.length, figures.length);
  }
});

test("the hero points to the highlighted project", async () => {
  for (const [path] of pages) {
    const html = await read(path);
    const hero = html.match(/<section id="top".*?<\/section>/s)[0];
    assert.match(hero, /<a href="#work-better-screenshoot"[^>]*>.*?Better Screenshoot\s*<\/a>/s);
    assert.ok(html.includes('id="work-better-screenshoot"'));
  }
});

test("client scripts do not ship the site copy", async () => {
  const { readdir } = await import("node:fs/promises");
  const scripts = (await readdir(new URL("_astro/", dist))).filter((name) => name.endsWith(".js"));
  assert.ok(scripts.length > 0);
  for (const name of scripts) {
    const js = await read(`_astro/${name}`);
    for (const copy of ["Codiseñé el backend", "I co-designed the backend", "sriverogalan@gmail.com"]) {
      assert.ok(!js.includes(copy), `${name} includes "${copy}"`);
    }
  }
});

test("photos ship as AVIF and WebP at several widths", async () => {
  for (const [path] of pages) {
    const html = await read(path);
    const pictures = html.match(/<picture[ >].*?<\/picture>/gs) ?? [];
    const hero = html.match(/<section id="top".*?<\/section>/s)[0];
    assert.match(hero, /<picture[ >]/, "the portrait is a <picture>");
    assert.equal(pictures.length, 4, "portrait plus three project screenshots");
    for (const picture of pictures) {
      for (const type of ["image/avif", "image/webp"]) {
        const srcset = picture.match(new RegExp(`<source srcset="([^"]+)" type="${type}"`))?.[1];
        assert.ok(srcset, `${type} source`);
        assert.ok(srcset.split(",").length >= 2, `${type} has several widths`);
      }
      assert.match(picture, /<img [^>]*sizes="[^"]+"/);
    }
  }
});

test("Geist is preloaded and Geist Mono loads only its Latin face", async () => {
  const { readdir } = await import("node:fs/promises");
  const html = await read("index.html");
  const preload = html.match(/<link rel="preload" href="([^"]+\.woff2)" as="font" type="font\/woff2" crossorigin>/);
  assert.ok(preload, "a font preload");
  assert.match(preload[1], /geist-latin-wght-normal/);
  const styles = (await readdir(new URL("_astro/", dist))).filter((name) => name.endsWith(".css"));
  const css = (await Promise.all(styles.map((name) => read(`_astro/${name}`)))).join("") + html;
  assert.ok(css.includes(preload[1]), "the preloaded file is the one the page uses");
  const monoFaces = css.match(/geist-mono-[a-z-]+-wght-normal/g) ?? [];
  assert.deepEqual([...new Set(monoFaces)], ["geist-mono-latin-wght-normal"]);
});

test("each language shares its own image and CV", async () => {
  const { access } = await import("node:fs/promises");
  for (const [path, image] of [["index.html", "og.png"], ["es/index.html", "og-es.png"]]) {
    const html = await read(path);
    const meta = (attr, name) => html.match(new RegExp(`<meta ${attr}="${name}" content="([^"]*)"`))?.[1];
    assert.equal(meta("property", "og:image"), `${site}/${image}`);
    assert.equal(meta("name", "twitter:image"), `${site}/${image}`);
  }
  for (const file of ["og.png", "og-es.png", "Sergi_Rivero_CV.pdf", "Sergi_Rivero_CV_ES.pdf"]) {
    await access(new URL(file, dist));
  }
});

test("the share-card pages stay out of search", async () => {
  const sitemap = await read("sitemap-0.xml");
  assert.doesNotMatch(sitemap, /\/og\//);
  for (const lang of ["en", "es"]) {
    const html = await read(`og/${lang}/index.html`);
    assert.match(html, new RegExp(`<html lang="${lang}"`));
    assert.match(html, /<meta name="robots" content="noindex"/);
  }
});

const allPages = ["index.html", "es/index.html", "404.html", "es/404.html"];

test("each home names itself as the canonical URL and the 404s stay out of search", async () => {
  for (const [path, url] of [["index.html", `${site}/`], ["es/index.html", `${site}/es/`]]) {
    const html = await read(path);
    assert.deepEqual([...html.matchAll(/<link rel="canonical" href="([^"]+)">/g)].map((m) => m[1]), [url]);
  }
  for (const path of ["404.html", "es/404.html"]) {
    const html = await read(path);
    assert.doesNotMatch(html, /rel="canonical"/);
    assert.match(html, /<meta name="robots" content="noindex">/);
  }
});

test("both homes list every language version", async () => {
  for (const [path] of pages) {
    const html = await read(path);
    const links = [...html.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)].map(([, lang, href]) => [lang, href]);
    assert.deepEqual(links, [["en", `${site}/`], ["es", `${site}/es/`], ["x-default", `${site}/`]]);
  }
});

test("robots.txt allows crawling and points to the sitemap", async () => {
  const robots = await read("robots.txt");
  assert.match(robots, /^User-agent: \*$/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.doesNotMatch(robots, /^Disallow: \/\s*$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${site}/sitemap-index.xml$`, "m"));
  const index = await read("sitemap-index.xml");
  assert.deepEqual([...index.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]), [`${site}/sitemap-0.xml`]);
});

test("every internal link and asset resolves", async () => {
  const { access } = await import("node:fs/promises");
  for (const path of allPages) {
    const html = await read(path);
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
    const missing = [...html.matchAll(/\shref="#([^"]+)"/g)].map((m) => m[1]).filter((id) => !ids.has(id));
    assert.deepEqual(missing, [], `${path}: anchors without a target`);
    const targets = [...html.matchAll(/\s(?:href|src)="(\/(?!\/)[^"#?]*)/g)].map((m) => m[1]);
    assert.ok(targets.length > 0, `${path} has root-relative links`);
    for (const target of new Set(targets)) {
      const file = target.endsWith("/") ? `${target.slice(1)}index.html` : target.slice(1);
      await assert.doesNotReject(access(new URL(decodeURI(file), dist)), `${path}: ${target} is not in dist`);
    }
  }
});

test("English and Spanish show the same entries", async () => {
  const [en, es] = await Promise.all(pages.map(([path]) => read(path)));
  const all = (html, pattern) => [...html.matchAll(pattern)].map((m) => m[1]);
  const nodesPerDiagram = (html) =>
    (html.match(/<figure[^>]*data-architecture.*?<\/figure>/gs) ?? []).map((figure) => figure.match(/data-architecture-node/g)?.length ?? 0);
  const views = [
    ["experience", (html) => all(html, /data-experience="([^"]+)"/g)],
    ["architecture", nodesPerDiagram],
    ["engineering", (html) => all(html, /data-note="([^"]+)"/g)],
    ["projects", (html) => all(html, /\sid="(work-[^"]+)"/g)],
  ];
  for (const [name, view] of views) {
    const english = view(en);
    assert.ok(english.length > 0, `${name} has entries`);
    assert.deepEqual(view(es), english, `${name} differs between languages`);
  }
});

test("the site URL is written only in astro.config.mjs", async () => {
  const { readdir } = await import("node:fs/promises");
  const root = new URL("../", import.meta.url);
  const files = [];
  for (const dir of ["src", "public"]) {
    for (const entry of await readdir(new URL(`${dir}/`, root), { recursive: true, withFileTypes: true })) {
      if (entry.isFile() && /\.(astro|ts|mjs|txt|json)$/.test(entry.name)) files.push(`${entry.parentPath}/${entry.name}`);
    }
  }
  const { relative } = await import("node:path");
  const { fileURLToPath } = await import("node:url");
  const offenders = [];
  for (const file of files) {
    if ((await readFile(file, "utf8")).includes("sergirivero.dev")) offenders.push(relative(fileURLToPath(root), file));
  }
  assert.deepEqual(offenders, []);
});

test("each share card shows one outcome per featured project, with the home page's figures", async () => {
  for (const [home, card] of [["index.html", "og/en/index.html"], ["es/index.html", "og/es/index.html"]]) {
    const homeHtml = await read(home);
    const cardHtml = await read(card);
    const figures = [...cardHtml.matchAll(/<p class="fig"[^>]*>([^<]*)<\/p>/g)].map(([, fig]) => fig.trim());
    const projects = homeHtml.match(/<div id="work-[^"]+"/g) ?? [];
    assert.equal(figures.length, projects.length, `${card}: one figure per featured project`);
    const homeFigures = [...homeHtml.matchAll(/data-count="(\d+)" data-count-prefix="([^"]*)" data-count-suffix="([^"]*)"/g)]
      .map(([, value, prefix, suffix]) => `${prefix}${value}${suffix}`);
    assert.deepEqual(figures.filter((fig) => /\d/.test(fig)), homeFigures);
  }
});

test("the About section and the language switch are labelled", async () => {
  for (const [path, lang, other, about] of [["index.html", "en", "es", "About"], ["es/index.html", "es", "en", "Sobre mí"]]) {
    const html = await read(path);
    assert.match(html, new RegExp(`<section id="about"[^>]*aria-label="${about}"`));
    assert.doesNotMatch(html, /<div aria-label="[^"]*" role="region">/, "no unnamed nested region");
    const toggle = html.match(/<a [^>]*data-lang-switch[^>]*>/)[0];
    assert.match(toggle, new RegExp(`\\slang="${other}"`));
    assert.match(toggle, new RegExp(`hreflang="${other}"`));
    assert.match(html, new RegExp(`<html lang="${lang}"`));
  }
});
