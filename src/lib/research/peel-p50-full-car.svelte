<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import buck from '$lib/assets/images/research/peel-p50-full-car/buck.webp';
	import chassis from '$lib/assets/images/research/peel-p50-full-car/chassis.webp';
	import exploded from '$lib/assets/images/research/peel-p50-full-car/exploded.webp';
	import openDoor from '$lib/assets/images/research/peel-p50-full-car/open-door.webp';
	import planSheet from '$lib/assets/images/research/peel-p50-full-car/plan-sheet-4.webp';
	import printPieces from '$lib/assets/images/research/peel-p50-full-car/print-pieces.webp';
	import stages from '$lib/assets/images/research/peel-p50-full-car/stages.webp';
	import zebra from '$lib/assets/images/research/peel-p50-full-car/surf-zebra.webp';
</script>

<Section title="Why the smallest car">
	<p>
		The Miura gave us smooth surfaces, but not a car you could assemble. Its panels had no thickness
		in CAD, its interior parts ran into each other, and its wheels were only there for the pictures.
	</p>
	<p>
		The Peel P50 is 1.37 metres long and has one seat, one door and three wheels. That made it small
		enough to model <strong>everything</strong>, down to the brakes and the suspension, and to check
		whether the parts fit together.
	</p>
	<FigurePair>
		<Figure src={openDoor} alt="Peel P50 with its door open, showing the seat and steering wheel" />
		<Figure
			src={zebra}
			alt="Peel P50 with zebra stripes over the body"
			caption="Zebra stripes show how light would run over the surface. Smooth stripes mean a smooth body."
		/>
	</FigurePair>
</Section>

<Section title="How the mesh becomes a car">
	<Figure
		src={stages}
		alt="Four stages of the Peel P50: source mesh, quad cage, NURBS skin and zebra stripes"
		caption="From the left: the source mesh, our quad cage, the CAD skin, and the zebra check."
	/>
	<ol>
		<li>
			<strong>One closed skin.</strong> A cage of 1,640 quads goes around the whole car with windows and
			wheel openings closed. It is fitted to the mesh and written out as 31 exact CAD faces.
		</li>
		<li>
			<strong>The same skin, deeper.</strong> For a 4 mm wall we solve the cage again so that its surface
			lies 4 mm further in. The wall is one solid minus the other. We did this at 11 depths.
		</li>
		<li>
			<strong>Cut the real openings.</strong> Door, windows, wheel wells and engine bay are cut from the
			shell. The body splits at the belt line into two halves that bolt together.
		</li>
		<li>
			<strong>Our own chassis.</strong> A welded ladder frame of box tube carries the suspension, steering
			and seat. It does not copy the original Peel frame.
		</li>
		<li>
			<strong>Everything else from the same solids.</strong> The print pieces, plywood buck and plans
			are all made from the CAD, so a change there reaches all three.
		</li>
	</ol>
	<FigurePair>
		<Figure src={chassis} alt="Welded box tube chassis with seat, steering and three wheels" />
		<Figure src={buck} alt="Plywood buck in two halves for shaping the body by hand" />
		<Figure src={printPieces} alt="Body split into coloured pieces that fit a 200 mm print bed" />
		<Figure src={planSheet} alt="One of ten A3 chassis plan sheets with dimensions" />
	</FigurePair>
</Section>

<Section title="Making sure the parts fit">
	<p>
		We intersected every pair of parts as solids. The first run found 75 overlaps. Four are left,
		each under a quarter of a cubic centimetre: a badge, a seat strap, a rubber boot and the wiper
		blade. Then we turned the front wheels to full lock and moved all three wheels up and down.
	</p>
	<p>
		<strong>Drawing the plans found what the geometry checks missed.</strong> A damper bolt pointed the
		wrong way. A 42 mm bearing was listed for a 35 mm hole. Every one of those parts was a valid solid.
	</p>
	<DataTable
		head={['Check', 'Result']}
		rows={[
			['CAD parts read back from STEP', '115 of 115 valid'],
			['Wall thickness of the 4 mm skin', '3.5 to 4.5 mm, median 4.00'],
			['Distance to the mesh above the belt line', 'median 0.6 mm, 90% within 7.1 mm'],
			['Distance to the mesh below the belt line', 'median 2.0 mm, 90% within 16 mm'],
			['Overlapping pairs of parts', '75 at first, 4 now, each under 0.25 cm³'],
			['Print files that fit the bed and start flat', '473 of 473'],
			['Print files that are watertight', '472 of 473']
		]}
		note="The 473 print files are 265 pieces for a real build and 208 for a display-only version. The large distances to the mesh are mostly places where we changed the shape on purpose, such as gutters, window frames and the headlamp bore."
	/>
	<Figure
		src={exploded}
		alt="Exploded view of the Peel P50 from chassis to roof"
		caption="All 115 parts, taken apart."
	/>
</Section>

<Section title="Where it stands">
	<p>
		<strong>The design is community verified, and every file is free to download.</strong> The build guide
		takes you from tools and budget to welding, body and assembly, and lists the checks to do before a
		first drive.
	</p>
	<Findings
		worked={[
			'Solving the cage again for every depth gave real CAD walls with an even thickness.',
			'Testing every pair of parts turned a good-looking model into parts that fit.',
			'One source for the print set, the buck and the plans kept them in agreement.'
		]}
		open={[
			'The underside and sills follow the mesh only roughly, and the lower door has soft dents.',
			'The shoulder and bonnet edges are rounder than on the source mesh.',
			'The cuts between print pieces are a straight grid. They are not hidden along the body lines.',
			'44 of the 265 pieces need noticeable supports.',
			'No motor, exhaust, battery or fuel system is modelled. The guide compares five motor options.'
		]}
	/>
</Section>
