// Writes the site's pages from the text and lists in this folder. Change them here, then run: node tools/build.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
import { home } from './home.mjs';
import { cases } from './cases.mjs';
import { archive } from './archive.mjs';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const pages = [home, ...cases, archive];
for (const p of pages) { const f = path.join(root, p.file); fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, p.html()); console.log(p.file, fs.statSync(f).size); }
