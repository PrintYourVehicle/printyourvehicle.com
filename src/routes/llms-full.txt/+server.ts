import type { RequestHandler } from './$types';
import { getAllCars } from '$lib/data/cars';
import { getAllPrintableModels } from '$lib/data/printable-models';
import { config } from '$lib/config';

export const prerender = true;

/** Plain text listing of every model, for LLM agents. See /llms.txt for the short version. */
export const GET: RequestHandler = () => {
	const site = config.siteUrl;
	const cars = getAllCars();
	const printable = getAllPrintableModels();

	const lines: string[] = [
		`# ${config.siteName}: full model list`,
		'',
		`> ${cars.length} free car meshes (Blender .blend) and ${printable.length} ready-to-print models. Machine readable version: ${site}/api/models.json`,
		'',
		'Download URLs are rate limited. Mesh files take ?file=full_model, body_model or interior_model.',
		'',
		'## Ready-to-print models',
		'',
		...printable.map(
			(m) =>
				`- ${m.id}: ${m.manufacturer} ${m.name} (${m.year}), ${m.fileFormat}, ${m.totalParts} parts | page: ${site}/models/ready-to-print/${m.id} | download: ${site}/api/download/ready-to-print/${m.id}`
		),
		'',
		'## Car meshes',
		'',
		'Format: id | make | model | year | page | download (full_model)',
		'',
		...cars.map(
			(c) =>
				`- ${c.id} | ${c.make} | ${c.model} | ${c.year} | ${site}/models/${c.id} | ${site}/api/download/mesh/${c.id}?file=full_model`
		),
		''
	];

	return new Response(lines.join('\n'), {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
};
