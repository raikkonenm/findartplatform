import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import ts from 'typescript';

const compiled = ts.transpileModule(fs.readFileSync(new URL('../src/lib/homeEditorialFeed.ts', import.meta.url), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText;
const loaded = { exports: {} };
new Function('exports', compiled)(loaded.exports);
const { interleaveEditorialItems } = loaded.exports;
const exhibition = slug => ({ kind: 'exhibition', exhibition: { slug }, flatIdx: 0 });
const article = (slug, after) => ({ slug, title: slug, kind: 'interview', image: '/cover.webp', subtitle: '', feedAfterExhibitionSlug: after });
const slugs = items => items.map(item => item.kind === 'editorial-selection' ? item.selection.slug : item.exhibition?.slug ?? item.kind);

test('new exhibitions push existing articles down instead of retaining their old feed slots', () => {
  const old = ['a', 'b', 'c', 'd', 'e', 'f'].map(exhibition);
  const cards = [article('What Changes While We Stay', 'c'), article('Second article', 'f')];
  const before = slugs(interleaveEditorialItems(old, cards));
  const fresh = Array.from({ length: 18 }, (_, index) => exhibition('new-' + index));
  const after = slugs(interleaveEditorialItems([...fresh, ...old], cards));
  for (const card of cards) assert.equal(after.indexOf(card.slug), before.indexOf(card.slug) + 18);
  assert.deepEqual(after.slice(0, 18), fresh.map(item => item.exhibition.slug));
});

test('inserting an exhibition inside the archive only moves following articles', () => {
  const cards = [article('first', 'a'), article('second', 'c')];
  assert.deepEqual(slugs(interleaveEditorialItems(['a', 'b', 'new', 'c'].map(exhibition), cards)), ['a', 'first', 'b', 'new', 'c', 'second']);
});

test('filters do not promote an article whose neighbouring exhibition is absent', () => {
  assert.deepEqual(slugs(interleaveEditorialItems(['a', 'b'].map(exhibition), [article('hidden article', 'c')])), ['a', 'b']);
});

test('artist and promotional cards cannot consume or reposition Editorial placements', () => {
  const inputs = [exhibition('a'), { kind: 'artist', flatIdx: 1 }, exhibition('b')];
  const snapshot = structuredClone(inputs);
  const cards = [article('first', 'b'), article('second', 'b')];
  assert.deepEqual(slugs(interleaveEditorialItems(inputs, cards)), ['a', 'artist', 'b', 'first', 'second']);
  assert.deepEqual(inputs, snapshot);
});
