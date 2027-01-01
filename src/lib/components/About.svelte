<script lang="ts">
	const GAP = 16;
	const STROKE_WIDTH = 1;
	const PLUS_SIZE = 6;

	import { getAllPrintableModels } from '$lib/data/printable-models';
	import aboutImg1 from '$lib/assets/images/home/1_door.webp';
	import aboutImg2 from '$lib/assets/images/home/2_parts.webp';
	import aboutImg3 from '$lib/assets/images/home/3_printed_car.webp';

	const printableCount = getAllPrintableModels().length;
</script>

<section class="pt-16 pb-8 md:pt-24 md:pb-12">
	<!-- Hero Section -->
	<section class="relative overflow-hidden py-10 md:py-12 lg:py-15">
		<div>
			<h2 class="text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
				A different<br />kind of project.
			</h2>
			<p class="mt-4 max-w-2xl text-2xl text-muted-foreground md:text-3xl">
				3D printable vehicle models. Full scale. Free for every builder.
			</p>
		</div>
		<!-- Background decoration -->
		<div
			class="absolute -inset-40 z-[-1] [mask-image:radial-gradient(circle_at_center,black_0%,black_20%,transparent_80%)]"
		>
			<svg width="100%" height="100%" class="h-full w-full text-foreground/[0.05]">
				<defs>
					<pattern
						id="plus-pattern"
						x="0"
						y="0"
						width={GAP}
						height={GAP}
						patternUnits="userSpaceOnUse"
					>
						<line
							x1={GAP / 2}
							y1={(GAP - PLUS_SIZE) / 2}
							x2={GAP / 2}
							y2={(GAP + PLUS_SIZE) / 2}
							stroke="currentColor"
							stroke-width={STROKE_WIDTH}
						/>
						<line
							x1={(GAP - PLUS_SIZE) / 2}
							y1={GAP / 2}
							x2={(GAP + PLUS_SIZE) / 2}
							y2={GAP / 2}
							stroke="currentColor"
							stroke-width={STROKE_WIDTH}
						/>
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#plus-pattern)" />
			</svg>
		</div>
	</section>

	<!-- Stats Section -->
	<section class="border-y py-5">
		<h2 class="font-mono text-sm font-semibold tracking-widest text-accent-foreground">
			RIGHT NOW
		</h2>
		<div class="mt-6 grid grid-cols-2 gap-8 md:grid-cols-4">
			<div>
				<h3 class="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">600+</h3>
				<p class="mt-1 font-medium text-muted-foreground">Car meshes</p>
			</div>
			<div>
				<h3 class="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">
					{printableCount}
				</h3>
				<p class="mt-1 font-medium text-muted-foreground">Print-ready models</p>
			</div>
			<div>
				<h3 class="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">1:1</h3>
				<p class="mt-1 font-medium text-muted-foreground">Scale ratio</p>
			</div>
			<div>
				<h3 class="text-4xl font-medium tracking-tight md:text-5xl lg:text-6xl">100%</h3>
				<p class="mt-1 font-medium text-muted-foreground">Free for builders</p>
			</div>
		</div>
	</section>

	<!-- Mission Section - text left, image right -->
	<section class="py-10 md:py-12 lg:py-15">
		<div class="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
			<div class="space-y-5 md:space-y-8 lg:space-y-10">
				<p class="text-lg">
					Most 3D printing projects top out at figurines and phone cases. We wanted to print cars.
					Not toy cars. Actual, full-scale body panels you can bolt onto a frame and drive.
				</p>

				<h2 class="text-2xl font-medium tracking-tight md:text-3xl">
					People said it wasn't practical. We disagreed.
				</h2>
				<p class="text-lg">
					Printers got bigger. Filament got cheaper. The only thing missing was the files. So we
					started building a library of accurate car meshes, converting them into printable
					geometry, and giving it all away for free. No subscriptions, no locked tiers. You
					download, you print, you build.
				</p>
			</div>
			<div
				class="flex h-[280px] items-center justify-center overflow-hidden rounded-lg bg-muted md:h-[320px]"
			>
				<img src={aboutImg1} alt="3D printed vehicle panel" class="h-full w-full object-cover" />
			</div>
		</div>
	</section>

	<!-- Vision Section - image left, text right -->
	<section class="py-10 md:py-12 lg:py-15">
		<div class="grid gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
			<div
				class="order-2 flex h-[280px] items-center justify-center overflow-hidden rounded-lg md:order-1 md:h-[320px]"
			>
				<img
					src={aboutImg2}
					alt="3D printed car parts in various colors"
					class="h-full w-full object-contain"
				/>
			</div>
			<div class="order-1 space-y-5 md:order-2 md:space-y-8 lg:space-y-10">
				<p class="text-lg">
					We started because we love cars and we love making things with our hands. We split our
					cars into parts your printer can handle, so you can put a full-size one together at home.
				</p>

				<h2 class="text-2xl font-medium tracking-tight md:text-3xl">
					Not a company. Just people who build.
				</h2>

				<p class="text-lg">
					Everything is free for builders and community-driven. The Peel P50, the Miura, the Jesko,
					the Countach, the F1 car, all free. If you want to contribute a model, fix a file, or just
					print something cool and post it, you're already one of us.
				</p>
			</div>
		</div>
	</section>

	<!-- Team/Community Section -->
	<section class="py-10 md:py-12 lg:py-15">
		<div class="grid gap-8 md:grid-cols-2 md:gap-10 lg:gap-16">
			<div class="order-2 md:order-1">
				<h2 class="text-4xl font-semibold tracking-tight md:text-4xl">Built by enthusiasts</h2>
				<p class="mt-5 text-lg md:mt-6">
					A small group of car nerds, 3D printing hobbyists, and engineers. We design the models,
					write the guides, test the prints, and put it all out there. The hard part is the
					mesh-to-print conversion pipeline. It works on its first cars now, and we're making it
					cheaper and more precise. If you know your way around Blender, computational geometry, or
					just have a printer and want to test files, come hang out.
				</p>
			</div>
			<div
				class="order-1 flex h-[280px] items-center justify-center overflow-hidden rounded-lg bg-muted md:order-2 md:h-[320px]"
			>
				<img
					src={aboutImg3}
					alt="3D printed car body on workbench"
					class="h-full w-full object-cover"
				/>
			</div>
		</div>
	</section>
</section>
