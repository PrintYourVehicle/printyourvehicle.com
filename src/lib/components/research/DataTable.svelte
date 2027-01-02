<script lang="ts">
	interface Props {
		head: string[];
		rows: string[][];
		/** Text under the table, for example how it was measured. */
		note?: string;
	}

	let { head, rows, note }: Props = $props();
</script>

<!-- The first column is the row label. Wide tables scroll sideways on phones. -->
<div class="mt-6 overflow-x-auto rounded-xl border border-border">
	<table class="w-full min-w-[34rem] text-left text-sm">
		<thead class="bg-muted/40 text-xs text-muted-foreground">
			<tr>
				{#each head as cell, i (i)}
					<th scope="col" class="px-4 py-3 font-medium">{cell}</th>
				{/each}
			</tr>
		</thead>
		<tbody>
			{#each rows as row, r (r)}
				<tr class="border-t border-border align-top">
					{#each row as cell, i (i)}
						{#if i === 0}
							<th scope="row" class="px-4 py-3 font-normal text-muted-foreground">{cell}</th>
						{:else}
							<td class="px-4 py-3 font-medium">{cell}</td>
						{/if}
					{/each}
				</tr>
			{/each}
		</tbody>
	</table>
</div>
{#if note}
	<div class="mt-2 max-w-3xl text-xs leading-relaxed text-muted-foreground">{note}</div>
{/if}
