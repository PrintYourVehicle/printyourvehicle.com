<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { ArrowRight, Box, Code, Heart, Megaphone } from '@lucide/svelte';
	import { socials } from '$lib/socials';
	import heroImg from '$lib/assets/images/help-us/01_vintage.webp';
</script>

<SEO
	title="Help Us Build the Largest Free Car Model Library"
	description="Contribute to Print Your Vehicle. Donate models, share 3D scans, fund research, or spread the word. Every contribution helps."
	jsonLd={[
		{
			'@context': 'https://schema.org',
			'@type': 'FAQPage',
			mainEntity: [
				{
					'@type': 'Question',
					name: 'How can I contribute 3D car models?',
					acceptedAnswer: {
						'@type': 'Answer',
						text: 'Submit your 3D car meshes via our GitHub repository. We accept Blender, OBJ, STL, FBX, and glTF formats. All contributions are credited and free for personal use under the Print Your Vehicle License.'
					}
				},
				{
					'@type': 'Question',
					name: 'Are the 3D car models free to use?',
					acceptedAnswer: {
						'@type': 'Answer',
						text: 'Yes, all models on Print Your Vehicle are free for individuals to download, print and build for personal use. No account or signup required. Other sites and businesses need permission first.'
					}
				},
				{
					'@type': 'Question',
					name: 'What skills are needed to help?',
					acceptedAnswer: {
						'@type': 'Answer',
						text: 'We need help across four areas: 3D modelling and retopology, software development (Python, Blender scripting), community building and social media, and financial support for server and equipment costs.'
					}
				}
			]
		}
	]}
/>

<div class="mx-auto px-4 sm:px-6 md:w-9/12 lg:px-0">
	<!-- Hero Section -->
	<section class="py-16 md:py-24">
		<div class="max-w-3xl">
			<p class="font-mono text-sm tracking-widest text-muted-foreground">OPEN TO EVERYONE</p>
			<h1 class="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
				This is a community,<br />not a company.
			</h1>
			<p class="mt-6 text-lg text-muted-foreground md:text-xl">
				Whether you're a 3D designer, a developer, a content creator, or someone with a printer and
				too much free time, there's something here for you. Everyone who contributes helps this go
				from a niche project to something real and mainstream.
			</p>
		</div>
	</section>

	<!-- Hero image -->
	<section class="overflow-hidden rounded-xl">
		<img
			src={heroImg}
			alt="Community of builders working together"
			class="aspect-video w-full object-contain"
		/>
	</section>

	<!-- Ways to Help Grid -->
	<section class="py-16 md:py-24">
		<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Pick your lane.</h2>
		<p class="mt-3 max-w-2xl text-muted-foreground">
			There's no single "right way" to contribute. Here are the four pillars that keep this project
			moving forward. Find the one that fits you best.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2">
			<!-- Models & 3D Scans -->
			<a
				href="/help-us/models-and-3d-scans"
				class="group flex flex-col justify-between rounded-lg border border-border p-6 transition-colors hover:bg-muted md:p-8"
			>
				<div>
					<div
						class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
					>
						<Box class="size-5" />
					</div>
					<h3 class="mt-4 text-xl font-semibold">Models & 3D Scans</h3>
					<p class="mt-2 text-muted-foreground">
						Got vehicle scans, printable models, or original designs? The 3D community is one of the
						biggest pillars keeping this project moving.
					</p>
				</div>
				<div
					class="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground"
				>
					Learn more
					<ArrowRight class="size-3 transition-transform group-hover:translate-x-1" />
				</div>
			</a>

			<!-- Research & Tech -->
			<a
				href="/help-us/research-and-tech"
				class="group flex flex-col justify-between rounded-lg border border-border p-6 transition-colors hover:bg-muted md:p-8"
			>
				<div>
					<div
						class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
					>
						<Code class="size-5" />
					</div>
					<h3 class="mt-4 text-xl font-semibold">Research & Tech</h3>
					<p class="mt-2 text-muted-foreground">
						Hard engineering problems, open-source tooling, and mesh conversion pipelines. If you
						write code or know your way around 3D geometry, this is where you fit.
					</p>
				</div>
				<div
					class="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground"
				>
					Learn more
					<ArrowRight class="size-3 transition-transform group-hover:translate-x-1" />
				</div>
			</a>

			<!-- Funds -->
			<a
				href="/help-us/funds"
				class="group flex flex-col justify-between rounded-lg border border-border p-6 transition-colors hover:bg-muted md:p-8"
			>
				<div>
					<div
						class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
					>
						<Heart class="size-5" />
					</div>
					<h3 class="mt-4 text-xl font-semibold">Funds</h3>
					<p class="mt-2 text-muted-foreground">
						Open source means nobody owes us anything. But if you love this domain and want to help
						cover compute, hosting, or designer time, it goes a long way.
					</p>
				</div>
				<div
					class="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground"
				>
					Learn more
					<ArrowRight class="size-3 transition-transform group-hover:translate-x-1" />
				</div>
			</a>

			<!-- Socials -->
			<a
				href="/help-us/socials"
				class="group flex flex-col justify-between rounded-lg border border-border p-6 transition-colors hover:bg-muted md:p-8"
			>
				<div>
					<div
						class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
					>
						<Megaphone class="size-5" />
					</div>
					<h3 class="mt-4 text-xl font-semibold">Socials & Community</h3>
					<p class="mt-2 text-muted-foreground">
						Content creators, Discord mods, community managers. Without people talking about this
						and sharing it, even the best work stays invisible.
					</p>
				</div>
				<div
					class="mt-6 flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors group-hover:text-foreground"
				>
					Learn more
					<ArrowRight class="size-3 transition-transform group-hover:translate-x-1" />
				</div>
			</a>
		</div>
	</section>

	<!-- Bottom CTA -->
	<section class="pb-16 md:pb-24">
		<div class="rounded-2xl bg-foreground px-6 py-14 text-center text-background md:px-12 md:py-20">
			<h2 class="text-3xl font-bold tracking-tight md:text-4xl">You don't need to be an expert.</h2>
			<p class="mx-auto mt-4 max-w-xl text-lg text-background/70">
				Just pick something you're good at and show up. That's how open source works.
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
