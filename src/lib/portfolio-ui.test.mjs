import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const gatsbyPage = read('../pages/index.tsx');
const nextPage = read('../app/page.tsx');
const gatsbyCss = read('../styles/global.css');
const nextCss = read('../app/globals.css');

test('optimized profile image is present in both build asset locations', () => {
  assert.equal(existsSync(new URL('../../static/images/me.webp', import.meta.url)), true);
  assert.equal(existsSync(new URL('../../public/images/me.webp', import.meta.url)), true);
});

test('Gatsby profile marks use the circular profile image instead of the M letter', () => {
  assert.match(gatsbyPage, /brand-symbol[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(gatsbyPage, /preloader-mark[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(gatsbyPage, /footer-mark[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(gatsbyCss, /\.brand-symbol img[^\{]*\{[^}]*border-radius:50%/);
});

test('online availability indicators use green styling in both page implementations', () => {
  assert.match(gatsbyCss, /\.signal-dot[^\{]*\{[^}]*background:#4ade80/);
  assert.match(nextCss, /\.pulse-dot[^\{]*\{[^}]*background:#4ade80/);
});

test('Next profile marks use the optimized circular profile image', () => {
  assert.match(nextPage, /brand-mark[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(nextPage, /fetchPriority="high"/);
  assert.match(nextCss, /\.brand-avatar[^\{]*\{[^}]*border-radius:50%/);
});

test('Gatsby defers the 3D scene until after the first paint', () => {
  assert.match(gatsbyPage, /lazy\(\(\) => import\('\.\.\/components\/GalaxyScene'\)\)/);
  assert.match(gatsbyPage, /setVisualsReady\(true\)/);
});


test('cinematic intro provides an explicit entry action and a skip path', () => {
  assert.match(gatsbyPage, /function CinematicIntro\(/);
  assert.match(gatsbyPage, /ENTER THE GALAXY/);
  assert.match(gatsbyPage, /SKIP INTRO/);
  assert.match(gatsbyPage, /onEnter/);
  assert.match(gatsbyCss, /\.cinematic-intro/);
});
