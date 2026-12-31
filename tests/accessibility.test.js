import { parse } from "yaml";
import { designFor } from "../scripts/design.js";
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const html = await readFile(
  path.join(root, "_site", "de", "capthook", "datenschutz", "index.html"),
  "utf8"
);
const css = await readFile(path.join(root, "_site", "styles.css"), "utf8");

test("document exposes semantic landmarks and one primary heading", () => {
  assert.match(html, /<html lang="de">/);
  assert.match(html, /<header class="site-header">/);
  assert.match(html, /<main id="main-content"/);
  assert.match(html, /<footer class="site-footer">/);
  assert.equal((html.match(/<h1(?:\s|>)/g) ?? []).length, 1);
  assert.ok((html.match(/<h2(?:\s|>)/g) ?? []).length >= 1);
});

test("keyboard users have a skip link, language label, current state and visible focus CSS", () => {
  assert.match(html, /class="skip-link" href="#main-content"/);
  assert.match(html, /class="language-switcher" aria-label="Sprachauswahl"/);
  assert.match(html, /aria-current="page"/);
  assert.match(css, /a:focus-visible\s*{[^}]*outline:/s);
  assert.match(css, /\.skip-link:focus\s*{[^}]*transform:\s*translateY\(0\)/s);
});

test("responsive and print safeguards are present", () => {
  assert.match(css, /overflow-wrap:\s*anywhere/);
  assert.match(css, /@media \(max-width:\s*36rem\)/);
  assert.match(css, /@media print/);
  assert.match(css, /a\[href\^="http"\]::after/);
  assert.doesNotMatch(css, /white-space:\s*nowrap/);
});


test("project designs support defaults and only existing local variants", () => {
  const config = { default: "flow100", projects: { weedli: "schlicht" } };
  assert.equal(designFor(config, "haslbeck"), "flow100");
  assert.equal(designFor(config, "weedli"), "schlicht");
  for (const value of ["../styles", "https://example.org", "missing-theme"]) {
    assert.throws(() => designFor({ default: value }), /Unbekanntes Design/);
  }
});

test("documents, changes and fallback pages use the assigned project design", async () => {
  const designs = parse(await readFile(path.join(root, "data/designs.yml"), "utf8"));
  for (const id of ["capthook", "haslbeck", "weedli"]) {
    const theme = designFor(designs, id);
    for (const route of [id + "/impressum", "de/" + id + "/datenschutz", "fr/" + id + "/aenderungen"]) {
      const page = await readFile(path.join(root, "_site", route, "index.html"), "utf8");
      assert.ok(page.includes(`data-design="${theme}"`));
      assert.equal(page.includes(`href="/themes/${theme}.css?v=`), theme !== "flow100");
      assert.doesNotMatch(page, /<script|(?:src|href)="https?:[^"]+\.(?:css|woff2|js|png)"/);
      if (route.startsWith("fr/")) assert.match(page, /hreflang="fr" aria-current="page"/);
    }
  }
});

test("Project branding follows the theme on every language and fallback route", async () => {
  const designs = parse(await readFile(path.join(root, "data/designs.yml"), "utf8"));
  for (const id of ["weedli", "haslbeck", "capthook"]) {
    const theme = designFor(designs, id);
    const branded = theme === "weedli";
    const routes = [id + "/impressum", id + "/datenschutz"];
    for (const lang of ["de", "fr", "it", "es", "en"]) {
      const slugs = ["impressum", "datenschutz", "aenderungen"];
      if (id === "capthook") slugs.push("agb");
      for (const slug of slugs) {
        routes.push(`${lang}/${id}/${slug}`);
      }
    }
    for (const route of routes) {
      const page = await readFile(path.join(root, "_site", route, "index.html"), "utf8");
      assert.equal(page.includes('href="/themes/weedli.css?v='), branded, route);
      assert.equal(page.includes('href="/assets/weedli.svg"'), branded, route);
      assert.equal(page.includes('class="brand" href="https://weedli.ch/"'), branded, route);
      assert.equal(page.includes('/assets/Logo_mit_Wortmarke.png'), !["weedli", "capthook"].includes(theme), route);
      assert.equal(page.includes('href="/themes/capthook.css?v='), theme === "capthook", route);
      assert.equal(page.includes('class="brand" href="https://capthook.ch/"'), theme === "capthook", route);
      assert.equal(page.includes('/assets/capthook/logo.webp'), theme === "capthook", route);
    }
  }
});

test("print logos stay hidden without CSS and stylesheets use versioned URLs", async () => {
  for (const route of ["", "de/weedli/datenschutz", "de/haslbeck/impressum", "fr/capthook/agb"]) {
    const page = await readFile(path.join(root, "_site", route, "index.html"), "utf8");
    assert.match(page, /class="print-logo" hidden/);
    assert.match(page, /href="\/styles\.css\?v=[a-f0-9]{12}"/);
  }
});
