<script lang="ts">
	import './layout.css';
	import 'lenis/dist/lenis.css';
	import { onMount } from 'svelte';
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Lenis from 'lenis';
	import favicon from '$lib/assets/favicon.svg';
	import Navbar from '$lib/components/Navbar.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import { Toaster } from '$lib/components/ui/sonner';
	import { config, assetOrigin } from '$lib/config';
	import { getAllCars } from '$lib/data/cars';
	import { track } from '$lib/analytics';

	let { children } = $props();
	let lenis: Lenis | null = null;

	const siteUrl = $derived(config.siteUrl);
	const assetHost = $derived(assetOrigin());
	const modelCount = getAllCars().length;

	// Google Analytics is optional. Only a well-formed measurement id enables it.
	const gaId = $derived(/^G-[A-Z0-9]+$/.test(config.gaMeasurementId) ? config.gaMeasurementId : '');
	const gaInline = $derived(
		`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config',${JSON.stringify(gaId)},{send_page_view:false});`
	);

	const gaTags = $derived(
		gaId
			? `<script async src="https://www.googletagmanager.com/gtag/js?id=${gaId}">${'<'}/script><script>${gaInline}${'<'}/script>`
			: ''
	);

	// JSON-LD string safe to embed in a script tag ('<' is escaped).
	function jsonLd(data: unknown): string {
		return JSON.stringify(data).replace(/</g, '\\u003c');
	}

	// Delegated click tracking for external links (outbound, Discord, GitHub).
	function handleLinkClick(event: MouseEvent) {
		const anchor = (event.target as Element | null)?.closest?.('a[href]');
		if (!anchor) return;
		let url: URL;
		try {
			url = new URL((anchor as HTMLAnchorElement).href, window.location.href);
		} catch {
			return;
		}
		if (!/^https?:$/.test(url.protocol) || url.origin === window.location.origin) return;
		const link_url = url.href;
		if (url.hostname === 'discord.gg' || url.hostname.endsWith('discord.com')) {
			track('discord_join', { link_url });
		} else if (url.hostname === 'github.com') {
			track('github_click', { link_url });
		}
		track('outbound_click', { link_url, link_domain: url.hostname });
	}

	$effect(() => {
		if (page.status >= 400) {
			track('error_page', { status: page.status, page_path: page.url.pathname });
		}
	});

	function scrollToHash(hash: string) {
		if (!hash) return false;
		const el = document.querySelector(hash);
		if (!el) return false;
		// Wait a frame so late-rendering content (grids/images) has layout before we measure.
		requestAnimationFrame(() => {
			if (lenis) {
				lenis.scrollTo(el as HTMLElement, { offset: -96 });
			} else {
				(el as HTMLElement).scrollIntoView({ behavior: 'smooth' });
			}
		});
		return true;
	}

	afterNavigate(({ type, to }) => {
		// Fires once on first load and for every client side navigation.
		track('page_view', {
			page_path: window.location.pathname + window.location.search,
			page_title: document.title,
			page_location: window.location.href
		});

		if (type === 'popstate') return;

		// If the destination has a hash, scroll to that section instead of the top.
		const hash = to?.url.hash;
		if (hash && scrollToHash(hash)) return;

		if (lenis) {
			lenis.scrollTo(0, { immediate: true });
		} else {
			window.scrollTo({ top: 0 });
		}
	});

	onMount(() => {
		lenis = new Lenis({
			autoRaf: true,
			anchors: true,
			allowNestedScroll: true
		});

		// Direct load (e.g. a shared link) with a hash — the target section may render
		// after mount, so retry a few times until it exists.
		if (window.location.hash) {
			let tries = 0;
			const attempt = () => {
				if (scrollToHash(window.location.hash) || tries++ > 20) return;
				setTimeout(attempt, 100);
			};
			attempt();
		}

		return () => {
			lenis!.destroy();
			lenis = null;
		};
	});
</script>

<svelte:head>
	{#if gaId}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html gaTags}
	{/if}
	<link rel="icon" href={favicon} />
	<link rel="preconnect" href={assetHost} crossorigin="anonymous" />
	<link rel="dns-prefetch" href={assetHost} />
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${jsonLd({
		'@context': 'https://schema.org',
		'@type': 'Organization',
		'@id': `${siteUrl}/#organization`,
		name: 'Print Your Vehicle',
		alternateName: 'PYV',
		url: siteUrl,
		logo: {
			'@type': 'ImageObject',
			url: `${siteUrl}/favicon.svg`
		},
		sameAs: [config.socials.github],
		description: `Open-source platform providing free 3D car model meshes for 3D printing. ${modelCount} models from classic muscle cars to modern supercars.`
	})}${'<'}/script>`}
	<!-- eslint-disable-next-line svelte/no-at-html-tags -->
	{@html `<script type="application/ld+json">${jsonLd({
		'@context': 'https://schema.org',
		'@type': 'WebSite',
		'@id': `${siteUrl}/#website`,
		name: 'Print Your Vehicle',
		url: siteUrl,
		publisher: {
			'@id': `${siteUrl}/#organization`
		},
		potentialAction: {
			'@type': 'SearchAction',
			target: `${siteUrl}/models?q={search_term_string}`,
			'query-input': 'required name=search_term_string'
		}
	})}${'<'}/script>`}
</svelte:head>

<svelte:window onclick={handleLinkClick} onauxclick={handleLinkClick} />

<Navbar />
{@render children()}
<Footer />
<Toaster />
