<script lang="ts">
	import { getAllPrintableModels } from '$lib/data/printable-models';

	const printableCount = getAllPrintableModels().length;
</script>

<section class="py-12 md:py-16">
	<div
		class="relative overflow-hidden rounded-2xl bg-foreground px-6 py-14 text-background sm:px-10 md:px-14 md:py-20"
	>
		<!-- Subtle grid background -->
		<div class="pointer-events-none absolute inset-0 opacity-[0.04]">
			<svg width="100%" height="100%" class="h-full w-full">
				<defs>
					<pattern
						id="community-grid"
						x="0"
						y="0"
						width="40"
						height="40"
						patternUnits="userSpaceOnUse"
					>
						<path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" stroke-width="0.5" />
					</pattern>
				</defs>
				<rect width="100%" height="100%" fill="url(#community-grid)" />
			</svg>
		</div>

		<div class="relative">
			<p class="text-xs font-medium tracking-[0.2em] text-background/50 uppercase">
				Community Builds
			</p>

			<h3 class="mt-6 text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
				Your build belongs here.
			</h3>
			<p class="mt-4 max-w-lg text-base text-background/70 md:text-lg">
				Nobody's posted yet. That means whoever prints first gets to be the one everyone else
				references. Download a model, build it, photograph it, and we'll put it right here.
			</p>

			<!-- Steps -->
			<div class="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
				<div class="flex items-start gap-3">
					<span
						class="flex size-7 shrink-0 items-center justify-center rounded-full border border-background/20 text-xs font-medium text-background/70"
						>1</span
					>
					<div>
						<p class="text-sm font-medium">Pick a model</p>
						<p class="mt-0.5 text-xs text-background/50">
							{printableCount} ready to print, 600+ meshes to explore
						</p>
					</div>
				</div>
				<div class="flex items-start gap-3">
					<span
						class="flex size-7 shrink-0 items-center justify-center rounded-full border border-background/20 text-xs font-medium text-background/70"
						>2</span
					>
					<div>
						<p class="text-sm font-medium">Print and assemble</p>
						<p class="mt-0.5 text-xs text-background/50">Guides included, print at your own pace</p>
					</div>
				</div>
				<div class="flex items-start gap-3">
					<span
						class="flex size-7 shrink-0 items-center justify-center rounded-full border border-background/20 text-xs font-medium text-background/70"
						>3</span
					>
					<div>
						<p class="text-sm font-medium">Show it off</p>
						<p class="mt-0.5 text-xs text-background/50">
							Post your build, get featured on the site
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>
