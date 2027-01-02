<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import {
		Search,
		Loader2,
		Printer,
		Box,
		ChevronDown,
		Link2,
		SlidersHorizontal
	} from '@lucide/svelte';
	import { getAllCars, getFeaturedCars, type CarData } from '$lib/data/cars';
	import { config } from '$lib/config';
	import { getCarCategory, getAllCategories } from '$lib/data/carCategories';
	import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import { toast } from 'svelte-sonner';
	import pyvLogo from '$lib/assets/PYV-BLACK.png';
	import { getAllPrintableModels } from '$lib/data/printable-models';
	import peelImg from '$lib/assets/images/models/peel-p50.webp';
	import miuraImg from '$lib/assets/images/models/miura.webp';
	import jeskoImg from '$lib/assets/images/models/jesko.webp';
	import countachImg from '$lib/assets/images/models/countach.webp';
	import f1Img from '$lib/assets/images/models/f1.webp';
	import aventadorImg from '$lib/assets/images/models/aventador.webp';
	import jeskoSfx from '$lib/assets/sfx/jesko_startup.mp3';
	import countachSfx from '$lib/assets/sfx/countach_startup.mp3';
	import f1Sfx from '$lib/assets/sfx/f1-flyby.mp3';
	import aventadorSfx from '$lib/assets/sfx/aventador_startup.mp3';
	import { track } from '$lib/analytics';

	// Ready-to-print models
	const printableModels: {
		id: string;
		name: string;
		category: string;
		image: string;
		sfx?: string;
		/** Rebuilt by our own conversion pipeline. */
		pipeline?: boolean;
	}[] = [
		{
			id: 'peel-p50',
			name: 'Peel P50',
			category: 'Microcar',
			image: peelImg,
			pipeline: true
		},
		{
			id: 'lamborghini-miura-p400',
			name: 'Lamborghini Miura P400',
			category: 'Classic supercar',
			image: miuraImg,
			pipeline: true
		},
		{
			id: 'koenigsegg-jesko',
			name: 'Koenigsegg Jesko',
			category: 'Hypercar',
			image: jeskoImg,
			sfx: jeskoSfx
		},
		{
			id: 'f1-car',
			name: 'F1 Car',
			category: 'Formula 1',
			image: f1Img,
			sfx: f1Sfx
		},
		{
			id: 'lamborghini-countach',
			name: 'Lamborghini Countach',
			category: 'Supercar',
			image: countachImg,
			sfx: countachSfx
		},
		{
			id: 'aventador-svj',
			name: 'Lamborghini Aventador SVJ',
			category: 'Supercar',
			image: aventadorImg,
			sfx: aventadorSfx
		}
	];

	function handlePrintableClick(e: MouseEvent, model: (typeof printableModels)[0]) {
		if (model.sfx) {
			e.preventDefault();
			const audio = new Audio(model.sfx);
			audio.volume = 0.4;
			audio.play();
			setTimeout(() => goto(`/models/ready-to-print/${model.id}`), 800);
		}
	}

	// Copy a shareable deep link to a section, and update the URL hash without scrolling jank.
	async function copySectionLink(sectionId: string) {
		const url = `${window.location.origin}/models#${sectionId}`;
		history.replaceState(history.state, '', `#${sectionId}`);
		try {
			await navigator.clipboard.writeText(url);
			toast.success('Link copied', {
				description: 'Shareable section link copied to your clipboard.'
			});
		} catch {
			toast.error('Could not copy link', { description: url });
		}
	}

	// Mesh library - real data
	const allCars: CarData[] = getAllCars();

	// Extract unique makes for the brand filter, sorted alphabetically
	const hiddenBrands = new Set([
		'343 Industries',
		'AC',
		'Can-Am',
		'Funco',
		'Jimco',
		'Meyers Manx',
		'Null Car',
		'Peel',
		'Penhall',
		'Sierra Cars'
	]);
	const allMakes = [...new Set(allCars.map((car) => car.make))]
		.filter((m) => !hiddenBrands.has(m))
		.sort();

	// All vehicle categories for the Type filter, in taxonomy order
	const allTypes = getAllCategories();

	let searchQuery = $state('');
	let selectedMakes = $state<Set<string>>(new Set());
	let selectedTypes = $state<Set<string>>(new Set());
	let typeDialogOpen = $state(false);
	let visibleCount = $state(24);
	let loading = $state(false);
	let sentinel: HTMLDivElement;
	let loadedImages: Record<string, boolean> = $state({});

	let filteredModels = $derived(
		allCars.filter((car) => {
			// Brand filter (multi-select)
			if (selectedMakes.size > 0 && !selectedMakes.has(car.make)) return false;
			// Type/category filter (multi-select)
			if (selectedTypes.size > 0 && !selectedTypes.has(getCarCategory(car))) return false;
			// Search
			if (searchQuery === '') return true;
			const terms = searchQuery.toLowerCase().split(/\s+/).filter(Boolean);
			const searchable = `${car.make} ${car.model} ${car.year}`.toLowerCase();
			return terms.every((term) => searchable.includes(term));
		})
	);

	let visibleModels = $derived(filteredModels.slice(0, visibleCount));
	let hasMore = $derived(visibleCount < filteredModels.length);

	// Debounced search/filter usage tracking (skips the initial empty state).
	let trackedQuery = '';
	$effect(() => {
		const query = searchQuery.trim();
		const results = filteredModels.length;
		if (!query || query === trackedQuery) return;
		const timer = setTimeout(() => {
			trackedQuery = query;
			track('search', { search_term: query.slice(0, 100), results });
		}, 1000);
		return () => clearTimeout(timer);
	});
	$effect(() => {
		const brands = selectedMakes.size;
		const types = selectedTypes.size;
		const timer = setTimeout(() => {
			if (brands > 0) track('filter_use', { filter: 'brand', selected: brands });
			if (types > 0) track('filter_use', { filter: 'type', selected: types });
		}, 1000);
		return () => clearTimeout(timer);
	});

	onMount(() => {
		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting && hasMore) {
					loading = true;
					setTimeout(() => {
						visibleCount += 24;
						loading = false;
					}, 300);
				}
			},
			{ rootMargin: '200px' }
		);
		observer.observe(sentinel);
		return () => observer.disconnect();
	});
</script>

<SEO
	title="3D Car Model Library — 623+ Free Meshes | PYV"
	description={`Browse ${allCars.length} car meshes and ${getAllPrintableModels().length} ready-to-print models. Free downloads for Ford Mustang, Lamborghini, Ferrari, Porsche and more.`}
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'CollectionPage',
			name: 'Print Your Vehicle 3D Car Model Library',
			url: `${config.siteUrl}/models`,
			mainEntity: {
				'@type': 'ItemList',
				numberOfItems: getFeaturedCars().length,
				itemListElement: getFeaturedCars().map((car, i) => ({
					'@type': 'ListItem',
					position: i + 1,
					name: `${car.make} ${car.model} (${car.year})`,
					url: `${config.siteUrl}/models/${car.id}`
				}))
			}
		},
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: [
				{
					'@type': 'Question',
					name: 'Can I 3D print these car models?',
					acceptedAnswer: {
						'@type': 'Answer',
						text: 'Yes. The Ready to Print collection contains files prepared for printing, most of them already cut to fit a printer bed. The mesh library models are detailed car meshes that you convert before printing.'
					}
				},
				{
					'@type': 'Question',
					name: 'What format are the 3D car files in?',
					acceptedAnswer: {
						'@type': 'Answer',
						text: 'All mesh library models are in Blender format (.blend) with three variants: full car, outer body shell, and interior only. Ready-to-print models are provided as ZIP archives with STL files.'
					}
				},
				{
					'@type': 'Question',
					name: 'Are these models free?',
					acceptedAnswer: {
						'@type': 'Answer',
						text: 'Yes. All 623 models are free for individuals to download and use for personal projects. No account or signup required. Other sites and businesses need permission first.'
					}
				}
			]
		}
	]}
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 lg:px-0">
	<!-- Page Header -->
	<div class="mb-16">
		<h1 class="text-4xl font-bold tracking-tight md:text-5xl">Models</h1>
		<p class="mt-3 max-w-2xl text-lg text-muted-foreground">
			From print-ready builds to raw mesh files — everything you need to bring scale models to life.
		</p>
	</div>

	<!-- Section 1: Ready to Print -->
	<section id="ready-to-print" class="mb-24 scroll-mt-24">
		<div class="flex items-center gap-3">
			<div class="flex size-9 items-center justify-center rounded-md bg-foreground">
				<Printer class="size-4 text-background" />
			</div>
			<div>
				<button
					type="button"
					onclick={() => copySectionLink('ready-to-print')}
					class="group inline-flex items-center gap-2 text-left"
					title="Copy link to this section"
				>
					<h2 class="text-2xl font-semibold tracking-tight">Ready to Print</h2>
					<Link2
						class="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
					/>
				</button>
				<p class="text-sm text-muted-foreground">
					Complete models with STL/3MF files, print settings & assembly guides
				</p>
			</div>
		</div>

		<div class="mt-8 grid gap-4 sm:grid-cols-2">
			{#each printableModels as model}
				<a
					href="/models/ready-to-print/{model.id}"
					class="group relative overflow-hidden rounded-xl"
					onclick={(e) => handlePrintableClick(e, model)}
				>
					<img
						src={model.image}
						alt={model.name}
						class="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
					/>
					{#if model.pipeline}
						<span
							class="absolute top-3 left-3 rounded-full bg-foreground/90 px-2.5 py-1 text-[11px] font-medium text-background"
						>
							New, from our own pipeline
						</span>
					{/if}
					<div
						class="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
					>
						<div class="p-4">
							<span
								class="rounded-full bg-white/20 px-2 py-0.5 text-xs font-medium text-white backdrop-blur-sm"
							>
								{model.category}
							</span>
							<h3 class="mt-2 text-lg font-semibold text-white">{model.name}</h3>
						</div>
					</div>
				</a>
			{/each}
		</div>
	</section>

	<!-- Section 2: Mesh Library -->
	<section id="mesh-library" class="scroll-mt-24">
		<div class="flex items-center gap-3">
			<div class="hidden size-9 items-center justify-center rounded-md bg-foreground sm:flex">
				<Box class="size-4 text-background" />
			</div>
			<div>
				<button
					type="button"
					onclick={() => copySectionLink('mesh-library')}
					class="group inline-flex items-center gap-2 text-left"
					title="Copy link to this section"
				>
					<h2 class="text-2xl font-semibold tracking-tight">Mesh Library</h2>
					<Link2
						class="size-4 text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100"
					/>
				</button>
				<p class="text-sm text-muted-foreground">
					Detailed car meshes, ready for manual or sub-d conversion to printable formats. We're also
					building an <a href="/research" class="underline hover:text-foreground"
						>automated pipeline</a
					> to do this at scale.
				</p>
			</div>
		</div>

		<!-- Mobile: Search & Filter Bar (hidden on lg+) -->
		<div class="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:hidden">
			<div class="flex flex-1 gap-2">
				<div class="relative max-w-sm flex-1">
					<Search class="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
					<input
						type="text"
						placeholder="Search by make or model..."
						bind:value={searchQuery}
						oninput={() => {
							visibleCount = 24;
						}}
						class="w-full rounded-lg border border-input bg-background py-2.5 pr-4 pl-10 text-sm transition-colors outline-none placeholder:text-muted-foreground focus:border-foreground/30 focus:ring-1 focus:ring-foreground/20"
					/>
				</div>
				<DropdownMenu.Root>
					<DropdownMenu.Trigger
						class="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2.5 text-sm transition-colors hover:bg-muted/50"
					>
						<ChevronDown class="size-4 text-muted-foreground" />
						<span
							class="max-w-[100px] truncate {selectedMakes.size > 0
								? 'text-foreground'
								: 'text-muted-foreground'}"
						>
							{selectedMakes.size > 0 ? `${selectedMakes.size} selected` : 'Brand'}
						</span>
					</DropdownMenu.Trigger>
					<DropdownMenu.Content class="max-h-64 min-w-48 overflow-y-auto">
						<DropdownMenu.Item
							class="gap-2"
							onclick={() => {
								selectedMakes = new Set();
								visibleCount = 24;
							}}
						>
							<span class="size-4 {selectedMakes.size === 0 ? 'opacity-100' : 'opacity-0'}">✓</span>
							All Brands
						</DropdownMenu.Item>
						<DropdownMenu.Separator />
						{#each allMakes as make}
							<DropdownMenu.Item
								class="gap-2"
								onclick={() => {
									const s = new Set(selectedMakes);
									if (s.has(make)) s.delete(make);
									else s.add(make);
									selectedMakes = s;
									visibleCount = 24;
								}}
							>
								<span class="size-4 text-xs {selectedMakes.has(make) ? 'opacity-100' : 'opacity-0'}"
									>✓</span
								>
								{make}
							</DropdownMenu.Item>
						{/each}
					</DropdownMenu.Content>
				</DropdownMenu.Root>
				<button
					type="button"
					onclick={() => (typeDialogOpen = true)}
					class="relative inline-flex items-center gap-2 rounded-lg border border-input bg-background px-3 py-2.5 text-sm transition-colors hover:bg-muted/50 {selectedTypes.size >
					0
						? 'border-foreground/40'
						: ''}"
				>
					<SlidersHorizontal class="size-4 text-muted-foreground" />
					<span
						class="max-w-[120px] truncate {selectedTypes.size > 0
							? 'text-foreground'
							: 'text-muted-foreground'}"
					>
						Select by Type
					</span>
					{#if selectedTypes.size > 0}
						<span
							class="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-semibold text-background"
						>
							{selectedTypes.size}
						</span>
					{/if}
				</button>
			</div>

			<span class="text-sm text-muted-foreground">
				{filteredModels.length} models
			</span>
		</div>

		<!-- Desktop: Sidebar + Grid layout (hidden below lg) -->
		<div class="mt-8 hidden lg:grid lg:grid-cols-[220px_1fr] lg:gap-6">
			<!-- Sidebar -->
			<aside class="sticky top-20 h-fit">
				<!-- Search -->
				<div class="relative">
					<Search class="absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
					<input
						type="text"
						placeholder="Search..."
						bind:value={searchQuery}
						oninput={() => {
							visibleCount = 24;
						}}
						class="w-full rounded-lg border border-input bg-background py-2 pr-3 pl-9 text-sm transition-colors outline-none placeholder:text-muted-foreground focus:border-foreground/30 focus:ring-1 focus:ring-foreground/20"
					/>
				</div>

				<!-- Brand list -->
				<div class="mt-4">
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Brand</p>
					<div
						class="mt-2 max-h-[50vh] [scrollbar-width:thin] [scrollbar-color:theme(colors.border)_transparent] space-y-0 overflow-y-auto [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border [&::-webkit-scrollbar-track]:bg-transparent"
					>
						{#each allMakes as make}
							<label
								class="flex cursor-pointer items-center gap-2 rounded-md px-2 py-1 text-sm transition-colors hover:bg-muted"
							>
								<input
									type="checkbox"
									checked={selectedMakes.has(make)}
									onchange={() => {
										const s = new Set(selectedMakes);
										if (s.has(make)) s.delete(make);
										else s.add(make);
										selectedMakes = s;
										visibleCount = 24;
									}}
									class="size-3.5 rounded accent-foreground"
								/>
								<span
									class={selectedMakes.has(make)
										? 'font-medium text-foreground'
										: 'text-muted-foreground'}>{make}</span
								>
							</label>
						{/each}
					</div>
					{#if selectedMakes.size > 0}
						<button
							onclick={() => {
								selectedMakes = new Set();
								visibleCount = 24;
							}}
							class="mt-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
						>
							Reset filters
						</button>
					{/if}
				</div>

				<!-- Type (opens dialog to avoid a cramped/cropped sidebar list) -->
				<div class="mt-6">
					<p class="text-xs font-semibold tracking-wider text-muted-foreground uppercase">Type</p>
					<button
						type="button"
						onclick={() => (typeDialogOpen = true)}
						class="relative mt-2 flex w-full items-center justify-between gap-2 rounded-lg border border-input bg-background px-3 py-2 text-sm transition-colors hover:bg-muted/50 {selectedTypes.size >
						0
							? 'border-foreground/40'
							: ''}"
					>
						<span class="flex items-center gap-2">
							<SlidersHorizontal class="size-4 text-muted-foreground" />
							<span
								class={selectedTypes.size > 0
									? 'font-medium text-foreground'
									: 'text-muted-foreground'}>Select by Type</span
							>
						</span>
						{#if selectedTypes.size > 0}
							<span
								class="flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-semibold text-background"
							>
								{selectedTypes.size}
							</span>
						{/if}
					</button>
					{#if selectedTypes.size > 0}
						<button
							onclick={() => {
								selectedTypes = new Set();
								visibleCount = 24;
							}}
							class="mt-3 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
						>
							Reset filters
						</button>
					{/if}
				</div>

				<!-- Count -->
				<p class="mt-4 text-xs text-muted-foreground">{filteredModels.length} models</p>
			</aside>

			<!-- Grid (3 cols on desktop with sidebar) -->
			<div class="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
				{#each visibleModels as car (car.id)}
					<a
						href="/models/{car.id}"
						class="group overflow-hidden rounded-lg border border-border bg-card transition-all duration-200 hover:border-foreground/20 hover:shadow-md"
					>
						<div class="relative overflow-hidden bg-muted">
							<div
								class="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
								class:opacity-0={loadedImages[car.id]}
							>
								<img src={pyvLogo} alt="" class="size-12 opacity-20" />
							</div>
							<img
								src={car.gallery.body_front}
								alt="{car.make} {car.model}"
								width="400"
								height="400"
								class="relative aspect-square w-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:opacity-0"
								onload={() => (loadedImages[car.id] = true)}
							/>
							<img
								src={car.gallery.body_rear}
								alt="{car.make} {car.model} rear"
								width="400"
								height="400"
								class="absolute inset-0 aspect-square w-full object-cover opacity-0 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
								loading="lazy"
							/>
						</div>
						<div class="p-4">
							<div class="flex items-center justify-between">
								<span class="text-xs text-muted-foreground">{car.make}</span>
								<span class="rounded-full bg-muted px-2 py-0.5 text-xs">{car.year}</span>
							</div>
							<h3 class="mt-2 text-sm font-semibold">{car.model}</h3>
						</div>
					</a>
				{/each}
			</div>
		</div>

		<!-- Mobile: Grid (visible below lg) -->
		<div class="mt-8 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:hidden">
			{#each visibleModels as car (car.id)}
				<a
					href="/models/{car.id}"
					class="group overflow-hidden rounded-lg border border-border bg-card transition-all duration-200 hover:border-foreground/20 hover:shadow-md"
				>
					<div class="relative overflow-hidden bg-muted">
						<!-- PYV logo placeholder shown while images load -->
						<div
							class="absolute inset-0 flex items-center justify-center transition-opacity duration-300"
							class:opacity-0={loadedImages[car.id]}
						>
							<img src={pyvLogo} alt="" class="size-12 opacity-20" />
						</div>
						<img
							src={car.gallery.body_front}
							alt="{car.make} {car.model}"
							width="400"
							height="400"
							class="relative aspect-square w-full object-cover transition-all duration-300 group-hover:scale-105 group-hover:opacity-0"
							onload={() => (loadedImages[car.id] = true)}
						/>
						<img
							src={car.gallery.body_rear}
							alt="{car.make} {car.model} rear"
							width="400"
							height="400"
							class="absolute inset-0 aspect-square w-full object-cover opacity-0 transition-all duration-300 group-hover:scale-105 group-hover:opacity-100"
							loading="lazy"
						/>
					</div>
					<div class="p-4">
						<div class="flex items-center justify-between">
							<span class="text-xs text-muted-foreground">{car.make}</span>
							<span class="rounded-full bg-muted px-2 py-0.5 text-xs">
								{car.year}
							</span>
						</div>
						<h3 class="mt-2 text-sm font-semibold">{car.model}</h3>
					</div>
				</a>
			{/each}
		</div>

		<!-- Infinite scroll sentinel -->
		<div bind:this={sentinel} class="h-1"></div>

		{#if loading}
			<div class="mt-8 flex justify-center">
				<Loader2 class="size-6 animate-spin text-muted-foreground" />
			</div>
		{/if}

		{#if filteredModels.length === 0}
			<div class="mt-16 text-center">
				<p class="text-lg text-muted-foreground">No models found.</p>
				<p class="mt-1 text-sm text-muted-foreground">Try a different search term.</p>
			</div>
		{/if}
	</section>
</div>

<!-- Select by Type filter dialog (shared by mobile bar + desktop sidebar triggers) -->
<Dialog.Root bind:open={typeDialogOpen}>
	<Dialog.Content class="sm:max-w-md">
		<Dialog.Header>
			<Dialog.Title>Select by Type</Dialog.Title>
			<Dialog.Description>
				Filter the mesh library by vehicle category. Combine with search and brand filters.
			</Dialog.Description>
		</Dialog.Header>

		<div class="grid max-h-[55vh] grid-cols-2 gap-2 overflow-y-auto py-1 sm:grid-cols-3">
			{#each allTypes as type}
				{@const active = selectedTypes.has(type)}
				<button
					type="button"
					onclick={() => {
						const s = new Set(selectedTypes);
						if (s.has(type)) s.delete(type);
						else s.add(type);
						selectedTypes = s;
						visibleCount = 24;
					}}
					class="rounded-lg border px-3 py-2 text-left text-sm transition-colors {active
						? 'border-foreground bg-foreground text-background'
						: 'border-border text-muted-foreground hover:border-foreground/40 hover:text-foreground'}"
				>
					{type}
				</button>
			{/each}
		</div>

		<Dialog.Footer class="flex-row items-center justify-between gap-2 sm:justify-between">
			<button
				type="button"
				onclick={() => {
					selectedTypes = new Set();
					visibleCount = 24;
				}}
				disabled={selectedTypes.size === 0}
				class="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40"
			>
				Clear{selectedTypes.size > 0 ? ` (${selectedTypes.size})` : ''}
			</button>
			<button
				type="button"
				onclick={() => (typeDialogOpen = false)}
				class="rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-90"
			>
				Show {filteredModels.length} models
			</button>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
