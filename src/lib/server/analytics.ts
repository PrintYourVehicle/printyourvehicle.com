/**
 * Server-side download event via the GA4 Measurement Protocol.
 *
 * Fire and forget: the request is handed to waitUntil and never awaited, and every error
 * is swallowed. It is a no-op unless both PUBLIC_GA_MEASUREMENT_ID and GA_API_SECRET are set.
 * The client IP is never sent. Location comes from Cloudflare's coarse request.cf data.
 */
import { env as publicEnv } from '$env/dynamic/public';

export type DownloadType = 'mesh' | 'ready_to_print';

export interface DownloadEvent {
	downloadType: DownloadType;
	modelId: string;
	make?: string;
	modelName?: string;
	fileType: string;
	/** Model page the download came from, as an absolute URL. */
	pageLocation?: string;
	pageTitle?: string;
	/** Name of the file the visitor receives. */
	fileName?: string;
	/** Absolute URL of the download link. */
	linkUrl?: string;
}

const MP_ENDPOINT = 'https://www.google-analytics.com/mp/collect';

/** Extracts "X.Y" from a `_ga` cookie such as `GA1.1.123456789.1700000000`. */
export function clientIdFromCookie(cookieHeader: string | null): string | undefined {
	const match = cookieHeader?.match(/(?:^|;\s*)_ga=GA\d+\.\d+\.(\d+\.\d+)/);
	return match?.[1];
}

function pathOf(location?: string): string | undefined {
	try {
		return location ? new URL(location).pathname : undefined;
	} catch {
		return undefined;
	}
}

type PlatformLike =
	| {
			env?: unknown;
			cf?: unknown;
			context?: { waitUntil?: (p: Promise<unknown>) => void };
			ctx?: { waitUntil?: (p: Promise<unknown>) => void };
	  }
	| undefined;

export function trackDownload(
	request: Request,
	platform: PlatformLike,
	event: DownloadEvent
): void {
	try {
		const measurementId = publicEnv.PUBLIC_GA_MEASUREMENT_ID?.trim();
		const apiSecret = (platform?.env as { GA_API_SECRET?: string } | undefined)?.GA_API_SECRET;
		if (!measurementId || !apiSecret) return;

		const cf = ((request as unknown as { cf?: Record<string, unknown> }).cf ??
			platform?.cf ??
			{}) as Record<string, unknown>;
		const str = (v: unknown) => (v === undefined || v === null ? undefined : String(v));

		const location = {
			country: str(cf.country),
			region: str(cf.region),
			city: str(cf.city),
			continent: str(cf.continent),
			timezone: str(cf.timezone),
			asn: str(cf.asn)
		};

		// Reuse the GA client id when the visitor has one, else a throwaway per-request id.
		const clientId = clientIdFromCookie(request.headers.get('cookie')) ?? crypto.randomUUID();

		const params: Record<string, string | number | undefined> = {
			engagement_time_msec: 1,
			download_type: event.downloadType,
			model_id: event.modelId,
			make: event.make,
			model_name: event.modelName,
			file_type: event.fileType,
			page_location: event.pageLocation,
			page_path: pathOf(event.pageLocation),
			page_title: event.pageTitle,
			file_name: event.fileName,
			link_url: event.linkUrl,
			...location
		};
		for (const key of Object.keys(params)) {
			if (params[key] === undefined) delete params[key];
		}

		const body = {
			client_id: clientId,
			events: [{ name: 'download_started', params }],
			user_location: {
				country_id: location.country,
				region_id: location.region,
				city: location.city,
				continent_id: location.continent
			}
		};

		const url = `${MP_ENDPOINT}?measurement_id=${encodeURIComponent(measurementId)}&api_secret=${encodeURIComponent(apiSecret)}`;
		const send = fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body)
		}).catch(() => {});

		const waitUntil = (platform?.context ?? platform?.ctx)?.waitUntil?.bind(
			platform?.context ?? platform?.ctx
		);
		waitUntil?.(send);
	} catch {
		// Never let analytics affect a download.
	}
}
