// Writes www/sw.js: the list of every file in www/ and a version made from their contents.
// Run it after any change in www/ (npm run build). A new version makes installed copies update themselves.
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { createHash } from 'node:crypto';

const root = new URL('../www/', import.meta.url).pathname;
const skip = new Set(['sw.js']);
const files = [];
(function walk(dir) {
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p);
    else if (!skip.has(relative(root, p)) && !/(^|\/)LICENSES\//.test(relative(root, p).split(sep).join('/'))) files.push(p);
  }
})(root);
const hash = createHash('sha256');
for (const f of files) hash.update(relative(root, f)).update(readFileSync(f));
const version = hash.digest('hex').slice(0, 12);
const assets = ['./', ...files.map((f) => './' + relative(root, f).split(sep).join('/'))];
const tpl = readFileSync(new URL('./sw.template.js', import.meta.url), 'utf8');
writeFileSync(join(root, 'sw.js'), tpl.replace('__VERSION__', version).replace('__ASSETS__', JSON.stringify(assets, null, 2)));
console.log(`sw.js: version ${version}, ${assets.length} files`);
