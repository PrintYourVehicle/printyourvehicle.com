import peelCover from '$lib/assets/images/research/peel-p50-full-car/cover.webp';
import miuraCarCover from '$lib/assets/images/research/miura-p400-full-car/cover.webp';
import miuraBodyCover from '$lib/assets/images/research/miura-p400-full-body/cover.webp';
import cleanGridCover from '$lib/assets/images/research/gt3-hood-clean-grid/cover.webp';
import designerCageCover from '$lib/assets/images/research/gt3-hood-designer-cage/cover.webp';
import subdCover from '$lib/assets/images/research/gt3-hood-subd-to-nurbs/cover.webp';
import miuraPanelsCover from '$lib/assets/images/research/miura-p400-body-panels/cover.webp';
import bsplineCover from '$lib/assets/images/research/gt3-hood-bspline-fit/cover.webp';
import interventionCover from '$lib/assets/images/rd/minimum_intervention_pipeline.svg';

const MESH2CAD_URL = 'https://github.com/PrintYourVehicle/mesh2cad';

/** How an entry turned out. Shown as a coloured tag. */
export type ResearchOutcome = 'works' | 'partly' | 'failed' | 'archived';

export interface ResearchEntry {
	/** URL slug and file name: /research/<id> renders src/lib/research/<id>.svelte. */
	id: string;
	/** Experiment number in the mesh2cad repository. Left out for notes from before it. */
	experiment?: string;
	/** ISO date of publication. */
	date: string;
	title: string;
	/** One or two plain sentences: what we did and what came out. */
	summary: string;
	outcome: ResearchOutcome;
	outcomeLabel: string;
	cover: string;
	coverAlt: string;
	/** Two to four headline numbers. */
	stats: { value: string; label: string }[];
	/** The one thing this entry changed in how we work. */
	lesson: string;
	/** Source folder with scripts, inputs and measurements. */
	sourceUrl?: string;
	/** Ready-to-print model that came out of this entry. */
	modelId?: string;
	/** The page brings its own heading and layout, as it was first published. */
	standalone?: boolean;
}

/** Newest first. Never delete an entry: a method we dropped is still a finding. */
export const researchEntries: ResearchEntry[] = [
	{
		id: 'peel-p50-full-car',
		experiment: '08',
		date: '2026-12-30',
		title: 'Peel P50: a whole car as parts you can build',
		summary:
			'The first car we converted with building it in mind. Body, door, glass, interior, wheels, suspension, steering and our own weldable chassis, all as full-size CAD solids, with a print set, a plywood buck and a build guide.',
		outcome: 'works',
		outcomeLabel: 'Community verified',
		cover: peelCover,
		coverAlt:
			'The Peel P50 body taken apart into its CAD surfaces: roof, cabin, door, belt strip, floor and windows, each in its own colour',
		stats: [
			{ value: '115', label: 'parts, all valid CAD solids' },
			{ value: '265', label: 'print pieces for a 200 mm bed' },
			{ value: '4 mm', label: 'body wall, median measured 4.00' },
			{ value: '1:1', label: '1,370 mm over the bumpers' }
		],
		lesson:
			"Don't thicken a surface. Solve the same cage again a few millimetres deeper and subtract.",
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/08-peel-p50-full-car`,
		modelId: 'peel-p50'
	},
	{
		id: 'miura-p400-full-car',
		experiment: '07',
		date: '2026-12-29',
		title: 'Lamborghini Miura P400: one continuous skin',
		summary:
			'We surfaced the whole outer body once and cut the panels out afterwards. Body lines and reflections now run straight across every gap, and the car gained its interior, lights, vents, windows and trim.',
		outcome: 'works',
		outcomeLabel: 'Works, smoothest so far',
		cover: miuraCarCover,
		coverAlt: 'Orange Lamborghini Miura P400 in full CAD, front three-quarter view',
		stats: [
			{ value: '307', label: 'surfaces, down from 1,418' },
			{ value: '0.06 to 0.24°', label: 'median angle between panels, was 1.3 to 2.1°' },
			{ value: '37%', label: 'less curvature variation' },
			{ value: '365', label: 'interior, light, glass and trim parts' }
		],
		lesson: 'Surface the whole skin first, then cut the panels. Neighbours then match by design.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/07-lamborghini-miura-p400-full-car`,
		modelId: 'lamborghini-miura-p400'
	},
	{
		id: 'miura-p400-full-body',
		experiment: '06',
		date: '2026-12-19',
		title: 'Lamborghini Miura P400: the hood method on a whole body',
		summary:
			'The method that worked on one hood, applied to all eight outer panels of a car and checked against a blueprint. The whole body worked, but each panel was fitted alone and it showed at the gaps.',
		outcome: 'works',
		outcomeLabel: 'Works, replaced by 07',
		cover: miuraBodyCover,
		coverAlt: 'Miura P400 body panels assembled, each panel in its own colour',
		stats: [
			{ value: '8', label: 'outer panels' },
			{ value: '1,418', label: 'NURBS patches' },
			{ value: '2 mm', label: 'off the published length' }
		],
		lesson: 'Panels fitted one by one cannot agree at the gap between them.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/06-lamborghini-miura-p400-full-body`
	},
	{
		id: 'gt3-hood-clean-grid',
		experiment: '05',
		date: '2026-12-16',
		title: 'Porsche 911 GT3 hood: a clean grid',
		summary:
			'A plain quad grid with the vents cut out of it, and no irregular points anywhere. The pinched vent corners from the experiment before disappeared.',
		outcome: 'works',
		outcomeLabel: 'Works',
		cover: cleanGridCover,
		coverAlt: 'Close view of the clean quad grid around a vent of the Porsche 911 GT3 hood',
		stats: [
			{ value: '164', label: 'NURBS patches' },
			{ value: '0', label: 'irregular points' },
			{ value: '0.81 mm', label: '99% of the surface is closer than this' }
		],
		lesson: 'Cut openings out of the grid. Never wrap the grid around them.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/05-porsche-911-gt3-hood-clean-grid`
	},
	{
		id: 'gt3-hood-designer-cage',
		experiment: '04',
		date: '2026-12-15',
		title: 'Porsche 911 GT3 hood: a cage drawn like a designer would',
		summary:
			"Instead of reusing the mesh's own edges, we drew a small grid along the design lines and fitted it. It gave our first usable 3 mm CAD solid, and one pinched vent corner.",
		outcome: 'works',
		outcomeLabel: 'Works, replaced by 05',
		cover: designerCageCover,
		coverAlt:
			'Porsche 911 GT3 hood vents: the 126 quad cage on the left, its NURBS surface on the right',
		stats: [
			{ value: '126', label: 'NURBS patches, down from 1,217' },
			{ value: '1.2 mm', label: '99% of the surface is closer than this' },
			{ value: '3 mm', label: 'first usable CAD solid' }
		],
		lesson: 'Fewer, larger patches along the design lines beat many small ones.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/04-porsche-911-gt3-hood-designer-cage`
	},
	{
		id: 'gt3-hood-subd-to-nurbs',
		experiment: '03',
		date: '2026-12-14',
		title: 'Porsche 911 GT3 hood: from quads to CAD surfaces',
		summary:
			'We recovered the quads hidden in the mesh, smoothed them as a subdivision surface and turned every quad into a real CAD patch. It worked, with far too many patches and no clean 3 mm solid.',
		outcome: 'partly',
		outcomeLabel: 'Works, replaced by 04',
		cover: subdCover,
		coverAlt: 'Porsche 911 GT3 hood shown as 1,217 small NURBS patches',
		stats: [
			{ value: '1,217', label: 'NURBS patches' },
			{ value: '1.2 mm', label: 'from the mesh at worst' }
		],
		lesson: 'Quad cage to subdivision surface to NURBS is a route that works.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/03-porsche-911-gt3-hood-subd-to-nurbs`
	},
	{
		id: 'miura-p400-body-panels',
		experiment: '02',
		date: '2026-12-14',
		title: 'Lamborghini Miura P400: automatic quad panels',
		summary:
			'Our first whole car: extract every outer panel, scale it to real size, remesh it automatically and give it a 3 mm wall. Printable, but not CAD.',
		outcome: 'partly',
		outcomeLabel: 'Partly works',
		cover: miuraPanelsCover,
		coverAlt: 'Miura P400 outer panels in different colours from four angles',
		stats: [
			{ value: '3 mm', label: 'closed walls on every panel' },
			{ value: '1:1', label: 'scaled to the real length' }
		],
		lesson: 'For printing, build the wall with a signed distance field.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/02-lamborghini-miura-p400-body-panels`
	},
	{
		id: 'gt3-hood-bspline-fit',
		experiment: '01',
		date: '2026-12-11',
		title: 'Porsche 911 GT3 hood: fitting patches straight to the mesh',
		summary:
			'We traced patches along the mesh creases and fitted them directly. The numbers looked good. The surface did not: wobbly edges, pinched vents and a failed geometry check.',
		outcome: 'failed',
		outcomeLabel: 'Failed',
		cover: bsplineCover,
		coverAlt: 'First NURBS attempt at the Porsche 911 GT3 hood',
		stats: [
			{ value: '99.7%', label: 'of the mesh within 0.5 mm' },
			{ value: '54', label: 'failed CAD checks on the skin' },
			{ value: '95', label: 'failed CAD checks on the 3 mm solid' }
		],
		lesson: 'A surface can be close to the mesh and still be bad. Look at it, up close.',
		sourceUrl: `${MESH2CAD_URL}/tree/main/experiments/01-porsche-911-gt3-hood-bspline-fit`
	},
	{
		id: 'minimum-intervention',
		date: '2026-12-05',
		title: 'How little do we actually need to change?',
		summary:
			'Our first published research. A community member printed a mesh almost directly, which made us ask what each part really needs before we touch it.',
		outcome: 'archived',
		outcomeLabel: 'Older research',
		cover: interventionCover,
		coverAlt: 'Diagram of the minimum intervention mesh-to-print pipeline',
		stats: [
			{ value: '3', label: 'parts measured' },
			{ value: '1', label: 'closed after cleanup alone' }
		],
		lesson: 'Triangles are printable. Smooth, full-size surfaces are the hard part.',
		standalone: true
	}
];

export function getResearchEntry(id: string): ResearchEntry | undefined {
	return researchEntries.find((entry) => entry.id === id);
}

/** Entries before and after this one in time. */
export function getResearchNeighbours(id: string): {
	older?: ResearchEntry;
	newer?: ResearchEntry;
} {
	const index = researchEntries.findIndex((entry) => entry.id === id);
	if (index === -1) return {};
	return { older: researchEntries[index + 1], newer: researchEntries[index - 1] };
}

export function formatResearchDate(date: string): string {
	return new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
		day: 'numeric',
		month: 'long',
		year: 'numeric',
		timeZone: 'UTC'
	});
}
