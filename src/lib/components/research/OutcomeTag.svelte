<script lang="ts">
	import type { ResearchOutcome } from '$lib/data/research';

	let { outcome, label }: { outcome: ResearchOutcome; label: string } = $props();

	const colours: Record<ResearchOutcome, string> = {
		works: 'bg-green-500/10 text-green-700 dark:text-green-400',
		partly: 'bg-amber-500/10 text-amber-700 dark:text-amber-400',
		failed: 'bg-red-500/10 text-red-700 dark:text-red-400',
		archived: 'bg-foreground/5 text-muted-foreground'
	};
</script>

<span class="rounded-full px-2.5 py-1 text-[11px] font-medium {colours[outcome]}">{label}</span>
