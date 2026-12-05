<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
</script>

<section class="py-16 md:py-24">
	<div>
		<h2 class="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
			3D Scan Donations
		</h2>

		<div class="mt-10 grid gap-12 border-t border-border pt-10 md:grid-cols-2 md:gap-16">
			<div>
				<h3 class="text-2xl font-medium tracking-tight md:text-3xl">
					Got access to a scanner?<br />That's the hardest part sorted.
				</h3>
				<p class="mt-5 text-muted-foreground">
					The biggest bottleneck in this project isn't printing or assembly. It's getting accurate
					3D data of real vehicles. Industrial scanners are expensive and most of us don't have
					access to one. If you do, a single scan from you could unlock an entire car for thousands
					of builders.
				</p>

				<a
					href="/help-us"
					class="group mt-6 inline-flex items-center gap-1 text-sm font-medium transition-colors hover:text-muted-foreground"
				>
					Learn how to contribute
					<ArrowRight class="size-3.5 transition-transform group-hover:translate-x-0.5" />
				</a>
			</div>

			<div class="flex flex-col justify-center gap-8">
				<div>
					<p class="text-[11px] tracking-[0.15em] text-muted-foreground uppercase">What we need</p>
					<p class="mt-2 text-sm leading-relaxed">
						Raw 3D scans of real vehicles. Body panels, interiors, wheels, chassis. Doesn't need to
						be perfect. We handle all the cleanup and conversion to printable files.
					</p>
				</div>
				<div class="border-t border-border pt-8">
					<p class="text-[11px] tracking-[0.15em] text-muted-foreground uppercase">
						What happens next
					</p>
					<p class="mt-2 text-sm leading-relaxed">
						Your scan gets converted into a print-ready model, published for free under your name.
						You get full credit on the model page. Someone, somewhere, prints their dream car
						because of you.
					</p>
				</div>
			</div>
		</div>
	</div>
</section>
