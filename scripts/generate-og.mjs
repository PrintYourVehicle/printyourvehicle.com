/**
 * Generate raster (PNG/JPG) Open Graph images into static/images/og/.
 *
 * Why: WhatsApp, Facebook, iMessage, LinkedIn and (older) Twitter clients do NOT
 * reliably render SVG or WebP OG images. Social previews were slow/empty because
 * the default OG was an SVG and model pages pointed at WebP/R2 URLs. These raster
 * images live under static/ so they get stable, directly-fetchable URLs that
 * scrapers cache well.
 *
 * Run: node scripts/generate-og.mjs
 */
import { Resvg } from '@resvg/resvg-js';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { mkdirSync, writeFileSync } from 'node:fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const RTP_SRC = join(ROOT, 'src/lib/assets/images/ready-to-print');
const OUT_DIR = join(ROOT, 'static/images/og');
const OUT_RTP = join(OUT_DIR, 'ready-to-print');

mkdirSync(OUT_DIR, { recursive: true });
mkdirSync(OUT_RTP, { recursive: true });

const W = 1200;
const H = 630;

function esc(s) {
	return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// ---- 1. Default OG (branded card, no photo) ---------------------------------
const defaultSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#0a0a0a"/>
      <stop offset="1" stop-color="#171717"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#bg)"/>
  <rect x="60" y="60" width="${W - 120}" height="${H - 120}" rx="18" fill="none" stroke="#262626" stroke-width="2"/>
  <text x="600" y="252" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="30" letter-spacing="10" fill="#a1a1aa">DOWNLOAD &amp; 3D</text>
  <text x="600" y="340" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="88" font-weight="800" fill="#ffffff">PRINT YOUR VEHICLE</text>
  <text x="600" y="410" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="26" fill="#a1a1aa">623+ Free 3D Car Models • Open Source • No Signup</text>
  <text x="600" y="548" text-anchor="middle" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" letter-spacing="2" fill="#52525b">printyourvehicle.com</text>
</svg>`;

function svgToPng(svg) {
	const r = new Resvg(svg, { fitTo: { mode: 'width', value: W }, font: { loadSystemFonts: true } });
	return r.render().asPng();
}

writeFileSync(join(OUT_DIR, 'og-default.png'), svgToPng(defaultSvg));
console.log('✓ og-default.png');

// ---- 2. Ready-to-print model OGs (photo + text overlay) ---------------------
const models = [
	{ id: 'peel-p50', file: 'peel-p50.webp', manufacturer: 'PEEL', name: 'P50' },
	{
		id: 'lamborghini-miura-p400',
		file: 'miura.webp',
		manufacturer: 'LAMBORGHINI',
		name: 'Miura P400'
	},
	{ id: 'koenigsegg-jesko', file: 'jesko.webp', manufacturer: 'KOENIGSEGG', name: 'Jesko' },
	{
		id: 'lamborghini-countach',
		file: 'countach.webp',
		manufacturer: 'LAMBORGHINI',
		name: 'Countach'
	},
	{ id: 'f1-car', file: 'f1.webp', manufacturer: 'OPEN SOURCE', name: 'F1 Car' },
	{
		id: 'aventador-svj',
		file: 'aventador-svg.webp',
		manufacturer: 'LAMBORGHINI',
		name: 'Aventador SVJ'
	}
];

function overlaySvg(manufacturer, name) {
	return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <defs>
    <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#000000" stop-opacity="0.05"/>
      <stop offset="0.55" stop-color="#000000" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#000000" stop-opacity="0.85"/>
    </linearGradient>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#shade)"/>
  <g transform="translate(72, 470)">
    <rect x="0" y="-34" width="196" height="34" rx="17" fill="#ffffff"/>
    <text x="16" y="-11" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="18" font-weight="700" fill="#0a0a0a">READY TO PRINT</text>
    <text x="0" y="42" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="24" letter-spacing="6" fill="#e5e5e5">${esc(manufacturer)}</text>
    <text x="0" y="104" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="72" font-weight="800" fill="#ffffff">${esc(name)}</text>
  </g>
  <text x="${W - 72}" y="${H - 44}" text-anchor="end" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" letter-spacing="2" fill="#d4d4d4">printyourvehicle.com</text>
</svg>`;
}

for (const m of models) {
	const base = await sharp(join(RTP_SRC, m.file))
		.resize(W, H, { fit: 'cover', position: 'centre' })
		.toBuffer();

	const overlay = svgToPng(overlaySvg(m.manufacturer, m.name));

	await sharp(base)
		.composite([{ input: overlay, top: 0, left: 0 }])
		.jpeg({ quality: 82, mozjpeg: true })
		.toFile(join(OUT_RTP, `${m.id}.jpg`));

	console.log(`✓ ready-to-print/${m.id}.jpg`);
}

console.log('\nDone.');
