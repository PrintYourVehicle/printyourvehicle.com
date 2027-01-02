import type { RequestHandler } from './$types';
import { getAllCars } from '$lib/data/cars';
import { getAllPrintableModels } from '$lib/data/printable-models';
import { researchEntries } from '$lib/data/research';
import { config } from '$lib/config';

export const prerender = true;

export const GET: RequestHandler = () => {
	const baseUrl = config.siteUrl;
	const cars = getAllCars();

	const staticPages = [
		{ path: '/', priority: '1.0', changefreq: 'weekly' },
		{ path: '/models', priority: '0.9', changefreq: 'weekly' },
		...getAllPrintableModels().map(({ id }) => ({
			path: `/models/ready-to-print/${id}`,
			priority: '0.8',
			changefreq: 'monthly'
		})),
		{ path: '/research', priority: '0.8', changefreq: 'weekly' },
		...researchEntries.map(({ id }) => ({
			path: `/research/${id}`,
			priority: '0.6',
			changefreq: 'yearly'
		})),
		{ path: '/from-founder', priority: '0.5', changefreq: 'monthly' },
		{ path: '/help-us', priority: '0.5', changefreq: 'monthly' },
		{ path: '/help-us/models-and-3d-scans', priority: '0.4', changefreq: 'monthly' },
		{ path: '/help-us/research-and-tech', priority: '0.4', changefreq: 'monthly' },
		{ path: '/help-us/funds', priority: '0.4', changefreq: 'monthly' },
		{ path: '/help-us/socials', priority: '0.4', changefreq: 'monthly' },
		{ path: '/license', priority: '0.4', changefreq: 'yearly' },
		{ path: '/privacy', priority: '0.2', changefreq: 'yearly' }
	];

	const staticEntries = staticPages
		.map(
			(page) => `
  <url>
    <loc>${baseUrl}${page.path}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
		)
		.join('');

	const carEntries = cars
		.map(
			(car) => `
  <url>
    <loc>${baseUrl}/models/${car.id}</loc>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
		)
		.join('');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${staticEntries}${carEntries}
</urlset>`;

	return new Response(xml, {
		headers: {
			'Content-Type': 'application/xml'
		}
	});
};
