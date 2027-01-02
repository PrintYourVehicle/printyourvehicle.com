<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import { config } from '$lib/config';

	const allowed = [
		'Download any file on this site, without an account.',
		'Print it, build it, paint it and make it yours.',
		'Change the files for your own build.',
		'Post photos and videos of your build anywhere, and link to us.'
	];

	const askFirst = [
		'Hosting, listing or re-uploading our files on another site, directory, marketplace or app.',
		'Selling the files, or parts and products made from them.',
		'Using the Print Your Vehicle or PYV name or logo for your own site, product or promotion.',
		'Republishing our models, pictures, guides or research.'
	];
</script>

<SEO
	title="License: Free for Personal Use | Print Your Vehicle"
	description="Our files are always free for individuals and builders. Other sites, directories and businesses need permission or a partnership first."
/>

<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 md:py-16 lg:px-0">
	<h1 class="max-w-3xl text-4xl font-semibold tracking-tight text-balance md:text-5xl">
		Free for everyone who builds
	</h1>
	<p class="mt-5 max-w-3xl text-lg leading-relaxed text-muted-foreground">
		Everything we publish is free for individuals to use for themselves, and it stays that way. If
		you run another site, a directory or a business, talk to us first and we can do it together.
	</p>

	<div class="mt-10 grid gap-4 md:grid-cols-2">
		<section class="rounded-xl border border-border p-6 sm:p-8">
			<h2 class="text-xl font-semibold tracking-tight">Individuals and builders</h2>
			<p class="mt-2 text-sm text-muted-foreground">Free for personal use. You can:</p>
			<ul class="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed">
				{#each allowed as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</section>
		<section class="rounded-xl border border-border p-6 sm:p-8">
			<h2 class="text-xl font-semibold tracking-tight">Other sites, directories and businesses</h2>
			<p class="mt-2 text-sm text-muted-foreground">
				You need our written permission or a partnership before:
			</p>
			<ul class="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-relaxed">
				{#each askFirst as item (item)}
					<li>{item}</li>
				{/each}
			</ul>
		</section>
	</div>

	<section class="mt-4 rounded-xl bg-foreground p-6 text-background sm:p-8">
		<h2 class="text-xl font-semibold tracking-tight">Partner with us</h2>
		<p class="mt-2 max-w-3xl text-[15px] leading-relaxed text-background/75">
			Tell us who you are, what you want to use and where it will appear. Once we have agreed, you
			can use our name, logo and models as part of that collaboration.
		</p>
		<div class="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium">
			{#if config.contactEmail}
				<a href="mailto:{config.contactEmail}" class="underline underline-offset-4"
					>{config.contactEmail}</a
				>
			{/if}
			<a
				href={config.socials.discord}
				target="_blank"
				rel="noopener noreferrer"
				class="underline underline-offset-4">Message us on Discord</a
			>
			<a
				href={config.socials.facebookPage}
				target="_blank"
				rel="noopener noreferrer"
				class="underline underline-offset-4">Message us on Facebook</a
			>
		</div>
	</section>

	<section class="mt-12 max-w-3xl space-y-4 text-[15px] leading-[1.8] text-muted-foreground">
		<h2 class="text-xl font-semibold tracking-tight text-foreground">The details</h2>
		<p>
			<strong class="text-foreground">What it covers.</strong> Print Your Vehicle's own work: our models
			and CAD, print files, bucks, plans, guides, pictures, research, name and logo. If you share a file
			with a friend, share it free of charge and with this license.
		</p>
		<p>
			<strong class="text-foreground">What belongs to others.</strong> Car names, badges and vehicle designs
			belong to their owners, and so does any other third-party material. This license gives no rights
			to them, and we are not affiliated with any car maker.
		</p>
		<p>
			<strong class="text-foreground">Website code.</strong> The source code of this site is open
			source under its own license, the
			<a
				href="{config.repoUrl}/blob/main/LICENSE"
				target="_blank"
				rel="noopener noreferrer"
				class="underline hover:text-foreground">GNU AGPL-3.0</a
			>. That license does not cover the models, the name or the logo.
		</p>
		<p>
			<strong class="text-foreground">Earlier copies.</strong> Files we shared before under another license,
			such as CC BY-NC-SA 4.0, keep that license for the copies people already have.
		</p>
		<p>
			<strong class="text-foreground">As is.</strong> The files are free and come as they are, without
			a warranty. You are responsible for what you build and for the rules where you live.
		</p>
	</section>
</div>
