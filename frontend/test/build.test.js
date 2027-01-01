import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join } from 'node:path';
import test from 'node:test';
import sharp from 'sharp';
import { projects } from '../content/site.js';
import { photos } from '../src/generated/photos.js';

const ROOT = new URL('..', import.meta.url).pathname;
const OUT = join(ROOT, 'out');
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

function walk(dir) {
  const results = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walk(full));
    else results.push(full);
  }
  return results;
}

test('required static output files exist', () => {
  for (const rel of ['index.html', '404.html', 'robots.txt', '.well-known/security.txt', 'share.jpg', 'icon.svg', 'lightbox.js']) {
    assert.ok(existsSync(join(OUT, rel)), `Missing out/${rel}`);
  }
});

test('strict CSP, referrer policy, and zero unsafe-inline on index.html and 404.html', () => {
  for (const page of ['index.html', '404.html']) {
    const html = readFileSync(join(OUT, page), 'utf8');
    const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
    assert.ok(cspMatch, `Missing CSP meta tag in ${page}`);
    const csp = cspMatch[1];
    assert.match(csp, /default-src 'none'/);
    assert.match(csp, /script-src 'self'/);
    assert.match(csp, /style-src 'self'/);
    assert.equal(csp.includes('unsafe-inline'), false, `unsafe-inline found in ${page} CSP`);
    assert.match(html, /<meta\s+name="referrer"\s+content="no-referrer"/i);
    assert.equal(/<style[\s>]/i.test(html), false, `Inline <style> found in ${page}`);

    // Every <script> must either be JSON-LD data or load from an external src.
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)];
    for (const [, attrs, body] of scripts) {
      const isJsonLd = /type="application\/ld\+json"/i.test(attrs);
      const hasSrc = /\bsrc="/i.test(attrs);
      assert.ok(isJsonLd || hasSrc, `Executable inline <script> found in ${page}: ${attrs}`);
      if (hasSrc) assert.equal(body.trim(), '', `External script should have empty body in ${page}`);
    }
  }
});

test('every external link sets rel="noopener noreferrer" and referrerpolicy="no-referrer"', () => {
  const html = readFileSync(join(OUT, 'index.html'), 'utf8');
  const anchors = [...html.matchAll(/<a\b[^>]*href="https:\/\/[^"]+"[^>]*>/gi)];
  assert.equal(anchors.length, 18, `Expected 18 external links, found ${anchors.length}`);
  for (const [tag] of anchors) {
    assert.match(tag, /rel="noopener noreferrer"/, `Missing rel on ${tag}`);
    assert.match(tag, /referrerpolicy="no-referrer"/, `Missing referrerpolicy on ${tag}`);
  }
});

test('robots.txt and robots meta match staging vs production basePath', () => {
  const html = readFileSync(join(OUT, 'index.html'), 'utf8');
  const robots = readFileSync(join(OUT, 'robots.txt'), 'utf8');
  if (basePath.endsWith('/alpha')) {
    assert.match(robots, /Disallow:\s*\//);
    assert.match(html, /<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i);
  } else {
    assert.match(robots, /Allow:\s*\//);
    assert.equal(/name="robots"\s+content="noindex/i.test(html), false);
  }
});

test('HTML, JS, font, and AVIF payload budgets are respected', () => {
  const allFiles = walk(OUT);
  const indexBytes = statSync(join(OUT, 'index.html')).size;
  assert.ok(indexBytes < 25 * 1024, `index.html too large: ${indexBytes} bytes`);

  const jsBytes = allFiles
    .filter((f) => extname(f) === '.js')
    .reduce((sum, f) => sum + statSync(f).size, 0);
  assert.ok(jsBytes < 3 * 1024, `Total JS too large: ${jsBytes} bytes`);

  const woff2Files = allFiles.filter((f) => extname(f) === '.woff2');
  assert.equal(woff2Files.length, 2, `Expected exactly 2 Latin woff2 files, got ${woff2Files.length}`);

  const heroEntry = photos['aarohan-podium'];
  assert.ok(heroEntry, 'Hero entry missing in photo manifest');
  assert.ok(heroEntry.widths.length >= 3, 'Expected >= 3 responsive widths for hero');
  for (const w of heroEntry.widths) {
    const filePath = join(OUT, heroEntry.avif[w]);
    const size = statSync(filePath).size;
    assert.ok(size < 60 * 1024, `Hero AVIF ${w}w exceeds 60 KB: ${size} bytes`);
  }

  // Total desktop AVIF set (largest AVIF per photo across all 15 photos) must stay under 600 KB (target <= 550 KB).
  const desktopAvifTotal = Object.values(photos).reduce((sum, entry) => {
    const filePath = join(OUT, entry.fullAvif);
    return sum + statSync(filePath).size;
  }, 0);
  assert.ok(desktopAvifTotal < 600 * 1024, `Total 15-photo AVIF set exceeds 600 KB: ${desktopAvifTotal} bytes`);
});

test('all 15 photos use responsive <picture>, hero is eager/sync, garlands use 1 SVG per role, JSON-LD is valid', () => {
  const html = readFileSync(join(OUT, 'index.html'), 'utf8');
  const pictures = [...html.matchAll(/<picture>[\s\S]*?<\/picture>/gi)];
  assert.equal(pictures.length, 15, `Expected 15 responsive <picture> elements, found ${pictures.length}`);
  for (const [pic] of pictures) {
    assert.match(pic, /type="image\/avif"/);
    assert.match(pic, /type="image\/webp"/);
    assert.match(pic, /\bsrcset="/);
    assert.match(pic, /\bsizes="/);
  }

  const heroImg = html.match(/<img\b[^>]*data-photo="aarohan-podium"[^>]*>/i)?.[0];
  assert.ok(heroImg, 'Hero img missing');
  assert.match(heroImg, /loading="eager"/);
  assert.match(heroImg, /fetchpriority="high"/);
  assert.match(heroImg, /decoding="sync"/);

  const otherImgs = [...html.matchAll(/<img\b[^>]*data-photo="(?!aarohan-podium")[^"]+"[^>]*>/gi)];
  assert.equal(otherImgs.length, 14);
  for (const [img] of otherImgs) {
    assert.match(img, /loading="lazy"/);
    assert.match(img, /decoding="async"/);
  }

  const garlands = [...html.matchAll(/<div class="garland"[^>]*>([\s\S]*?)<\/div>/gi)];
  assert.equal(garlands.length, 5);
  for (const [, inner] of garlands) {
    const svgs = [...inner.matchAll(/<svg\b/gi)];
    assert.equal(svgs.length, 1, 'Each garland must render a single <svg>');
  }

  const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  assert.ok(ldMatch, 'Missing JSON-LD Person schema');
  const schema = JSON.parse(ldMatch[1]);
  assert.equal(schema['@type'], 'Person');
  assert.equal(schema.name, 'Md Asif');

  for (const p of projects.filter((x) => x.private)) {
    assert.equal(html.includes(`View code for ${p.name}`), false, `Private project link leaked: ${p.name}`);
  }
});

test('all internal asset paths in index.html and 404.html resolve to real files in out/', () => {
  const prefix = basePath || '';
  for (const page of ['index.html', '404.html']) {
    const html = readFileSync(join(OUT, page), 'utf8');
    const urls = new Set();

    for (const m of html.matchAll(/\b(?:href|src)="([^"]+)"/gi)) {
      urls.add(m[1]);
    }
    for (const m of html.matchAll(/\b(?:srcset|imagesrcset)="([^"]+)"/gi)) {
      for (const part of m[1].split(',')) {
        const u = part.trim().split(/\s+/)[0];
        if (u) urls.add(u);
      }
    }

    for (const u of urls) {
      if (u.startsWith('#') || u.startsWith('mailto:') || u.startsWith('https://')) continue;
      if (u.startsWith('/')) {
        assert.ok(u.startsWith(`${prefix}/`), `Asset/link "${u}" in ${page} missing basePath "${prefix}"`);
        const rel = u.slice(prefix.length).replace(/^\//, '');
        const target = rel === '' ? 'index.html' : rel;
        assert.ok(existsSync(join(OUT, target)), `Broken internal path "${u}" -> out/${target}`);
      } else {
        assert.equal(page, 'index.html', `Relative path "${u}" only allowed on index.html`);
        assert.ok(existsSync(join(OUT, u)), `Broken relative path "${u}" -> out/${u}`);
      }
    }
  }
});

test('every image emitted in out/ has zero EXIF, ICC, XMP, or IPTC metadata', async () => {
  const imageFiles = walk(OUT).filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f));
  assert.ok(imageFiles.length > 40, `Expected responsive images in out/, found ${imageFiles.length}`);
  for (const filePath of imageFiles) {
    const meta = await sharp(filePath).metadata();
    assert.equal(meta.exif, undefined, `EXIF found in ${filePath}`);
    assert.equal(meta.icc, undefined, `ICC found in ${filePath}`);
    assert.equal(meta.xmp, undefined, `XMP found in ${filePath}`);
    assert.equal(meta.iptc, undefined, `IPTC found in ${filePath}`);
  }
});
