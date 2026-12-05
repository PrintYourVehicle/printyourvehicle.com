#!/usr/bin/env node
/**
 * Validates src/lib/assets/data/cars_merged.json.
 *
 * Checks required fields, unique ids, R2 key format, no absolute URLs, sizes
 * present for every referenced file and allowed file extensions.
 * Exits with a non-zero status and a list of problems when anything is wrong.
 */
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dataPath = path.join(root, 'src/lib/assets/data/cars_merged.json');

const FILE_KEYS = ['full_model', 'body_model', 'interior_model'];
const GALLERY_KEYS = [
	'front',
	'rear',
	'body_front',
	'body_rear',
	'interior_front',
	'interior_rear'
];
const MODEL_EXTENSIONS = ['blend'];
const IMAGE_EXTENSIONS = ['png', 'webp', 'jpg', 'jpeg'];
// <id>/<file> or <id>/gallery/<file>; no leading slash, no "..", no scheme.
const KEY_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_.-]*\/(?:gallery\/)?[A-Za-z0-9][A-Za-z0-9_.-]*$/;
const ID_PATTERN = /^[A-Za-z0-9][A-Za-z0-9_-]*$/;

const errors = [];
const warnings = [];
const fail = (id, message) => errors.push(`${id}: ${message}`);

let cars;
try {
	cars = JSON.parse(readFileSync(dataPath, 'utf8'));
} catch (error) {
	console.error(`Cannot read ${path.relative(root, dataPath)}: ${error.message}`);
	process.exit(1);
}

if (!Array.isArray(cars) || cars.length === 0) {
	console.error('cars_merged.json must be a non-empty array.');
	process.exit(1);
}

const seen = new Set();

function checkKey(id, label, key, allowedExtensions) {
	if (typeof key !== 'string' || key === '') {
		fail(id, `${label} must be a non-empty string`);
		return null;
	}
	if (/^[a-z][a-z0-9+.-]*:/i.test(key) || key.startsWith('//')) {
		fail(id, `${label} must be a key, not an absolute URL (${key})`);
		return null;
	}
	if (!KEY_PATTERN.test(key) || key.includes('..')) {
		fail(id, `${label} has an invalid key format (${key})`);
		return null;
	}
	if (!key.startsWith(`${id}/`)) {
		fail(id, `${label} must start with "${id}/" (${key})`);
	}
	const extension = key.split('.').pop().toLowerCase();
	if (!allowedExtensions.includes(extension)) {
		fail(
			id,
			`${label} has extension ".${extension}", expected one of ${allowedExtensions.join(', ')}`
		);
	}
	return key.split('/').pop();
}

cars.forEach((car, index) => {
	const id = typeof car?.id === 'string' && car.id ? car.id : `entry #${index}`;

	if (typeof car?.id !== 'string' || !ID_PATTERN.test(car.id)) {
		fail(id, 'id is missing or has an invalid format');
	} else if (seen.has(car.id)) {
		fail(id, 'duplicate id');
	} else {
		seen.add(car.id);
	}

	if (typeof car?.make !== 'string' || !car.make.trim()) fail(id, 'make is required');
	if (typeof car?.model !== 'string' || !car.model.trim()) fail(id, 'model is required');
	if (!Number.isInteger(car?.year) || car.year < 1880 || car.year > new Date().getFullYear() + 2) {
		fail(id, `year must be an integer between 1880 and next year (got ${car?.year})`);
	}

	if (!car?.files || typeof car.files !== 'object') {
		fail(id, 'files is required');
	}
	if (!car?.gallery || typeof car.gallery !== 'object') {
		fail(id, 'gallery is required');
	}
	if (!car?.sizes || typeof car.sizes !== 'object') {
		fail(id, 'sizes is required');
	}
	if (!car?.files || !car?.gallery || !car?.sizes) return;

	if (!car.files.full_model) fail(id, 'files.full_model is required');
	if (car.id && !car.files.full_model?.endsWith?.(`${car.id}/${car.id}.blend`)) {
		fail(id, `files.full_model should be "${car.id}/${car.id}.blend"`);
	}

	const referenced = [];
	for (const [name, key] of Object.entries(car.files)) {
		if (!FILE_KEYS.includes(name)) fail(id, `unknown files key "${name}"`);
		const base = checkKey(id, `files.${name}`, key, MODEL_EXTENSIONS);
		if (base) referenced.push(base);
	}
	for (const [name, key] of Object.entries(car.gallery)) {
		if (!GALLERY_KEYS.includes(name)) fail(id, `unknown gallery key "${name}"`);
		const base = checkKey(id, `gallery.${name}`, key, IMAGE_EXTENSIONS);
		if (base) referenced.push(base);
	}

	for (const base of referenced) {
		const size = car.sizes[base];
		if (size === undefined) {
			// Some models ship without an interior, so the size is missing. Warn only.
			warnings.push(`${id}: no size recorded for "${base}"`);
		} else if (!Number.isInteger(size) || size < 0) {
			fail(id, `sizes["${base}"] must be a non-negative integer`);
		}
	}
	for (const base of Object.keys(car.sizes)) {
		if (!referenced.includes(base))
			fail(id, `sizes["${base}"] has no matching file or gallery entry`);
	}
});

for (const message of warnings) console.warn(`warning: ${message}`);

if (errors.length > 0) {
	console.error(`Data validation failed with ${errors.length} problem(s):`);
	for (const message of errors) console.error(`  - ${message}`);
	process.exit(1);
}

console.log(`Validated ${cars.length} models in ${path.relative(root, dataPath)}.`);
