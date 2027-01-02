<script lang="ts">
	import { ArrowLeft, ArrowRight, Download, ExternalLink } from '@lucide/svelte';
	import SEO from '$lib/components/SEO.svelte';
	import OutcomeTag from '$lib/components/research/OutcomeTag.svelte';
	import { config } from '$lib/config';
	import { formatResearchDate, getResearchNeighbours, researchEntries } from '$lib/data/research';

	let { data } = $props();

	let entry = $derived(data.entry);
	let Article = $derived(data.Article);
	let neighbours = $derived(getResearchNeighbours(entry.id));
	let latest = researchEntries[0];
</script>

<SEO
	title="{entry.title} | PYV Research"
	description={entry.summary}
	type="article"
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: entry.title,
			description: entry.summary,
			datePublished: entry.date,
			author: { '@id': `${config.siteUrl}/#organization` },
			publisher: { '@id': `${config.siteUrl}/#organization` },
			url: `${config.siteUrl}/research/${entry.id}`
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: config.siteUrl },
				{ '@type': 'ListItem', position: 2, name: 'Research', item: `${config.siteUrl}/research` },
				{
					'@type': 'ListItem',
					position: 3,
					name: entry.title,
					item: `${config.siteUrl}/research/${entry.id}`
				}
			]
		}
	]}
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 md:py-16 lg:px-0">
	<a
		href="/research"
		class="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
	>
		<ArrowLeft class="size-3.5" />
		All research
	</a>

	{#if entry.standalone}
		<div class="mt-6 mb-10 max-w-3xl rounded-xl border border-border bg-muted/30 p-5">
			<div class="flex flex-wrap items-center gap-3">
				<OutcomeTag outcome={entry.outcome} label={entry.outcomeLabel} />
				<p class="text-xs text-muted-foreground">{formatResearchDate(entry.date)}</p>
			</div>
			<p class="mt-3 text-sm leading-relaxed text-muted-foreground">
				This page is kept as it was published. Our method has moved on since: we now rebuild cars as
				CAD surfaces. <a
					href="/research/{latest.id}"
					class="font-medium text-foreground underline underline-offset-2"
					>Read the newest result: {latest.title}</a
				>.
			</p>
		</div>
		<Article />
	{:else}
		<header class="mt-6">
			<div class="flex flex-wrap items-center gap-3">
				<p class="text-sm text-muted-foreground">
					{#if entry.experiment}Experiment {entry.experiment},{/if}
					<time datetime={entry.date}>{formatResearchDate(entry.date)}</time>
				</p>
				<OutcomeTag outcome={entry.outcome} label={entry.outcomeLabel} />
			</div>
			<h1 class="mt-4 max-w-4xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
				{entry.title}
			</h1>
			<p class="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">{entry.summary}</p>

			<div class="mt-7 flex flex-wrap gap-3">
				{#if entry.modelId}
					<a
						href="/models/ready-to-print/{entry.modelId}"
						class="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
					>
						<Download class="size-4" />
						Get the files
					</a>
				{/if}
				{#if entry.sourceUrl}
					<a
						href={entry.sourceUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-muted/50"
					>
						Scripts and data on GitHub
						<ExternalLink class="size-3.5" />
					</a>
				{/if}
			</div>
		</header>

		<img
			src={entry.cover}
			alt={entry.coverAlt}
			class="mt-10 w-full rounded-xl border border-border bg-muted/20"
		/>

		{#if entry.stats.length > 0}
			<dl
				class="mt-6 grid grid-cols-2 gap-6 border-b border-border pb-8 {entry.stats.length === 3
					? 'md:grid-cols-3'
					: 'md:grid-cols-4'}"
			>
				{#each entry.stats as stat (stat.label)}
					<div class="flex flex-col-reverse justify-end">
						<dt class="mt-1 text-xs text-muted-foreground">{stat.label}</dt>
						<dd class="text-2xl font-semibold tracking-tight md:text-3xl">{stat.value}</dd>
					</div>
				{/each}
			</dl>
		{/if}

		<article>
			<Article />
		</article>

		<aside class="mt-14 rounded-xl border border-border bg-muted/30 p-5 sm:p-6">
			<h2 class="text-sm font-semibold">What this changed for us</h2>
			<p class="mt-2 max-w-3xl text-lg leading-relaxed">{entry.lesson}</p>
		</aside>
	{/if}

	<nav
		class="mt-14 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
		aria-label="More research"
	>
		{#if neighbours.older}
			<a
				href="/research/{neighbours.older.id}"
				class="group rounded-xl border border-border p-5 transition-colors hover:bg-muted/50"
			>
				<p class="flex items-center gap-1.5 text-xs text-muted-foreground">
					<ArrowLeft class="size-3" /> Before this
				</p>
				<p class="mt-2 text-sm font-medium">{neighbours.older.title}</p>
			</a>
		{/if}
		{#if neighbours.newer}
			<a
				href="/research/{neighbours.newer.id}"
				class="group rounded-xl border border-border p-5 text-right transition-colors hover:bg-muted/50 sm:col-start-2"
			>
				<p class="flex items-center justify-end gap-1.5 text-xs text-muted-foreground">
					After this <ArrowRight class="size-3" />
				</p>
				<p class="mt-2 text-sm font-medium">{neighbours.newer.title}</p>
			</a>
		{/if}
	</nav>
</div>
