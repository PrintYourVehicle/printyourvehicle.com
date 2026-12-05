import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, resolve } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');

// Read CSV
const csvPath = resolve(root, 'src/lib/assets/data/cars_list.csv');
const csvContent = readFileSync(csvPath, 'utf-8');

// Parse CSV into a map keyed by FolderName
const csvLines = csvContent
	.replace(/^\uFEFF/, '') // strip BOM
	.split('\n')
	.filter((line) => line.trim());

const csvMap = new Map();

for (let i = 1; i < csvLines.length; i++) {
	const values = csvLines[i].split(',');
	const folderName = values[0].trim();
	csvMap.set(folderName, {
		make: values[1]?.trim() || '',
		model: values[2]?.trim() || '',
		year: parseInt(values[3]?.trim() || '0', 10)
	});
}

// Read site_index.json
const indexPath = resolve(root, 'src/lib/assets/data/site_index.json');
const siteIndex = JSON.parse(readFileSync(indexPath, 'utf-8'));

// Files and gallery hold R2 object keys only. Drop any leading scheme and host so the
// output stays key-only even if the index was generated with absolute URLs.
const toKeys = (obj) =>
	Object.fromEntries(
		Object.entries(obj).map(([k, v]) => [k, String(v).replace(/^https?:\/\/[^/]+\//, '')])
	);

// Merge
const merged = siteIndex.cars.map((car) => {
	const csvData = csvMap.get(car.id);
	if (!csvData) {
		console.warn(`Warning: No CSV entry found for car ID: ${car.id}`);
	}
	return {
		id: car.id,
		make: csvData?.make || '',
		model: csvData?.model || '',
		year: csvData?.year || 0,
		files: toKeys(car.files),
		gallery: toKeys(car.gallery),
		sizes: car.sizes
	};
});

// Write output
const outputPath = resolve(root, 'src/lib/assets/data/cars_merged.json');
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, JSON.stringify(merged, null, '\t') + '\n');

console.log(`Merged ${merged.length} cars into ${outputPath}`);
