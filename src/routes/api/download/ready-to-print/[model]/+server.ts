import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { getPrintableModel, readyToPrintZipKeys } from '$lib/data/printable-models';
import { trackDownload } from '$lib/server/analytics';
import { checkRateLimit, getClientIp, rateLimitedResponse } from '$lib/server/rate-limit';

export const GET: RequestHandler = async ({ params, platform, request }) => {
	const model = params.model;

	if (!model || !Object.hasOwn(readyToPrintZipKeys, model)) {
		error(404, 'Model not found');
	}

	// Rate limit check
	const result = checkRateLimit(getClientIp(request));
	if (!result.allowed) {
		return rateLimitedResponse(result.retryAfterSeconds);
	}

	// Get the R2 bucket from platform env
	const bucket = platform?.env?.R2_BUCKET;
	if (!bucket) {
		error(500, 'Storage not configured');
	}

	const key = readyToPrintZipKeys[model];
	const object = await bucket.get(key);

	if (!object) {
		error(404, 'File not found');
	}

	const printable = getPrintableModel(model);
	trackDownload(request, platform, {
		downloadType: 'ready_to_print',
		modelId: model,
		make: printable?.manufacturer,
		modelName: printable?.name,
		fileType: 'zip'
	});

	return new Response(object.body, {
		headers: {
			'Content-Type': 'application/zip',
			'Content-Disposition': `attachment; filename="${model}.zip"`,
			'Content-Length': String(object.size),
			'Cache-Control': 'private, no-store'
		}
	});
};
