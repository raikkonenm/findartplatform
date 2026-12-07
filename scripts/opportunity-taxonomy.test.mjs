import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { createRequire } from "node:module";
import ts from "typescript";

const nativeRequire = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, "..");
const cache = new Map();
function load(file) {
  const resolved = path.resolve(root, file);
  if (cache.has(resolved)) return cache.get(resolved).exports;
  const loadedModule = { exports: {} };
  cache.set(resolved, loadedModule);
  const code = ts.transpileModule(fs.readFileSync(resolved, "utf8"), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  new Function("require", "module", "exports", code)(name => {
    if (!name.startsWith(".") && !name.startsWith("@/")) return nativeRequire(name);
    let target = name.startsWith("@/") ? path.resolve(root, "src", name.slice(2)) : path.resolve(path.dirname(resolved), name);
    if (!path.extname(target)) target += ".ts";
    return load(target);
  }, loadedModule, loadedModule.exports);
  return loadedModule.exports;
}

const { OPPORTUNITIES } = load("src/data/opportunities.ts");
const taxonomy = load("src/lib/opportunityTaxonomy.ts");
const { getOpenOpportunities } = load("src/lib/opportunityAvailability.ts");
const grid = OPPORTUNITIES.find(o => o.slug === "biscuit-gallery-grid-next-2027");
const qiankun = OPPORTUNITIES.find(o => o.slug === "qiankun-2027");
const topicPath = "/opportunities/topics/exhibitions";

test("singular and plural exhibition tags resolve to one canonical topic", () => {
  const topics = taxonomy.collectOpportunityTopics();
  assert.equal(topics.has("exhibition"), false);
  const entry = topics.get("exhibitions");
  assert(entry);
  assert.equal(entry.name, "Exhibitions");
  assert.equal(entry.path, topicPath);
  assert.equal(taxonomy.opportunityTopicUrl("EXHIBITION"), topicPath);
  assert.equal(taxonomy.opportunityTopicUrl("Exhibitions"), topicPath);
  assert.equal(taxonomy.opportunityTagUrl(grid, "EXHIBITIONS"), topicPath);
  assert.equal(taxonomy.opportunityTagUrl(qiankun, "EXHIBITION"), topicPath);
  assert(entry.opportunities.includes(grid));
  assert(entry.opportunities.includes(qiankun));
  assert.equal(taxonomy.getOpportunityTaxonomyEntry("topics", "exhibition").path, topicPath);
  assert.equal(new Set(entry.opportunities.map(o => o.slug)).size, entry.opportunities.length);
  assert.equal(taxonomy.opportunityUrl(grid), "/opportunities/biscuit-gallery-grid-next-2027");
  assert.equal(taxonomy.opportunityUrl(qiankun), "/opportunities/qiankun-2027");
});

test("the unified topic excludes expired and on-hold calls at display time", () => {
  const entry = taxonomy.getOpportunityTaxonomyEntry("topics", "exhibitions");
  const visible = getOpenOpportunities(entry.opportunities, Date.parse("2027-01-01T12:00:00Z"));
  assert(visible.includes(grid));
  assert(!visible.includes(qiankun));
  assert(!getOpenOpportunities(entry.opportunities, Date.parse("2027-02-01T12:00:00Z")).includes(grid));
});

test("the sitemap exposes only the canonical exhibition topic and active calls", () => {
  const sitemap = load("src/app/sitemap.ts").default();
  const urls = sitemap.map(entry => entry.url);
  assert.equal(urls.filter(url => url.endsWith(topicPath)).length, 1);
  assert(!urls.some(url => url.endsWith("/opportunities/topics/exhibition")));
  assert(!urls.some(url => url.endsWith("/opportunities/rentang-art-lab-batch-3-2027")));
  assert(urls.some(url => url.endsWith("/opportunities/tbilisi-air-2027")));
});
