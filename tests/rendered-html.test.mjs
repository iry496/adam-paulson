import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function renderSite() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://adam-paulson.example/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders Adam Paulson's English portfolio", async () => {
  const response = await renderSite();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Adam Paulson/);
  assert.match(html, /Senior Mercedes-Benz Engineer · 18 Years/);
  assert.match(html, />18<\/strong><span>Years at Mercedes-Benz R&amp;D NA/);
  assert.match(html, /Selected Projects/);
  assert.match(html, /Classic Thunderbird — Rebuilt by Hand/);
  assert.match(html, /From bare metal to a road-ready icon/);
  assert.match(html, /View the complete build story/);
  assert.match(html, /13 photos · 5 videos/);
  assert.match(html, /Global Powertrain Durability &amp; Validation/);
  assert.match(html, /mailto:apaul3129@gmail\.com/);
  assert.match(html, />apaul3129@gmail\.com/);
  assert.match(html, /src="\.\/adam-banner\.png"/);
  assert.match(html, /src="\.\/sports-car\.png"/);
  assert.match(html, /stat--engineering/);
  assert.match(html, /stat--validation/);
  assert.match(html, /stat--innovation/);

  const experienceTab = html.indexOf('href="#experience"');
  const educationTab = html.indexOf('href="#education"');
  const projectsTab = html.indexOf('href="#projects"');
  const contactTab = html.indexOf('href="#contact"');
  assert.ok(experienceTab < educationTab && educationTab < projectsTab && projectsTab < contactTab);

  const experienceSection = html.indexOf('id="experience"');
  const educationSection = html.indexOf('id="education"');
  const projectsSection = html.indexOf('id="projects"');
  const contactSection = html.indexOf('id="contact"');
  assert.ok(experienceSection < educationSection && educationSection < projectsSection && projectsSection < contactSection);
});

test("builds a self-contained GitHub Pages artifact at the project path", async () => {
  const outputRoot = new URL("../github-dist/", import.meta.url);
  const html = await readFile(new URL("index.html", outputRoot), "utf8");

  assert.match(html, /<title>Adam Paulson — Automotive Engineering &amp; Powertrain Validation<\/title>/);
  assert.match(html, /href="\/adam-paulson\/assets\/[^"]+\.css"/);
  assert.match(html, /src="\/adam-paulson\/assets\/[^"]+\.js"/);
  assert.match(html, /https:\/\/iry496\.github\.io\/adam-paulson\/og\.png/);

  const thunderbirdAssets = [
    "thunderbird/thunderbird-finished.jpg",
    "thunderbird/thunderbird-restoration.jpg",
    "thunderbird/thunderbird-adam.jpg",
    "thunderbird/gallery/hood-open.jpg",
    "thunderbird/gallery/engine-bay-stripped.jpg",
    "thunderbird/gallery/team-garage.jpg",
    "thunderbird/gallery/bodywork.jpg",
    "thunderbird/gallery/undercarriage-work.jpg",
    "thunderbird/gallery/side-work.jpg",
    "thunderbird/gallery/finished-team.jpg",
    "thunderbird/gallery/rear-chrome.jpg",
    "thunderbird/gallery/suspension-work.jpg",
    "thunderbird/gallery/front-assembly.jpg",
    "thunderbird/posters/road-test.jpg",
    "thunderbird/posters/engine-bay.jpg",
    "thunderbird/posters/chassis-refinish.jpg",
    "thunderbird/posters/rear-assembly.jpg",
    "thunderbird/posters/door-lock-polishing.jpg",
    "thunderbird/video/road-test.m4v",
    "thunderbird/video/engine-bay.m4v",
    "thunderbird/video/chassis-refinish.m4v",
    "thunderbird/video/rear-assembly.m4v",
    "thunderbird/video/door-lock-polishing.m4v",
    "thunderbird/captions/road-test.vtt",
    "thunderbird/captions/engine-bay.vtt",
    "thunderbird/captions/chassis-refinish.vtt",
    "thunderbird/captions/rear-assembly.vtt",
    "thunderbird/captions/door-lock-polishing.vtt",
  ];

  await Promise.all([
    access(new URL("adam-banner.png", outputRoot)),
    access(new URL("sports-car.png", outputRoot)),
    ...thunderbirdAssets.map((asset) => access(new URL(asset, outputRoot))),
    access(new URL("og.png", outputRoot)),
    access(new URL("favicon.svg", outputRoot)),
  ]);
});

test("keeps the GitHub Pages workflow aligned with the static build", async () => {
  const [workflow, page, styles, githubConfig] = await Promise.all([
    readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../vite.github.config.ts", import.meta.url), "utf8"),
  ]);

  assert.match(workflow, /branches: \[main\]/);
  assert.match(workflow, /npm run build:github/);
  assert.match(workflow, /actions\/deploy-pages@v4/);
  assert.match(workflow, /path: github-dist/);
  assert.match(githubConfig, /base: "\/adam-paulson\/"/);
  assert.match(page, /const t = content\.en/);
  assert.doesNotMatch(page, /Tiffany/i);
  assert.doesNotMatch(page, /src="\/(?:adam-banner|sports-car)\.png"/);
  assert.match(styles, /\.eyebrow\s*\{[^}]*font-size:\s*clamp\(13px, 1\.15vw, 16px\)/s);
});
