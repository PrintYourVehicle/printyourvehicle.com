<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import {
		ArrowLeft,
		ArrowRight,
		Video,
		MessageCircle,
		Shield,
		Users,
		Sparkles
	} from '@lucide/svelte';
	import { socials } from '$lib/socials';
	import heroImg from '$lib/assets/images/help-us/05_social.webp';
</script>

<SEO
	title="Follow & Share | Print Your Vehicle"
	description="Follow Print Your Vehicle on GitHub, Discord, and YouTube. Share our project to help reach more 3D printing enthusiasts."
/>

<div class="mx-auto px-4 sm:px-6 md:w-9/12 lg:px-0">
	<!-- Breadcrumb -->
	<div class="pt-8">
		<a
			href="/help-us"
			class="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
		>
			<ArrowLeft class="size-3" />
			Back to Help Us
		</a>
	</div>

	<!-- Hero Section -->
	<section class="py-12 md:py-20">
		<div class="max-w-3xl">
			<p class="font-mono text-sm tracking-widest text-muted-foreground">SOCIALS & COMMUNITY</p>
			<h1 class="mt-4 text-4xl font-semibold tracking-tight md:text-5xl lg:text-6xl">
				Without people,<br />nothing matters.
			</h1>
			<p class="mt-6 text-lg text-muted-foreground md:text-xl">
				Even the biggest breakthrough means nothing if nobody knows about it. The community is what
				turns code and files into something real. People trying it, sharing it, pushing it forward.
				That's what makes this work.
			</p>
		</div>
	</section>

	<!-- Hero image -->
	<section class="overflow-hidden rounded-xl">
		<img
			src={heroImg}
			alt="Phone and 3D printed car part"
			class="aspect-video w-full object-contain"
		/>
	</section>

	<!-- What we need -->
	<section class="py-16 md:py-24">
		<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Where we need you</h2>
		<p class="mt-3 max-w-2xl text-muted-foreground">
			Good with people, cameras, or community building? This is your arena.
		</p>

		<div class="mt-10 grid gap-6 md:grid-cols-2">
			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Video class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Content Creators & Ambassadors</h3>
				<p class="mt-2 text-muted-foreground">
					Make videos about 3D printing vehicles, document the process, review models, share the
					vision with your audience. YouTube, TikTok, Instagram, whatever platform you're on. If
					you're genuinely excited about this concept, we want you as an official ambassador.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Shield class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Discord Moderators</h3>
				<p class="mt-2 text-muted-foreground">
					As the community grows, we need people who can keep conversations healthy, help newcomers,
					and manage the day-to-day. If you've modded communities before and love cars or 3D
					printing, perfect fit.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<Users class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Community Managers</h3>
				<p class="mt-2 text-muted-foreground">
					Beyond moderation. Engagement strategy, event planning, member onboarding, partnership
					outreach. If you know how to actually grow and run a community, we seriously need you.
				</p>
			</div>

			<div class="rounded-lg border border-border p-6">
				<div
					class="flex size-10 items-center justify-center rounded-md bg-foreground text-background"
				>
					<MessageCircle class="size-5" />
				</div>
				<h3 class="mt-4 text-lg font-semibold">Social Media</h3>
				<p class="mt-2 text-muted-foreground">
					Help us post, engage, and grow across platforms. Managing accounts, creating reels,
					writing threads, or just engaging with the car community online. Every interaction spreads
					the word.
				</p>
			</div>
		</div>
	</section>

	<!-- Why this matters -->
	<section class="py-12 md:py-16">
		<div class="max-w-3xl">
			<h2 class="text-2xl font-semibold tracking-tight md:text-3xl">Why this is everything.</h2>
			<p class="mt-4 text-lg text-muted-foreground">
				Open-source projects live and die by their community. The code can be perfect, the models
				can be stunning, but if nobody knows about it, it stays in a GitHub repo with 3 stars.
			</p>
			<p class="mt-4 text-lg text-muted-foreground">
				We want this to be the place where anyone who's ever dreamed of building their own car can
				come, find the files, find the people, and just start printing. That only happens if the
				community is thriving.
			</p>
		</div>
	</section>

	<!-- What ambassadors get -->
	<section class="rounded-xl border border-border p-6 md:p-10">
		<div class="flex items-start gap-4">
			<div
				class="flex size-10 shrink-0 items-center justify-center rounded-md bg-foreground text-background"
			>
				<Sparkles class="size-5" />
			</div>
			<div>
				<h3 class="text-xl font-semibold">What ambassadors get</h3>
				<p class="mt-3 text-muted-foreground">
					We can't pay anyone right now. But you get early access to models, direct input on project
					direction, credit across all platforms, and the satisfaction of being part of something
					early that could genuinely change how people interact with cars. As the project grows, so
					will the opportunities.
				</p>
			</div>
		</div>
	</section>

	<!-- Platforms -->
	<section class="py-16 md:py-20">
		<h2 class="text-xl font-semibold">Platforms we're building on</h2>
		<p class="mt-2 text-muted-foreground">
			Wherever the car community and maker community hangs out, we want to be there.
		</p>
		<div class="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
			{#each ['Discord', 'YouTube', 'Instagram', 'TikTok', 'Twitter / X', 'Reddit'] as platform}
				<div class="rounded-md border border-border px-4 py-3">
					<span class="text-sm font-medium">{platform}</span>
				</div>
			{/each}
		</div>
	</section>

	<!-- CTA -->
	<section class="pb-16 md:pb-24">
		<div class="rounded-2xl bg-foreground px-6 py-14 text-center text-background md:px-12 md:py-20">
			<h2 class="text-3xl font-bold tracking-tight md:text-4xl">
				Got a following? Or just passion?
			</h2>
			<p class="mx-auto mt-4 max-w-xl text-lg text-background/70">
				You don't need a million followers. You just need to genuinely care and be willing to help
				spread the word. That's enough.
			</p>
			<div class="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
				<a
					href={socials.discord}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex items-center gap-2 bg-background px-5 py-3 text-sm font-medium text-foreground transition-all hover:bg-background/90"
				>
					Join our Discord
					<ArrowRight class="size-4" />
				</a>
			</div>
		</div>
	</section>
</div>
