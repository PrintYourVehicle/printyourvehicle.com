/**
 * Simple IP-based rate limiter using in-memory Map with TTL.
 *
 * Limitation: on Cloudflare Workers every isolate has its own memory and isolates
 * are created and recycled freely, so counts are not shared and reset often. This is
 * a best-effort guard, not a security control. For real protection add a Cloudflare
 * WAF rate limiting rule on /api/download/* (see docs/).
 *
 * Config: 30 downloads per IP per 20 minutes.
 */

const WINDOW_MS = 20 * 60 * 1000; // 20 minutes
const MAX_REQUESTS = 30;

interface RateLimitEntry {
	count: number;
	resetAt: number;
}

const store = new Map<string, RateLimitEntry>();

/**
 * Check if a request from this IP is allowed.
 * Returns { allowed: true } or { allowed: false, retryAfterSeconds }.
 */
export function checkRateLimit(
	ip: string
): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
	const now = Date.now();

	// Clean expired entries occasionally (every 100th call)
	if (Math.random() < 0.01) {
		for (const [key, entry] of store) {
			if (now > entry.resetAt) store.delete(key);
		}
	}

	const entry = store.get(ip);

	if (!entry || now > entry.resetAt) {
		// New window
		store.set(ip, { count: 1, resetAt: now + WINDOW_MS });
		return { allowed: true };
	}

	if (entry.count < MAX_REQUESTS) {
		entry.count++;
		return { allowed: true };
	}

	// Rate limited
	const retryAfterSeconds = Math.ceil((entry.resetAt - now) / 1000);
	return { allowed: false, retryAfterSeconds };
}

/**
 * Client IP for rate limiting. Only cf-connecting-ip is trusted, because
 * x-forwarded-for can be set by any client. Falls back to a shared 'unknown' bucket.
 */
export function getClientIp(request: Request): string {
	return request.headers.get('cf-connecting-ip') || 'unknown';
}

/** Standard 429 JSON response for a rate limited request. */
export function rateLimitedResponse(retryAfterSeconds: number): Response {
	return new Response(
		JSON.stringify({
			error: 'Rate limited. Try again later.',
			retryAfterSeconds
		}),
		{
			status: 429,
			headers: {
				'Content-Type': 'application/json',
				'Retry-After': String(retryAfterSeconds)
			}
		}
	);
}
