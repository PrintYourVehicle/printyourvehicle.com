<script lang="ts">
	import DataTable from '$lib/components/research/DataTable.svelte';
	import Figure from '$lib/components/research/Figure.svelte';
	import FigurePair from '$lib/components/research/FigurePair.svelte';
	import Findings from '$lib/components/research/Findings.svelte';
	import Section from '$lib/components/research/Section.svelte';

	import deviationMap from '$lib/assets/images/research/gt3-hood-bspline-fit/deviation-map.webp';
	import fittedSurface from '$lib/assets/images/research/gt3-hood-bspline-fit/fitted-surface.webp';
	import solidUnderside from '$lib/assets/images/research/gt3-hood-bspline-fit/solid-underside.webp';
	import sourceMesh from '$lib/assets/images/research/gt3-hood-bspline-fit/source-mesh.webp';
	import ventCloseup from '$lib/assets/images/research/gt3-hood-bspline-fit/vent-closeup.webp';
</script>

<Section title="Why we started with one hood">
	<p>
		Our starting point is a mesh: a net of flat triangles. It looks fine on a screen, but at full
		size the flat spots show. We wanted <strong>NURBS</strong>, the smooth mathematical surfaces
		that CAD programs use, plus a closed 3 mm solid to print.
	</p>
	<p>
		The front hood of a 911 GT3 was our first test. The mesh has 3,200 triangles, with edges around
		39 mm long, two vent openings and two ribs.
	</p>
	<FigurePair>
		<Figure src={sourceMesh} alt="Source mesh of the hood in grey" caption="The source mesh." />
		<Figure
			src={fittedSurface}
			alt="Fitted CAD surface of the same hood in grey"
			caption="Our fitted surface. From this distance it looks right."
		/>
	</FigurePair>
</Section>

<Section title="How we fitted it">
	<ol>
		<li>
			<strong>Trace the creases.</strong> We took the sharp lines of the mesh and used them as borders
			between surface patches.
		</li>
		<li>
			<strong>Fit each patch.</strong> A Python script pulled smooth surfaces towards the mesh points,
			with a penalty for ripples. One half needed eight patches, and we mirrored them.
		</li>
		<li>
			<strong>Repeat.</strong> We adjusted the fit until our maps of distance and curvature looked clean.
		</li>
		<li>
			<strong>Add the wall.</strong> We fitted an inner surface meant to stay at least 3 mm away from
			the outer one and closed the edges.
		</li>
	</ol>
</Section>

<Section title="The numbers that convinced us">
	<p>
		Most of the hood was within a fraction of a millimetre of the mesh. Our own checker reported no
		bad edges. We called it a success.
	</p>
	<Figure
		src={deviationMap}
		alt="Map of half the hood, mostly pale, with dark marks around the vent, the badge pocket and the outline"
		caption="Distance between the mesh and our surface on half the hood, in millimetres. Pale is close and black is more than 0.5 mm. The dark marks sit on the vents and edges, where the surface was bad."
	/>
	<DataTable
		head={['Check', 'Result']}
		rows={[
			['Distance at the mesh points', '96% within 0.5 mm, worst 1.1 mm'],
			['Distance over the whole mesh', '99.7% within 0.5 mm, worst 2.79 mm'],
			['Wall thickness', 'thinnest 2.99 mm, median 3.03 mm'],
			['Bad edges, by our own checker', '0'],
			['Geometry check of the outer skin in the CAD program', '54 failed tests'],
			['Geometry check of the 3 mm solid in the CAD program', '95 failed tests']
		]}
		note="The CAD program is SolidCraft. The first four rows are our own measurements. They are correct, but they do not tell you whether the surface is clean."
	/>
</Section>

<Section title="Why good numbers hid a bad surface">
	<p>
		An independent CAD reviewer looked closely and found what we had missed. We reopened the file
		and saw the same faults.
	</p>
	<ul>
		<li>
			<strong>We measured the wrong thing.</strong> Distance tells you how well you copied the mesh. Copying
			a coarse mesh closely also copies its faults.
		</li>
		<li>
			<strong>The edges wobble.</strong> Mesh creases zigzag from triangle to triangle. We used them as
			borders, so our edges zigzag too.
		</li>
		<li>
			<strong>The vents are pinched.</strong> The mesh describes those corners with one or two thin triangles.
			We followed them, where a real hood has a rounded edge.
		</li>
		<li>
			<strong>We checked our own homework.</strong> Our checker only read our own data. The CAD program
			found edges up to 0.13 mm away from the surfaces they belong to, and kinks inside surfaces.
		</li>
	</ul>
	<FigurePair>
		<Figure
			src={ventCloseup}
			alt="Close view of the hood vents, with patch borders drawn as black lines"
			caption="The vents up close. The patch borders were traced from the mesh."
		/>
		<Figure
			src={solidUnderside}
			alt="Underside of the 3 mm solid with uneven shading and broken dark lines near the vents"
			caption="The underside of the 3 mm solid. The shading is uneven around the vents."
		/>
	</FigurePair>
</Section>

<Section title="What we kept from it">
	<Findings
		worked={[
			'The large, calm areas of the hood came out smooth.',
			'Building one half and mirroring it kept both sides equal.',
			'The solid was closed and nowhere noticeably thinner than 3 mm.'
		]}
		open={[
			'The edges, vents and lips are not usable as CAD.',
			'Both the skin and the solid fail the geometry check.',
			'The hood is 1.41 by 1.45 m and was never cut into pieces for a printer.',
			'It is a plain shell. The real hood has an inner frame.'
		]}
	/>
	<p>
		Since then, a result has to pass the CAD program's own check and a close look before we say it
		works. We returned to this hood in <a href="/research/gt3-hood-subd-to-nurbs">experiment 03</a>,
		starting from the quads inside the mesh instead of new patches laid over it.
	</p>
</Section>
