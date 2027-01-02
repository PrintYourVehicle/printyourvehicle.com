<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import fourStages from '$lib/assets/images/home/pipeline-stages.webp';
	import peelImg from '$lib/assets/images/models/peel-p50.webp';
	import miuraImg from '$lib/assets/images/models/miura.webp';

	const cars = [
		{
			name: 'Peel P50',
			text: 'The complete car, with print parts, CAD, plywood buck, chassis plans and build guide.',
			href: '/models/ready-to-print/peel-p50',
			image: peelImg
		},
		{
			name: 'Lamborghini Miura P400',
			text: 'The full body, interior and trim, with print parts, CAD, plywood buck and build guide.',
			href: '/models/ready-to-print/lamborghini-miura-p400',
			image: miuraImg
		}
	];
</script>

<section class="pt-16 md:pt-24">
	<div class="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-14">
		<h2 class="text-4xl font-semibold tracking-tight text-balance md:text-5xl">
			Our conversion pipeline works. Here are its first two cars.
		</h2>
		<div>
			<p class="text-lg leading-relaxed text-muted-foreground">
				It turns a mesh into full-size CAD, and the CAD into parts you can print. The first MVP runs
				gave us nice results. Now we're making it more economical and more precise, one step at a
				time, for all the vehicles out there.
			</p>
			<a
				href="/research"
				class="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-muted-foreground"
			>
				Follow the research
				<ArrowRight class="size-3.5 transition-transform group-hover:translate-x-0.5" />
			</a>
		</div>
	</div>

	<a href="/research/miura-p400-full-car" class="group mt-10 block overflow-hidden rounded-xl">
		<img
			src={fourStages}
			alt="One Lamborghini Miura in four stages, from left to right: source mesh, quad cage, CAD surface and finished car"
			class="w-full transition-transform duration-500 group-hover:scale-[1.01]"
		/>
	</a>
	<p class="mt-2 text-xs text-muted-foreground">The Miura from source mesh to finished car.</p>

	<div class="mt-6 grid gap-4 sm:grid-cols-2">
		{#each cars as car (car.name)}
			<a
				href={car.href}
				class="group flex flex-col overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-foreground/20"
			>
				<div class="overflow-hidden bg-muted">
					<img
						src={car.image}
						alt={car.name}
						loading="lazy"
						class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
					/>
				</div>
				<div class="flex flex-1 flex-col p-6">
					<h3 class="text-xl font-semibold tracking-tight">{car.name}</h3>
					<p class="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{car.text}</p>
					<p class="mt-4 inline-flex items-center gap-1.5 text-sm font-medium">
						Get the files
						<ArrowRight class="size-3.5 transition-transform group-hover:translate-x-0.5" />
					</p>
				</div>
			</a>
		{/each}
	</div>
</section>
