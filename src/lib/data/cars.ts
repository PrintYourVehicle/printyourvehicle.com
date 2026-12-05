import carsData from '$lib/assets/data/cars_merged.json';
import { assetUrl } from '$lib/config';

type FileKey = 'full_model' | 'body_model' | 'interior_model';

/** Car record as stored in cars_merged.json: files and gallery hold R2 object keys. */
interface RawCar {
	id: string;
	make: string;
	model: string;
	year: number;
	files: Record<FileKey, string>;
	gallery: CarData['gallery'];
	sizes: Record<string, number>;
}

/** Car record exposed to the UI: files and gallery hold absolute asset URLs. */
export interface CarData {
	id: string;
	make: string;
	model: string;
	year: number;
	files: {
		full_model: string;
		body_model: string;
		interior_model: string;
	};
	gallery: {
		front: string;
		rear: string;
		body_front: string;
		body_rear: string;
		interior_front: string;
		interior_rear: string;
	};
	sizes: Record<string, number>;
}

const rawCars: RawCar[] = carsData as unknown as RawCar[];
const rawById = new Map(rawCars.map((car) => [car.id, car]));

function mapValues<T extends Record<string, string>>(obj: T): T {
	return Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, assetUrl(v)])) as T;
}

function toCarData(car: RawCar): CarData {
	return { ...car, files: mapValues(car.files), gallery: mapValues(car.gallery) };
}

// Resolved lazily so the asset base URL is read from env at use time, not import time.
let cachedBase = '';
let cars: CarData[] = [];

function getCars(): CarData[] {
	const base = assetUrl('');
	if (base !== cachedBase) {
		cars = rawCars.map(toCarData);
		cachedBase = base;
	}
	return cars;
}

/**
 * Featured/iconic cars that show first in the library.
 * Mix of modern exotics and legendary classics to hook visitors immediately.
 */
const featuredIds: string[] = [
	'FER_LaFerrari_13',
	'SHE_Cobra427_65',
	'MCL_P1_13',
	'FER_250GTO_64',
	'LAM_AventadorSVJ_19',
	'DOD_ChargerRT_69',
	'PAG_ZondaR_10',
	'FER_F40_87',
	'NIS_GTR_17',
	'LAM_MiuraP400_67',
	'POR_918Spyder_14',
	'JAG_Etype_61',
	'LAM_Revuelto_24',
	'for_mustangboss302_69',
	'FER_Enzo_02',
	'MER_300SL_54',
	'KOE_AgeraRS_17',
	'BUG_Divo_19',
	'CHE_CorvetteStingray_67',
	'TOY_SupraGR_20',
	'DEL_DMC12_82',
	'PAG_HuayraR_22',
	'CHE_CamaroSS_69',
	'LAM_SianRoadster_21',
	'FER_Dino246_69',
	'LAM_HuracanSTO_21',
	'SHE_CobraDaytona_65',
	'for_gt_05',
	'LAM_DiabloGTR_99',
	'FER_F40Competizione_89',
	'JAG_EtypeLightweight_64'
];

const featuredSet = new Set(featuredIds);

/**
 * Returns all cars with featured ones first, then alphabetical by make/model.
 */
export function getAllCars(): CarData[] {
	const featured: CarData[] = [];
	const rest: CarData[] = [];

	for (const car of getCars()) {
		if (featuredSet.has(car.id)) {
			featured.push(car);
		} else {
			rest.push(car);
		}
	}

	// Sort featured by the hand-picked order
	featured.sort((a, b) => featuredIds.indexOf(a.id) - featuredIds.indexOf(b.id));

	return [...featured, ...rest];
}

/** Returns the hand-picked featured cars in display order. */
export function getFeaturedCars(): CarData[] {
	return getAllCars().filter((car) => featuredSet.has(car.id));
}

/**
 * Returns a single car by its ID, or undefined if not found.
 */
export function getCarById(id: string): CarData | undefined {
	return getCars().find((car) => car.id === id);
}

/**
 * Returns the R2 object key for one of a car's model files, or undefined if unknown.
 * Used by download routes, which read from the bucket binding instead of the public URL.
 */
export function getCarFileKey(id: string, file: FileKey): string | undefined {
	return rawById.get(id)?.files[file];
}

/**
 * Formats a file size in bytes to a human-readable string.
 * Examples: '11.5 MB', '458.2 KB', '1.2 GB'
 */
export function formatFileSize(bytes: number): string {
	if (bytes === 0) return '0 B';

	const units = ['B', 'KB', 'MB', 'GB', 'TB'];
	const k = 1024;
	const i = Math.floor(Math.log(bytes) / Math.log(k));
	const size = bytes / Math.pow(k, i);

	return `${size % 1 === 0 ? size.toFixed(0) : size.toFixed(1)} ${units[i]}`;
}

/**
 * Returns cars from the same make, excluding the specified car ID.
 */
export function getRelatedCars(make: string, excludeId: string): CarData[] {
	return getCars().filter((car) => car.make === make && car.id !== excludeId);
}
