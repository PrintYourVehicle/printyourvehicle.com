import { error } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { config } from '$lib/config';
import { getPrintableModel, getReadyToPrintKey } from '$lib/data/printable-models';
import { trackDownload } from '$lib/server/analytics';
import { checkRateLimit, getClientIp, rateLimitedResponse } from '$lib/server/rate-limit';

export const GET: RequestHandler = async ({ params, platform, request, url }) => {
	const model = params.model;

	// ?file=<id> picks one file of a model with several downloads. Default: the print pack.
	const file = url.searchParams.get('file');
	const key = getReadyToPrintKey(model, file);

	if (!key) {
		error(404, 'File not found');
	}

	const filename = key.split('/').pop() ?? `${model}.zip`;
	const extension = filename.split('.').pop() ?? 'zip';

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
		fileType: file ?? 'zip',
		pageLocation: `${config.siteUrl}/models/ready-to-print/${encodeURIComponent(model)}`,
		pageTitle: printable ? `${printable.manufacturer} ${printable.name}` : model,
		fileName: file ? filename : `${model}.zip`,
		linkUrl: `${config.siteUrl}${url.pathname}${url.search}`
	});

	return new Response(object.body, {
		headers: {
			'Content-Type': extension === 'pdf' ? 'application/pdf' : 'application/zip',
			'Content-Disposition': `attachment; filename="${file ? filename : `${model}.zip`}"`,
			'Content-Length': String(object.size),
			'Cache-Control': 'private, no-store'
		}
	});
};
