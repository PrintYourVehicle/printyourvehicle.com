<script lang="ts">
	import { ArrowRight, ExternalLink } from '@lucide/svelte';
	import SEO from '$lib/components/SEO.svelte';
	import OutcomeTag from '$lib/components/research/OutcomeTag.svelte';
	import { formatResearchDate, researchEntries } from '$lib/data/research';
	import { socials } from '$lib/socials';

	const [latest, ...earlier] = researchEntries;

	/** How the question itself changed, oldest first. */
	const phases = [
		{
			when: 'Early December',
			title: 'Fix the mesh',
			text: 'Change as little as possible, and print the triangles we start with.',
			href: '/research/minimum-intervention'
		},
		{
			when: '11 to 16 December',
			title: 'Redraw one hood',
			text: 'Five days and four attempts at the same Porsche hood, from a failure to a clean surface.',
			href: '/research/gt3-hood-clean-grid'
		},
		{
			when: '19 to 29 December',
			title: 'Rebuild a whole car',
			text: 'The full Miura: first panel by panel, then as one skin with the panels cut from it.',
			href: '/research/miura-p400-full-car'
		},
		{
			when: '30 December',
			title: 'Make it buildable',
			text: 'The Peel P50, with walls, a chassis, print pieces, a buck and a guide.',
			href: '/research/peel-p50-full-car'
		}
	];
</script>

<SEO
	title="Research: From Mesh to Buildable Car | PYV"
	description="A dated log of our open research into turning vehicle meshes into CAD and full-size printable parts. Every experiment is here, including the ones that failed."
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 md:py-16 lg:px-0">
	<header>
		<h1 class="max-w-4xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
			From mesh to a car you can build
		</h1>
		<p class="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
			This is the log of our conversion pipeline. Every experiment gets an entry with what we tried,
			what came out and what is still wrong. Older entries stay up, also the ones that failed.
		</p>
	</header>

	<!-- Newest entry -->
	<a href="/research/{latest.id}" class="group mt-10 block">
		<div class="overflow-hidden rounded-xl border border-border bg-muted/20">
			<img
				src={latest.cover}
				alt={latest.coverAlt}
				class="aspect-[16/10] w-full object-cover object-[center_35%] transition-transform duration-500 group-hover:scale-[1.01] md:aspect-[16/9]"
			/>
		</div>
		<div class="mt-5 grid gap-4 md:grid-cols-[1.1fr_1fr] md:gap-10">
			<div>
				<div class="flex flex-wrap items-center gap-3">
					<p class="text-sm text-muted-foreground">
						Newest, <time datetime={latest.date}>{formatResearchDate(latest.date)}</time>
					</p>
					<OutcomeTag outcome={latest.outcome} label={latest.outcomeLabel} />
				</div>
				<h2 class="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">{latest.title}</h2>
			</div>
			<div>
				<p class="text-[15px] leading-[1.8] text-muted-foreground">{latest.summary}</p>
				<p class="mt-3 inline-flex items-center gap-1.5 text-sm font-medium">
					Read the experiment
					<ArrowRight class="size-3.5 transition-transform group-hover:translate-x-0.5" />
				</p>
			</div>
		</div>
	</a>

	<!-- How the approach changed -->
	<section class="mt-16 border-t border-border pt-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">How the approach changed</h2>
		<ol class="mt-6 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
			{#each phases as phase (phase.title)}
				<li class="border-t-2 border-foreground pt-4">
					<p class="text-xs text-muted-foreground">{phase.when}</p>
					<h3 class="mt-1.5 text-base font-semibold">
						<a href={phase.href} class="hover:underline">{phase.title}</a>
					</h3>
					<p class="mt-2 text-sm leading-relaxed text-muted-foreground">{phase.text}</p>
				</li>
			{/each}
		</ol>
	</section>

	<!-- Changelog -->
	<section class="mt-16 border-t border-border pt-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">Every earlier entry</h2>
		<ol class="mt-4 divide-y divide-border">
			{#each earlier as entry (entry.id)}
				<li>
					<a
						href="/research/{entry.id}"
						class="group grid gap-x-8 gap-y-4 py-8 md:grid-cols-[9rem_1fr_15rem]"
					>
						<div class="text-sm text-muted-foreground">
							<time datetime={entry.date}>{formatResearchDate(entry.date)}</time>
							{#if entry.experiment}
								<p class="mt-1 text-xs">Experiment {entry.experiment}</p>
							{/if}
						</div>
						<div>
							<OutcomeTag outcome={entry.outcome} label={entry.outcomeLabel} />
							<h3 class="mt-3 text-lg font-semibold tracking-tight group-hover:underline">
								{entry.title}
							</h3>
							<p class="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
								{entry.summary}
							</p>
							<p class="mt-3 max-w-2xl text-sm leading-relaxed">
								<span class="text-muted-foreground">Lesson:</span>
								{entry.lesson}
							</p>
						</div>
						<div class="self-start overflow-hidden rounded-lg border border-border bg-muted/20">
							<img
								src={entry.cover}
								alt={entry.coverAlt}
								loading="lazy"
								class="aspect-[16/10] w-full {entry.cover.includes('.svg')
									? 'object-contain p-2'
									: 'object-cover'}"
							/>
						</div>
					</a>
				</li>
			{/each}
		</ol>
	</section>

	<!-- Join in -->
	<section class="mt-10 rounded-xl border border-border bg-muted/30 p-5 sm:p-6">
		<h2 class="text-xl font-semibold tracking-tight">Found a mistake, or know a better way?</h2>
		<p class="mt-3 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			Some of these experiments exist because someone told us what was wrong with the one before.
			All scripts, inputs and measurements are in the mesh2cad repository.
		</p>
		<div class="mt-5 flex flex-wrap gap-3">
			<a
				href={socials.discord}
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 rounded-lg bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
			>
				Tell us on Discord
			</a>
			<a
				href="https://github.com/PrintYourVehicle/mesh2cad"
				target="_blank"
				rel="noopener noreferrer"
				class="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-background"
			>
				mesh2cad on GitHub
				<ExternalLink class="size-3.5" />
			</a>
			<a
				href="/help-us/research-and-tech"
				class="inline-flex items-center gap-2 rounded-lg border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-background"
			>
				Other ways to help
			</a>
		</div>
	</section>
</div>
