<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { dev } from '$app/environment';
	import { Download, ExternalLink, Loader2, Heart, ArrowRight, BadgeCheck } from '@lucide/svelte';
	import { Button, buttonVariants } from '$lib/components/ui/button/index.js';
	import SEO from '$lib/components/SEO.svelte';
	import { getPrintableModel } from '$lib/data/printable-models';
	import { formatFileSize } from '$lib/data/cars';
	import { config } from '$lib/config';
	import { toast } from 'svelte-sonner';
	import { track } from '$lib/analytics';

	import jeskoBanner from '$lib/assets/images/ready-to-print/jesko.webp';
	import countachBanner from '$lib/assets/images/ready-to-print/countach.webp';
	import f1Banner from '$lib/assets/images/ready-to-print/f1.webp';
	import aventadorBanner from '$lib/assets/images/ready-to-print/aventador-svg.webp';
	import miuraBanner from '$lib/assets/images/ready-to-print/miura.webp';
	import peelBanner from '$lib/assets/images/ready-to-print/peel-p50.webp';

	const banners: Record<string, string> = {
		'koenigsegg-jesko': jeskoBanner,
		'lamborghini-countach': countachBanner,
		'f1-car': f1Banner,
		'aventador-svj': aventadorBanner,
		'lamborghini-miura-p400': miuraBanner,
		'peel-p50': peelBanner
	};

	let id = $derived(page.params.id as string);
	let modelData = $derived(id ? getPrintableModel(id) : undefined);
	let model = $derived(modelData ? { ...modelData, banner: banners[id] || '' } : undefined);

	// Id of the file being downloaded, 'zip' for the single ZIP of older models.
	let downloading = $state<string | null>(null);

	type GalleryTab = 'overview' | 'sliced' | 'nonsliced';

	// Pipeline models have pictures of the whole car besides the two part sets.
	let galleryTabs = $derived.by((): { id: GalleryTab; label: string; images: string[] }[] => {
		if (!model?.combo) return [];
		return [
			...(model.pipeline
				? [{ id: 'overview' as const, label: 'The car', images: model.gallery }]
				: []),
			{ id: 'sliced', label: 'Pre-sliced', images: model.combo.slicedGallery },
			{ id: 'nonsliced', label: 'Non-sliced', images: model.combo.nonSlicedGallery }
		];
	});
	let selectedTab = $state<GalleryTab | null>(null);
	let activeTab = $derived(galleryTabs.find((tab) => tab.id === selectedTab) ?? galleryTabs[0]);
	let activeGallery = $derived(activeTab?.images ?? model?.gallery ?? []);

	function handleDownload(file?: { id: string; url: string }) {
		if (downloading) return;
		downloading = file?.id ?? 'zip';
		track('ready_to_print_download_click', { model_id: id, file_type: file?.id ?? 'zip' });

		if (dev && modelData) {
			// Local dev has no R2 binding, so download straight from the asset host.
			window.location.href = file?.url ?? modelData.zipUrl;
		} else {
			const query = file ? `?file=${encodeURIComponent(file.id)}` : '';
			window.location.href = `/api/download/ready-to-print/${id}${query}`;
		}

		toast.success('Download started', {
			description: 'Check your browser downloads.'
		});

		setTimeout(() => {
			downloading = null;
		}, 3000);
	}
</script>

{#if model}
	<SEO
		title="{model.manufacturer} {model.name} — Ready to Print | PYV"
		description={model.pipeline
			? `Free full-size ${model.name} files: print parts, CAD, plywood buck and build guide. Made by our own conversion pipeline.`
			: `Download ${model.name} as a print-ready file. Pre-processed, watertight mesh optimized for FDM and resin 3D printers. Free for personal use.`}
		image="/images/og/ready-to-print/{id}.jpg"
		jsonLd={[
			{
				'@context': 'https://schema.org',
				'@type': '3DModel',
				'@id': `${config.siteUrl}/models/ready-to-print/${id}#3dmodel`,
				name: `${model.manufacturer} ${model.name} — Print-Ready 3D Model`,
				description: model.pipeline
					? `Print-ready 3D model of ${model.name} at ${model.scale} scale, with CAD files, buck and build guide.`
					: `Print-ready 3D model of ${model.name}. Watertight STL mesh optimized for FDM and resin 3D printers at ${model.scale} scale.`,
				creator: { '@id': `${config.siteUrl}/#organization` },
				encodingFormat: 'model/stl',
				contentUrl: model.zipUrl,
				image: model.gallery[0] ?? model.combo?.slicedGallery[0],
				url: `${config.siteUrl}/models/ready-to-print/${id}`,
				brand: { '@type': 'Brand', name: model.manufacturer },
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD',
					availability: 'https://schema.org/InStock',
					url: `${config.siteUrl}/models/ready-to-print/${id}`
				},
				license: `${config.siteUrl}/license`,
				isAccessibleForFree: true,
				additionalProperty: [
					{ '@type': 'PropertyValue', name: 'printReady', value: 'true' },
					...(model.pipeline
						? []
						: [{ '@type': 'PropertyValue', name: 'watertight', value: 'true' }]),
					{ '@type': 'PropertyValue', name: 'totalParts', value: String(model.totalParts) },
					{ '@type': 'PropertyValue', name: 'preSliced', value: String(model.preSliced) },
					{ '@type': 'PropertyValue', name: 'fileFormat', value: model.fileFormat }
				]
			},
			{
				'@context': 'https://schema.org',
				'@type': 'BreadcrumbList',
				itemListElement: [
					{ '@type': 'ListItem', position: 1, name: 'Home', item: config.siteUrl },
					{
						'@type': 'ListItem',
						position: 2,
						name: 'Models',
						item: `${config.siteUrl}/models`
					},
					{
						'@type': 'ListItem',
						position: 3,
						name: `${model.name}`,
						item: `${config.siteUrl}/models/ready-to-print/${id}`
					}
				]
			}
		]}
	/>
	<div class="mx-auto px-4 sm:px-6 md:w-9/12 lg:px-0">
		<!-- Header: Manufacturer + Car Name -->
		<section class="pt-10">
			<p class="font-mono text-xs tracking-[0.3em] text-muted-foreground">
				{model.manufacturer} · {model.year}
			</p>
			<h1 class="mt-2 text-5xl font-bold tracking-tight md:text-7xl">
				{model.name}
			</h1>
			<p class="mt-3 font-mono text-sm tracking-wide text-muted-foreground">
				{model.tagline}
			</p>
			{#if model.communityVerified}
				<p class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
					<BadgeCheck class="size-5 text-emerald-600 dark:text-emerald-400" />
					Community verified
				</p>
			{/if}
			{#if model.downloads}
				<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
					<Button href="#downloads" class="gap-2">
						<Download class="size-4" />
						Get the files
					</Button>
					{#if model.pipeline}
						<a
							href="/research/{model.pipeline.researchId}"
							class="text-sm font-medium underline underline-offset-4 transition-colors hover:text-muted-foreground"
						>
							Made by our own conversion pipeline
						</a>
					{/if}
				</div>
			{/if}
		</section>

		<!-- Banner Image -->
		<section class="mt-10">
			<div class="overflow-hidden">
				<img
					src={model.banner}
					alt={model.name}
					class="max-h-[480px] w-full object-cover object-center 2xl:max-h-[600px]"
				/>
			</div>
		</section>

		<!-- Description + Origin (two column below banner) -->
		<section class="mt-12 grid gap-10 lg:grid-cols-[1.6fr_1fr]">
			<div>
				<h2
					class="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase"
				>
					About This Car
				</h2>
				<p class="mt-4 text-base leading-[1.8] text-muted-foreground">
					{model.description}
				</p>
			</div>
			<div>
				<div class="rounded-xl border border-border p-6">
					<p class="font-mono text-xs tracking-widest text-muted-foreground">
						{model.origin}
					</p>
					<div class="mt-4 flex items-center gap-2">
						<span class="text-2xl">{model.countryFlag}</span>
						<span class="text-sm font-medium">{model.country}</span>
					</div>
					<div class="mt-5 h-px bg-border"></div>
					<div class="mt-5 grid grid-cols-2 gap-4 text-sm">
						<div>
							<p class="text-muted-foreground">Format</p>
							<p class="mt-0.5 font-semibold">{model.fileFormat}</p>
						</div>
						<div>
							<p class="text-muted-foreground">Parts</p>
							<p class="mt-0.5 font-semibold">{model.totalParts}</p>
						</div>
						<div>
							<p class="text-muted-foreground">Pre-sliced</p>
							<p class="mt-0.5 font-semibold">{model.preSliced ? 'Yes' : 'No'}</p>
						</div>
						<div>
							<p class="text-muted-foreground">Scale</p>
							<p class="mt-0.5 font-semibold">{model.scale}</p>
						</div>
					</div>
					<div class="mt-5 h-px bg-border"></div>
					<dl class="mt-5 space-y-4 text-sm">
						<div>
							<dt class="text-muted-foreground">Printing material</dt>
							<dd class="mt-0.5 font-semibold">About {model.build.materialKg} kg</dd>
							<dd class="mt-1 text-xs leading-relaxed text-muted-foreground">
								Estimate in PETG with 1.8 mm walls and {model.build.infill}% infill. Supports and
								waste not counted. {model.build.materialNote ?? ''}
							</dd>
						</div>
						<div>
							<dt class="text-muted-foreground">Size when built</dt>
							<dd class="mt-0.5 font-semibold">
								{[model.build.sizeMm.length, model.build.sizeMm.width, model.build.sizeMm.height]
									.map((mm) => mm.toLocaleString('en-US'))
									.join(' × ')} mm
							</dd>
							<dd class="mt-1 text-xs leading-relaxed text-muted-foreground">
								Length × width × height. {model.build.sizeNote}
							</dd>
						</div>
					</dl>
					{#if model.combo}
						<div class="mt-5 h-px bg-border"></div>
						<div class="mt-5">
							<p class="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
								Combo Release
							</p>
							<div class="mt-3 grid grid-cols-2 gap-4 text-sm">
								<div>
									<p class="text-muted-foreground">Pre-sliced parts</p>
									<p class="mt-0.5 font-semibold">{model.combo.preSlicedParts}</p>
								</div>
								<div>
									<p class="text-muted-foreground">Whole panels</p>
									<p class="mt-0.5 font-semibold">{model.combo.nonSlicedParts}</p>
								</div>
							</div>
							<p class="mt-3 text-xs leading-relaxed text-muted-foreground">
								Ships both pre-sliced sections and whole non-sliced panels — print the supplied
								cuts, or plan your own for full control over orientation and bed size.
							</p>
						</div>
					{/if}
					{#if model.attribution}
						<div class="mt-5 h-px bg-border"></div>
						<div class="mt-5">
							<p class="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
								Community Donation
							</p>
							<p class="mt-3 flex items-center gap-2 text-sm">
								<Heart class="size-4 shrink-0 text-rose-500" />
								<span class="text-muted-foreground">
									Donated by
									<a
										href={model.attribution.url}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex items-center gap-1 font-semibold text-foreground underline underline-offset-2 transition-colors hover:text-rose-500"
									>
										{model.attribution.name}
										<ExternalLink class="size-3" />
									</a>
								</span>
							</p>
							<a
								href="/help-us/models-and-3d-scans"
								class="group mt-3 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
							>
								You can help us too — view how
								<ArrowRight class="size-3 transition-transform group-hover:translate-x-0.5" />
							</a>
						</div>
					{/if}
				</div>
			</div>
		</section>

		<!-- Made by our conversion pipeline -->
		{#if model.pipeline}
			<section class="mt-16 rounded-2xl bg-foreground p-6 text-background sm:p-10">
				<div class="grid gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-14">
					<div>
						<h2 class="text-2xl font-semibold tracking-tight text-balance md:text-3xl">
							A product of our <span class="whitespace-nowrap">state-of-the-art</span> conversion pipeline
						</h2>
						<p class="mt-4 leading-[1.8] text-background/75">{model.pipeline.text}</p>
						<a
							href="/research/{model.pipeline.researchId}"
							class="group mt-6 inline-flex items-center gap-1.5 text-sm font-medium underline underline-offset-4"
						>
							See how we made it, with all measurements
							<ArrowRight class="size-3.5 transition-transform group-hover:translate-x-0.5" />
						</a>
					</div>
					<dl class="grid grid-cols-2 content-center gap-x-6 gap-y-8">
						{#each model.pipeline.facts as fact (fact.label)}
							<div class="flex flex-col-reverse justify-end">
								<dt class="mt-1 text-xs text-background/60">{fact.label}</dt>
								<dd class="text-3xl font-semibold tracking-tight">{fact.value}</dd>
							</div>
						{/each}
					</dl>
				</div>
			</section>
		{/if}

		<!-- Downloads -->
		<section id="downloads" class="mt-20 scroll-mt-24 border-t border-border pt-12">
			<h2 class="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
				Downloads
			</h2>
			<p class="mt-2 text-sm text-muted-foreground">
				Free for personal use.
				{#if model.downloads}
					Take everything, or only what you need.
				{:else if model.combo}
					A single ZIP archive contains both the pre-sliced parts and the whole non-sliced panels.
				{:else}
					A single ZIP archive contains all print-ready STL files.
				{/if}
				{model.note ?? ''}
			</p>

			{#if model.downloads}
				<ul class="mt-6 divide-y divide-border rounded-xl border border-border">
					{#each model.downloads as file, i (file.id)}
						<li class="flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
							<div>
								<h3 class="text-base font-semibold">{file.title}</h3>
								<p class="mt-1 max-w-2xl text-sm leading-relaxed text-muted-foreground">
									{file.description}
								</p>
							</div>
							<Button
								variant={i === 0 ? 'default' : 'outline'}
								class="shrink-0 cursor-pointer gap-2 self-start sm:self-center"
								disabled={downloading !== null}
								aria-label="Download {file.title}, {formatFileSize(file.bytes)}"
								onclick={() => handleDownload(file)}
							>
								{#if downloading === file.id}
									<Loader2 class="size-4 animate-spin" />
								{:else}
									<Download class="size-4" />
								{/if}
								{file.url.endsWith('.pdf') ? 'PDF' : 'ZIP'}, {formatFileSize(file.bytes)}
							</Button>
						</li>
					{/each}
				</ul>
				<div
					class="mt-4 flex flex-col gap-4 rounded-xl bg-muted/50 p-6 sm:flex-row sm:items-center sm:justify-between"
				>
					<p class="max-w-2xl text-sm leading-relaxed text-muted-foreground">
						<strong class="font-semibold text-foreground">Building one?</strong> Come ask questions, report
						parts that don't fit and show your progress on our Discord.
					</p>
					<a
						href={config.socials.discord}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-lg bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 sm:self-center"
					>
						Join the Discord
					</a>
				</div>
			{:else}
				<button
					onclick={() => handleDownload()}
					disabled={downloading !== null}
					class="mt-6 flex w-full cursor-pointer items-center justify-between rounded-xl border border-border p-6 transition-colors hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-60"
				>
					<div class="text-left">
						<p class="text-base font-semibold">{model.name} - Complete Print Files</p>
						<p class="mt-1 text-xs text-muted-foreground">
							{#if model.combo}
								ZIP archive · {model.combo.preSlicedParts} pre-sliced + {model.combo.nonSlicedParts} whole
								panels
							{:else}
								ZIP archive · All parts included
							{/if}
						</p>
					</div>
					<span class={buttonVariants({ class: 'gap-2' })}>
						{#if downloading}
							<Loader2 class="size-4 animate-spin" />
							Downloading...
						{:else}
							<Download class="size-4" />
							Download ZIP
						{/if}
					</span>
				</button>
			{/if}
			<p class="mt-4 max-w-3xl text-xs leading-relaxed text-muted-foreground">
				Always free for individuals and builders. Other sites, directories and businesses need our
				permission or a partnership first, see the <a
					href={resolve('/license')}
					class="underline hover:text-foreground">license</a
				>. Car names, badges and designs belong to their owners, and we are not affiliated with
				them.
			</p>
		</section>

		<!-- Gallery -->
		<section class="mt-20 border-t border-border pt-12">
			<h2 class="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
				Gallery
			</h2>
			<p class="mt-2 text-sm text-muted-foreground">
				{#if model.combo}
					{#if model.pipeline}
						The whole car, and previews of every pre-sliced and whole part.
					{:else}
						Section previews for both the pre-sliced and non-sliced sets.
					{/if}
				{:else}
					Sliced parts, print progress, and assembly shots.
				{/if}
			</p>

			{#if model.combo}
				<!-- Tabs -->
				<div class="mt-6 inline-flex flex-wrap rounded-lg border border-border p-1">
					{#each galleryTabs as tab (tab.id)}
						<button
							onclick={() => (selectedTab = tab.id)}
							aria-pressed={activeTab?.id === tab.id}
							class="rounded-md px-4 py-1.5 text-sm font-medium transition-colors {activeTab?.id ===
							tab.id
								? 'bg-foreground text-background'
								: 'text-muted-foreground hover:text-foreground'}"
						>
							{tab.label}
							<span class="ml-1 text-xs opacity-70">{tab.images.length}</span>
						</button>
					{/each}
				</div>
				<p class="mt-3 text-xs text-muted-foreground">
					{#if activeTab?.id === 'overview'}
						Renders of the finished model.
					{:else if model.pipeline && activeTab?.id === 'sliced'}
						Each colour is one piece to print.
					{:else if model.pipeline}
						The same parts in one piece, for when you want to plan your own cuts.
					{:else if activeTab?.id === 'sliced'}
						Transparent previews of every pre-sliced section, grouped by vehicle area.
					{:else}
						Four-view previews of the whole non-sliced panels — ideal for planning custom cuts.
					{/if}
				</p>
			{/if}

			<div class="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
				{#each activeGallery as image, i (image)}
					<div class="overflow-hidden rounded-lg border border-border bg-muted/30">
						<img
							src={image}
							alt="{model.name} gallery {i + 1}"
							loading="lazy"
							class="aspect-[4/3] w-full object-contain"
						/>
					</div>
				{/each}
			</div>

			{#if activeGallery.length === 0}
				<div
					class="mt-6 flex aspect-[21/9] items-center justify-center rounded-lg border border-dashed border-border bg-muted/30"
				>
					<p class="text-sm text-muted-foreground">Gallery images coming soon</p>
				</div>
			{/if}
		</section>

		<!-- Spacer -->
		<div class="h-20"></div>
	</div>
{:else}
	<SEO
		title="Model Not Found | Print Your Vehicle"
		description="The model you're looking for doesn't exist."
		noindex={true}
	/>
	<div class="mx-auto px-4 py-24 text-center sm:px-6 md:w-9/12 lg:px-0">
		<h1 class="text-2xl font-bold">Model not found</h1>
		<p class="mt-2 text-muted-foreground">The model you're looking for doesn't exist.</p>
		<a href="/models" class="mt-6 inline-block text-sm font-medium underline">Back to Models</a>
	</div>
{/if}
