// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		interface Platform {
			// GA_API_SECRET is an optional secret (wrangler secret put GA_API_SECRET).
			env: Env & { GA_API_SECRET?: string };
			ctx: ExecutionContext;
			context?: ExecutionContext;
			caches: CacheStorage;
			cf?: IncomingRequestCfProperties;
		}

		// interface Error {}
		// interface Locals {}
		// interface PageData {}
		// interface PageState {}
	}
}

export {};
