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
