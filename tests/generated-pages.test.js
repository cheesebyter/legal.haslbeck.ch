import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parse } from "yaml";

const root = fileURLToPath(new URL("..", import.meta.url));
const output = path.join(root, "_site");
const operator = parse(await readFile(path.join(root, "data/operator.yml"), "utf8"));
const changelog = parse(await readFile(path.join(root, "data/changelog.yml"), "utf8"));
const termsCatalog = parse(
  await readFile(path.join(root, "data/terms-modules.yml"), "utf8")
);
const projectFiles = (await readdir(path.join(root, "projects")))
  .filter((file) => file.endsWith(".yml"))
  .sort();
const projects = await Promise.all(projectFiles.map(async (file) =>
  parse(await readFile(path.join(root, "projects", file), "utf8"))
));

const documentPaths = {
  imprint: "impressum",
  privacy: "datenschutz",
  terms: "agb"
};

async function documentMetadata(document, lang) {
  if (document === "terms") return { version: "1.0.0", date: "2026-07-30" };
  const source = await readFile(path.join(root, "content", document, `${lang}.md`), "utf8");
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n/);
  const metadata = match ? parse(match[1]) : {};
  return { version: String(metadata.version), date: String(metadata.date) };
}

async function exists(file) {
  try {
    return (await stat(file)).isFile();
  } catch {
    return false;
  }
}

test("each project has exactly the configured localized document pages", async () => {
  for (const project of projects) {
    const enabledDocuments = Object.entries(project.documents)
      .filter(([, config]) => config.enabled)
      .map(([document]) => document);
    const expectedCount = enabledDocuments.length * project.supported_languages.length;
    let actualCount = 0;

    for (const lang of project.supported_languages) {
      for (const [document, segment] of Object.entries(documentPaths)) {
        const file = path.join(output, lang, project.project_id, segment, "index.html");
        const shouldExist = project.documents[document].enabled;
        assert.equal(
          await exists(file),
          shouldExist,
          `${project.project_id}/${lang}/${segment} existence differs from configuration`
        );
        if (shouldExist) actualCount += 1;
      }
    }
    assert.equal(actualCount, expectedCount);
    assert.ok([10, 15].includes(actualCount), `${project.project_id} must produce 10 or 15 pages`);
  }
});

test("every page contains project and version data without placeholders", async () => {
  for (const project of projects) {
    for (const lang of project.supported_languages) {
      for (const [document, segment] of Object.entries(documentPaths)) {
        if (!project.documents[document].enabled) continue;
        const file = path.join(output, lang, project.project_id, segment, "index.html");
        const html = await readFile(file, "utf8");
        // Version und Datum aus dem Frontmatter der jeweiligen Sprachfassung,
        // damit ein Versionssprung (z. B. 1.1.0) keinen Testumbau braucht.
        const { version: expectedVersion, date: expectedDate } =
          await documentMetadata(document, lang);
        for (const value of [project.name, project.domain, operator.name, expectedVersion, expectedDate]) {
          assert.ok(html.includes(value), `${file} misses ${value}`);
        }
        assert.doesNotMatch(html, /{{|}}|{%|%}|\[\[[A-Z0-9_.-]+\]\]/);
        assert.match(html, new RegExp(`<html lang="${lang}"`));
      }
    }
  }
});

test("translations contain the controlling-language notice and German link", async () => {
  for (const project of projects) {
    for (const lang of project.supported_languages.filter((code) => code !== "de")) {
      for (const [document, segment] of Object.entries(documentPaths)) {
        if (!project.documents[document].enabled) continue;
        const html = await readFile(
          path.join(output, lang, project.project_id, segment, "index.html"),
          "utf8"
        );
        assert.match(html, /language-notice/);
        assert.ok(html.includes(`/de/${project.project_id}/${segment}`));
      }
    }
  }
});

test("each terms-enabled project exposes five complete localized terms pages", async () => {
  for (const project of projects.filter((candidate) => candidate.documents.terms.enabled)) {
    assert.deepEqual(
      [...project.supported_languages].sort(),
      ["de", "en", "es", "fr", "it"],
      `${project.project_id} must support exactly the five legal languages`
    );

    for (const lang of project.supported_languages) {
      const file = path.join(output, lang, project.project_id, "agb", "index.html");
      assert.ok(await exists(file), `terms page missing: ${project.project_id}/${lang}`);
      const html = await readFile(file, "utf8");

      for (const value of [
        project.name,
        project.domain,
        operator.name,
        project.terms_config.document_version,
        project.terms_config.effective_date
      ]) {
        assert.ok(html.includes(value), `${file} misses terms identity value ${value}`);
      }
      assert.equal(
        (html.match(/class="clause-meta"/g) ?? []).length,
        project.terms_modules.length,
        `${file} does not render exactly the activated modules`
      );
      assert.ok(
        html.includes(`href="/${lang}/${project.project_id}/datenschutz"`),
        `${file} misses privacy link`
      );
      assert.ok(
        html.includes(`href="/${lang}/${project.project_id}/impressum"`),
        `${file} misses imprint link`
      );
      if (lang !== "de") {
        assert.ok(
          html.includes(`href="/de/${project.project_id}/agb"`),
          `${file} misses binding German terms link`
        );
      }
    }
  }
});

test("German terms pages contain every activated module and no deactivated catalog module", async () => {
  const headings = {};
  for (const moduleId of Object.keys(termsCatalog)) {
    const source = await readFile(
      path.join(root, "content", "terms", "de", `${moduleId}.md`),
      "utf8"
    );
    const heading = source.match(/^##\s+(.+)$/m);
    assert.ok(heading, `German heading missing for terms module ${moduleId}`);
    headings[moduleId] = heading[1];
  }

  for (const project of projects.filter((candidate) => candidate.documents.terms.enabled)) {
    const html = await readFile(
      path.join(output, "de", project.project_id, "agb", "index.html"),
      "utf8"
    );
    for (const moduleId of Object.keys(termsCatalog)) {
      if (project.terms_modules.includes(moduleId)) {
        assert.ok(html.includes(headings[moduleId]), `${project.project_id} misses ${moduleId}`);
      } else {
        assert.ok(!html.includes(headings[moduleId]), `${project.project_id} leaks ${moduleId}`);
      }
    }
  }
});

test("disabled CaptHook-independent modules do not leak into German pages", async () => {
  for (const project of projects) {
    const privacy = await readFile(
      path.join(output, "de", project.project_id, "datenschutz", "index.html"),
      "utf8"
    );
    if (!project.features.user_accounts) assert.doesNotMatch(privacy, /Benutzerkonten und Anmeldung/);
    if (!project.features.user_accounts) assert.doesNotMatch(privacy, /CaptHook-Oberfläche/);
    if (!project.features.payments) assert.doesNotMatch(privacy, /Zahlungsabwicklung/);
    if (!project.features.essential_cookies) assert.doesNotMatch(privacy, /<h2>8\. Cookies<\/h2>/);
    if (!project.features.analytics) assert.doesNotMatch(privacy, /<h2[^>]*>.*Analytics.*<\/h2>/);
    if (!project.features.advertising) {
      assert.doesNotMatch(privacy, /Google AdSense/);
      assert.doesNotMatch(privacy, /Data Privacy Framework/);
    } else {
      assert.match(privacy, /<h2[^>]*>8a\. Werbung, Cookies und Einwilligung<\/h2>/);
      assert.match(privacy, /https:\/\/adssettings\.google\.com/);
      assert.match(privacy, /policies\.google\.com\/technologies\/partner-sites/);
    }
  }
});

test("all root-relative links in generated pages resolve to generated files", async () => {
  const checked = new Set();
  for (const project of projects) {
    for (const lang of project.supported_languages) {
      for (const [document, segment] of Object.entries(documentPaths)) {
        if (!project.documents[document].enabled) continue;
        const html = await readFile(
          path.join(output, lang, project.project_id, segment, "index.html"),
          "utf8"
        );
        for (const match of html.matchAll(/href="(\/[^"#?]*)"/g)) {
          const urlPath = decodeURIComponent(match[1]);
          if (checked.has(urlPath)) continue;
          checked.add(urlPath);
          const target = urlPath === "/"
            ? path.join(output, "index.html")
            : /\.(?:css|js|json|xml|txt|ico|png|jpe?g|svg|webp|pdf)$/i.test(urlPath)
              ? path.join(output, urlPath.slice(1))
              : path.join(output, urlPath.slice(1), "index.html");
          assert.ok(await exists(target), `internal link has no generated target: ${urlPath}`);
        }
      }
    }
  }
});

test("every project exposes a localized material change log", async () => {
  for (const project of projects) {
    for (const lang of project.supported_languages) {
      const file = path.join(output, lang, project.project_id, "aenderungen", "index.html");
      assert.ok(await exists(file), `change log missing: ${project.project_id}/${lang}`);
      const html = await readFile(file, "utf8");
      for (const entry of changelog[project.project_id]) {
        assert.ok(html.includes(entry.version), `${file} misses version ${entry.version}`);
        assert.ok(html.includes(String(entry.date)), `${file} misses date ${entry.date}`);
        assert.ok(
          html.includes(entry.summaries[lang]),
          `${file} misses localized summary for ${entry.version}`
        );
      }
      assert.match(html, new RegExp(`<html lang="${lang}"`));
      assert.match(html, /<time datetime="\d{4}-\d{2}-\d{2}">/);
    }
  }
});
