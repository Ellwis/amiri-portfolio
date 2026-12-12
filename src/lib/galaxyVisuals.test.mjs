import test from 'node:test';
import assert from 'node:assert/strict';
import { createSpiralGalaxyData } from './galaxyVisuals.mjs';

test('creates deterministic spiral galaxy particle data with valid RGB colors', () => {
  const first = createSpiralGalaxyData({ count: 1200, arms: 4, radius: 8, seed: 42 });
  const second = createSpiralGalaxyData({ count: 1200, arms: 4, radius: 8, seed: 42 });

  assert.equal(first.positions.length, 3600);
  assert.equal(first.colors.length, 3600);
  assert.deepEqual(first.positions, second.positions);
  assert.deepEqual(first.colors, second.colors);
  assert.ok(first.positions.every(Number.isFinite));
  assert.ok(first.colors.every((channel) => channel >= 0 && channel <= 1));
});

test('rejects invalid galaxy dimensions instead of allocating malformed geometry', () => {
  assert.throws(() => createSpiralGalaxyData({ count: 0, arms: 4, radius: 8 }), /positive/);
  assert.throws(() => createSpiralGalaxyData({ count: 100, arms: 0, radius: 8 }), /positive/);
});
