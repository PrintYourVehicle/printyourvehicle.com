import { assetUrl } from '$lib/config';
import {
	F1_CAR_FILES,
	F1_NONSLICED_FILES,
	F1_PRESLICED_FILES,
	MIURA_CAR_FILES,
	MIURA_PART_FILES,
	PEEL_P50_CAR_FILES,
	PEEL_P50_PART_FILES
} from '$lib/data/ready-to-print-galleries';

/** R2 key prefix for ready-to-print models. */
const READY_TO_PRINT_PREFIX = 'ready-to-print';

/** One file on a model page. `id` is the value of ?file= on the download route. */
export interface PrintableDownload {
	id: string;
	title: string;
	/** What is inside, in one or two sentences. */
	description: string;
	bytes: number;
	url: string;
}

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
	/**
	 * Files offered one by one. The first is the main print pack (same key as zipKey).
	 * Without this list the page shows a single ZIP download.
	 */
	downloads?: PrintableDownload[];
	/** Set for cars rebuilt by our own conversion pipeline (mesh2cad). */
	pipeline?: {
		/** Entry in src/lib/data/research.ts that describes how the car was made. */
		researchId: string;
		text: string;
		facts: { value: string; label: string }[];
	};
	/** Filament needed and finished size, shown in the facts card. How they are worked out: see AGENTS.md. */
	build: {
		/** Estimate in kilograms, without supports and waste. */
		materialKg: number;
		/** What the estimate counts, if that is not simply every part once. */
		materialNote?: string;
		/** Infill in percent used for the estimate. */
		infill: number;
		sizeMm: { length: number; width: number; height: number };
		sizeNote: string;
	};
	/** The community checked the design. Set it only when the owner says so. */
	communityVerified?: boolean;
	/** One neutral line above the downloads, for example what a release does not include. */
	note?: string;
}

/**
 * Model as written in this file: zip and gallery entries are R2 object keys.
 * getPrintableModel() resolves them to absolute URLs using the configured asset base.
 */
type PrintableModelDefinition = Omit<
	PrintableModel,
	'zipUrl' | 'gallery' | 'combo' | 'downloads'
> & {
	zipKey: string;
	gallery: string[];
	combo?: PrintableModel['combo'];
	downloads?: (Omit<PrintableDownload, 'url'> & { key: string })[];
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
 * (e.g. gallery/presliced or gallery/nonsliced). An empty sub-folder means gallery/ itself.
 */
function buildNamedGallery(modelId: string, subfolder: string, files: string[]): string[] {
	const folder = subfolder ? `${subfolder}/` : '';
	return files.map((file) => `${READY_TO_PRINT_PREFIX}/${modelId}/gallery/${folder}${file}`);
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
	'peel-p50': {
		id: 'peel-p50',
		name: 'P50',
		manufacturer: 'PEEL',
		country: 'Isle of Man',
		countryFlag: '🇮🇲',
		year: '1962',
		tagline: 'ONE SEAT, ONE DOOR, THREE WHEELS.',
		description:
			'The Peel P50 is the smallest car ever put into production: 1.37 metres long, with room for one adult and a shopping bag. The original had a 49 cc engine and no reverse gear, so owners lifted it by a handle at the back and turned it around. This release is the complete car at full size: body, door, glass, interior, wheels, suspension and steering, on a chassis we designed to be welded at home. Print the body in pieces, or shape it by hand over the plywood buck.',
		origin: 'BUILT IN PEEL, ISLE OF MAN',
		scale: '1:1',
		material: 'PETG',
		totalParts: 566,
		preSliced: true,
		fileFormat: 'STL',
		build: {
			materialKg: 30,
			materialNote: 'Parts for a real build. The display-only parts add about 18 kg.',
			infill: 30,
			sizeMm: { length: 1370, width: 1060, height: 1233 },
			sizeNote: 'Length and width over the bumpers, height on its wheels.'
		},
		zipKey: `${READY_TO_PRINT_PREFIX}/peel-p50/peel-p50.zip`,
		gallery: buildNamedGallery('peel-p50', '', PEEL_P50_CAR_FILES),
		combo: {
			preSlicedParts: 473,
			nonSlicedParts: 93,
			slicedGallery: buildNamedGallery('peel-p50', 'presliced', PEEL_P50_PART_FILES),
			nonSlicedGallery: buildNamedGallery('peel-p50', 'nonsliced', PEEL_P50_PART_FILES)
		},
		downloads: [
			{
				id: 'print',
				title: 'Print files',
				description:
					'566 STL files: 473 pieces cut for a 200 x 200 mm printer bed, and the same 93 parts whole. A real build uses 265 of the pieces. The other 208 are for a display model only.',
				bytes: 103430353,
				key: `${READY_TO_PRINT_PREFIX}/peel-p50/peel-p50.zip`
			},
			{
				id: 'build-guide',
				title: 'Build guide',
				description:
					'33 pages with pictures: tools, budget, motors, welding, body, assembly and safety checks. Start here.',
				bytes: 8903530,
				key: `${READY_TO_PRINT_PREFIX}/peel-p50/peel-p50-build-guide.pdf`
			},
			{
				id: 'chassis',
				title: 'Chassis',
				description:
					'Plans for the welded frame on ten A3 sheets, plates at full size to cut from, and CAD of the frame, suspension and steering.',
				bytes: 11790256,
				key: `${READY_TO_PRINT_PREFIX}/peel-p50/peel-p50-chassis.zip`
			},
			{
				id: 'buck',
				title: 'Plywood buck',
				description:
					'Six 12 mm plywood sheets to cut into 32 ribs, a full-size form to shape the body over. With window patterns and outline templates.',
				bytes: 8264417,
				key: `${READY_TO_PRINT_PREFIX}/peel-p50/peel-p50-buck.zip`
			},
			{
				id: 'cad',
				title: 'CAD files',
				description:
					'STEP files of the whole car and all 115 parts, and a Blender file. Take these to change the design.',
				bytes: 192142028,
				key: `${READY_TO_PRINT_PREFIX}/peel-p50/peel-p50-cad.zip`
			}
		],
		pipeline: {
			researchId: 'peel-p50-full-car',
			text: 'We rebuilt the car as real CAD. The body has an even 4 mm wall, and we checked every part against every other part, with the steering and suspension moving. The print pieces, the buck and the plans all come from that one model.',
			facts: [
				{ value: '115', label: 'parts, all valid CAD solids' },
				{ value: '200 mm', label: 'printer bed is enough' },
				{ value: '32', label: 'ribs in the plywood buck' },
				{ value: '1:1', label: '1,370 mm over the bumpers' }
			]
		},
		communityVerified: true
	},
	'lamborghini-miura-p400': {
		id: 'lamborghini-miura-p400',
		name: 'Miura P400',
		manufacturer: 'LAMBORGHINI',
		country: 'Italy',
		countryFlag: '🇮🇹',
		year: '1967',
		tagline: 'THE SHAPE EVERY SUPERCAR FOLLOWED.',
		description:
			'The Miura put a 3.9-litre V12 sideways behind the seats and gave the supercar its shape. Marcello Gandini drew the body at Bertone when he was in his twenties. This release is that body at full size: front and rear clamshells, cabin, doors, sills and tail panel, cut from one continuous surface so that the lines run unbroken from nose to tail. The interior, lights, grilles and trim come with it.',
		origin: "BUILT IN SANT'AGATA BOLOGNESE, ITALY",
		scale: '1:1',
		material: 'PLA / PETG',
		totalParts: 1612,
		preSliced: true,
		fileFormat: 'STL',
		build: {
			materialKg: 97,
			materialNote:
				'Body, interior, lights and trim. The seats are printed lighter, as in the build guide.',
			infill: 15,
			sizeMm: { length: 4374, width: 1777, height: 1089 },
			sizeNote: 'Height is on wheels, which are not in the download.'
		},
		zipKey: `${READY_TO_PRINT_PREFIX}/lamborghini-miura-p400/lamborghini-miura-p400.zip`,
		gallery: buildNamedGallery('lamborghini-miura-p400', '', MIURA_CAR_FILES),
		combo: {
			preSlicedParts: 1239,
			nonSlicedParts: 373,
			slicedGallery: buildNamedGallery('lamborghini-miura-p400', 'presliced', MIURA_PART_FILES),
			nonSlicedGallery: buildNamedGallery('lamborghini-miura-p400', 'nonsliced', MIURA_PART_FILES)
		},
		downloads: [
			{
				id: 'print',
				title: 'Print files',
				description:
					'1,612 STL files: 1,239 pieces cut for a 220 x 220 mm printer bed, and the same car as 373 whole parts. Body, interior, lights and trim, with a piece map and a parts list.',
				bytes: 466800830,
				key: `${READY_TO_PRINT_PREFIX}/lamborghini-miura-p400/lamborghini-miura-p400.zip`
			},
			{
				id: 'build-guide',
				title: 'Build guide',
				description:
					'13 pages: printing, the buck, joining, finishing, interior and trim. Start here.',
				bytes: 4059899,
				key: `${READY_TO_PRINT_PREFIX}/lamborghini-miura-p400/lamborghini-miura-p400-build-guide.pdf`
			},
			{
				id: 'buck',
				title: 'Plywood buck',
				description:
					'A full-size form of the body: 48 parts to cut from 22 sheets of 18 mm plywood. DXF, SVG and PDF cut sheets with instructions.',
				bytes: 17349261,
				key: `${READY_TO_PRINT_PREFIX}/lamborghini-miura-p400/lamborghini-miura-p400-buck.zip`
			},
			{
				id: 'cad',
				title: 'CAD files',
				description:
					'STEP files of the body, interior, lights and trim, and four Blender files. The body panels are surfaces without thickness, so print from the STL files.',
				bytes: 308857203,
				key: `${READY_TO_PRINT_PREFIX}/lamborghini-miura-p400/lamborghini-miura-p400-cad.zip`
			}
		],
		pipeline: {
			researchId: 'miura-p400-full-car',
			text: 'We rebuilt the outer body as one continuous CAD surface, then cut the panels out of it. That is why the body lines and reflections run across the gaps between panels. It is the smoothest car body we have made so far.',
			facts: [
				{ value: '307', label: 'CAD surfaces for the whole body' },
				{ value: '3 mm', label: 'wall on every printed panel' },
				{ value: '4,359 mm', label: 'long, published 4,360' },
				{ value: '365', label: 'interior, light, glass and trim parts' }
			]
		},
		note: 'This release is the body, interior, lights and trim. A chassis and wheels are not part of it yet.'
	},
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
		build: {
			materialKg: 160,
			infill: 15,
			sizeMm: { length: 4626, width: 2030, height: 1210 },
			sizeNote: 'Published size of the real car. The files are 1:1.'
		},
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
		build: {
			materialKg: 180,
			materialNote: 'Every file printed once.',
			infill: 15,
			sizeMm: { length: 4864, width: 2092, height: 1021 },
			sizeNote: 'Body measured from the files, without mirrors and wheels.'
		},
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
			'A detailed Formula 1 car based on the 2024 season regulations. Full aerodynamic package including front wing, rear wing, floor, diffuser, and sidepods. It comes two ways: 525 parts pre-sliced for a 300x300mm printer bed, and a whole-piece version with the cuts joined back together (64 pieces plus the full car in one file) for large printers or your own cuts. It is the bodywork only, without wheels. One of the most complex print-ready models in the collection.',
		origin: 'COMMUNITY DESIGNED',
		scale: '1:1',
		material: 'PLA / PETG',
		totalParts: 589,
		preSliced: true,
		fileFormat: 'OBJ',
		build: {
			materialKg: 190,
			infill: 15,
			sizeMm: { length: 5620, width: 1869, height: 877 },
			sizeNote: 'Measured from the files.'
		},
		zipKey: `${READY_TO_PRINT_PREFIX}/f1-car/f1-2024.zip`,
		gallery: buildNamedGallery('f1-car', '', F1_CAR_FILES),
		combo: {
			preSlicedParts: 525,
			nonSlicedParts: 64,
			slicedGallery: [
				...buildGallery('f1-car', 3, ['png']),
				...buildNamedGallery('f1-car', 'presliced', F1_PRESLICED_FILES)
			],
			nonSlicedGallery: buildNamedGallery('f1-car', 'nonsliced', F1_NONSLICED_FILES)
		},
		downloads: [
			{
				id: 'print',
				title: 'Pre-sliced print files',
				description: '525 OBJ parts cut for a 300 x 300 mm printer bed, with an assembly sequence.',
				bytes: 20624534,
				key: `${READY_TO_PRINT_PREFIX}/f1-car/f1-2024.zip`
			},
			{
				id: 'nonsliced',
				title: 'Whole-piece print files',
				description:
					'The same car with the cuts joined back together: 64 whole pieces plus the full car as one OBJ, and a list that maps each piece to the pre-sliced parts. The body is one 5.6 m piece, so cut it in your slicer. Meshes are not repaired.',
				bytes: 40859336,
				key: `${READY_TO_PRINT_PREFIX}/f1-car/f1-2024-nonsliced.zip`
			}
		],
		note: 'This release is the bodywork. Wheels, tyres and suspension are not part of it.'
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
		build: {
			materialKg: 170,
			materialNote: 'Every part once, with one of the two hood versions.',
			infill: 15,
			sizeMm: { length: 4950, width: 2110, height: 1040 },
			sizeNote: 'Body measured from the files, without mirrors and wheels.'
		},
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

/** R2 object key of one file of a model. No file id means the main print pack. */
export function getReadyToPrintKey(modelId: string, fileId?: string | null): string | undefined {
	if (!Object.hasOwn(definitions, modelId)) return undefined;
	const def = definitions[modelId];
	if (!fileId) return def.zipKey;
	return def.downloads?.find((file) => file.id === fileId)?.key;
}

function resolveModel(def: PrintableModelDefinition): PrintableModel {
	const { zipKey, gallery, combo, downloads, ...rest } = def;
	return {
		...rest,
		zipUrl: assetUrl(zipKey),
		gallery: gallery.map(assetUrl),
		...(downloads && {
			downloads: downloads.map(({ key, ...file }) => ({ ...file, url: assetUrl(key) }))
		}),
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
