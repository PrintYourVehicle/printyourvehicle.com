<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { ArrowLeft, ArrowRight, ScanLine, Palette, Users, Printer } from '@lucide/svelte';
	import { socials } from '$lib/socials';
	import heroImg from '$lib/assets/images/help-us/02_door.webp';
</script>

<SEO
	title="Contribute 3D Models & Car Scans | Help PYV"
	description="Submit your 3D car scans or game-extracted models to our open-source library. All contributors credited. Files free forever."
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
			<p class="font-mono text-sm tracking-widest text-muted-foreground">MODELS & 3D SCANS</p>
			<h1 class="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
				Without models,<br />there's nothing to print.
			</h1>
			<p class="mt-6 text-lg text-muted-foreground md:text-xl">
				The 3D community is the backbone of this project. If you have vehicle scans, printable
				files, or original designs sitting on a hard drive somewhere, they could be in garages
				around the world instead.
			</p>
		</div>
	</section>

	<!-- Hero image -->
	<section class="overflow-hidden rounded-xl">
		<img src={heroImg} alt="3D scanned vehicle model" class="aspect-video w-full object-contain" />
	</section>

	<!-- What we need -->
	<section class="py-16 md:py-24">
		<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">What we're looking for</h2>
		<p class="mt-3 max-w-2xl text-muted-foreground">
			Any form of 3D vehicle data helps. Even partial stuff. We handle the cleanup.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2">
			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<ScanLine class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">3D Vehicle Scans</h3>
				<p class="mt-2 text-muted-foreground">
					LiDAR captures, photogrammetry outputs, structured light data. Even partial scans of body
					panels or interiors are incredibly valuable. If you work in the auto industry and have
					access to this stuff, one scan from you could unlock a whole car for thousands of
					builders.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Printer class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Print-Ready Models</h3>
				<p class="mt-2 text-muted-foreground">
					Already got files that are sliceable? Whether it's a single panel or a full car body,
					we'll host it in our open library, write the docs and assembly guides, and credit you.
					Thousands of people get to print your work.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Palette class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Original Designs</h3>
				<p class="mt-2 text-muted-foreground">
					You don't have to replicate existing cars. Concept vehicles, custom body kits, something
					totally from your head. We're not just about replicas. If you design it, people will print
					it.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Users class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Industry Partnerships</h3>
				<p class="mt-2 text-muted-foreground">
					Scanning studios, design firms, restoration shops. If you want to collaborate on open
					models and get your work into the hands of makers worldwide, let's talk.
				</p>
			</div>
		</div>
	</section>

	<!-- For Indie Designers -->
	<section class="py-12 md:py-16">
		<div class="max-w-3xl">
			<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">For indie designers</h2>
			<p class="mt-4 text-lg text-muted-foreground">
				Imagine designing a car and having people actually build it at full scale in their garages.
				Your design, their printers, everyone's passion.
			</p>
			<p class="mt-4 text-lg text-muted-foreground">
				Your work doesn't have to live in a folder nobody opens. It can exist physically, around the
				world. Whether you do it for fun or want to build something around your creations long-term,
				we can figure it out together.
			</p>
		</div>
	</section>

	<!-- CTA -->
	<section class="py-16 md:py-24">
		<div class="rounded-2xl bg-foreground px-6 py-14 text-center text-background md:px-12 md:py-20">
			<h2 class="text-3xl font-bold tracking-tight md:text-4xl">Got models? Let's talk.</h2>
			<p class="mx-auto mt-4 max-w-xl text-lg text-background/70">
				One panel or a full car, raw scans or polished prints. Join the community and let's build
				the largest open library of printable vehicles together.
			</p>
			<div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<a
					href={socials.discord}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-background/90"
				>
					Join us on Discord
					<ArrowRight class="size-4" />
				</a>
			</div>
		</div>
	</section>
</div>
