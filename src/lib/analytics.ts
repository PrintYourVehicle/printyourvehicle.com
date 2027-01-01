/**
 * Thin, typed wrapper around Google Analytics 4 (gtag). Every call is a no-op during SSR
 * and when GA is not configured (no PUBLIC_GA_MEASUREMENT_ID, so no gtag on the page).
 * See docs/analytics.md for the event reference.
 */

export type AnalyticsEvents = {
	page_view: { page_path: string; page_title: string; page_location: string };
	model_download_click: { mesh_id: string; make: string; file_type: string };
	ready_to_print_download_click: { model_id: string; file_type: string };
	research_notice_confirm: { mesh_id: string; file_type: string };
	outbound_click: { link_url: string; link_domain: string };
	discord_join: { link_url: string };
	github_click: { link_url: string };
	search: { search_term: string; results: number };
	filter_use: { filter: 'brand' | 'type'; selected: number };
	error_page: { status: number; page_path: string };
};

type Gtag = (command: 'event', name: string, params?: Record<string, unknown>) => void;

export function track<K extends keyof AnalyticsEvents>(event: K, params: AnalyticsEvents[K]): void {
	if (typeof window === 'undefined') return;
	const gtag = (window as unknown as { gtag?: Gtag }).gtag;
	if (typeof gtag !== 'function') return;
	try {
		gtag('event', event, params);
	} catch {
		// Analytics must never break the page.
	}
}
