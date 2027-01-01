#!/usr/bin/env node
/**
 * Convert a picture to WebP for use in the site.
 *
 * Run: node scripts/to-webp.mjs <input> <output.webp> [max-width]
 * Default max width is 1600 px. Pictures are never enlarged.
 */
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';

const [input, output, maxWidth = '1600'] = process.argv.slice(2);
if (!input || !output?.endsWith('.webp')) {
	console.error('Usage: node scripts/to-webp.mjs <input> <output.webp> [max-width]');
	process.exit(1);
}

mkdirSync(dirname(output), { recursive: true });
const info = await sharp(input)
	.resize({ width: Number(maxWidth), withoutEnlargement: true })
	.webp({ quality: 80 })
	.toFile(output);
console.log(`${output}: ${info.width} x ${info.height}, ${Math.round(info.size / 1024)} KB`);
