import test from 'node:test';
import assert from 'node:assert/strict';
import { clampProgress, getJourneyPoint } from './galaxyJourney.mjs';

test('clamps scroll progress to the galaxy route', () => {
  assert.equal(clampProgress(-0.2), 0);
  assert.equal(clampProgress(0.45), 0.45);
  assert.equal(clampProgress(1.4), 1);
});

test('maps the beginning, middle and end of the journey to stable camera points', () => {
  assert.deepEqual(getJourneyPoint(0), { x: 0, y: 0, z: 0 });
  assert.deepEqual(getJourneyPoint(0.5), { x: 0, y: 0, z: -50 });
  assert.deepEqual(getJourneyPoint(1), { x: 0, y: 0, z: -100 });
});

test('keeps camera coordinates finite for out-of-range scroll values', () => {
  const point = getJourneyPoint(5);
  assert.ok(Number.isFinite(point.x) && Number.isFinite(point.y) && Number.isFinite(point.z));
  assert.equal(point.z, -100);
});
