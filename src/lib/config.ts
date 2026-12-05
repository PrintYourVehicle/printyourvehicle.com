/**
 * Central site configuration. Everything deployment specific lives here and is
 * read from PUBLIC_* environment variables (see .env.example).
 *
 * Values are exposed as getters so they are read at use time, which keeps
 * them correct on the server (runtime env), during prerender, and in the browser.
 */
import { env } from '$env/dynamic/public';

const DEFAULT_SITE_URL = 'https://printyourvehicle.com';
// Public base URL of the R2 bucket (custom domain recommended). Override with
// PUBLIC_ASSET_BASE_URL, for example with the bucket's public development URL until a custom
// domain is connected.
const DEFAULT_ASSET_BASE_URL = 'https://assets.printyourvehicle.com';

function trimTrailingSlashes(value: string): string {
	return value.replace(/\/+$/, '');
}

function readEnv(value: string | undefined, fallback: string): string {
	const trimmed = value?.trim();
	return trimmed ? trimmed : fallback;
}

export const siteName = 'Print Your Vehicle';
export const repoUrl = 'https://github.com/PrintYourVehicle/printyourvehicle.com';

export const socials = {
	github: 'https://github.com/printyourvehicle',
	discord: 'https://discord.gg/65hQXzh43D',
	facebookPage: 'https://www.facebook.com/profile.php?id=61577912655140',
	facebookGroup: 'https://www.facebook.com/groups/1286446896792442',
	twitter: '#',
	instagram: '#',
	get email(): string {
		return readEnv(env.PUBLIC_CONTACT_EMAIL, '');
	}
};

export type SocialKey = keyof typeof socials;

export const config = {
	siteName,
	repoUrl,
	socials,
	/** Site origin without a trailing slash. */
	get siteUrl(): string {
		return trimTrailingSlashes(readEnv(env.PUBLIC_SITE_URL, DEFAULT_SITE_URL));
	},
	/** Asset (R2) base URL without a trailing slash. */
	get assetBaseUrl(): string {
		return trimTrailingSlashes(readEnv(env.PUBLIC_ASSET_BASE_URL, DEFAULT_ASSET_BASE_URL));
	},
	/** Optional contact address. Empty string when unset; hide mailto UI in that case. */
	get contactEmail(): string {
		return socials.email;
	},
	/** Optional Google Analytics measurement id. Empty string when unset. */
	get gaMeasurementId(): string {
		return readEnv(env.PUBLIC_GA_MEASUREMENT_ID, '');
	}
};

/** Builds an absolute URL for an R2 object key, for example `FER_F40_87/FER_F40_87.blend`. */
export function assetUrl(key: string): string {
	return `${config.assetBaseUrl}/${key.replace(/^\/+/, '')}`;
}

/** Origin of the asset host, used for preconnect hints. */
export function assetOrigin(): string {
	try {
		return new URL(config.assetBaseUrl).origin;
	} catch {
		return config.assetBaseUrl;
	}
}
