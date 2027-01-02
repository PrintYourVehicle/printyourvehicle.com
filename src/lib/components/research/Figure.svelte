<script lang="ts">
	interface Props {
		src: string;
		alt: string;
		caption?: string;
	}

	let { src, alt, caption }: Props = $props();
</script>

<figure class="mt-6">
	<a
		href={src}
		target="_blank"
		rel="noopener"
		class="block overflow-hidden rounded-xl border border-border bg-muted/20"
	>
		<img {src} {alt} loading="lazy" class="w-full" />
	</a>
	{#if caption}
		<figcaption class="mt-2 max-w-3xl text-xs leading-relaxed text-muted-foreground">
			{caption}
		</figcaption>
	{/if}
</figure>
