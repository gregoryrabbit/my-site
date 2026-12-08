// Copies the static site into dist/ for deployment. No bundling or transforms.
import { cpSync, rmSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, dirname, basename } from 'node:path';

const SRC = 'site';
const OUT = 'dist';
const SKIP = new Set(['.DS_Store', 'package-lock.json', 'package.json', 'node_modules', 'lab']);

rmSync(OUT, { recursive: true, force: true });
cpSync(SRC, OUT, { recursive: true, filter: (p) => !SKIP.has(basename(p)) });

// Check that every local href/src in the HTML points at a file that exists.
let missing = 0;
for (const file of readdirSync(OUT).filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(join(OUT, file), 'utf8');
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"#?]+)[^"]*"/g)) {
    if (/^(https?:|mailto:|tel:|data:|\/\/)/.test(ref)) continue;
    if (!existsSync(join(OUT, dirname(file), ref))) {
      console.error(`Missing: ${file} -> ${ref}`);
      missing++;
    }
  }
}
if (missing) { console.error(`${missing} broken local reference(s).`); process.exit(1); }
console.log(`Built ${OUT}/`);
