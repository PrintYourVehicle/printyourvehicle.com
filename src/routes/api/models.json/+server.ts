import type { RequestHandler } from './$types';
import { getAllCars } from '$lib/data/cars';
import { getAllPrintableModels } from '$lib/data/printable-models';
import { config } from '$lib/config';

export const prerender = true;

/**
 * Full machine readable catalog. Prerendered at build time, so absolute URLs use the
 * site origin and asset base configured for the build.
 */
export const GET: RequestHandler = () => {
	const site = config.siteUrl;
	const fileTypes = ['full_model', 'body_model', 'interior_model'] as const;

	const body = {
		name: config.siteName,
		url: site,
		license: 'Print Your Vehicle License (free for personal use)',
		licenseUrl: `${config.siteUrl}/license`,
		meshes: getAllCars().map((car) => ({
			id: car.id,
			make: car.make,
			model: car.model,
			year: car.year,
			pageUrl: `${site}/models/${car.id}`,
			downloads: Object.fromEntries(
				fileTypes.map((file) => [file, `${site}/api/download/mesh/${car.id}?file=${file}`])
			),
			format: 'blend',
			images: Object.values(car.gallery)
		})),
		readyToPrint: getAllPrintableModels().map((model) => ({
			id: model.id,
			name: model.name,
			manufacturer: model.manufacturer,
			year: model.year,
			scale: model.scale,
			fileFormat: model.fileFormat,
			totalParts: model.totalParts,
			pageUrl: `${site}/models/ready-to-print/${model.id}`,
			download: `${site}/api/download/ready-to-print/${model.id}`
		}))
	};

	return new Response(JSON.stringify(body), {
		headers: {
			'Content-Type': 'application/json; charset=utf-8',
			'Cache-Control': 'public, max-age=3600',
			'Access-Control-Allow-Origin': '*'
		}
	});
};
