import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../styles/global.css', import.meta.url), 'utf8');

test('mobile hero uses violet availability styling and hides the decorative crosshair', () => {
  assert.match(css, /\.signal-pill\{[^}]*color:#e2d5ff/);
  assert.match(css, /\.signal-dot\{[^}]*background:#b99aff/);
  assert.match(css, /@keyframes signal\{50%\{[^}]*#b99aff/);
  assert.match(css, /@media\(max-width:600px\)\{\.hero-crosshair\{display:none\}\}/);
});
