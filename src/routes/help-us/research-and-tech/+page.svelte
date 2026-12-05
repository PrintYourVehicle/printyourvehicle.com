<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import {
		ArrowLeft,
		ArrowRight,
		FlaskConical,
		Server,
		TriangleRight,
		Lightbulb,
		ClipboardList,
		Wrench
	} from '@lucide/svelte';
	import { socials } from '$lib/socials';
	import heroImg from '$lib/assets/images/help-us/03_mesh.webp';
</script>

<SEO
	title="Help With Research & Tech | Print Your Vehicle"
	description="Contribute to our automated mesh conversion pipeline. We need retopology, mesh repair, and Python scripting expertise."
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
			<p class="font-mono text-sm tracking-widest text-muted-foreground">RESEARCH & TECH</p>
			<h1 class="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
				For the nerds<br />who like to build.
			</h1>
			<p class="mt-6 text-lg text-muted-foreground md:text-xl">
				The founder is a software engineer. But it's the shared obsession with cars that puts this
				group together. If you like automating stuff, solving geometry problems, and making things
				that actually work, you're in the right place.
			</p>
		</div>
	</section>

	<!-- Hero image -->
	<section class="overflow-hidden rounded-xl">
		<img
			src={heroImg}
			alt="3D wireframe mesh of a vehicle"
			class="aspect-video w-full object-contain"
		/>
	</section>

	<!-- The Problem -->
	<section class="py-16 md:py-24">
		<div class="max-w-3xl">
			<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">
				The 3D manufacturing industry is stuck.
			</h2>
			<p class="mt-4 text-lg text-muted-foreground">
				The whole industrial 3D space runs on old, clunky enterprise software. Want to do anything
				useful for actual manufacturing? That'll be thousands in license fees and a learning curve
				that makes no sense in 2024.
			</p>
			<p class="mt-4 text-lg text-muted-foreground">
				We're doing this the Blender way. Open source, community-built, free for everyone. No vendor
				lock-in. No gatekeeping knowledge behind paywalls.
			</p>
		</div>
	</section>

	<!-- Current Challenge -->
	<section class="rounded-xl border border-border p-6 md:p-10">
		<div class="flex items-start gap-4">
			<div
				class="flex size-10 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<TriangleRight class="size-5" />
			</div>
			<div>
				<h3 class="text-xl font-semibold">The core problem right now</h3>
				<p class="mt-3 text-muted-foreground">
					We have 623+ car meshes extracted from games. They're based on real 1:1 scans, accurate
					down to the panel gaps. But they're triangle meshes optimized for rendering, not printing.
					We need to convert them into clean, watertight, properly segmented geometry that can go
					straight to a slicer. Doing this manually is slow. We're building automation to do it at
					scale.
				</p>
				<p class="mt-3 text-muted-foreground">
					Once this pipeline works, every car that's ever been scanned for a game becomes instantly
					printable. That's the goal.
				</p>
			</div>
		</div>
	</section>

	<!-- What we need -->
	<section class="py-16 md:py-24">
		<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">You don't need a PhD.</h2>
		<p class="mt-3 max-w-2xl text-muted-foreground">
			Yeah, we need people who understand computational geometry. But that's not all. Here's the
			full picture.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
			<div class="rounded-lg border border-border p-6">
				<FlaskConical class="size-5 text-muted-foreground" />
				<h3 class="mt-3 font-semibold">Research & Algorithms</h3>
				<p class="mt-2 text-sm text-muted-foreground">
					Mesh-to-CAD surface reconstruction, point cloud processing, automated segmentation. If
					these words excite you, we need your brain.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<Server class="size-5 text-muted-foreground" />
				<h3 class="mt-3 font-semibold">Backend & Infrastructure</h3>
				<p class="mt-2 text-sm text-muted-foreground">
					This site needs a proper backend. Model hosting, user accounts, version control for 3D
					files. Right now it's static. It shouldn't stay that way.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<Wrench class="size-5 text-muted-foreground" />
				<h3 class="mt-3 font-semibold">Tooling & Automation</h3>
				<p class="mt-2 text-sm text-muted-foreground">
					Build pipelines, file conversion scripts, mesh validation, Blender add-ons. Anything that
					makes the workflow faster and more reliable.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<Lightbulb class="size-5 text-muted-foreground" />
				<h3 class="mt-3 font-semibold">Ideas & Direction</h3>
				<p class="mt-2 text-sm text-muted-foreground">
					Not a coder? You can still help by sharing workflows from your experience or pointing us
					to papers and tools we haven't found yet.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<ClipboardList class="size-5 text-muted-foreground" />
				<h3 class="mt-3 font-semibold">Testing & Feedback</h3>
				<p class="mt-2 text-sm text-muted-foreground">
					Got a printer? Test our converted files, report what works and what doesn't. Real-world
					feedback from actual prints is worth more than any simulation.
				</p>
			</div>
		</div>
	</section>

	<!-- Open Source Philosophy -->
	<section class="py-12 md:py-16">
		<div class="max-w-3xl">
			<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Open source, always.</h2>
			<p class="mt-4 text-lg text-muted-foreground">
				Every tool, every script, every piece of research stays open. Linux did it for servers.
				Blender did it for 3D art. We're doing it for 3D manufacturing.
			</p>
			<p class="mt-4 text-lg text-muted-foreground">
				The enterprise tools charge thousands for knowledge that should be free. We're building the
				alternative. Together, in the open, for everyone.
			</p>
		</div>
	</section>

	<!-- CTA -->
	<section class="py-16 md:py-24">
		<div class="rounded-2xl bg-foreground px-6 py-14 text-center text-background md:px-12 md:py-20">
			<h2 class="text-3xl font-bold tracking-tight md:text-4xl">
				Ready to hack on something real?
			</h2>
			<p class="mx-auto mt-4 max-w-xl text-lg text-background/70">
				Check out the repos, pick an issue, or come say hi on Discord. We don't bite.
			</p>
			<div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<a
					href={socials.github}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-background/90"
				>
					View our repos
					<ArrowRight class="size-4" />
				</a>
			</div>
		</div>
	</section>
</div>
