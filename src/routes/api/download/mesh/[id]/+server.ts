import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { checkRateLimit, getClientIp, rateLimitedResponse } from '$lib/server/rate-limit';
import { trackDownload } from '$lib/server/analytics';
import { config } from '$lib/config';
import { getCarById, getCarFileKey } from '$lib/data/cars';

export const GET: RequestHandler = async ({ params, platform, request, url }) => {
	const id = params.id;

	if (!id) {
		error(404, 'Model not found');
	}

	// Validate the car exists in our data
	const car = getCarById(id);
	if (!car) {
		error(404, 'Model not found');
	}

	// Rate limit check
	const result = checkRateLimit(getClientIp(request));
	if (!result.allowed) {
		return rateLimitedResponse(result.retryAfterSeconds);
	}

	// Determine which file to serve based on query param
	// ?file=full_model | body_model | interior_model
	const fileType = url.searchParams.get('file') || 'full_model';
	const validFiles = ['full_model', 'body_model', 'interior_model'] as const;

	if (!validFiles.includes(fileType as (typeof validFiles)[number])) {
		error(400, 'Invalid file type. Use: full_model, body_model, or interior_model');
	}

	const bucket = platform?.env?.R2_BUCKET;
	if (!bucket) {
		error(500, 'Storage not configured');
	}

	// The stored value is the R2 object key
	const r2Key = getCarFileKey(car.id, fileType as (typeof validFiles)[number]);
	if (!r2Key) {
		error(404, 'File not found for this model');
	}

	const object = await bucket.get(r2Key);

	if (!object) {
		error(404, 'File not found in storage');
	}

	const filename = `${car.make}_${car.model}_${fileType}.blend`.replace(/\s+/g, '_');

	trackDownload(request, platform, {
		downloadType: 'mesh',
		modelId: car.id,
		make: car.make,
		modelName: car.model,
		fileType,
		pageLocation: `${config.siteUrl}/models/${encodeURIComponent(car.id)}`,
		pageTitle: `${car.make} ${car.model}`,
		fileName: filename,
		linkUrl: `${config.siteUrl}${url.pathname}${url.search}`
	});

	return new Response(object.body, {
		headers: {
			'Content-Type': 'application/octet-stream',
			'Content-Disposition': `attachment; filename="${filename}"`,
			'Content-Length': String(object.size),
			'Cache-Control': 'private, no-store'
		}
	});
};
