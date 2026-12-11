import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import ts from 'typescript';

const root = path.resolve(import.meta.dirname, '..');
const nativeRequire = createRequire(import.meta.url);
const cache = new Map();
function load(file) {
  file = path.resolve(root, file);
  if (cache.has(file)) return cache.get(file).exports;
  const loaded = { exports: {} };
  cache.set(file, loaded);
  const code = ts.transpileModule(readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  new Function('require', 'module', 'exports', code)(name => {
    if (!name.startsWith('.') && !name.startsWith('@/')) return nativeRequire(name);
    let target = name.startsWith('@/') ? path.join(root, 'src', name.slice(2)) : path.resolve(path.dirname(file), name);
    if (!path.extname(target)) target += '.ts';
    return load(target);
  }, loaded, loaded.exports);
  return loaded.exports;
}

const { exhibitions, getExhibition } = load('src/data/exhibitions.ts');
const { exhibitionUrlAliases, exhibitionUrlSlug, exhibitionHref } = load('src/data/exhibitionUrls.ts');

test('every exhibition has a unique public URL and resolves to the same stable catalog ID', () => {
  const urls = new Set();
  for (const exhibition of exhibitions) {
    const publicSlug = exhibitionUrlSlug(exhibition);
    assert.match(publicSlug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert(!urls.has(publicSlug), `Duplicate public slug: ${publicSlug}`);
    urls.add(publicSlug);
    assert.equal(getExhibition(publicSlug), exhibition);
    assert.equal(getExhibition(exhibition.slug), exhibition);
    assert.equal(exhibitionHref(exhibition), `/exhibitions/${publicSlug}`);
    assert.equal(exhibitionHref(exhibition.slug), exhibitionHref(exhibition));
  }
  assert.equal(getExhibition('an-unknown-exhibition'), undefined);
});

test('legacy URLs redirect once to existing canonical details, without matching image directories', async () => {
  const config = load('next.config.ts').default;
  const redirects = await config.redirects();
  const legacyIds = new Set(Object.keys(exhibitionUrlAliases));
  for (const [id, publicSlug] of Object.entries(exhibitionUrlAliases)) {
    assert(getExhibition(id), `Stale alias: ${id}`);
    assert.notEqual(id, publicSlug);
    assert(!legacyIds.has(publicSlug), `Redirect chain at ${publicSlug}`);
    assert(!exhibitions.some(exhibition => exhibition.slug === publicSlug), `Legacy ID collision: ${publicSlug}`);
    const source = `/exhibitions/${id}`;
    const rules = redirects.filter(rule => rule.source === source);
    assert.deepEqual(rules, [{ source, destination: `/exhibitions/${publicSlug}`, permanent: true }]);
    assert(!rules.some(rule => `${source}/cover.webp` === rule.source));
  }
});

test('detail URLs contain exhibition names without artist, venue, city or year suffixes', () => {
  const examples = {
    'the-armour-gives-me-reckless-devotion-maribor-2026': 'the-armour-gives-me-reckless-devotion',
    'soft-luddites-georgi-pirgelis-dusseldorf-2026': 'soft-luddites',
    'built-for-drifting-spoiler-berlin-2026': 'built-for-drifting',
    'trespass-group-exhibition-london-2026': 'trespass',
    'model-worker-matteo-cantarella-copenhagen-2026': 'model-worker',
  };
  for (const [id, slug] of Object.entries(examples)) assert.equal(exhibitionUrlSlug(id), slug);
  // Keep established name-only spellings and distinguish the separate poster.
  for (const id of ['der-kopf-ist-rund', 'die-sprache-der-voegel', 'crash-paendemonia', 'preserved-unfixed-poster']) {
    assert.equal(exhibitionUrlSlug(id), id);
  }
  assert.notEqual(getExhibition('preserved-unfixed'), getExhibition('preserved-unfixed-poster'));
});
