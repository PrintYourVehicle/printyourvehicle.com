<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import corner from '$lib/assets/images/research/gt3-hood-designer-cage/pinched-corner.webp';
	import deviation from '$lib/assets/images/research/gt3-hood-designer-cage/deviation-vent.webp';
	import grid from '$lib/assets/images/research/gt3-hood-designer-cage/grid-top-view.webp';
	import strips from '$lib/assets/images/research/gt3-hood-designer-cage/strip-collapse.webp';
	import vent from '$lib/assets/images/research/gt3-hood-designer-cage/vent-patches.webp';
</script>

<Section title="Why we stopped copying the mesh's edges">
	<p>
		The experiment before turned the hood into 1,217 small NURBS patches. NURBS are the smooth
		surfaces CAD programs work with. A CAD reviewer found the result rough: patch edges ended at
		random points, and that many small patches cause trouble when you give the hood a thickness.
	</p>
	<p>
		The advice was a plain grid, with a doubled line wherever the hood has a character line. We
		first tried to get there by removing whole strips of quads (four-sided faces) from the old cage,
		the coarse grid that controls the smooth surface. That stalled at 516 quads and was still
		untidy, so we dropped it.
	</p>
	<Figure
		src={strips}
		alt="Two top views of the hood cage with 784 and 516 quads, both with irregular diamond-shaped spots"
		caption="The attempt we dropped: 784 quads on the left, 516 on the right. The diamond shapes are where the grid is irregular."
	/>
</Section>

<Section title="Drawing the grid from the design">
	<ol>
		<li>
			<strong>Lines go where the design has lines.</strong> The centre line, the raised rib, the walls
			of the air scoop, the vents and the outline each get their own grid lines. A step or ridge gets
			two.
		</li>
		<li>
			<strong>Vents are holes in the grid.</strong> We removed the cells there and closed each hole with
			one ring of quads that forms the lip.
		</li>
		<li>
			<strong>The grid is fitted to the source mesh.</strong> Twelve rounds pull the smooth surface onto
			the mesh. Every sharp line is pulled only onto its own curve, and left and right are kept identical.
		</li>
		<li>
			<strong>The cage gets the thickness.</strong> We fitted a copy of the cage 3 mm further in and joined
			the two at the rims. Offsetting the finished surface had given far more errors.
		</li>
	</ol>
	<FigurePair>
		<Figure
			src={grid}
			alt="Top view of the left half of the hood grid, with blue lines front to back and red lines side to side"
			caption="Half of the grid from above, with the vent at the top. Units are millimetres."
		/>
		<Figure
			src={vent}
			alt="Hood surface near one vent with large patches and black patch edges"
			caption="The fitted surface around one vent. Black lines are patch edges."
		/>
	</FigurePair>
</Section>

<Section title="A tenth of the patches, slightly further from the mesh">
	<DataTable
		head={['Check', 'Experiment 03', 'Experiment 04']}
		rows={[
			['NURBS patches', '1,217', '126'],
			['99% of the surface is within', '0.44 mm of the mesh', '1.21 mm of the mesh'],
			['Largest distance from the surface to the mesh', '1.2 mm', '2.47 mm'],
			['Size of the CAD surface file', '20 MB', '5.2 MB'],
			['Crossing triangle pairs in the 3 mm print file', '694', '8'],
			['3 mm CAD solid', 'surfaces cross at lips and ribs', 'closed and valid, 9 faces flagged']
		]}
		note="The flagged faces come from a check for surfaces that run into themselves. They sit where the rib reaches the rear edge of the hood."
	/>
	<p>
		The larger distance is partly the price of fewer patches. A coarse grid cannot follow every flat
		facet of the mesh, and those facets are not part of the design. The CAD solid could also be cut
		in half and stay valid, which makes it the first one we could use.
	</p>
</Section>

<Section title="What went wrong at the vents">
	<p>
		The ring around each vent needs a pole at every corner. A pole is a point where the grid is
		irregular, here with five edges instead of four. There are eight, and all of them sit on the
		sharp line of the lip. A reviewer spotted the result: at the front outer corner the patch edges
		pinch together and the lip kinks.
	</p>
	<FigurePair>
		<Figure
			src={corner}
			alt="Close-up of a vent corner where three black patch edges meet at one point on the magenta lip line"
			caption="The pinched corner. Three patch edges meet at one point on the lip, drawn in magenta."
		/>
		<Figure
			src={deviation}
			alt="Coloured distance map around one vent, with red spots at the two rear corners"
			caption="Distance to the source mesh in millimetres. The largest errors are at the rear corners of the vent."
		/>
	</FigurePair>
	<Findings
		worked={[
			'Placing the grid on the design lines gave large patches that run from edge to edge.',
			'Giving each sharp line its own target kept the rib. With a shared target it disappeared.',
			'Thickening the cage left 9 flagged faces. Offsetting the surface left 72 to 111.'
		]}
		open={[
			'The front outer vent corner is pinched, because of the ring around the vent.',
			'The rear inner vent corners are up to 2.5 mm off.',
			'There is a slight twist where the crease of the rib ends.',
			'Adding more grid lines hardly helped: 304 quads only moved the 99% distance from 1.40 to 1.27 mm.',
			'The grid was laid out by hand for this hood.'
		]}
	/>
	<p>
		The next experiment kept the design lines and the thickened cage, and replaced the ring around
		the vents.
	</p>
</Section>
