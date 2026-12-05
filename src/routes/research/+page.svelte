<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import {
		AlertTriangle,
		ArrowRight,
		CheckCircle2,
		FlaskConical,
		Printer,
		Search,
		Users,
		Wrench
	} from '@lucide/svelte';
	import { socials } from '$lib/socials';

	import minimumInterventionPipeline from '$lib/assets/images/rd/minimum_intervention_pipeline.svg';
	import materialChunksToSolid from '$lib/assets/images/rd/material_chunks_to_solid.svg';
	import facetingExplainer from '$lib/assets/images/rd/faceting_explainer.svg';
	import repairIntent from '$lib/assets/images/rd/repair_intent.svg';

	import valkyriePrintProof from '$lib/assets/images/rd/valkyrie_print_proof.png';
	import gemeraSurfaceAudit from '$lib/assets/images/rd/gemera_surface_audit.png';
</script>

<SEO
	title="R&D: Game Mesh to Printable Vehicle Geometry | PYV"
	description="Our open research into finding the shortest path from game-derived vehicle geometry to a printable 1:1 model."
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 md:py-16 lg:px-0">
	<!-- Hero -->
	<section class="mb-14">
		<div class="flex flex-wrap items-center gap-2">
			<p class="font-mono text-sm tracking-widest text-muted-foreground">RESEARCH & DEVELOPMENT</p>

			<span
				class="rounded-full border border-border bg-muted/40 px-2.5 py-1 text-[11px] font-medium text-muted-foreground"
			>
				UPDATED AFTER PHYSICAL PRINT + STL TESTS
			</span>
		</div>

		<h1 class="mt-4 max-w-4xl text-4xl font-semibold tracking-tight md:text-5xl">
			How little do we actually need to change?
		</h1>

		<p class="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
			We started by trying to rebuild every game mesh into clean quad geometry. Then someone printed
			one almost directly.
		</p>

		<p class="mt-3 max-w-3xl text-lg leading-relaxed text-muted-foreground">
			That changed the question. We are no longer trying to rebuild everything. We are trying to
			detect what is actually wrong with each part, then apply the smallest possible fix.
		</p>

		<div class="mt-7 grid gap-3 sm:grid-cols-3">
			<div class="rounded-lg border border-border bg-muted/20 px-4 py-3">
				<p class="text-lg font-semibold">600+</p>
				<p class="mt-0.5 text-xs text-muted-foreground">vehicle meshes in the current dataset</p>
			</div>

			<div class="rounded-lg border border-border bg-muted/20 px-4 py-3">
				<p class="text-lg font-semibold">1:1 scale</p>
				<p class="mt-0.5 text-xs text-muted-foreground">full-size vehicle geometry is the target</p>
			</div>

			<div class="rounded-lg border border-border bg-muted/20 px-4 py-3">
				<p class="text-lg font-semibold">Physical print confirmed</p>
				<p class="mt-0.5 text-xs text-muted-foreground">the first assumption already failed</p>
			</div>
		</div>
	</section>

	<!-- Short version -->
	<section class="mb-12 rounded-xl border border-border bg-muted/30 p-5 sm:p-6">
		<p class="font-mono text-xs font-medium tracking-widest text-muted-foreground">SHORT VERSION</p>

		<p class="mt-3 max-w-4xl text-[15px] leading-[1.8] text-foreground">
			Triangles do not make a model unprintable. Some game parts are already closed solids once
			their material-separated geometry is joined correctly. Other parts are open or damaged. Some
			are printable but use triangles that are too large for a smooth 1:1 body surface.
		</p>

		<p class="mt-3 max-w-4xl text-[15px] leading-[1.8] text-muted-foreground">
			So the job is no longer <strong class="text-foreground">"convert everything"</strong>. The job
			is <strong class="text-foreground">"find what this part needs"</strong>.
		</p>
	</section>

	<!-- What changed -->
	<section class="mb-12 border-t border-border pt-10">
		<div class="flex items-start gap-3">
			<div
				class="flex size-9 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<FlaskConical class="size-4" />
			</div>

			<div>
				<h2 class="text-xl font-semibold tracking-tight md:text-2xl">What changed</h2>

				<p class="mt-1 text-sm text-muted-foreground">Our first theory was too broad.</p>
			</div>
		</div>

		<div class="mt-6 grid gap-4 md:grid-cols-2">
			<div class="rounded-xl border border-border p-5">
				<div class="flex items-center gap-2 text-sm font-semibold">
					<AlertTriangle class="size-4" />
					What we assumed
				</div>

				<div class="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
					<p>Triangle meshes had to be converted into quads before printing.</p>
					<p>Game body panels had no usable thickness.</p>
					<p>Most parts needed heavy reconstruction before they could reach a slicer.</p>
				</div>
			</div>

			<div class="rounded-xl border border-border bg-muted/20 p-5">
				<div class="flex items-center gap-2 text-sm font-semibold">
					<CheckCircle2 class="size-4" />
					What the tests show now
				</div>

				<div class="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
					<p>Triangles are valid printable geometry.</p>
					<p>Some parts already form a closed volume after cleanup and seam welding.</p>
					<p>Surface reconstruction is only needed when the real geometry is too coarse.</p>
				</div>
			</div>
		</div>

		<div class="mt-6 overflow-hidden rounded-xl border border-border bg-muted/20">
			<img
				src={minimumInterventionPipeline}
				alt="Diagram showing the new minimum intervention mesh-to-print pipeline"
				class="w-full"
			/>
		</div>
	</section>

	<!-- Valkyrie discovery -->
	<section class="mb-12">
		<div class="grid gap-7 md:grid-cols-[0.9fr_1.1fr] md:items-start">
			<div>
				<p class="font-mono text-xs tracking-widest text-muted-foreground">
					THE TEST THAT CHANGED THE DIRECTION
				</p>

				<h2 class="mt-3 text-xl font-semibold tracking-tight md:text-2xl">
					The Valkyrie wing was already much closer to printable than we thought.
				</h2>

				<div class="mt-4 space-y-4 text-[15px] leading-[1.8] text-muted-foreground">
					<p>
						A member of our Discord downloaded the Aston Martin Valkyrie AMR Pro geometry, separated
						the body panels, split them for his printer, repaired only the pieces that needed it,
						and started printing.
					</p>

					<p>
						We then inspected the same type of geometry ourselves. After removing render-only
						details, joining the real wing geometry and merging coincident vertices, the part
						became:
					</p>
				</div>

				<div class="mt-5 grid grid-cols-2 gap-3">
					<div class="rounded-lg border border-border px-4 py-3">
						<p class="font-mono text-lg font-semibold">0</p>
						<p class="text-xs text-muted-foreground">boundary edges</p>
					</div>

					<div class="rounded-lg border border-border px-4 py-3">
						<p class="font-mono text-lg font-semibold">0</p>
						<p class="text-xs text-muted-foreground">open loops</p>
					</div>

					<div class="rounded-lg border border-border px-4 py-3">
						<p class="font-mono text-lg font-semibold">1</p>
						<p class="text-xs text-muted-foreground">connected shell</p>
					</div>

					<div class="rounded-lg border border-border px-4 py-3">
						<p class="font-mono text-lg font-semibold">YES</p>
						<p class="text-xs text-muted-foreground">watertight</p>
					</div>
				</div>

				<div class="mt-5 rounded-lg border border-border bg-muted/30 p-4">
					<p class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
						In simple terms
					</p>

					<p class="mt-2 text-sm leading-relaxed text-foreground">
						The wing was not missing a body. The useful geometry was split across different render
						objects. Once those pieces were joined correctly, the volume was already there.
					</p>
				</div>
			</div>

			<div class="overflow-hidden rounded-xl border border-border bg-muted/20">
				<img
					src={valkyriePrintProof}
					alt="Physical Valkyrie print pieces and STL Splitter assembly reference"
					class="w-full"
				/>
			</div>
		</div>
	</section>

	<!-- Game asset structure -->
	<section class="mb-12 border-t border-border pt-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">
			A Blender object is not always a physical part.
		</h2>

		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			The extracted assets are often organised for rendering. A single wing, bumper or door can be
			split into separate meshes because different areas use different materials.
		</p>

		<div class="mt-6 grid gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
			<div class="overflow-hidden rounded-xl border border-border bg-muted/20">
				<img
					src={materialChunksToSolid}
					alt="Diagram showing multiple material chunks joining into one watertight physical part"
					class="w-full"
				/>
			</div>

			<div class="space-y-4 text-[15px] leading-[1.8] text-muted-foreground">
				<p>
					You may see objects named <code class="text-foreground">carPaint</code>,
					<code class="text-foreground">carbonFiber</code>,
					<code class="text-foreground">plastic</code>,
					<code class="text-foreground">livery</code>,
					<code class="text-foreground">screw</code> and more.
				</p>

				<p>
					Some are real geometry. Some are render overlays or small details. The names alone are not
					enough to decide what should be removed.
				</p>

				<p>
					In the Valkyrie test, a seam weld of only
					<strong class="text-foreground">0.01 mm</strong> was enough to connect the useful material chunks
					during our audit.
				</p>

				<div class="rounded-lg border border-border bg-muted/30 p-4">
					<p class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
						In simple terms
					</p>

					<p class="mt-2 text-sm text-foreground">
						The game may store one bumper like a puzzle. We first need to identify the pieces that
						belong to the real bumper.
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- Real problems -->
	<section class="mb-12">
		<div class="flex items-start gap-3">
			<div
				class="flex size-9 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<Search class="size-4" />
			</div>

			<div>
				<h2 class="text-xl font-semibold tracking-tight md:text-2xl">
					The real problems we are testing now
				</h2>

				<p class="mt-1 text-sm text-muted-foreground">Not every part fails in the same way.</p>
			</div>
		</div>

		<div class="mt-6 space-y-3">
			<!-- Dropdown 1 -->
			<details class="group rounded-xl border border-border bg-background">
				<summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
					<div>
						<p class="text-sm font-semibold">01. Open or broken topology</p>
						<p class="mt-1 text-xs text-muted-foreground">
							Boundary edges, bad winding, disconnected shells and other mesh faults.
						</p>
					</div>

					<span
						class="text-xl text-muted-foreground transition-transform duration-200 group-open:rotate-45"
					>
						+
					</span>
				</summary>

				<div class="border-t border-border px-5 py-5">
					<div class="max-w-3xl space-y-3 text-sm leading-[1.8] text-muted-foreground">
						<p>
							A slicer works best when a part describes a clear inside and outside. Some extracted
							parts already do this. Others have open edges or multiple shells that must be
							repaired.
						</p>

						<p>
							An open mesh is not automatically a failure. We first need to understand what the
							opening represents.
						</p>
					</div>

					<div class="mt-4 rounded-lg border border-border bg-muted/30 p-4">
						<p class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
							In simple terms
						</p>

						<p class="mt-2 text-sm text-foreground">
							The software must know where the body ends and where empty space starts.
						</p>
					</div>
				</div>
			</details>

			<!-- Dropdown 2 -->
			<details class="group rounded-xl border border-border bg-background">
				<summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
					<div>
						<p class="text-sm font-semibold">02. Surface faceting</p>
						<p class="mt-1 text-xs text-muted-foreground">
							Triangles are valid. Large triangles on curved surfaces are the problem.
						</p>
					</div>

					<span
						class="text-xl text-muted-foreground transition-transform duration-200 group-open:rotate-45"
					>
						+
					</span>
				</summary>

				<div class="border-t border-border px-5 py-5">
					<div class="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-start">
						<div class="space-y-3 text-sm leading-[1.8] text-muted-foreground">
							<p>STL files use triangles too. A triangle is not a print error.</p>

							<p>
								The issue appears when large flat triangles try to represent a smooth curved vehicle
								surface. The printer follows the actual polygon planes. It does not print Blender's
								smooth shading.
							</p>

							<p>
								This means tri-to-quad conversion alone does not restore the missing curvature. New
								surface geometry is only useful if it changes the real shape.
							</p>
						</div>

						<div class="overflow-hidden rounded-lg border border-border bg-muted/20">
							<img
								src={facetingExplainer}
								alt="Diagram explaining why large triangles on curved surfaces can create visible faceting"
								class="w-full"
							/>
						</div>
					</div>
				</div>
			</details>

			<!-- Dropdown 3 -->
			<details class="group rounded-xl border border-border bg-background">
				<summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
					<div>
						<p class="text-sm font-semibold">03. Thickness and closure</p>
						<p class="mt-1 text-xs text-muted-foreground">
							Some parts need it. Some already contain a usable volume.
						</p>
					</div>

					<span
						class="text-xl text-muted-foreground transition-transform duration-200 group-open:rotate-45"
					>
						+
					</span>
				</summary>

				<div class="border-t border-border px-5 py-5">
					<div class="max-w-3xl space-y-3 text-sm leading-[1.8] text-muted-foreground">
						<p>
							We no longer add wall thickness to every part by default. The Valkyrie test proved
							that at least some extracted parts already form a closed printable volume.
						</p>

						<p>
							If a panel is genuinely open, the correct operation depends on its use. A mould buck
							may only need a closed solid. A hollow body panel may need a controlled wall
							thickness.
						</p>
					</div>

					<div class="mt-4 rounded-lg border border-border bg-muted/30 p-4">
						<p class="text-xs font-semibold tracking-wide text-muted-foreground uppercase">
							In simple terms
						</p>

						<p class="mt-2 text-sm text-foreground">
							Do not add another wall if the model already has one.
						</p>
					</div>
				</div>
			</details>

			<!-- Dropdown 4 -->
			<details class="group rounded-xl border border-border bg-background">
				<summary class="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4">
					<div>
						<p class="text-sm font-semibold">04. Repair without destroying design intent</p>
						<p class="mt-1 text-xs text-muted-foreground">Not every open boundary is an error.</p>
					</div>

					<span
						class="text-xl text-muted-foreground transition-transform duration-200 group-open:rotate-45"
					>
						+
					</span>
				</summary>

				<div class="border-t border-border px-5 py-5">
					<div class="grid gap-6 md:grid-cols-[0.9fr_1.1fr] md:items-start">
						<div class="space-y-3 text-sm leading-[1.8] text-muted-foreground">
							<p>
								A generic STL fixer usually sees an open boundary as a hole to close. On a vehicle,
								that boundary can be an air vent, exhaust opening or wheel arch.
							</p>

							<p>
								This is why automatic repair must be conservative. Closing every hole can produce a
								technically cleaner STL while making the actual vehicle geometry worse.
							</p>
						</div>

						<div class="overflow-hidden rounded-lg border border-border bg-muted/20">
							<img
								src={repairIntent}
								alt="Diagram showing why a generic mesh fixer can incorrectly close an intentional vehicle opening"
								class="w-full"
							/>
						</div>
					</div>
				</div>
			</details>
		</div>
	</section>

	<!-- Measured tests -->
	<section class="mb-12 border-t border-border pt-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">What we have measured so far</h2>

		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			These are early tests, not universal rules. Different vehicles and different panels can use
			different geometry.
		</p>

		<div class="mt-6 grid gap-4 lg:grid-cols-3">
			<!-- Valkyrie -->
			<div class="rounded-xl border border-border p-5">
				<div class="flex items-center justify-between gap-3">
					<p class="text-sm font-semibold">Valkyrie AMR Pro rear wing</p>

					<span
						class="rounded-full bg-green-500/10 px-2.5 py-1 text-[11px] font-medium text-green-700 dark:text-green-400"
					>
						PASS AFTER CLEANUP
					</span>
				</div>

				<div class="mt-4 space-y-2 text-sm text-muted-foreground">
					<div class="flex justify-between gap-4">
						<span>Boundary edges</span>
						<strong class="font-medium text-foreground">0</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Open loops</span>
						<strong class="font-medium text-foreground">0</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Connected shells</span>
						<strong class="font-medium text-foreground">1</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Watertight</span>
						<strong class="font-medium text-foreground">Yes</strong>
					</div>
				</div>

				<p class="mt-4 text-xs leading-relaxed text-muted-foreground">
					No quad reconstruction or generated wall thickness was required for the tested wing after
					manual cleanup and seam welding.
				</p>
			</div>

			<!-- Corvette -->
			<div class="rounded-xl border border-border p-5">
				<div class="flex items-center justify-between gap-3">
					<p class="text-sm font-semibold">2023 Corvette rear</p>

					<span
						class="rounded-full bg-amber-500/10 px-2.5 py-1 text-[11px] font-medium text-amber-700 dark:text-amber-400"
					>
						NEEDS REPAIR
					</span>
				</div>

				<div class="mt-4 space-y-2 text-sm text-muted-foreground">
					<div class="flex justify-between gap-4">
						<span>Triangles</span>
						<strong class="font-medium text-foreground">~8.4k</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Boundary edges</span>
						<strong class="font-medium text-foreground">566</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Median max triangle edge</span>
						<strong class="font-medium text-foreground">~29.7 mm</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Watertight</span>
						<strong class="font-medium text-foreground">No</strong>
					</div>
				</div>

				<p class="mt-4 text-xs leading-relaxed text-muted-foreground">
					A generic online repair improved the topology but still did not produce a watertight
					model. It also filled several boundaries automatically.
				</p>
			</div>

			<!-- Gemera -->
			<div class="rounded-xl border border-border p-5">
				<div class="flex items-center justify-between gap-3">
					<p class="text-sm font-semibold">Koenigsegg Gemera fender</p>

					<span
						class="rounded-full bg-red-500/10 px-2.5 py-1 text-[11px] font-medium text-red-700 dark:text-red-400"
					>
						SURFACE CHECK
					</span>
				</div>

				<div class="mt-4 space-y-2 text-sm text-muted-foreground">
					<div class="flex justify-between gap-4">
						<span>Triangles</span>
						<strong class="font-medium text-foreground">3,537</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Boundary edges</span>
						<strong class="font-medium text-foreground">333</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Median max triangle edge</span>
						<strong class="font-medium text-foreground">~44.1 mm</strong>
					</div>

					<div class="flex justify-between gap-4">
						<span>Watertight</span>
						<strong class="font-medium text-foreground">No</strong>
					</div>
				</div>

				<p class="mt-4 text-xs leading-relaxed text-muted-foreground">
					This part shows why printability and surface quality are separate problems. The geometry
					can be repaired, but large triangles can still remain visible.
				</p>
			</div>
		</div>

		<div class="mt-6 overflow-hidden rounded-xl border border-border bg-muted/20">
			<img
				src={gemeraSurfaceAudit}
				alt="Gemera fender shown as flat geometry, STL wireframe and open boundary audit"
				class="w-full"
			/>
		</div>
	</section>

	<!-- Current pipeline -->
	<section class="mb-12">
		<div class="flex items-start gap-3">
			<div
				class="flex size-9 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<Wrench class="size-4" />
			</div>

			<div>
				<h2 class="text-xl font-semibold tracking-tight md:text-2xl">
					The current mesh-to-print pipeline
				</h2>

				<p class="mt-1 text-sm text-muted-foreground">This is the process we are testing now.</p>
			</div>
		</div>

		<div class="mt-6 space-y-3">
			<div class="flex gap-4 rounded-lg border border-border p-4">
				<div
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs text-background"
				>
					01
				</div>

				<div>
					<p class="text-sm font-semibold">Identify the physical part</p>
					<p class="mt-1 text-sm text-muted-foreground">
						Use the game collection structure and geometry to group the meshes that make one real
						panel.
					</p>
				</div>
			</div>

			<div class="flex gap-4 rounded-lg border border-border p-4">
				<div
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs text-background"
				>
					02
				</div>

				<div>
					<p class="text-sm font-semibold">Remove non-print geometry</p>
					<p class="mt-1 text-sm text-muted-foreground">
						Remove confirmed decals, liveries, screws, rivets and other geometry that should not
						become part of the printed body.
					</p>
				</div>
			</div>

			<div class="flex gap-4 rounded-lg border border-border p-4">
				<div
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs text-background"
				>
					03
				</div>

				<div>
					<p class="text-sm font-semibold">Join and weld the material chunks</p>
					<p class="mt-1 text-sm text-muted-foreground">
						Combine the real geometry and merge coincident seams.
					</p>
				</div>
			</div>

			<div class="flex gap-4 rounded-lg border border-border p-4">
				<div
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs text-background"
				>
					04
				</div>

				<div>
					<p class="text-sm font-semibold">Audit the mesh</p>
					<p class="mt-1 text-sm text-muted-foreground">
						Check boundary edges, connected shells, winding, manifold errors, degenerate faces and
						surface tessellation.
					</p>
				</div>
			</div>

			<div class="flex gap-4 rounded-lg border border-border p-4">
				<div
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs text-background"
				>
					05
				</div>

				<div>
					<p class="text-sm font-semibold">Choose the smallest repair path</p>
					<p class="mt-1 text-sm text-muted-foreground">
						Do nothing if the part is already good. Repair topology if required. Close or thicken a
						real open panel only when required. Reconstruct the surface only when faceting is too
						high.
					</p>
				</div>
			</div>

			<div class="flex gap-4 rounded-lg border border-border p-4">
				<div
					class="flex size-8 shrink-0 items-center justify-center rounded-full bg-foreground font-mono text-xs text-background"
				>
					06
				</div>

				<div>
					<p class="text-sm font-semibold">Split, slice and physically test</p>
					<p class="mt-1 text-sm text-muted-foreground">
						The final test is not a green mesh checker. It is the slicer toolpath and the physical
						printed surface.
					</p>
				</div>
			</div>
		</div>
	</section>

	<!-- What we no longer do -->
	<section class="mb-12 rounded-xl border border-border bg-muted/30 p-5 sm:p-6">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">
			What we no longer do by default
		</h2>

		<div class="mt-5 grid gap-3 md:grid-cols-3">
			<div class="rounded-lg border border-border bg-background p-4">
				<p class="text-sm font-semibold">No automatic tri-to-quad conversion</p>
				<p class="mt-2 text-xs leading-relaxed text-muted-foreground">
					Changing topology does not automatically restore missing surface curvature.
				</p>
			</div>

			<div class="rounded-lg border border-border bg-background p-4">
				<p class="text-sm font-semibold">No blanket thickness operation</p>
				<p class="mt-2 text-xs leading-relaxed text-muted-foreground">
					Some parts already contain a usable closed volume.
				</p>
			</div>

			<div class="rounded-lg border border-border bg-background p-4">
				<p class="text-sm font-semibold">No blind "fix all holes"</p>
				<p class="mt-2 text-xs leading-relaxed text-muted-foreground">
					A vehicle opening may be intentional. Repair must preserve the design.
				</p>
			</div>
		</div>
	</section>

	<!-- Current research question -->
	<section class="mb-12">
		<p class="font-mono text-xs tracking-widest text-muted-foreground">THE RESEARCH QUESTION NOW</p>

		<h2 class="mt-3 max-w-4xl text-2xl leading-snug font-semibold tracking-tight md:text-3xl">
			Given one game-derived vehicle part, what is the minimum set of operations required to make it
			manufacturable without damaging the original exterior geometry?
		</h2>

		<div class="mt-6 max-w-3xl space-y-3 text-[15px] leading-[1.8] text-muted-foreground">
			<p>
				Sometimes the answer may be <strong class="text-foreground">nothing</strong>.
			</p>

			<p>Sometimes it may be joining material chunks and welding seams.</p>

			<p>Sometimes it may be topology repair, wall generation or surface reconstruction.</p>

			<p>
				The pipeline should decide this from the geometry instead of applying the same heavy process
				to every vehicle.
			</p>
		</div>
	</section>

	<!-- Still unknown -->
	<section class="mb-12 border-t border-border pt-10">
		<h2 class="text-xl font-semibold tracking-tight md:text-2xl">What we still need to prove</h2>

		<div class="mt-5 grid gap-3 sm:grid-cols-2">
			<div class="rounded-lg border border-border p-4">
				<p class="text-sm font-medium">How common are already-closed parts?</p>
				<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">
					We need tests across more vehicles, model years and body-part types.
				</p>
			</div>

			<div class="rounded-lg border border-border p-4">
				<p class="text-sm font-medium">Can cleanup become automatic?</p>
				<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">
					Material names help, but geometry must confirm whether an object is real or render-only.
				</p>
			</div>

			<div class="rounded-lg border border-border p-4">
				<p class="text-sm font-medium">When is faceting actually visible?</p>
				<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">
					We need a practical threshold that combines triangle size, curvature and print resolution.
				</p>
			</div>

			<div class="rounded-lg border border-border p-4">
				<p class="text-sm font-medium">Can repairs preserve intentional openings?</p>
				<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">
					The system must tell the difference between a broken hole and a real vent.
				</p>
			</div>

			<div class="rounded-lg border border-border p-4">
				<p class="text-sm font-medium">What does the slicer actually do?</p>
				<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">
					We are now comparing our mesh audit against Bambu Studio toolpaths and real prints.
				</p>
			</div>

			<div class="rounded-lg border border-border p-4">
				<p class="text-sm font-medium">When is CAD reconstruction worth the cost?</p>
				<p class="mt-1.5 text-xs leading-relaxed text-muted-foreground">
					Sub-D and CAD still matter, but only when the original surface quality is not good enough.
				</p>
			</div>
		</div>
	</section>

	<!-- Contributors -->
	<section class="mb-10">
		<div class="flex items-start gap-3">
			<div
				class="flex size-9 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<Users class="size-4" />
			</div>

			<h2 class="text-xl font-semibold tracking-tight md:text-2xl">We need your help</h2>
		</div>

		<p class="mt-4 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
			This is open research. If you work with vehicle surfaces, meshes, CAD or large-format
			printing, there is probably something useful you can break for us.
		</p>

		<div class="mt-5 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
			<div class="rounded-lg border border-border px-4 py-3">
				<p class="text-sm font-medium">Computational Geometry</p>
				<p class="mt-1 text-xs text-muted-foreground">Mesh repair, offsets, booleans, validation</p>
			</div>

			<div class="rounded-lg border border-border px-4 py-3">
				<p class="text-sm font-medium">3D Printing</p>
				<p class="mt-1 text-xs text-muted-foreground">Slicing, large parts, surface finishing</p>
			</div>

			<div class="rounded-lg border border-border px-4 py-3">
				<p class="text-sm font-medium">Blender / Python</p>
				<p class="mt-1 text-xs text-muted-foreground">Automated geometry inspection and cleanup</p>
			</div>

			<div class="rounded-lg border border-border px-4 py-3">
				<p class="text-sm font-medium">CAD / Sub-D</p>
				<p class="mt-1 text-xs text-muted-foreground">
					Surface reconstruction when the raw mesh fails
				</p>
			</div>

			<div class="rounded-lg border border-border px-4 py-3">
				<p class="text-sm font-medium">Automotive Surfacing</p>
				<p class="mt-1 text-xs text-muted-foreground">
					Class-A surfaces, panel design, mould masters
				</p>
			</div>

			<div class="rounded-lg border border-border px-4 py-3">
				<p class="text-sm font-medium">3D / Geometry ML</p>
				<p class="mt-1 text-xs text-muted-foreground">Segmentation and geometry classification</p>
			</div>
		</div>

		<div class="mt-6 rounded-xl border border-border bg-muted/30 p-5 sm:p-6">
			<p class="text-sm font-medium">
				Come test a mesh, challenge an assumption or show us a better method.
			</p>

			<p class="mt-1.5 text-sm text-muted-foreground">
				No gatekeeping. If you know more than us about one part of this problem, that is useful.
			</p>

			<a
				href={socials.discord}
				target="_blank"
				rel="noopener noreferrer"
				class="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#5865F2] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
			>
				Join the Discord, we don't bite
			</a>
		</div>
	</section>

	<!-- What's next -->
	<section class="mb-8 pt-10">
		<div class="flex items-start gap-3">
			<div
				class="flex size-9 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<Printer class="size-4" />
			</div>

			<div>
				<h2 class="text-xl font-semibold tracking-tight md:text-2xl">What's next</h2>

				<p class="mt-3 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
					The next step is slicer validation and more physical prints. We are testing various
					methods, then comparing the actual outer-wall toolpaths against our mesh audit.
				</p>

				<p class="mt-3 max-w-3xl text-[15px] leading-[1.8] text-muted-foreground">
					After that, we can start turning these manual checks into one automated PrintYourVehicle
					auditor. Once the base pipeline is reliable, then we can let automation and AI touch the
					goldmine.
				</p>
			</div>
		</div>

		<div class="mt-6">
			<a
				href="/help-us"
				class="inline-flex items-center gap-2 rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
			>
				Want to be part of this? Here's how you can help
				<ArrowRight class="size-4" />
			</a>
		</div>
	</section>

	<div class="h-8"></div>
</div>
