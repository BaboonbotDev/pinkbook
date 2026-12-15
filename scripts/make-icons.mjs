// Draws the app icons from the pink baby-elephant mascot that lives in www/index.html.
// Output: www/icons/* (web app) and assets/* (source images for `npx capacitor-assets generate --android`).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const html = readFileSync(new URL('../www/index.html', import.meta.url), 'utf8');
const inner = html.match(/<symbol id="masc" viewBox="0 0 120 120">([\s\S]*?)<\/symbol>/)[1];
const BG = '#E4F5FF', DOT = '#C4EAFF';
const dots = (size) => `<defs><pattern id="d" width="${size}" height="${size}" patternUnits="userSpaceOnUse"><circle cx="${size / 2}" cy="${size / 2}" r="${size * 0.09}" fill="${DOT}"/></pattern></defs>`;
// mascot drawn in a box of `s` units centred in a 1024 canvas, nudged down a little because the star sits top-right
const masc = (s) => `<g transform="translate(${(1024 - s) / 2} ${(1024 - s) / 2 + s * 0.03}) scale(${s / 120})">${inner}</g>`;
const svg = (body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024" width="1024" height="1024">${body}</svg>`;

const any = svg(`${dots(96)}<rect x="16" y="16" width="992" height="992" rx="224" fill="${BG}"/><rect x="16" y="16" width="992" height="992" rx="224" fill="url(#d)"/><rect x="16" y="16" width="992" height="992" rx="224" fill="none" stroke="#2B2350" stroke-width="28"/>${masc(800)}`);
const full = svg(`${dots(96)}<rect width="1024" height="1024" fill="${BG}"/><rect width="1024" height="1024" fill="url(#d)"/>${masc(660)}`); // maskable: inside the 80% safe zone
const fg = svg(masc(560)); // Android adaptive foreground: inside the 66% safe zone
const bg = svg(`${dots(96)}<rect width="1024" height="1024" fill="${BG}"/><rect width="1024" height="1024" fill="url(#d)"/>`);
const splash = (c) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2732 2732" width="2732" height="2732"><rect width="2732" height="2732" fill="${c}"/><g transform="translate(1066 1046) scale(5)">${inner}</g></svg>`;

const png = (s, size, file) => sharp(Buffer.from(s), { density: 72 * size / 1024 * 2 }).resize(size, size).png().toFile(file);
mkdirSync(new URL('../www/icons/', import.meta.url), { recursive: true });
mkdirSync(new URL('../assets/', import.meta.url), { recursive: true });
const W = (f) => new URL('../www/icons/' + f, import.meta.url).pathname, A = (f) => new URL('../assets/' + f, import.meta.url).pathname;
writeFileSync(W('favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${inner}</svg>`);
await png(any, 512, W('icon-512.png'));
await png(any, 192, W('icon-192.png'));
await png(full, 512, W('maskable-512.png'));
await png(full, 180, W('apple-touch-icon.png'));
await png(full, 1024, A('icon-only.png'));
await png(fg, 1024, A('icon-foreground.png'));
await png(bg, 1024, A('icon-background.png'));
await sharp(Buffer.from(splash(BG))).png().toFile(A('splash.png'));
await sharp(Buffer.from(splash('#2B2350'))).png().toFile(A('splash-dark.png'));
console.log('icons written');
