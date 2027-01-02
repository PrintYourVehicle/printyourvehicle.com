<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import cabin from '$lib/assets/images/research/miura-p400-full-body/cabin-cage.webp';
	import door from '$lib/assets/images/research/miura-p400-full-body/door-cage.webp';
	import flatMap from '$lib/assets/images/research/miura-p400-full-body/front-clam-flat-map.webp';
	import frontClam from '$lib/assets/images/research/miura-p400-full-body/front-clam-cage.webp';
	import plan from '$lib/assets/images/research/miura-p400-full-body/blueprint-plan.webp';
	import side from '$lib/assets/images/research/miura-p400-full-body/blueprint-side.webp';
</script>

<Section title="Why a whole car">
	<p>
		The hood experiment gave us one clean part. A whole body has much that a hood does not: round
		headlight openings, window frames, and front and rear sections that wrap around three sides of
		the car. The Miura's source mesh is also very coarse, with flat facets 100 to 300 mm long.
	</p>
	<p>
		We split the body into eight panels: front section, cabin, rear section, tail panel, two doors
		and two sills. A drawing of the car and its published dimensions served as an outside check.
	</p>
	<Figure
		src={frontClam}
		alt="Two views of the Miura front section with a blue quad grid and magenta sharp lines around the lights and vents"
		caption="The front section was the hardest panel. Blue lines are the quad grid and magenta lines are sharp edges."
	/>
</Section>

<Section title="From mesh panel to CAD panel">
	<ol>
		<li>
			<strong>Remove the fake thickness.</strong> The source mesh rolls its panel edges over by 2 to 6
			mm to look like sheet metal. Those rolls spoil the fit, so we peel them off first.
		</li>
		<li>
			<strong>Flatten and draw.</strong> We unroll half of the panel onto a flat map and draw a grid of
			quads (four-sided faces) on it, along the outline and the body lines. The other half is a mirror
			image. The door needed a 3D version of this step.
		</li>
		<li>
			<strong>Fit the grid.</strong> The grid is pulled onto the mesh with the method from the hood. Each
			quad becomes one NURBS patch, the kind of smooth surface CAD programs use.
		</li>
		<li>
			<strong>Add 3 mm.</strong> Each panel gets a CAD solid and a separate print file. The right door
			and sill are mirrored from the left.
		</li>
	</ol>
	<Figure
		src={flatMap}
		alt="Flat map of half the front section with grid lines, the round headlight opening, the bonnet vent and the chin slot"
		caption="Half of the front section unrolled. The oval is the headlight, the box below it is the bonnet vent and the slot on the right is in the chin."
	/>
	<FigurePair>
		<Figure src={door} alt="Two views of the left door with its quad grid and window frame bar" />
		<Figure
			src={cabin}
			alt="Two views of the cabin panel with roof, windscreen frame and rear pillars"
		/>
	</FigurePair>
</Section>

<Section title="How close it came">
	<DataTable
		head={[
			'Panel',
			'Quads',
			'99% of the surface is within',
			'Largest distance',
			'Crossing faces in the CAD solid'
		]}
		rows={[
			['Front section', '394', '3.02 mm', '7.46 mm', '224'],
			['Cabin', '116', '1.09 mm', '2.77 mm', '88'],
			['Rear section', '510', '1.68 mm', '4.67 mm', '141'],
			['Tail panel', '30', '0.97 mm', '2.19 mm', '9'],
			['Door, each', '109', '1.16 mm', '5.08 mm', '254'],
			['Sill, each', '75', '1.22 mm', '2.56 mm', '27']
		]}
		note="Distances are from our surface to the source mesh after its rolled edges were removed."
	/>
	<p>
		Assembled, the body is 4,358 mm long against a published 4,360 mm. It is 15 mm too wide. The
		roof is 97 mm lower than the published height, but the drawing is lower still at the same
		length.
	</p>
	<FigurePair>
		<Figure
			src={side}
			alt="Side view of our Miura panels in colour over a grey line drawing of the car"
			caption="Our panels in colour over the drawing. The arches, door and nose line up. Our roof sits slightly above the drawn one."
		/>
		<Figure
			src={plan}
			alt="Top view of our Miura panels in colour over a grey line drawing of the car"
		/>
	</FigurePair>
</Section>

<Section title="Where the hood method ran out">
	<p>
		<strong>The CAD solids are not clean.</strong> Every one opens as a valid solid, yet each has faces
		that run into each other. This happens where a detail is only a few millimetres across. The bar beside
		the door window is a flat tube 3.5 mm thick, so 3 mm walls from both sides must collide.
	</p>
	<p>
		<strong>Round headlights broke the no-poles rule.</strong> We found no clean way to cut them out of
		a plain grid, so the front section has 24 poles, points where the grid is irregular. None of them
		is on a sharp edge. Each door has six more, and those are.
	</p>
	<Findings
		worked={[
			'The flat map made panels with 400 to 500 quads manageable.',
			'Peeling off the fake thickness brought the tail panel from errors of up to 3.3 mm to 99% within 0.97 mm.',
			'Checking for folds caught two layouts that looked fine by distance alone.',
			'The print files are watertight for every panel, with 0 to 76 pairs of crossing triangles.'
		]}
		open={[
			'All CAD solids have crossing faces, from 9 on the tail panel to 254 on each door.',
			'The CAD wall drops to 0.5 mm at a few corners of the front and rear sections.',
			'The front section follows the mesh less closely than the small panels.',
			"The panel gaps are 3 to 4 mm wider than the source mesh's, because of the peeling.",
			'Every panel layout is still drawn by hand.'
		]}
	/>
	<p>
		Reviewers then pointed at body lines that dropped out between panels and at wobbly reflections.
		Each panel had been fitted alone. The next experiment therefore surfaced the whole body as one
		skin and cut the panels out afterwards.
	</p>
</Section>
