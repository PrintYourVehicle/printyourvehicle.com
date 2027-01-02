<script lang="ts">
	import type { Snippet } from 'svelte';

	let { title, children }: { title: string; children: Snippet } = $props();
</script>

<!-- One block of a research article. Plain <p>, <ul>, <ol>, <strong> and <a> inside are styled here. -->
<section class="research-section mt-14">
	<h2 class="max-w-3xl text-xl font-semibold tracking-tight md:text-2xl">{title}</h2>
	{@render children()}
</section>

<style>
	.research-section :global(> :is(p, ul, ol)) {
		max-width: 48rem;
		margin-top: 1rem;
		font-size: 15px;
		line-height: 1.8;
		color: var(--muted-foreground);
	}
	.research-section :global(> :is(ul, ol)) {
		padding-left: 1.25rem;
	}
	.research-section :global(> ul) {
		list-style: disc;
	}
	.research-section :global(> ol) {
		list-style: decimal;
	}
	.research-section :global(> :is(ul, ol) > li + li) {
		margin-top: 0.5rem;
	}
	.research-section :global(> :is(p, ul, ol) strong) {
		font-weight: 600;
		color: var(--foreground);
	}
	.research-section :global(> :is(p, ul, ol) a) {
		color: var(--foreground);
		text-decoration: underline;
		text-underline-offset: 2px;
	}
</style>
