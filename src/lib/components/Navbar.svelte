<script lang="ts">
	import { Menu, ChevronRight, ArrowUpRight } from '@lucide/svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import * as Sheet from '$lib/components/ui/sheet/index.js';
	import * as Dialog from '$lib/components/ui/dialog/index.js';
	import logoBlack from '$lib/assets/PYV-BLACK.png';
	import logoWhite from '$lib/assets/PYV-WHITE.png';
	import { page } from '$app/state';
	import { onMount } from 'svelte';
	import { socials } from '$lib/socials';

	let mobileOpen = $state(false);
	let scrolled = $state(false);
	let dialogOpen = $state(false);
	let isHome = $derived(page.url.pathname === '/');
	let transparent = $derived(isHome && !scrolled);

	const navLinks = [
		{ label: 'Home', href: '/' },
		{ label: 'Models', href: '/models' },
		{ label: 'R&D', href: '/research' },
		{ label: 'About', href: '/from-founder' },
		{ label: 'Help Us', href: '/help-us' }
	];

	function isActive(href: string): boolean {
		if (href === '/') return page.url.pathname === '/';
		return page.url.pathname.startsWith(href);
	}

	onMount(() => {
		function onScroll() {
			scrolled = window.scrollY > 50;
		}
		onScroll();
		window.addEventListener('scroll', onScroll, { passive: true });
		return () => window.removeEventListener('scroll', onScroll);
	});
</script>

<header
	class="fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 {transparent
		? 'bg-transparent'
		: 'bg-background/80 backdrop-blur-md'}"
>
	<div class="relative mx-auto flex h-16 items-center px-4 sm:px-6 md:w-9/12 lg:px-0">
		<!-- Logo (left) -->
		<a href="/" class="shrink-0">
			<img
				src={transparent ? logoWhite : logoBlack}
				alt="Print Your Vehicle"
				class="h-8 transition-opacity duration-300"
			/>
		</a>

		<!-- Nav links (absolute center) - hidden on mobile -->
		<nav class="absolute left-1/2 hidden -translate-x-1/2 items-center gap-0 lg:flex">
			{#each navLinks as link}
				<a
					href={link.href}
					class="rounded-md px-3 py-2 text-sm font-medium transition-colors {transparent
						? isActive(link.href)
							? 'text-white'
							: 'text-white/70 hover:text-white'
						: isActive(link.href)
							? 'text-foreground'
							: 'text-muted-foreground hover:text-foreground'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<!-- CTA (right) - hidden on mobile -->
		<div class="ml-auto hidden items-center gap-2 lg:flex">
			<Button
				variant="outline"
				class={transparent
					? 'border-white/40 bg-transparent text-white hover:bg-white/10 hover:text-white'
					: ''}
				onclick={() => (dialogOpen = true)}
			>
				Join Community
				<ChevronRight class="ml-1 size-4" />
			</Button>
		</div>

		<!-- Mobile menu button -->
		<button
			class="ml-auto flex size-10 items-center justify-center rounded-md lg:hidden {transparent
				? 'text-white hover:bg-white/10'
				: 'text-foreground hover:bg-muted'}"
			aria-label="Open menu"
			onclick={() => (mobileOpen = true)}
		>
			<Menu class="size-6" />
		</button>
	</div>
</header>

<!-- Mobile Sheet (outside header to prevent layout overflow) -->
<Sheet.Root bind:open={mobileOpen}>
	<Sheet.Content side="right" class="w-full sm:max-w-sm">
		<Sheet.Header>
			<Sheet.Title>
				<img src={logoBlack} alt="Print Your Vehicle" class="h-7" />
			</Sheet.Title>
		</Sheet.Header>

		<nav class="mt-6 flex flex-col gap-1">
			{#each navLinks as link}
				<a
					href={link.href}
					onclick={() => (mobileOpen = false)}
					class="flex items-center justify-between rounded-md px-4 py-3 text-base font-medium transition-colors {isActive(
						link.href
					)
						? 'bg-accent text-foreground'
						: 'text-muted-foreground hover:bg-accent hover:text-foreground'}"
				>
					{link.label}
					<ChevronRight class="size-4 opacity-50" />
				</a>
			{/each}
		</nav>

		<div class="mt-auto p-4">
			<Button
				class="w-full"
				variant="outline"
				onclick={() => {
					mobileOpen = false;
					dialogOpen = true;
				}}
			>
				Join Community
				<ChevronRight class="ml-1 size-4" />
			</Button>
		</div>
	</Sheet.Content>
</Sheet.Root>

<!-- Join Community Dialog -->
<Dialog.Root bind:open={dialogOpen}>
	<Dialog.Content class="sm:max-w-md">
		<Dialog.Header>
			<Dialog.Title class="text-xl font-semibold">Join the community</Dialog.Title>
			<Dialog.Description class="text-sm text-muted-foreground">
				Pick a platform and come hang out with us.
			</Dialog.Description>
		</Dialog.Header>
		<div class="mt-4 flex flex-col gap-3">
			<a
				href={socials.discord}
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
			>
				<div class="flex items-center gap-3">
					<div class="flex size-10 items-center justify-center rounded-lg bg-[#5865F2]/10">
						<svg class="size-5 text-[#5865F2]" viewBox="0 0 127.14 96.36" fill="currentColor">
							<path
								d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"
							/>
						</svg>
					</div>
					<div>
						<p class="text-sm font-medium">Join Discord</p>
						<p class="text-xs text-muted-foreground">Chat, get help, share builds</p>
					</div>
				</div>
				<ArrowUpRight class="size-4 text-muted-foreground" />
			</a>
			<a
				href={socials.facebookGroup}
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
			>
				<div class="flex items-center gap-3">
					<div class="flex size-10 items-center justify-center rounded-lg bg-[#1877F2]/10">
						<svg class="size-5 text-[#1877F2]" viewBox="0 0 24 24" fill="currentColor">
							<path
								d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
							/>
						</svg>
					</div>
					<div>
						<p class="text-sm font-medium">Join Facebook Group</p>
						<p class="text-xs text-muted-foreground">Community discussions & builds</p>
					</div>
				</div>
				<ArrowUpRight class="size-4 text-muted-foreground" />
			</a>
			<a
				href={socials.github}
				target="_blank"
				rel="noopener noreferrer"
				class="flex items-center justify-between rounded-lg border border-border p-4 transition-colors hover:bg-muted/50"
			>
				<div class="flex items-center gap-3">
					<div class="flex size-10 items-center justify-center rounded-lg bg-foreground/5">
						<svg class="size-5" viewBox="0 0 24 24" fill="currentColor">
							<path
								d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"
							/>
						</svg>
					</div>
					<div>
						<p class="text-sm font-medium">Checkout GitHub Org</p>
						<p class="text-xs text-muted-foreground">Code, issues, contributions</p>
					</div>
				</div>
				<ArrowUpRight class="size-4 text-muted-foreground" />
			</a>
		</div>
	</Dialog.Content>
</Dialog.Root>

<!-- Spacer for non-home pages where nav doesn't overlap content -->
{#if !isHome}
	<div aria-hidden="true" class="h-16"></div>
{/if}
