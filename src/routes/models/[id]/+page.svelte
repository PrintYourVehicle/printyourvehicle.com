<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { dev } from '$app/environment';
	import { ArrowLeft, Download, Share2, Loader2 } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import { getCarById, getRelatedCars, formatFileSize, getAllCars } from '$lib/data/cars';
	import { socials } from '$lib/socials';
	import { config } from '$lib/config';
	import SEO from '$lib/components/SEO.svelte';
	import { toast } from 'svelte-sonner';
	import { track } from '$lib/analytics';

	let id = $derived(page.params.id as string);
	let car = $derived(getCarById(id));

	let downloadingFile = $state<string | null>(null);

	// Research-use notice gating. Clicking a download row stages the file and opens
	// the notice dialog; the actual download only starts once the user confirms.
	let noticeOpen = $state(false);
	let pendingDownload = $state<{ href: string; directUrl: string; fileKey: string } | null>(null);

	function requestMeshDownload(href: string, directUrl: string, fileKey: string) {
		if (downloadingFile) return;
		pendingDownload = { href, directUrl, fileKey };
		track('model_download_click', {
			mesh_id: id,
			make: car?.make ?? '',
			file_type: fileKey
		});
		noticeOpen = true;
	}

	function confirmMeshDownload() {
		if (!pendingDownload) return;
		const { href, directUrl, fileKey } = pendingDownload;
		noticeOpen = false;
		track('research_notice_confirm', { mesh_id: id, file_type: fileKey });
		startMeshDownload(href, directUrl, fileKey);
		pendingDownload = null;
	}

	function startMeshDownload(href: string, directUrl: string, fileKey: string) {
		if (downloadingFile) return;
		downloadingFile = fileKey;

		if (dev) {
			window.location.href = directUrl;
		} else {
			window.location.href = href;
		}

		toast.success('Download started', {
			description: 'Check your browser downloads.'
		});

		setTimeout(() => {
			downloadingFile = null;
		}, 3000);
	}

	// Copy a shareable deep link that jumps straight to the model explorer section.
	async function handleShare() {
		const url = `${window.location.origin}/models/${id}#explore`;
		const shareData = {
			title: car
				? `${car.make} ${car.model} (${car.year}) — Print Your Vehicle`
				: 'Print Your Vehicle',
			url
		};

		try {
			if (navigator.share) {
				await navigator.share(shareData);
				return;
			}
		} catch {
			// User dismissed the native share sheet — fall through to clipboard copy.
		}

		try {
			await navigator.clipboard.writeText(url);
			toast.success('Link copied', { description: 'Shareable link copied to your clipboard.' });
		} catch {
			toast.error('Could not copy link', { description: url });
		}
	}

	// Gallery images as flat array for thumbnail iteration
	let galleryImages = $derived(
		car
			? [
					{ src: car.gallery.body_front, label: 'Body Front' },
					{ src: car.gallery.body_rear, label: 'Body Rear' },
					{ src: car.gallery.front, label: 'Front' },
					{ src: car.gallery.rear, label: 'Rear' },
					{ src: car.gallery.interior_front, label: 'Interior Front' },
					{ src: car.gallery.interior_rear, label: 'Interior Rear' }
				]
			: []
	);

	let selectedImage = $state(0);

	// Reset gallery selection when navigating to a different car
	$effect(() => {
		void id;
		selectedImage = 0;
	});

	// Downloads with sizes
	let downloads = $derived(
		car
			? [
					{
						label: 'Full Car',
						href: `/api/download/mesh/${car.id}?file=full_model`,
						directUrl: car.files.full_model,
						size: formatFileSize(car.sizes[`${car.id}.blend`] ?? 0)
					},
					{
						label: 'Outer Body Shell',
						href: `/api/download/mesh/${car.id}?file=body_model`,
						directUrl: car.files.body_model,
						size: formatFileSize(car.sizes[`${car.id}_body.blend`] ?? 0)
					},
					{
						label: 'Interior Only',
						href: `/api/download/mesh/${car.id}?file=interior_model`,
						directUrl: car.files.interior_model,
						size: formatFileSize(car.sizes[`${car.id}_interior.blend`] ?? 0)
					}
				]
			: []
	);

	// Related models from the same manufacturer
	let relatedModels = $derived(car ? getRelatedCars(car.make, car.id).slice(0, 5) : []);

	// Explore: 5 random-ish cars (seeded by id to stay stable across renders)
	let exploreModels = $derived.by(() => {
		if (!car) return [];
		const all = getAllCars().filter((c) => c.id !== car!.id);
		// Simple deterministic shuffle based on id hash
		const hash = id.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
		const start = hash % Math.max(1, all.length - 5);
		return all.slice(start, start + 5);
	});
</script>

{#if !car}
	<SEO
		title="Model Not Found | Print Your Vehicle"
		description="The model you're looking for doesn't exist."
		noindex={true}
	/>
	<div class="mx-auto flex min-h-[60vh] flex-col items-center justify-center px-4">
		<h1 class="text-2xl font-bold">Model Not Found</h1>
		<p class="mt-2 text-sm text-muted-foreground">
			The model you're looking for doesn't exist or has been removed.
		</p>
		<a href="/models" class="mt-6">
			<Button variant="outline" class="gap-2">
				<ArrowLeft class="size-4" />
				Back to Models
			</Button>
		</a>
	</div>
{:else}
	<SEO
		title="{car.make} {car.model} ({car.year}) — Free 3D Mesh | PYV"
		description="Download free {car.make} {car.model} {car.year} 3D model mesh for 3D printing. Part of our free 623-car library."
		image={car.gallery.body_front}
		jsonLd={[
			{
				'@context': 'https://schema.org',
				'@type': '3DModel',
				'@id': `${config.siteUrl}/models/${car.id}#3dmodel`,
				name: `${car.make} ${car.model} (${car.year}) 3D Model`,
				description: `Free 3D mesh of ${car.make} ${car.model} ${car.year} for 3D printing.`,
				creator: { '@id': `${config.siteUrl}/#organization` },
				encodingFormat: 'application/x-blender',
				contentUrl: car.files.full_model,
				thumbnailUrl: car.gallery.body_front,
				image: car.gallery.body_front,
				url: `${config.siteUrl}/models/${car.id}`,
				brand: { '@type': 'Brand', name: car.make },
				offers: {
					'@type': 'Offer',
					price: '0',
					priceCurrency: 'USD',
					availability: 'https://schema.org/InStock',
					url: `${config.siteUrl}/models/${car.id}`
				},
				license: `${config.siteUrl}/license`,
				isAccessibleForFree: true,
				keywords: [
					'3D printing',
					'car model',
					car.make,
					car.model,
					'free 3D mesh',
					'scale model',
					`${car.year} ${car.make}`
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
						name: `${car.make} ${car.model}`,
						item: `${config.siteUrl}/models/${car.id}`
					}
				]
			}
		]}
	/>
	<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 lg:px-0">
		<!-- Back -->
		<a
			href="/models"
			class="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
		>
			<ArrowLeft class="size-4 transition-transform group-hover:-translate-x-1" />
			Back
		</a>

		<!-- Hero: Gallery + Info -->
		<div id="explore" class="mt-8 grid scroll-mt-24 gap-8 lg:grid-cols-[1.4fr_1fr]">
			<!-- Gallery -->
			<div>
				{#key id}
					<!-- Main image -->
					<div class="relative overflow-hidden rounded-xl border border-border bg-muted">
						<div class="absolute inset-0 flex items-center justify-center">
							<div class="size-8 animate-pulse rounded-full bg-muted-foreground/10"></div>
						</div>
						<img
							src={galleryImages[selectedImage]?.src}
							alt="{car.model} — {galleryImages[selectedImage]?.label}"
							class="relative aspect-[4/3] w-full object-cover"
						/>
					</div>
					<!-- Thumbnails -->
					<div class="mt-3 flex gap-2">
						{#each galleryImages as thumb, i}
							<button
								onclick={() => (selectedImage = i)}
								class="relative flex-1 overflow-hidden rounded-lg border transition-all {selectedImage ===
								i
									? 'border-foreground'
									: 'border-border hover:border-foreground/40'}"
							>
								<img
									src={thumb.src}
									alt="{car.model} {thumb.label}"
									class="aspect-square w-full object-cover"
								/>
							</button>
						{/each}
					</div>
				{/key}
			</div>

			<!-- Info -->
			<div class="flex flex-col justify-start">
				<h1 class="text-2xl font-bold tracking-tight md:text-3xl">{car.model}</h1>
				<ul class="mt-4 space-y-2 text-sm text-muted-foreground">
					<li>
						<span class="font-medium text-foreground">Manufacturer:</span>
						{car.make}
					</li>
					<li>
						<span class="font-medium text-foreground">Year:</span>
						{car.year}
					</li>
				</ul>
				<p class="mt-4 text-sm leading-relaxed text-muted-foreground">
					A detailed car mesh with body and interior. It can be converted to a printable format
					using manual cleanup or sub-d methods. Check out our <a
						href="/research"
						class="underline hover:text-foreground">research</a
					> for progress on automating this pipeline.
				</p>

				<div class="mt-8 flex gap-3">
					<a href="#downloads">
						<Button class="gap-2">
							<Download class="size-4" />
							Download
						</Button>
					</a>
					<Button variant="outline" class="gap-2" onclick={handleShare}>
						<Share2 class="size-4" />
						Share
					</Button>
				</div>
			</div>
		</div>

		<!-- Download Models -->
		<section id="downloads" class="mt-16 border-t border-border pt-10">
			<h2 class="text-lg font-semibold">Download Models</h2>
			<div class="mt-4 divide-y divide-border rounded-lg border border-border">
				{#each downloads as file}
					<button
						onclick={() => requestMeshDownload(file.href, file.directUrl, file.label)}
						disabled={downloadingFile !== null}
						class="flex w-full cursor-pointer items-center justify-between px-5 py-4 text-left transition-colors hover:bg-muted/50 disabled:cursor-not-allowed disabled:opacity-60"
					>
						<span class="text-sm font-medium">{file.label}</span>
						<div class="flex items-center gap-3">
							<span class="text-xs text-muted-foreground">{file.size}</span>
							<span
								class="flex size-8 items-center justify-center rounded-md bg-foreground text-background transition-opacity hover:opacity-80"
							>
								{#if downloadingFile === file.label}
									<Loader2 class="size-4 animate-spin" />
								{:else}
									<Download class="size-4" />
								{/if}
							</span>
						</div>
					</button>
				{/each}
			</div>
		</section>

		<!-- More from same manufacturer -->
		{#if relatedModels.length > 0}
			<section class="mt-16">
				<h2 class="text-lg font-semibold">More from {car.make}</h2>
				<div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
					{#each relatedModels as m}
						<a href="/models/{m.id}" class="group">
							<div
								class="overflow-hidden rounded-lg border border-border transition-all group-hover:border-foreground/30"
							>
								<img
									src={m.gallery.body_front}
									alt={m.model}
									class="aspect-square w-full object-cover transition-transform duration-200 group-hover:scale-105"
								/>
							</div>
							<p class="mt-2 text-xs text-muted-foreground">{m.model}</p>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<!-- Explore -->
		{#if exploreModels.length > 0}
			<section class="mt-16">
				<h2 class="text-lg font-semibold">Explore</h2>
				<div class="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
					{#each exploreModels as m}
						<a href="/models/{m.id}" class="group">
							<div
								class="overflow-hidden rounded-lg border border-border transition-all group-hover:border-foreground/30"
							>
								<img
									src={m.gallery.body_front}
									alt={m.model}
									class="aspect-square w-full object-cover transition-transform duration-200 group-hover:scale-105"
								/>
							</div>
							<p class="mt-2 text-xs text-muted-foreground">{m.model}</p>
						</a>
					{/each}
				</div>
			</section>
		{/if}

		<!-- Help Us Grow -->
		<section class="mt-16 pb-12">
			<h2 class="text-lg font-semibold">Help Us Grow This Community</h2>
			<div class="mt-6 rounded-xl border border-border p-8 text-center">
				<p class="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground">
					Do you like what we're doing? Join our community, and know how you can help — we believe
					every enthusiast can help us in some way.
				</p>
				<div class="mt-6">
					<a href={socials.github} target="_blank" rel="noopener noreferrer">
						<Button variant="outline">Join the Community</Button>
					</a>
				</div>
			</div>
		</section>
	</div>

	<!-- License notice -->
	<Dialog.Root bind:open={noticeOpen}>
		<Dialog.Content class="sm:max-w-lg">
			<Dialog.Header>
				<Dialog.Title>Free for personal use</Dialog.Title>
				<Dialog.Description class="pt-2 leading-relaxed">
					You can download, print, build and modify these files for yourself, always free. Other
					sites and businesses need our permission first, see the
					<a href={resolve('/license')} class="underline hover:text-foreground">license</a>. Print
					Your Vehicle does not claim ownership of vehicle designs, trademarks or other third-party
					material in these files.
				</Dialog.Description>
			</Dialog.Header>
			<div class="space-y-3 text-sm leading-relaxed text-muted-foreground">
				<p>
					By downloading, you are responsible for ensuring that your use of the file complies with
					applicable copyright, trademark, licensing, and other laws in your jurisdiction.
				</p>
				<p>
					If you are a copyright or IP owner and believe any material available here infringes your
					rights, please contact
					{#if config.contactEmail}
						<a
							href="mailto:{config.contactEmail}"
							class="underline transition-colors hover:text-foreground">{config.contactEmail}</a
						>
					{:else}
						us through the
						<a
							href="{config.repoUrl}/issues"
							target="_blank"
							rel="noopener noreferrer"
							class="underline transition-colors hover:text-foreground">GitHub issue tracker</a
						>
					{/if}
					with the relevant URL and details, and we will review the request.
				</p>
			</div>
			<Dialog.Footer>
				<Button class="w-full gap-2 sm:w-auto" onclick={confirmMeshDownload}>
					<Download class="size-4" />
					I Understand — Continue to Download
				</Button>
			</Dialog.Footer>
		</Dialog.Content>
	</Dialog.Root>
{/if}
