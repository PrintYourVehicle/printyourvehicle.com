<script lang="ts">
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();
</script>

<!-- Two or more <Figure> side by side on wide screens. -->
<div class="grid items-start gap-x-4 md:grid-cols-2">
	{@render children()}
</div>
