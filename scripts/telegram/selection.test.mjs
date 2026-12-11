import test from 'node:test';
import assert from 'node:assert/strict';
import { manualContentSlugs } from './selection.mjs';

test('manual exhibition batches retain only explicitly named slugs in order', () => {
  assert.deepEqual(manualContentSlugs('exhibition', 'shame,\n mithraeum\r\nfaux-camo'), ['shame', 'mithraeum', 'faux-camo']);
});
test('single item manual delivery stays available for each existing content type', () => {
  for (const type of ['exhibition', 'artwork', 'feature']) assert.deepEqual(manualContentSlugs(type, 'known-slug'), ['known-slug']);
});
test('empty, duplicate, wildcard and unsafe slugs cannot start catalog scans or deliveries', () => {
  for (const value of ['', ',\n', '*', '../shame', 'https://example.com', 'SHAME', 'shame,shame']) assert.throws(() => manualContentSlugs('exhibition', value));
  assert.throws(() => manualContentSlugs('exhibition', Array.from({length:31}, (_, i) => 'show-' + i).join(',')));
  assert.throws(() => manualContentSlugs('unknown', 'shame'));
  assert.throws(() => manualContentSlugs('feature', 'first,second'));
});
