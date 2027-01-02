<script lang="ts">
	import { AlertTriangle, CheckCircle2 } from '@lucide/svelte';

	interface Props {
		worked: string[];
		open: string[];
		workedTitle?: string;
		openTitle?: string;
	}

	let {
		worked,
		open,
		workedTitle = 'What worked',
		openTitle = 'What is not good yet'
	}: Props = $props();
</script>

<div class="mt-6 grid gap-4 md:grid-cols-2">
	<div class="rounded-xl border border-border bg-muted/20 p-5">
		<h3 class="flex items-center gap-2 text-sm font-semibold">
			<CheckCircle2 class="size-4" />
			{workedTitle}
		</h3>
		<ul class="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
			{#each worked as item (item)}
				<li>{item}</li>
			{/each}
		</ul>
	</div>
	<div class="rounded-xl border border-border p-5">
		<h3 class="flex items-center gap-2 text-sm font-semibold">
			<AlertTriangle class="size-4" />
			{openTitle}
		</h3>
		<ul class="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
			{#each open as item (item)}
				<li>{item}</li>
			{/each}
		</ul>
	</div>
</div>
