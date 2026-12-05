<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { ArrowLeft, ArrowRight, CircleDollarSign, Cpu, Palette, Server } from '@lucide/svelte';
	import { socials } from '$lib/socials';
	import heroImg from '$lib/assets/images/help-us/04_filament.webp';
</script>

<SEO
	title="Fund the Project | Print Your Vehicle"
	description="Support Print Your Vehicle with donations. Funds go to server costs, scanning equipment, and pipeline development."
/>

<div class="mx-auto px-4 sm:px-6 md:w-9/12 lg:px-0">
	<!-- Breadcrumb -->
	<div class="pt-8">
		<a
			href="/help-us"
			class="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
		>
			<ArrowLeft class="size-3" />
			Back to Help Us
		</a>
	</div>

	<!-- Hero Section -->
	<section class="py-12 md:py-20">
		<div class="max-w-3xl">
			<p class="font-mono text-sm tracking-widest text-muted-foreground">FUNDS</p>
			<h1 class="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
				Nobody owes us<br />a single penny.
			</h1>
			<p class="mt-6 text-lg text-muted-foreground md:text-xl">
				This is open source. Everything is free and will stay free. But if you genuinely love this
				domain and want to help keep it running, here's the honest picture of what it costs to
				maintain something like this.
			</p>
		</div>
	</section>

	<!-- The Reality Section -->
	<section class="py-12 md:py-16">
		<div class="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
			<div class="space-y-6">
				<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">The honest truth.</h2>
				<p class="text-lg text-muted-foreground">
					This project started when the founder was in undergrad. He still has a separate company to
					run. PYV is a passion project right now. Nobody here is some bigshot, and there's a real
					chance things slow down sometimes just so we can sustain ourselves.
				</p>
				<p class="text-lg text-muted-foreground">
					We're not building this to get rich. We're building it because it should exist. But
					compute costs money. Hosting costs money. Paying designers for their time costs money.
				</p>
			</div>
			<div class="flex items-center justify-center overflow-hidden rounded-lg md:h-[320px]">
				<img src={heroImg} alt="3D printer filament spool" class="h-full w-full object-contain" />
			</div>
		</div>
	</section>

	<!-- What funds help with -->
	<section class="py-16 md:py-24">
		<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Where funds actually go</h2>
		<p class="mt-3 max-w-2xl text-muted-foreground">
			Full transparency. Here's exactly what money supports.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2">
			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Palette class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">3D Designers</h3>
				<p class="mt-2 text-muted-foreground">
					The people converting meshes into printable models put in real hours. Sponsoring their
					work means they can dedicate time here instead of chasing freelance gigs.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Cpu class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">AI & Compute</h3>
				<p class="mt-2 text-muted-foreground">
					We use AI for mesh processing, surface reconstruction, and tooling automation. API calls
					and GPU hours add up fast.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Server class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Infrastructure</h3>
				<p class="mt-2 text-muted-foreground">
					Hosting 3D files at scale isn't cheap. CDN bandwidth, storage, CI/CD pipelines, domains.
					Your support keeps the site fast and downloads free.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<CircleDollarSign class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">General Sustainability</h3>
				<p class="mt-2 text-muted-foreground">
					Tools, subscriptions, and the random costs that come with running an open-source project
					that involves physical fabrication. Keeping the lights on.
				</p>
			</div>
		</div>
	</section>

	<!-- For Angels / Big Supporters -->
	<section class="rounded-xl border border-border p-6 md:p-10">
		<h3 class="text-xl font-semibold">A note for angels & big supporters</h3>
		<p class="mt-4 text-muted-foreground">
			We're not raising a pre-seed. We're not looking for a Series A. But if there's an angel out
			there who genuinely loves this domain and wants to back it, we're all ears. Come talk to us.
			See the work. The project speaks for itself.
		</p>
		<p class="mt-4 text-muted-foreground">
			One thing though: <span class="font-medium text-foreground">don't ask us for pitch decks</span
			>, or you're getting blocked. The code, the models, and the community are our pitch.
		</p>
	</section>

	<!-- How NOT to think about this -->
	<section class="py-16 md:py-20">
		<div class="max-w-2xl">
			<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">This isn't a transaction.</h2>
			<p class="mt-4 text-lg text-muted-foreground">
				If you sponsor or donate, you're not buying a product. You're helping a group of passionate
				builders keep doing what they love. No shareholder pressure. No quarterly targets. Just
				people who want to make 3D printed vehicles real.
			</p>
			<p class="mt-4 text-lg text-muted-foreground">If that resonates, welcome aboard.</p>
		</div>
	</section>

	<!-- CTA -->
	<section class="pb-16 md:pb-24">
		<div class="rounded-2xl bg-foreground px-6 py-14 text-center text-background md:px-12 md:py-20">
			<h2 class="text-3xl font-bold tracking-tight md:text-4xl">Want to help keep this alive?</h2>
			<p class="mx-auto mt-4 max-w-xl text-lg text-background/70">
				Reach out directly. No forms, no CRMs. Just a conversation between people who care about the
				same thing.
			</p>
			<div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<a
					href={socials.discord}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-background/90"
				>
					Get in touch
					<ArrowRight class="size-4" />
				</a>
			</div>
		</div>
	</section>
</div>
