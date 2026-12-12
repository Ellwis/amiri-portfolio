import test from 'node:test';
import assert from 'node:assert/strict';
import { getPlanetTexturePath } from './planetAssets.mjs';

test('assigns a distinct real planetary map to every portfolio planet', () => {
  const paths = Array.from({ length: 7 }, (_, index) => getPlanetTexturePath(index));
  assert.equal(new Set(paths).size, 7);
  assert.ok(paths.every((path) => path.startsWith('/images/planets/')));
});

test('rejects invalid planet indexes', () => {
  assert.throws(() => getPlanetTexturePath(-1), RangeError);
  assert.throws(() => getPlanetTexturePath(7), RangeError);
});
