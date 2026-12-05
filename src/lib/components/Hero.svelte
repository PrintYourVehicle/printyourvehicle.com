<script lang="ts">
	import { ArrowRight, ChevronLeft, ChevronRight } from '@lucide/svelte';
	import { goto } from '$app/navigation';
	import { onMount, onDestroy } from 'svelte';

	interface HeroModel {
		name: string;
		href: string;
		sfx?: string;
		image: string;
		mobileImage?: string;
		bgPosition?: string;
	}

	let { models }: { models: HeroModel[] } = $props();

	let containerRef: HTMLElement | undefined = $state();
	let x = $state(0);
	let y = $state(0);
	let hasMoved = $state(false);
	let currentIndex = $state(0);
	let prevIndex = $state(-1);
	let animating = $state(false);
	let interval: ReturnType<typeof setInterval> | undefined;

	let current = $derived(models[currentIndex]);

	function handleMouseMove(e: MouseEvent) {
		if (!containerRef) return;
		const rect = containerRef.getBoundingClientRect();
		x = e.clientX - rect.left;
		y = e.clientY - rect.top;
		hasMoved = true;
	}

	function handleCtaClick(e: MouseEvent) {
		e.preventDefault();
		if (current.sfx) {
			const audio = new Audio(current.sfx);
			audio.play();
			setTimeout(() => {
				goto(current.href);
			}, 1500);
		} else {
			goto(current.href);
		}
	}

	function goTo(index: number) {
		if (animating || index === currentIndex) return;
		animating = true;
		prevIndex = currentIndex;
		currentIndex = index;
		setTimeout(() => {
			animating = false;
			prevIndex = -1;
		}, 900);
	}

	function next() {
		goTo((currentIndex + 1) % models.length);
	}

	function prev() {
		goTo((currentIndex - 1 + models.length) % models.length);
	}

	function resetInterval() {
		if (interval) clearInterval(interval);
		interval = setInterval(next, 6000);
	}

	onMount(() => {
		resetInterval();
	});

	onDestroy(() => {
		if (interval) clearInterval(interval);
	});
</script>

<!-- Full-screen hero that sits behind the navbar -->
<section
	bind:this={containerRef}
	onmousemove={handleMouseMove}
	role="presentation"
	class="relative flex h-screen cursor-none flex-col items-center overflow-hidden"
>
	<!-- Background images with crossfade -->
	{#each models as model, i}
		<!-- Desktop image -->
		<div
			class="hero-slide hidden md:block"
			class:active={i === currentIndex}
			class:leaving={i === prevIndex}
			style="background-image: url({model.image}); background-position: {model.bgPosition ||
				'center 63%'};"
		></div>
		<!-- Mobile image -->
		<div
			class="hero-slide md:hidden"
			class:active={i === currentIndex}
			class:leaving={i === prevIndex}
			style="background-image: url({model.mobileImage ||
				model.image}); background-position: center center;"
		></div>
	{/each}

	<!-- Dark overlay for mobile text contrast -->
	<div class="absolute inset-0 z-[3] bg-black/30 md:bg-transparent"></div>

	<!-- Coordinates display (hidden on mobile) -->
	<div class="absolute bottom-10 left-10 z-10 hidden flex-col md:flex">
		<p class="text-xs text-white/60">x : {Math.round(x)}</p>
		<p class="text-xs text-white/60">y : {Math.round(y)}</p>
	</div>

	<!-- Main text content -->
	<div
		class="relative z-10 mt-[28vh] flex flex-col items-center px-4 text-center md:mix-blend-exclusion"
	>
		<p class="mb-4 font-mono text-xs tracking-widest text-white sm:text-sm">DOWNLOAD & 3D</p>
		<h1 class="text-3xl font-black tracking-tight text-white sm:text-5xl md:text-7xl">
			PRINT YOUR VEHICLE
		</h1>
	</div>

	<!-- Navigation arrows + CTA -->
	<div class="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2 sm:gap-4">
		<button
			onclick={() => {
				prev();
				resetInterval();
			}}
			class="flex size-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:size-10"
			aria-label="Previous model"
		>
			<ChevronLeft class="size-4 sm:size-5" />
		</button>

		<a
			href={current.href}
			onclick={handleCtaClick}
			class="group flex items-center gap-2 bg-white px-3 py-2 text-xs font-medium text-black transition-all duration-300 hover:gap-4 sm:px-5 sm:py-3 sm:text-sm"
		>
			<span class="max-w-[140px] truncate sm:max-w-none">DIY {current.name}</span>
			<ArrowRight class="-rotate-45 transition-all duration-300 group-hover:rotate-0" size={16} />
		</a>

		<button
			onclick={() => {
				next();
				resetInterval();
			}}
			class="flex size-8 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 sm:size-10"
			aria-label="Next model"
		>
			<ChevronRight class="size-4 sm:size-5" />
		</button>
	</div>

	<!-- Dots indicator -->
	<div class="absolute bottom-24 left-1/2 z-30 flex -translate-x-1/2 gap-2">
		{#each models, i}
			<button
				onclick={() => {
					goTo(i);
					resetInterval();
				}}
				class="h-1.5 rounded-full transition-all duration-500 {i === currentIndex
					? 'w-8 bg-white'
					: 'w-1.5 bg-white/40 hover:bg-white/60'}"
				aria-label="Go to model {i + 1}"
			></button>
		{/each}
	</div>

	<!-- Crosshair (hidden on mobile, only shows after mouse moves on desktop) -->
	{#if hasMoved}
		<div
			class="pointer-events-none absolute top-0 z-20 hidden h-full w-px bg-white/20 md:block"
			style="left: {x}px;"
		></div>
		<div
			class="pointer-events-none absolute inset-x-0 z-20 hidden h-px bg-white/20 md:block"
			style="top: {y}px;"
		></div>
		<div
			class="pointer-events-none absolute z-20 hidden size-2 rounded-full bg-white md:block"
			style="top: {y - 4}px; left: {x - 4}px;"
		></div>
	{/if}
</section>

<style>
	.hero-slide {
		position: absolute;
		inset: 0;
		background-size: cover;
		opacity: 0;
		transition:
			opacity 0.9s ease-in-out,
			transform 0.9s ease-in-out;
		transform: scale(1.02);
	}

	.hero-slide.active {
		opacity: 1;
		transform: scale(1);
		z-index: 2;
	}

	.hero-slide.leaving {
		opacity: 0;
		transform: scale(0.98);
		z-index: 1;
	}
</style>
