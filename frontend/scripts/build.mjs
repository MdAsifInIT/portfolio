import { execFileSync } from 'node:child_process';
import { copyFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { buildImages } from './images.mjs';

const ROOT = new URL('..', import.meta.url).pathname;

await buildImages();

const astroBin = join(ROOT, 'node_modules/.bin/astro');
execFileSync(astroBin, ['build'], { cwd: ROOT, stdio: 'inherit', env: process.env });

// Ensure GitHub Pages root 404.html is present.
const root404 = join(ROOT, 'out/404.html');
const dir404 = join(ROOT, 'out/404/index.html');
if (!existsSync(root404) && existsSync(dir404)) {
  copyFileSync(dir404, root404);
}
