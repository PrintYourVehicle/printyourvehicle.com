<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { config } from '$lib/config';
</script>

<SEO
	title="Privacy | Print Your Vehicle"
	description="What Print Your Vehicle collects when you browse the site or download a model."
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 lg:px-0">
	<h1 class="text-3xl font-bold tracking-tight">Privacy</h1>
	<div class="mt-6 max-w-2xl space-y-4 text-sm leading-relaxed text-muted-foreground">
		<p>
			Print Your Vehicle has no accounts and stores no personal profiles. We do not store your IP
			address.
		</p>
		{#if config.gaMeasurementId}
			<p>
				This site uses Google Analytics 4 to count page views and clicks on download buttons and
				outbound links. Google Analytics sets cookies in your browser to do this.
			</p>
			<p>
				When you download a model, our server also sends an anonymous download event to Google
				Analytics. It contains the model, file type, and coarse location (country, region, city,
				time zone) derived by Cloudflare. It never contains your IP address.
			</p>
		{:else}
			<p>This deployment does not use any analytics.</p>
		{/if}
		<p>
			Files are served through Cloudflare, which processes requests (including IP addresses) to
			deliver the site and protect it from abuse.
		</p>
		<p>
			Questions?
			{#if config.contactEmail}
				Write to
				<a href="mailto:{config.contactEmail}" class="underline hover:text-foreground"
					>{config.contactEmail}</a
				>.
			{:else}
				Open a discussion or issue on
				<a href={config.repoUrl} class="underline hover:text-foreground">GitHub</a>.
			{/if}
		</p>
	</div>
</div>
