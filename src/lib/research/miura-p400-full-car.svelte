<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import bonnetCrease from '$lib/assets/images/research/miura-p400-full-car/bonnet-crease.webp';
	import centreRecess from '$lib/assets/images/research/miura-p400-full-car/centre-recess.webp';
	import driverSeat from '$lib/assets/images/research/miura-p400-full-car/driver-seat.webp';
	import fenderLip from '$lib/assets/images/research/miura-p400-full-car/fender-lip.webp';
	import headlight from '$lib/assets/images/research/miura-p400-full-car/headlight.webp';
	import linesSide from '$lib/assets/images/research/miura-p400-full-car/lines-side.webp';
	import noseToFender from '$lib/assets/images/research/miura-p400-full-car/nose-to-fender.webp';
	import panelGaps from '$lib/assets/images/research/miura-p400-full-car/panel-gaps.webp';
	import stages from '$lib/assets/images/research/miura-p400-full-car/stages.webp';
	import zebra from '$lib/assets/images/research/miura-p400-full-car/zebra-06-07.webp';
</script>

<Section title="Why we did the same car again">
	<p>
		Experiment 06 gave us a whole Miura body, and people told us what was wrong with it. Body lines
		stopped at one panel and started again on the next. Reflections wobbled. The headlight openings
		were not proper ovals, and the recess down the centre of the nose was missing.
	</p>
	<p>
		The broken lines and mismatched edges had one cause: <strong
			>each panel had been fitted alone</strong
		>. Two neighbours were two different surfaces, so nothing made them agree at the gap.
	</p>
</Section>

<Section title="From mesh to finished car">
	<Figure
		src={stages}
		alt="One Miura cut into four stages: source mesh, quad cage, NURBS surface and finished orange car"
		caption="The same view in four stages. Pink marks the body lines. The wheels are set dressing and were not rebuilt."
	/>
	<ol>
		<li>
			<strong>One cage for the whole skin.</strong> A cage is a coarse net of four-sided cells that controls
			a smooth surface. This one has 1,908 cells. Its rows follow the body lines and pass straight under
			the future panel gaps.
		</li>
		<li>
			<strong>A smooth fit.</strong> We aimed only at the corner points of the source mesh. Its flat facets
			are not the real shape, so we stopped following them.
		</li>
		<li>
			<strong>Exact CAD faces.</strong> The cage is written out as NURBS, the smooth surfaces CAD programs
			use. A whole door side is now one face.
		</li>
		<li>
			<strong>Cut the panels last.</strong> Each gap is one curve on the skin, moved 2 mm to each side.
			Flanges, lips and window frames are added after that.
		</li>
	</ol>
</Section>

<Section title="The reflections now cross the gaps">
	<Figure
		src={zebra}
		alt="Zebra stripes on the Miura body from the front, side and rear, experiment 06 on the left and 07 on the right"
		caption="Experiment 06 on the left, 07 on the right. Zebra stripes show how light would run over the body, and a wobble in a stripe is a wobble in the surface."
	/>
	<DataTable
		head={['Check', 'Experiment 06', 'Experiment 07']}
		rows={[
			['Angle across the gap, front clam to door', '1.31°', '0.06°'],
			['Angle across the gap, door to cabin', '1.71°', '0.24°'],
			['Angle across the gap, cabin to rear clam', '2.05°', '0.06°'],
			['Width of those gaps', '8.2 to 13.3 mm', '4.0 mm'],
			['Small unwanted kinks inside the panels', '29.9 m of edge', '1.9 m of edge'],
			['Curvature bumps per metre, on 11 test lines', '3.8', '2.7'],
			['99% of surface points are this close to the mesh', '1.0 to 3.0 mm', '2.1 to 5.7 mm']
		]}
		note="Angles are medians. Clams are the large front and rear body sections. The last row gives the best and the worst panel. The largest single distance is 26 mm, at a lip inside the mouth that the comparison mesh does not have."
	/>
	<p>
		<strong>The last row got worse, and we chose that.</strong> A smoother surface follows the source
		mesh less closely. Some crisp folds were rounded along the way, for example at the rear. The assembled
		body is 4,359 mm long and 1,777 mm wide, against a published 4,360 and 1,760 mm.
	</p>
	<p>
		This is still short of production-car quality. Three of the five test lines on the bonnet have
		more small bumps than before.
	</p>
</Section>

<Section title="The spots people pointed at">
	<ul>
		<li>
			<strong>Nose to fender:</strong> the line is now a row of the cage, so it no longer stops before
			the headlight.
		</li>
		<li>
			<strong>Fender lip:</strong> the rolled edge around the wheel arch is back.
		</li>
		<li>
			<strong>Headlight:</strong> the opening was up to 5.9 mm away from a true ellipse. It is now within
			1.2 mm.
		</li>
		<li>
			<strong>Panel gaps:</strong> both sides come from one surface, so the stripes carry on.
		</li>
		<li>
			<strong>Centre of the nose:</strong> a 1.4 mm groove runs from the windscreen end of the bonnet
			to just above the badge.
		</li>
	</ul>
	<FigurePair>
		<Figure
			src={noseToFender}
			alt="Nose and front fender in orange paint and zebra stripes, experiment 06 beside 07"
			caption="Nose to fender. The fender is calmer, but the bonnet still has bumps."
		/>
		<Figure
			src={fenderLip}
			alt="Front wheel arch in orange paint and zebra stripes, plain edge in 06 and rolled lip in 07"
			caption="Fender lip, 06 on the left and 07 on the right."
		/>
		<Figure
			src={headlight}
			alt="Headlight opening in the source mesh, the 06 cage, the 06 surface and the 07 surface, each with a blue ellipse"
			caption="Headlight opening. The blue line is the best-fitting ellipse."
		/>
		<Figure
			src={panelGaps}
			alt="Zebra stripes across the door gaps, broken in experiment 06 and continuous in 07"
			caption="Stripes across the gaps beside the door."
		/>
	</FigurePair>
	<Figure
		src={centreRecess}
		alt="Centre of the bonnet in silver: source mesh, experiment 06 and experiment 07 with a narrow groove"
		caption="The centre recess in the source mesh, 06 and 07. The raised rim around the vents is still missing in 07."
	/>
</Section>

<Section title="One body line from nose to tail, with two soft spots">
	<Figure
		src={linesSide}
		alt="Dark Miura from the side with the body lines drawn in pink from nose to tail"
		caption="The main body line runs without a break across all the panels."
	/>
	<p>
		To see how sharp a line is, we measured how much the surface turns from 25 mm on one side of it
		to 25 mm on the other. Along the nose, fender and door it matches the source mesh within a few
		degrees.
		<strong>Just behind the door it goes soft</strong>, with about 20° where the mesh has about 30°.
	</p>
	<p>
		<strong>The bonnet crease beside the fender is also too soft.</strong> It is about 14° in the mesh,
		9° in 06 and only 7° in 07, because no row of the cage runs along it.
	</p>
	<Figure
		src={bonnetCrease}
		alt="Bonnet crease beside the fender in silver: clear in the source mesh, softer in 06 and softest in 07"
		caption="The bonnet crease in the source mesh, 06 and 07. This one got worse."
	/>
</Section>

<Section title="The interior and the small parts">
	<p>
		The cabin has 177 parts, including seats, dashboard, gauges and pedals. Another 188 parts make
		up the lights, grilles, louvres, window seals, glass, badges and exhaust.
	</p>
	<Figure
		src={driverSeat}
		alt="View from the driver's seat with steering wheel, gauges and gear lever"
		caption="The rebuilt interior from the driver's seat."
	/>
</Section>

<Section title="Where it stands">
	<p>
		This is <strong>a model of a car, and its parts are not ready to bolt together</strong>. The
		next experiment, the Peel P50, took on what was missing here: panels with real thickness in CAD,
		parts that clear each other, and wheels and a chassis of its own.
	</p>
	<Findings
		worked={[
			'Cutting the panels from one skin fixed broken lines, mismatched edges and uneven gaps together.',
			'Opening the panels in a second CAD program found bad edges that the first one had passed.',
			'Making the 3 mm print solids found two faults that both CAD programs had accepted.'
		]}
		open={[
			'The bonnet crease and the body line behind the door are too soft. Both need their own cage rows and a new fit.',
			'Each lower rear corner of the rear clam has a notch 33 mm long and up to 2.8 mm wide. We found it after the panels were finished.',
			'The print files are watertight, but some have triangles that cross each other. The rear clam has the most.',
			'The CAD panels have no thickness. The 3 mm walls exist only in the print files.',
			'Interior parts run into each other where they meet, and the roof lining overlaps the roof by up to about 1 mm.',
			'There are no wheels, brakes, suspension or underbody. The wheels in the pictures are set dressing.'
		]}
	/>
</Section>
