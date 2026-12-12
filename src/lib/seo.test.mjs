import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');

test('English homepage declares canonical, social metadata and Person schema without Persian alternates', () => {
  const page = read('../pages/index.tsx');
  assert.match(page, /rel="canonical" href="https:\/\/amiriweb3\.ir\/en\//);
  assert.match(page, /property="og:title"/);
  assert.match(page, /name="twitter:card"/);
  assert.match(page, /application\/ld\+json/);
  assert.doesNotMatch(page, /hrefLang="fa"/);
});

test('social preview uses a 1200x630 image with a large twitter card', () => {
  const page = read('../pages/index.tsx');
  assert.match(page, /og:image" content="https:\/\/amiriweb3\.ir\/images\/og\.jpg"/);
  assert.match(page, /og:image:width" content="1200"/);
  assert.match(page, /og:image:height" content="630"/);
  assert.match(page, /twitter:card" content="summary_large_image"/);
  assert.equal(existsSync(new URL('../../static/images/og.jpg', import.meta.url)), true);
});

test('Persian page and sitemap alternate are removed', () => {
  assert.equal(existsSync(new URL('../pages/fa.tsx', import.meta.url)), false);
  const sitemap = read('../../static/sitemap.xml');
  assert.doesNotMatch(sitemap, /\/fa\//);
  assert.doesNotMatch(sitemap, /hreflang="fa"/);
});

test('robots and sitemap are emitted as static public assets', () => {
  assert.equal(existsSync(new URL('../../static/robots.txt', import.meta.url)), true);
  assert.equal(existsSync(new URL('../../static/sitemap.xml', import.meta.url)), true);
});

test('the bare root hops to the canonical /en/ page', () => {
  const ssr = read('../../gatsby-ssr.js');
  assert.match(ssr, /location\.pathname==='\/'/);
  assert.match(ssr, /location\.replace\('\/en\/'/);
});

test('fonts are preconnected and content stays visible without JavaScript', () => {
  const ssr = read('../../gatsby-ssr.js');
  assert.match(ssr, /rel="preconnect" href="https:\/\/fonts\.googleapis\.com"/);
  assert.match(ssr, /<noscript/);
  assert.match(ssr, /dangerouslySetInnerHTML=\{\{ __html: NO_JS_CSS \}\}/);
  assert.match(ssr, /\.preloader\{display:none!important\}/);
});
