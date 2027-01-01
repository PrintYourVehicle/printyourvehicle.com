<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import doorQuads from '$lib/assets/images/research/miura-p400-body-panels/door-quads.webp';
	import pillarQuads from '$lib/assets/images/research/miura-p400-body-panels/pillar-quads.webp';
	import printSolids from '$lib/assets/images/research/miura-p400-body-panels/print-solids.webp';
	import quadLayout from '$lib/assets/images/research/miura-p400-body-panels/quad-layout.webp';
	import wallSection from '$lib/assets/images/research/miura-p400-body-panels/wall-section.webp';
</script>

<Section title="Why we went from a hood to a whole body">
	<p>
		<a href="/research/gt3-hood-bspline-fit">Experiment 01</a> tried to make perfect CAD from one
		hood and failed. Here we asked for less, on more parts: take every outer panel of a Miura, bring
		it to real size, rebuild it from clean four-sided faces called <strong>quads</strong>, and make
		it thick enough to print.
	</p>
	<Figure
		src={quadLayout}
		alt="Front and rear of the Miura body with a fine quad grid over the coloured panels"
		caption="The rebuilt panels. The thin lines are the quads, and each colour is one panel."
	/>
</Section>

<Section title="From mesh to printable panels">
	<ol>
		<li>
			<strong>Scale it once.</strong> The real car is 4,360 mm long, so we scaled the whole model to that
			length. The width then came out 1.1% over the published figure.
		</li>
		<li>
			<strong>Keep what you can see.</strong> We tested which areas are visible from outside and removed
			the larger hidden layers.
		</li>
		<li>
			<strong>Rebuild one half.</strong> A program called QuadWild covered one half of the car with quads.
			We mirrored that half exactly and repaired twisted and crossing quads.
		</li>
		<li>
			<strong>Add 3 mm.</strong> We built the wall with a <strong>signed distance field</strong>, a
			3D grid that stores how far each point is from the surface. The back is placed where that
			distance reaches 3 mm. The outside is not moved.
		</li>
	</ol>
	<FigurePair>
		<Figure
			src={printSolids}
			alt="Miura body with the front panel in four shades of red and the roof in two shades of yellow"
			caption="The 3 mm solids. The front is split into four sections and the cabin into two halves. The far windscreen pillar and the door top still look ragged."
		/>
		<Figure
			src={wallSection}
			alt="Cross-section of the front panel with a red outer line and a blue line just inside it"
			caption="A cut through the front panel, in millimetres. Red is the outer surface and blue is the solid."
		/>
	</FigurePair>
</Section>

<Section title="Closed walls, with some overlaps left">
	<p>
		Our first wall was a simple copy of the surface moved inwards. It had thin spots, and the inside
		poked through the outside. The distance field fixed both. Removing hidden layers first also
		helped: crossing triangle pairs in the cabin fell from 42,934 to 3,394 per solid.
	</p>
	<DataTable
		head={['Part', 'Quads', 'Median wall depth', 'Crossing triangle pairs in the solid']}
		rows={[
			['Front, in 4 sections', '11,978', '2.95 to 2.97 mm', '0 to 116 per section'],
			['Cabin, in 2 halves', '2,818', '2.96 mm', '3,394 per half'],
			['Rear', '2,802', '2.93 mm', '2,338'],
			['Tail panel', '2,696', '2.97 mm', '46'],
			['Doors', '1,382 each', '2.97 mm', '186 and 76'],
			['Sill covers', '6,034 each', '2.97 mm', '0 and 2']
		]}
		note="Every solid is closed and keeps its outer points unchanged. Crossing triangles are places where the solid runs through itself. Most slicers merge them, but check those spots before printing."
	/>
	<p>
		The overlaps that remain are mostly at the rain gutter, the window frame corners and the rear
		wheel arch lips, where the body is too thin for a 3 mm wall.
	</p>
</Section>

<Section title="Why this is not CAD">
	<p>
		The panels are still meshes, with no smooth CAD surfaces to edit. The quads were also laid by a
		program that follows curvature. A designer would run them along the main directions of each
		panel.
	</p>
	<FigurePair>
		<Figure src={doorQuads} alt="Side view of the Miura door and sill covered in quads" />
		<Figure
			src={pillarQuads}
			alt="Close view of the thin windscreen pillar with quads running diagonally around it"
			caption="On the windscreen pillar the quads run diagonally around the part instead of along it."
		/>
	</FigurePair>
	<Findings
		worked={[
			'One published length was enough to scale the whole car.',
			'Copying one half exactly kept left and right the same.',
			'The distance field gave closed walls without moving the outside.'
		]}
		open={[
			'Each door still has 3 to 5 crossing quads at the tip of the window frame.',
			'The short stubs at the base of the windscreen are missing.',
			'The front vent rims and the badge area lost some sharpness.',
			'Each panel needed its own settings and a repair pass.'
		]}
	/>
	<p>
		<a href="/research/gt3-hood-subd-to-nurbs">Experiment 03</a> reused the distance field for its
		print file and went back to the hood to find a route to CAD. The scaled Miura panels were used
		again in
		<a href="/research/miura-p400-full-body">experiment 06</a>.
	</p>
</Section>
