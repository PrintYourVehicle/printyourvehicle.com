<script lang="ts">
	import { page } from '$app/state';
	import { config } from '$lib/config';

	interface Props {
		title: string;
		description: string;
		image?: string;
		type?: 'website' | 'article';
		noindex?: boolean;
		jsonLd?: Record<string, unknown>[];
	}

	let {
		title,
		description,
		image = '/images/og/og-default.png',
		type = 'website',
		noindex = false,
		jsonLd = []
	}: Props = $props();

	let siteUrl = $derived(config.siteUrl);
	let canonicalUrl = $derived(`${siteUrl}${page.url.pathname}`);
	let fullImageUrl = $derived(image.startsWith('http') ? image : `${siteUrl}${image}`);
	// Scrapers key off the file extension to decide MIME type.
	let imageType = $derived(
		/\.png(\?|$)/i.test(fullImageUrl)
			? 'image/png'
			: /\.(jpg|jpeg)(\?|$)/i.test(fullImageUrl)
				? 'image/jpeg'
				: /\.webp(\?|$)/i.test(fullImageUrl)
					? 'image/webp'
					: 'image/png'
	);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />
	{#if noindex}<meta name="robots" content="noindex, nofollow" />{/if}

	<!-- Open Graph -->
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:image" content={fullImageUrl} />
	<meta property="og:image:secure_url" content={fullImageUrl} />
	<meta property="og:image:type" content={imageType} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={title} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:type" content={type} />
	<meta property="og:site_name" content="Print Your Vehicle" />
	<meta property="og:locale" content="en_US" />

	<!-- Twitter Card -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={fullImageUrl} />
	<meta name="twitter:image:alt" content={title} />

	<!-- Structured Data -->
	{#each jsonLd as schema}
		<!-- eslint-disable-next-line svelte/no-at-html-tags -->
		{@html `<script type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}${'<'}/script>`}
	{/each}
</svelte:head>
