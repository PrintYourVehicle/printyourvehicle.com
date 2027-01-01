<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { ArrowUpRight, ExternalLink } from '@lucide/svelte';
	import leepuPitbull from '$lib/assets/images/about/leepu_pitbull.webp';
	import countingCars from '$lib/assets/images/about/counting_cars.webp';
</script>

<SEO
	title="About — Print Your Vehicle"
	description="The story behind Print Your Vehicle. From watching car shows as a kid to building a free platform for 3D printable car models."
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 md:py-16 lg:px-0">
	<!-- Header -->
	<section class="mb-10">
		<p class="font-mono text-sm tracking-widest text-muted-foreground">ABOUT</p>
		<h1 class="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
			Building vehicles, building memories.
		</h1>
		<p class="mt-4 max-w-3xl text-lg leading-relaxed text-muted-foreground">
			From makerspaces to garages, empowering enthusiasts to build vehicles using everyday printers,
			CNC machines, or 3D printers.
		</p>
	</section>

	<!-- The Backstory -->
	<section class="mb-10 border-t border-border pt-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">Where it started</h2>
		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			I grew up watching shows like <em>Counting Cars</em> and <em>Leepu & Pitbull</em>. Those shows
			weren't just about cars, they were about passion, creativity, and the connection between the
			people building them. Our generation shares a deep bond with cars that goes beyond just
			driving. It's about dreaming, designing, and building something unique.
		</p>

		<!-- Image placeholder for Leepu & Pitbull / Counting Cars -->
		<div class="mt-6 grid gap-3 sm:grid-cols-2">
			<a
				href="https://en.wikipedia.org/wiki/Leepu_%26_Pitbull"
				target="_blank"
				rel="noopener noreferrer"
				class="overflow-hidden rounded-lg border border-border transition-opacity hover:opacity-90"
			>
				<img src={leepuPitbull} alt="Leepu & Pitbull" class="aspect-video w-full object-cover" />
			</a>
			<a
				href="https://en.wikipedia.org/wiki/Counting_Cars"
				target="_blank"
				rel="noopener noreferrer"
				class="overflow-hidden rounded-lg border border-border transition-opacity hover:opacity-90"
			>
				<img src={countingCars} alt="Counting Cars" class="aspect-video w-full object-cover" />
			</a>
		</div>

		<div class="mt-6 max-w-3xl space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
			<p>The question that kept coming back was simple:</p>
			<blockquote
				class="border-l-2 border-foreground/30 pl-4 text-base font-medium text-foreground/80 italic"
			>
				What if we could make it possible for anyone, anywhere, to build their dream vehicle?
			</blockquote>
			<p>
				Not a toy. Not a poster. An actual car, or at least a stunning scale model of one, built
				with your own hands in your own garage.
			</p>
		</div>
	</section>

	<!-- The Inspiration -->
	<section class="mb-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">The spark</h2>
		<div class="mt-4 max-w-3xl space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
			<p>
				The inspiration came from car buck sellers and digital file stores on Facebook, where people
				showed that with just cardboard and a home printer, you could start building cars. That blew
				my mind. People were actually doing it, printing templates, cutting cardboard, shaping body
				panels in their living rooms.
			</p>
			<p>
				But it was scattered. A PDF here, a YouTube video there, someone's random Facebook group.
				There was no single place that brought together the models, the tools, the guidance, and the
				community. That's the gap.
			</p>
			<p>
				<strong class="text-foreground">Print Your Vehicle</strong> is the answer to that gap. A
				platform where anyone can access software, 3D models, and guidance to make this dream a
				reality. We're making the complex technology involved in this process obsolete to just a few
				clicks, so users can focus on the <em>build</em>.
			</p>
		</div>
	</section>

	<!-- Why It Matters -->
	<section class="mb-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">Why it matters</h2>
		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			This isn't just about cars. It's about what happens when you build one.
		</p>
		<div class="mt-5 grid gap-3 md:grid-cols-3">
			<div class="rounded-lg border border-border p-5">
				<h3 class="text-sm font-semibold">It's LEGO for grown-ups</h3>
				<p class="mt-1.5 text-sm text-muted-foreground">
					Imagine a father and son bringing a dream project to life together. Or a group of friends
					working on the ultimate DIY car. The memories you make during the build, you can't put a
					price on that.
				</p>
			</div>
			<div class="rounded-lg border border-border p-5">
				<h3 class="text-sm font-semibold">Accessible everywhere</h3>
				<p class="mt-1.5 text-sm text-muted-foreground">
					In places where custom cars are a luxury, DIY options make it possible for everyone to
					dream big. A 3D printer and some filament is all you need to start.
				</p>
			</div>
			<div class="rounded-lg border border-border p-5">
				<h3 class="text-sm font-semibold">Open by default</h3>
				<p class="mt-1.5 text-sm text-muted-foreground">
					Every model free for builders. Every tool open source. This isn't a company gating your
					hobby behind a paywall. It's a community project built in the open.
				</p>
			</div>
		</div>
	</section>

	<!-- What We Have Today -->
	<section class="mb-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">Where we are today</h2>
		<div class="mt-4 max-w-3xl space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
			<p>
				We've built a free library of 600+ detailed car meshes, with the panel gaps, the badges and
				the body lines all there.
			</p>
			<p>
				The catch right now? These are triangle meshes, they look perfect but can't be printed
				directly. They need to be converted into printable geometry. That's the hard problem we're
				solving. Some of it is being done manually by the community, and we're simultaneously
				<a href="/research" class="underline hover:text-foreground"
					>researching automated pipelines</a
				>
				to do it at scale.
			</p>
			<p>
				The first ready-to-print models came from generous people in the 3D printing car community
				on Facebook who donated their converted files. Without them, we'd still be staring at
				unprintable triangles.
			</p>
			<p>
				Now our own pipeline has delivered its first two cars: the
				<a href="/models/ready-to-print/peel-p50" class="underline hover:text-foreground"
					>Peel P50</a
				>
				and the
				<a
					href="/models/ready-to-print/lamborghini-miura-p400"
					class="underline hover:text-foreground">Lamborghini Miura P400</a
				>. Next we make it cheaper to run and more precise, car by car.
			</p>
		</div>
	</section>

	<!-- The Big Vision -->
	<section class="mb-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">The bigger picture</h2>
		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			Right now it's scale models. But the long-term vision hasn't changed from day one:
		</p>
		<div class="mt-4 max-w-3xl space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
			<p>
				<strong class="text-foreground">Phase 1 (now):</strong> Build the mesh library. Get the community
				printing scale models. Prove the conversion pipeline works.
			</p>
			<p>
				<strong class="text-foreground">Phase 2:</strong> Automate mesh-to-print conversion at scale.
				Every car in the library becomes instantly printable.
			</p>
			<p>
				<strong class="text-foreground">Phase 3:</strong> The software layer. A proper desktop app where
				you pick a car, configure scale and material, and it spits out print-ready files with assembly
				guides. Plug in brand collabs, community designs, and marketplace features. Make the whole process
				one-click simple.
			</p>
			<p>
				<strong class="text-foreground">Phase 4:</strong> 🤫 Founder's secret. Will be told later.
			</p>
		</div>
		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			It's ambitious. But it started with a kid watching car shows and thinking "I want to build
			that." Now we're making it possible for everyone.
		</p>
	</section>

	<!-- Cool Stuff / References -->
	<section class="mb-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">Stuff that inspired this</h2>
		<p class="mt-3 text-sm text-muted-foreground">
			Some links that capture the spirit of what we're building towards.
		</p>
		<div class="mt-4 space-y-2.5">
			<a
				href="https://www.topgear.com/car-news/retro/meet-uncle-buck-man-wholl-help-make-your-dream-classic"
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground"
			>
				<ExternalLink class="size-3.5 shrink-0 text-muted-foreground" />
				<span>Meet Uncle Buck, the man who'll help make your dream classic (Top Gear)</span>
			</a>
			<a
				href="https://www.youtube.com/watch?v=9HMOiXl-rag"
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground"
			>
				<ExternalLink class="size-3.5 shrink-0 text-muted-foreground" />
				<span>Easy Method to Make Supercar Bodies from Scratch (Brough Built)</span>
			</a>
			<a
				href="https://youtu.be/xhtIVXgEt18?si=5Rh_fbQfwL2xLupj"
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground"
			>
				<ExternalLink class="size-3.5 shrink-0 text-muted-foreground" />
				<span>How to Make a Buck & Fiberglass Molds (Sonett Engineering)</span>
			</a>
			<a
				href="https://youtu.be/AnZhVWyDlbM?si=s9e6_9TtdUFgkG_F"
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center gap-2 text-sm font-medium transition-colors hover:text-foreground"
			>
				<ExternalLink class="size-3.5 shrink-0 text-muted-foreground" />
				<span>Can You Build a Car from Scratch? One Man's Journey (BuilderCreator)</span>
			</a>
		</div>
	</section>

	<!-- CTA -->
	<section class="mb-8">
		<p class="max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			If this resonates, even a little, there's probably something you can do. Convert a mesh. Write
			code. Share this with someone who has a 3D printer. Print a model and show it off. Everything
			helps. This is early, rough, but real and moving.
		</p>
		<div class="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
			<a
				href="/help-us"
				class="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
			>
				See how you can help
				<ArrowUpRight class="size-4" />
			</a>
			<a
				href="/models"
				class="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
			>
				Browse the mesh library
				<ArrowUpRight class="size-4" />
			</a>
		</div>
	</section>

	<div class="h-8"></div>
</div>
