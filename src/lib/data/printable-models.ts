import { assetUrl } from '$lib/config';

/** R2 key prefix for ready-to-print models. */
const READY_TO_PRINT_PREFIX = 'ready-to-print';

export interface PrintableModel {
	id: string;
	name: string;
	manufacturer: string;
	country: string;
	countryFlag: string;
	year: string;
	tagline: string;
	description: string;
	origin: string;
	scale: string;
	material: string;
	totalParts: number;
	preSliced: boolean;
	fileFormat: string;
	zipUrl: string;
	gallery: string[];
	/**
	 * Optional community-donor credit. Only set for models contributed by a
	 * community member; the UI renders an attribution block when present.
	 */
	attribution?: {
		name: string;
		url: string;
	};
	/**
	 * Combo models ship both pre-sliced parts and whole non-sliced panels.
	 * When present, the UI shows a tabbed gallery and an expanded parts breakdown.
	 */
	combo?: {
		preSlicedParts: number;
		nonSlicedParts: number;
		slicedGallery: string[];
		nonSlicedGallery: string[];
	};
}

/**
 * Model as written in this file: zip and gallery entries are R2 object keys.
 * getPrintableModel() resolves them to absolute URLs using the configured asset base.
 */
type PrintableModelDefinition = Omit<PrintableModel, 'zipUrl' | 'gallery' | 'combo'> & {
	zipKey: string;
	gallery: string[];
	combo?: PrintableModel['combo'];
};

function buildGallery(modelId: string, count: number, extensions: string[]): string[] {
	return Array.from({ length: count }, (_, i) => {
		const num = String(i + 1).padStart(2, '0');
		const ext = extensions[i] || extensions[extensions.length - 1];
		return `${READY_TO_PRINT_PREFIX}/${modelId}/gallery/${num}.${ext}`;
	});
}

/**
 * Build gallery URLs from explicit filenames within a sub-folder
 * (e.g. gallery/presliced or gallery/nonsliced).
 */
function buildNamedGallery(modelId: string, subfolder: string, files: string[]): string[] {
	return files.map((file) => `${READY_TO_PRINT_PREFIX}/${modelId}/gallery/${subfolder}/${file}`);
}

const AVENTADOR_SLICED_FILES = [
	'body-shell-frame.png',
	'bucket-seat.png',
	'dashboard-shell.png',
	'door-hinges.png',
	'front-bumper-curved-strip.png',
	'front-bumper-fascia.png',
	'front-grille.png',
	'headlights.png',
	'hood-8mm-variant.png',
	'hood-inner-panel.png',
	'hood-opening-ring.png',
	'hood-opening-surround-panel.png',
	'hood-outer-panel.png',
	'interior-floor-tub.png',
	'left-door-aperture-frame.png',
	'left-door-insert.png',
	'left-main-door-skin.png',
	'left-rear-tapered-side-panel.png',
	'left-rocker-side-intake-piece.png',
	'left-tapered-body-panel.png',
	'rear-bumper-arched-frame.png',
	'rear-contoured-panel.png',
	'rear-curved-apertured-strip.png',
	'rear-diffuser-panel.png',
	'rear-grille-frame.png',
	'rear-ribbed-inset-panel.png',
	'rear-wing-inner-panel.png',
	'rear-wing-main-element.png',
	'right-door-aperture-frame.png',
	'right-door-insert.png',
	'right-main-door-skin.png',
	'right-rear-tapered-side-panel.png',
	'right-rocker-side-intake-piece.png',
	'upper-cabin-frame.png'
];

const AVENTADOR_NONSLICED_FILES = [
	'body-shell-frame.jpg',
	'bucket-seat.jpg',
	'dashboard-shell.jpg',
	'front-bumper-curved-strip.jpg',
	'front-bumper-fascia.jpg',
	'hood-curved-side-section.jpg',
	'hood-inner-panel.jpg',
	'hood-opening-ring.jpg',
	'hood-opening-surround-panel.jpg',
	'hood-outer-panel.jpg',
	'interior-floor-tub.jpg',
	'left-door-aperture-frame.jpg',
	'left-door-insert.jpg',
	'left-main-door-skin.jpg',
	'left-rear-tapered-side-panel.jpg',
	'left-rocker-side-intake-piece.jpg',
	'left-rounded-console-piece.jpg',
	'left-stepped-body-panel.jpg',
	'left-tapered-body-panel.jpg',
	'rear-bumper-arched-frame.jpg',
	'rear-contoured-panel.jpg',
	'rear-curved-apertured-strip.jpg',
	'rear-diffuser-panel.jpg',
	'rear-grille-frame.jpg',
	'rear-ribbed-inset-panel.jpg',
	'rear-wing-inner-panel.jpg',
	'rear-wing-main-element.jpg',
	'right-door-aperture-frame.jpg',
	'right-door-insert.jpg',
	'right-main-door-skin.jpg',
	'right-rear-tapered-side-panel.jpg',
	'right-recessed-tray.jpg',
	'right-rocker-side-intake-piece.jpg',
	'right-rounded-console-piece.jpg',
	'side-mirror-housing.jpg',
	'side-mirror-insert.jpg',
	'steering-wheel-column-cover.jpg',
	'steering-wheel.jpg',
	'upper-cabin-frame.jpg'
];

const definitions: Record<string, PrintableModelDefinition> = {
	'koenigsegg-jesko': {
		id: 'koenigsegg-jesko',
		name: 'Jesko',
		manufacturer: 'KOENIGSEGG',
		country: 'Sweden',
		countryFlag: '🇸🇪',
		year: '2019',
		tagline: 'THE PURSUIT OF ABSOLUTE SPEED.',
		description:
			'Named after Jesko von Koenigsegg, the father of company founder Christian. The Jesko is engineered to break the 300 mph barrier. A 1,600 hp twin-turbo V8 sits behind the driver, paired with the lightest crankshaft ever fitted to a production V8. Carbon fiber monocoque, active aerodynamics, and a Light Speed Transmission with no interruption in power delivery. Every example left Ängelholm as a statement — that speed has no ceiling.',
		origin: 'BUILT IN ÄNGELHOLM, SWEDEN',
		scale: '1:1',
		material: 'PLA / PETG',
		totalParts: 580,
		preSliced: true,
		fileFormat: 'STL',
		zipKey: `${READY_TO_PRINT_PREFIX}/koenigsegg-jesko/koenigsegg-jesko.zip`,
		gallery: buildGallery('koenigsegg-jesko', 25, ['jpg'])
	},
	'lamborghini-countach': {
		id: 'lamborghini-countach',
		name: 'Countach',
		manufacturer: 'LAMBORGHINI',
		country: 'Italy',
		countryFlag: '🇮🇹',
		year: '2021',
		tagline: 'THE SHAPE THAT DEFINED A GENERATION, REBORN.',
		description:
			"The Countach LPI 800-4 is Lamborghini's tribute to the original wedge-shaped icon, reimagined for the modern era. A hybrid V12 producing 803 hp, paired with a supercapacitor instead of a traditional battery. The design takes the iconic silhouette and sharpens it with modern aero, keeping the scissor doors and the unmistakable profile. Built in Sant'Agata Bolognese, limited to 112 units. A bridge between the poster car of the '80s and Lamborghini's electrified future.",
		origin: "BUILT IN SANT'AGATA BOLOGNESE, ITALY",
		scale: '1:1',
		material: 'PLA / ABS',
		totalParts: 44,
		preSliced: false,
		fileFormat: 'STL',
		zipKey: `${READY_TO_PRINT_PREFIX}/lamborghini-countach/lamborghini-countach.zip`,
		gallery: buildGallery('lamborghini-countach', 14, [
			'png',
			'png',
			'png',
			'png',
			'png',
			'png',
			'png',
			'png',
			'png',
			'jpeg',
			'png',
			'png',
			'png',
			'png'
		])
	},
	'f1-car': {
		id: 'f1-car',
		name: 'F1 Car',
		manufacturer: 'OPEN SOURCE',
		country: 'International',
		countryFlag: '🏁',
		year: '2024',
		tagline: 'ENGINEERING AT THE LIMIT.',
		description:
			'A detailed Formula 1 car based on the 2024 season regulations. 606 individual parts, pre-sliced for a 300x300mm printer bed. Full aerodynamic package including front wing, rear wing, floor, diffuser, and sidepods. One of the most complex print-ready models in the collection.',
		origin: 'COMMUNITY DESIGNED',
		scale: '1:1',
		material: 'PLA / PETG',
		totalParts: 606,
		preSliced: true,
		fileFormat: 'OBJ',
		zipKey: `${READY_TO_PRINT_PREFIX}/f1-car/f1-2024.zip`,
		gallery: buildGallery('f1-car', 3, ['png'])
	},
	'aventador-svj': {
		id: 'aventador-svj',
		name: 'Aventador SVJ',
		manufacturer: 'LAMBORGHINI',
		country: 'Italy',
		countryFlag: '🇮🇹',
		year: '2018',
		tagline: 'THE APEX PREDATOR OF SANT’AGATA.',
		description:
			"The Aventador SVJ — Superveloce Jota — is the most extreme expression of Lamborghini's naturally aspirated V12. A 6.5-litre engine spinning to 8,500 rpm for 759 hp, wrapped in the ALA 2.0 active aerodynamics system that channels air over and through the body to cut downforce on the straights and plant it in the corners. In 2018 it set a 6:44.97 lap of the Nürburgring Nordschleife, the fastest production car time of its day. This is a full 1:1 scale build — a combo release that ships both pre-sliced sections ready for the printer and whole non-sliced panels for those who want to plan their own cuts.",
		origin: "BUILT IN SANT'AGATA BOLOGNESE, ITALY",
		scale: '1:1',
		material: 'PLA / PETG',
		totalParts: 390,
		preSliced: true,
		fileFormat: 'STL',
		zipKey: `${READY_TO_PRINT_PREFIX}/aventador-svj/lamborghini-aventador-svj.zip`,
		gallery: buildNamedGallery('aventador-svj', 'presliced', AVENTADOR_SLICED_FILES),
		attribution: {
			name: 'Tomáš Zahradník',
			url: 'https://www.instagram.com/zhrd_98/'
		},
		combo: {
			preSlicedParts: 351,
			nonSlicedParts: 39,
			slicedGallery: buildNamedGallery('aventador-svj', 'presliced', AVENTADOR_SLICED_FILES),
			nonSlicedGallery: buildNamedGallery('aventador-svj', 'nonsliced', AVENTADOR_NONSLICED_FILES)
		}
	}
};

/**
 * R2 object key of each ready-to-print zip, keyed by model id. Used by the download route.
 * Zip filenames do not always match the model id (for example f1-car and aventador-svj).
 */
export const readyToPrintZipKeys: Record<string, string> = Object.fromEntries(
	Object.entries(definitions).map(([id, def]) => [id, def.zipKey])
);

function resolveModel(def: PrintableModelDefinition): PrintableModel {
	const { zipKey, gallery, combo, ...rest } = def;
	return {
		...rest,
		zipUrl: assetUrl(zipKey),
		gallery: gallery.map(assetUrl),
		...(combo && {
			combo: {
				...combo,
				slicedGallery: combo.slicedGallery.map(assetUrl),
				nonSlicedGallery: combo.nonSlicedGallery.map(assetUrl)
			}
		})
	};
}

export function getPrintableModel(id: string): PrintableModel | undefined {
	const def = definitions[id];
	return def ? resolveModel(def) : undefined;
}

export function getAllPrintableModels(): PrintableModel[] {
	return Object.values(definitions).map(resolveModel);
}
