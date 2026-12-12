import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const page = read('../pages/index.tsx');
const css = read('../styles/global.css');
const scroll = read('../components/ScrollExperience.tsx');

test('optimized profile image is present in the static assets', () => {
  assert.equal(existsSync(new URL('../../static/images/me.webp', import.meta.url)), true);
});

test('Gatsby profile marks use the circular profile image instead of the M letter', () => {
  assert.match(page, /brand-symbol[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(page, /preloader-mark[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(page, /footer-mark[^>]*>\s*<img[^>]+\/images\/me\.webp/);
  assert.match(css, /\.brand-symbol img[^\{]*\{[^}]*border-radius:50%/);
});

test('availability indicator uses violet styling and decorative crosshair is hidden on mobile', () => {
  assert.match(css, /\.signal-dot[^\{]*\{[^}]*background:#b99aff/);
  assert.match(css, /@media\(max-width:600px\)\{[^}]*\.hero-crosshair\{display:none\}/);
});

test('Gatsby defers the 3D scene until after the first paint', () => {
  assert.match(page, /lazy\(\(\) => import\('\.\.\/components\/GalaxyScene'\)\)/);
  assert.match(page, /setVisualsReady\(true\)/);
});

test('scroll progress and active section are tracked outside the page root', () => {
  assert.match(page, /function JourneyChrome\(\)/);
  assert.doesNotMatch(page, /setScrollPercent/);
  assert.match(page, /IntersectionObserver/);
});

test('navigation lists every section, including education, with plain labels', () => {
  assert.match(page, /\['education', 'Education'\]/);
  assert.doesNotMatch(page, /'Origin'|'Pilot'|'Loadout'|'Comms'\]/);
});

test('framer-motion and GSAP never animate the same cards', () => {
  assert.doesNotMatch(scroll, /\.mission-entry|\.loadout-card/);
  assert.doesNotMatch(scroll, /\.contact-email, \.planet-card/);
});

test('project modal locks scrolling, traps focus and restores focus', () => {
  assert.match(page, /galaxy:scroll-lock/);
  assert.match(scroll, /galaxy:scroll-lock/);
  assert.match(page, /event\.key !== 'Tab'/);
  assert.match(page, /triggerRef\.current\?\.focus/);
});

test('project modal is portalled above the fixed header', () => {
  assert.match(page, /createPortal\(<AnimatePresence>/);
});

test('projects without details hide empty rows instead of showing placeholders', () => {
  assert.doesNotMatch(page, /Not specified/);
  assert.match(page, /active\.stack\.length > 0/);
});

test('contact details are not hard-coded as links and LinkedIn needs a real profile URL', () => {
  assert.doesNotMatch(page, /href="mailto:/);
  assert.doesNotMatch(page, /href="tel:/);
  assert.doesNotMatch(page, /href="https:\/\/www\.linkedin\.com\/?"/);
  assert.match(page, /LINKEDIN_URL &&/);
});

test('hero headline keeps spaces between its words', () => {
  assert.match(page, /I BUILD<\/motion\.span>\{' '\}/);
});

test('stylesheet has no render-blocking @import and keeps text readable', () => {
  assert.doesNotMatch(css, /@import/);
  const sizes = [...css.matchAll(/font(?:-size)?:(\d+(?:\.\d+)?)px/g)].map((m) => Number(m[1]));
  assert.ok(sizes.length > 0);
  assert.ok(Math.min(...sizes) >= 10, `smallest font size is ${Math.min(...sizes)}px`);
});


test('cinematic intro provides an explicit entry action and a skip path', () => {
  assert.match(page, /function CinematicIntro\(/);
  assert.match(page, /ENTER THE GALAXY/);
  assert.match(page, /SKIP INTRO/);
  assert.match(page, /onEnter/);
  assert.match(css, /\.cinematic-intro/);
});


test('completing the cinematic intro resets the journey to the top', () => {
  assert.match(scroll, /galaxy:intro-complete/);
  assert.match(scroll, /scrollTo\(0,\s*\{[^}]*immediate:\s*true/);
});
