<script lang="ts">
	import { page } from '$app/state';
	import { dev } from '$app/environment';
	import { Download, ExternalLink, Loader2, Heart, ArrowRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import SEO from '$lib/components/SEO.svelte';
	import { getPrintableModel } from '$lib/data/printable-models';
	import { config } from '$lib/config';
	import { toast } from 'svelte-sonner';
	import { track } from '$lib/analytics';

	import jeskoBanner from '$lib/assets/images/ready-to-print/jesko.webp';
	import countachBanner from '$lib/assets/images/ready-to-print/countach.webp';
	import f1Banner from '$lib/assets/images/ready-to-print/f1.webp';
	import aventadorBanner from '$lib/assets/images/ready-to-print/aventador-svg.webp';

	const banners: Record<string, string> = {
		'koenigsegg-jesko': jeskoBanner,
		'lamborghini-countach': countachBanner,
		'f1-car': f1Banner,
		'aventador-svj': aventadorBanner
	};

	let id = $derived(page.params.id as string);
	let modelData = $derived(id ? getPrintableModel(id) : undefined);
	let model = $derived(modelData ? { ...modelData, banner: banners[id] || '' } : undefined);

	let downloading = $state(false);

	// Gallery tab for combo models ('sliced' | 'nonsliced')
	let galleryTab = $state<'sliced' | 'nonsliced'>('sliced');

	let activeGallery = $derived(
		model?.combo
			? galleryTab === 'sliced'
				? model.combo.slicedGallery
				: model.combo.nonSlicedGallery
			: (model?.gallery ?? [])
	);

	function handleDownload() {
		if (downloading) return;
		downloading = true;
		track('ready_to_print_download_click', { model_id: id });

		if (dev && modelData) {
			// Local dev has no R2 binding, so download straight from the asset host.
			window.location.href = modelData.zipUrl;
		} else {
			window.location.href = `/api/download/ready-to-print/${id}`;
		}

		toast.success('Download started', {
			description: 'Check your browser downloads.'
		});

		setTimeout(() => {
			downloading = false;
		}, 3000);
	}
</script>

{#if model}
	<SEO
		title="{model.manufacturer} {model.name} — Ready to Print | PYV"
		description="Download {model.name} as a print-ready file. Pre-processed, watertight mesh optimized for FDM and resin 3D printers. Free and open-source."
		image="/images/og/ready-to-print/{id}.jpg"
		jsonLd={[
			{
				'@context': 'https://schema.org',
				'@type': '3DModel',
				'@id': `${config.siteUrl}/models/ready-to-print/${id}#3dmodel`,
				name: `${model.manufacturer} ${model.name} — Print-Ready 3D Model`,
				description: `Print-ready 3D model of ${model.name}. Watertight STL mesh optimized for FDM and resin 3D printers at ${model.scale} scale.`,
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
				license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
				isAccessibleForFree: true,
				additionalProperty: [
					{ '@type': 'PropertyValue', name: 'printReady', value: 'true' },
					{ '@type': 'PropertyValue', name: 'watertight', value: 'true' },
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
		</section>

		<!-- Banner Image -->
		<section class="mt-10">
			<div class="overflow-hidden">
				<img
					src={model.banner}
					alt={model.name}
					class="max-h-[480px] w-full object-cover object-center"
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

		<!-- Downloads -->
		<section class="mt-20 border-t border-border pt-12">
			<h2 class="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
				Downloads
			</h2>
			<p class="mt-2 text-sm text-muted-foreground">
				{#if model.combo}
					All files are free and open source. A single ZIP archive contains both the pre-sliced
					parts and the whole non-sliced panels.
				{:else}
					All files are free and open source. Single ZIP archive containing all print-ready STL
					files.
				{/if}
			</p>

			<button
				onclick={handleDownload}
				disabled={downloading}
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
				<Button variant="default" class="gap-2">
					{#if downloading}
						<Loader2 class="size-4 animate-spin" />
						Downloading...
					{:else}
						<Download class="size-4" />
						Download ZIP
					{/if}
				</Button>
			</button>
		</section>

		<!-- Gallery -->
		<section class="mt-20 border-t border-border pt-12">
			<h2 class="font-mono text-xs font-semibold tracking-[0.2em] text-muted-foreground uppercase">
				Gallery
			</h2>
			<p class="mt-2 text-sm text-muted-foreground">
				{#if model.combo}
					Section previews for both the pre-sliced and non-sliced sets.
				{:else}
					Sliced parts, print progress, and assembly shots.
				{/if}
			</p>

			{#if model.combo}
				<!-- Tabs -->
				<div class="mt-6 inline-flex rounded-lg border border-border p-1">
					<button
						onclick={() => (galleryTab = 'sliced')}
						class="rounded-md px-4 py-1.5 text-sm font-medium transition-colors {galleryTab ===
						'sliced'
							? 'bg-foreground text-background'
							: 'text-muted-foreground hover:text-foreground'}"
					>
						Pre-sliced
						<span class="ml-1 text-xs opacity-70">{model.combo.slicedGallery.length}</span>
					</button>
					<button
						onclick={() => (galleryTab = 'nonsliced')}
						class="rounded-md px-4 py-1.5 text-sm font-medium transition-colors {galleryTab ===
						'nonsliced'
							? 'bg-foreground text-background'
							: 'text-muted-foreground hover:text-foreground'}"
					>
						Non-sliced
						<span class="ml-1 text-xs opacity-70">{model.combo.nonSlicedGallery.length}</span>
					</button>
				</div>
				<p class="mt-3 text-xs text-muted-foreground">
					{#if galleryTab === 'sliced'}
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
