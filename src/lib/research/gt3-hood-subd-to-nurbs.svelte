<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import cage from '$lib/assets/images/research/gt3-hood-subd-to-nurbs/cage.webp';
	import featureCurves from '$lib/assets/images/research/gt3-hood-subd-to-nurbs/feature-curves.webp';
	import ribEndPatches from '$lib/assets/images/research/gt3-hood-subd-to-nurbs/rib-end-patches.webp';
	import ventPatches from '$lib/assets/images/research/gt3-hood-subd-to-nurbs/vent-patches.webp';
	import zebra from '$lib/assets/images/research/gt3-hood-subd-to-nurbs/zebra.webp';
</script>

<Section title="The quads were already in the mesh">
	<p>
		Experiments 01 and 02 laid new patches or quads over the mesh. Both fought its coarse triangles.
		A CAD reviewer pointed out something simpler: the hood was once modelled in four-sided faces, or <strong
			>quads</strong
		>, and each was later split into two triangles. Remove the right diagonals and the original
		layout comes back.
	</p>
	<Figure
		src={cage}
		alt="The hood as triangles, the same hood as blue quads with red crease lines, and a close view of a vent"
		caption="From the left: the source mesh, the recovered quads, and one vent up close. Red lines are kept sharp."
	/>
</Section>

<Section title="From quads to CAD patches">
	<ol>
		<li>
			<strong>Pair the triangles.</strong> A script scored every possible pair and chose the best overall
			match. That gave 1,233 quads and 92 leftover triangles.
		</li>
		<li>
			<strong>Clean up.</strong> We filled the badge recess, marked the sharp lines and worked the leftover
			triangles into quads. The result is a symmetric cage of 1,217 quads.
		</li>
		<li>
			<strong>Smooth it.</strong> The cage controls a <strong>subdivision surface</strong>, or SubD:
			a smooth surface made by splitting and rounding a simple cage again and again.
		</li>
		<li>
			<strong>Convert it.</strong> Each quad becomes one <strong>NURBS</strong> patch, the kind of smooth
			surface CAD programs use. Neighbouring patches share the same border points, so they meet exactly.
		</li>
	</ol>
	<p>
		<strong>We did not pull the surface closer to the mesh.</strong> Each time we tried, ripples and folds
		appeared at the thin ribs. The cage left as it was gave the cleanest surface.
	</p>
	<Figure
		src={zebra}
		alt="Zebra stripes on the hood and one vent: jagged on the source mesh, mostly smooth on the SubD surface"
		caption="Zebra stripes show how light would run over the surface. On the source mesh (left) they are jagged. On our surface (right) they flow, with some noise left at the vent edges."
	/>
</Section>

<Section title="A good surface, but no clean CAD solid">
	<DataTable
		head={['Check', 'Result']}
		rows={[
			['NURBS patches', '1,217, joined into one valid sheet'],
			['Distance from the surface to the mesh', 'median 0.06 mm, 99% within 0.45 mm, worst 1.2 mm'],
			['3 mm CAD solid', 'closed and valid, but its inner surface crosses itself'],
			['3 mm print file (STL)', 'closed, median wall depth 2.96 mm'],
			['Crossing triangle pairs in the print file', '694, in a few small spots']
		]}
		note="The print file was thickened with the distance field method from experiment 02."
	/>
	<p>
		The CAD solid fails where the vent lips curl more tightly than the 3 mm wall allows, and at the
		steps of the ribs. There the inner surface runs through itself.
	</p>
	<p>
		The recovered cage also kept the flaws of the mesh. Some patch lines are skewed, and each vent
		lip has a small swirl at one end. With 1,217 small patches, there are many borders that wander
		or stop in the middle of the hood.
	</p>
	<FigurePair>
		<Figure
			src={ventPatches}
			alt="Patch lines around a hood vent and the filled badge area, some bent and unevenly spaced"
			caption="Patches around a vent, with the filled badge recess on the left."
		/>
		<Figure
			src={ribEndPatches}
			alt="Close view of patch lines that bend and bunch together where a rib ends"
			caption="Patch lines bend and bunch together where a rib ends."
		/>
	</FigurePair>
</Section>

<Section title="What came out of it">
	<Figure
		src={featureCurves}
		alt="Hood vent with its opening, lip and edges traced as coloured curves"
		caption="We also extracted the sharp lines and edges of the hood as 27 curves."
	/>
	<Findings
		worked={[
			'The recovered quads already followed the shape of the hood.',
			'Matching all triangles together beat pairing them one at a time.',
			'The extracted curves told us which edges to keep sharp.'
		]}
		open={[
			'There is no clean 3 mm CAD solid.',
			'The badge recess is gone.',
			'Detail smaller than the 30 to 40 mm mesh triangles cannot be recovered.',
			'On coarser meshes such as the Miura, the curve finder mistakes facets for soft lines.'
		]}
	/>
	<p>
		<a href="/research/gt3-hood-designer-cage">Experiment 04</a> kept the route from quads to SubD to
		NURBS. It replaced the recovered cage with a much smaller one, drawn along the design lines.
	</p>
</Section>
