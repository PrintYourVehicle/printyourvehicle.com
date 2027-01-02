<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import corners from '$lib/assets/images/research/gt3-hood-clean-grid/vent-corners.webp';
	import curvature from '$lib/assets/images/research/gt3-hood-clean-grid/curvature.webp';
	import layout from '$lib/assets/images/research/gt3-hood-clean-grid/layout-04-vs-05.webp';
	import sections from '$lib/assets/images/research/gt3-hood-clean-grid/step-sections.webp';
</script>

<Section title="Why the same hood again">
	<p>
		The experiment before was close, but a CAD reviewer circled one vent corner where the patch
		edges pinched. They also warned that this hood is harder than it looks, because of a step in the
		middle that changes direction.
	</p>
	<p>
		We went back through the layout and found six mistakes. The main one was the ring of quads
		(four-sided faces) around each vent. It put a pole, a point where five grid edges meet instead
		of four, at every corner of the vent and right on its sharp lip.
	</p>
	<Figure
		src={layout}
		alt="Two grid layouts of the left front of the hood. The left one has four red circles around the vent, the right one has none"
		caption="Experiment 04 on the left, this one on the right. Red circles are poles, magenta lines are sharp edges and orange marks quads with a very narrow corner."
	/>
</Section>

<Section title="How the new grid works">
	<ol>
		<li>
			<strong>Start with a plain grid.</strong> Every line runs from one edge of the hood to the other
			and follows a line of the design.
		</li>
		<li>
			<strong>Cut the vents out.</strong> A vent is a group of cells that we leave out. Its corners are
			then ordinary grid points.
		</li>
		<li>
			<strong>Check the target of each sharp line.</strong> In experiment 04 some lines for the top of
			a wall were pulled to its bottom. We now compare heights before fitting.
		</li>
		<li>
			<strong>Hold the layout during the fit.</strong> Points may move towards the mesh, but a new term
			stops them sliding along their lines and squashing the cells.
		</li>
	</ol>
	<Figure
		src={corners}
		alt="Four close-ups of vent corners, experiment 04 on the left and experiment 05 on the right"
		caption="The two front corners of a vent, before on the left and after on the right. The lip, in magenta, now runs smoothly around both."
	/>
</Section>

<Section title="The step that changes direction">
	<p>
		At the rear of the hood the outer side is 7 mm higher than the centre. In the middle there is no
		step. At the front the inner side is higher, by up to 22 mm. We had treated this as two separate
		features. It is <strong>one pair of lines from edge to edge</strong>, with a sharp edge only
		where the step exists.
	</p>
	<Figure
		src={sections}
		alt="Three cross sections through the hood: a step down at the rear, no step in the middle and a step up at the front"
		caption="Slices through the step at the rear, middle and front, seen from the outer side to the centre. Units are millimetres."
	/>
	<p>
		Where the step fades out, the two lines need room. In experiment 04 they stayed 3 to 5 mm apart
		and left a false ridge. It was within 1 mm of the mesh, so distance alone did not show it.
	</p>
	<Figure
		src={curvature}
		alt="Curvature maps of experiments 04 and 05 in red and blue, with the grid in black"
		caption="Curvature maps, 04 on the left and 05 on the right. Red and blue mark where the surface bends in opposite directions. The thin line between about 1660 and 1830 on the left is the false ridge."
	/>
</Section>

<Section title="Closer to the mesh and a clean solid">
	<DataTable
		head={['Check', 'Experiment 04', 'Experiment 05']}
		rows={[
			['NURBS patches (smooth CAD surfaces)', '126', '164'],
			['Poles', '8, all on sharp edges', '0'],
			['99% of the surface is within', '1.21 mm of the mesh', '0.81 mm of the mesh'],
			['Largest distance from the surface to the mesh', '2.47 mm', '1.89 mm'],
			['Faces of the 3 mm CAD solid that cross each other', '9', '0'],
			['Thinnest spot in the 3 mm CAD solid', '0.79 mm', '1.04 mm'],
			['Crossing triangle pairs in the 3 mm print file', '8', '6']
		]}
		note="The median wall of the CAD solid is 2.95 mm in both. The print file is made another way and has the full 3 mm at the thin spot."
	/>
	<Findings
		worked={[
			'With no poles, every vent corner is smooth.',
			'Slicing through the hood showed that the rib and the scoop wall are one feature.',
			'Holding the layout also cleaned up the CAD solid. Without it, 18 crossings appeared.'
		]}
		open={[
			'The outer front corner of the vent is up to 1.9 mm rounder than the mesh.',
			'Around the step, the fit is up to 1.06 mm off, where experiment 04 was up to 0.61 mm off.',
			'The CAD solid is only 1.04 mm thick at the rear end of the rib.',
			'Four lines crowd together at the front vent corners, and doubled lines cross areas that do not need them.',
			'The grid is still laid out by hand for each part.'
		]}
	/>
	<p>The next experiment used the same rules on every outer panel of a whole car.</p>
</Section>
