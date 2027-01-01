<script lang="ts">
	import logo from '$lib/assets/PYV-BLACK.png';
	import { resolve } from '$app/paths';
	import { socials } from '$lib/socials';
	import { config } from '$lib/config';

	const links = {
		project: [
			{ label: 'Models', href: '/models' },
			{ label: 'R&D', href: '/research' },
			{ label: 'About', href: '/from-founder' },
			{ label: 'Help Us', href: '/help-us' }
		],
		community: [
			{ label: 'Discord', href: socials.discord },
			{ label: 'GitHub', href: socials.github },
			{ label: 'Facebook Page', href: socials.facebookPage },
			{ label: 'Facebook Community', href: socials.facebookGroup }
		]
	};

	const year = new Date().getFullYear();
</script>

<footer class="border-t border-border bg-background">
	<div class="mx-auto px-4 py-12 sm:px-6 md:w-9/12 md:py-16 lg:px-0">
		<div class="grid gap-10 md:grid-cols-4">
			<!-- Brand -->
			<div class="md:col-span-1">
				<a href="/">
					<img src={logo} alt="Print Your Vehicle" class="h-8" />
				</a>
				<p class="mt-4 text-sm text-muted-foreground">
					Full-size 3D printable vehicle models, free for every builder. Download, print, assemble.
				</p>
			</div>

			<!-- Pages -->
			<div>
				<h3 class="text-sm font-semibold">Pages</h3>
				<ul class="mt-4 space-y-3">
					<li>
						<a
							href="/models"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Models</a
						>
					</li>
					<li>
						<a
							href="/research"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground">R&D</a
						>
					</li>
					<li>
						<a
							href="/from-founder"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground">About</a
						>
					</li>
					<li>
						<a
							href="/help-us"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Help Us</a
						>
					</li>
				</ul>
			</div>

			<!-- Help Us -->
			<div>
				<h3 class="text-sm font-semibold">Contribute</h3>
				<ul class="mt-4 space-y-3">
					<li>
						<a
							href="/help-us/models-and-3d-scans"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Models & Scans</a
						>
					</li>
					<li>
						<a
							href="/help-us/research-and-tech"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Research & Tech</a
						>
					</li>
					<li>
						<a
							href="/help-us/funds"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Fund Us</a
						>
					</li>
					<li>
						<a
							href="/help-us/socials"
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Spread the Word</a
						>
					</li>
					<li>
						<a
							href={resolve('/license')}
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>License</a
						>
					</li>
					<li>
						<a
							href={resolve('/privacy')}
							class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>Privacy</a
						>
					</li>
				</ul>
			</div>

			<!-- Community -->
			<div>
				<h3 class="text-sm font-semibold">Community</h3>
				<ul class="mt-4 space-y-3">
					{#each links.community as link}
						<li>
							<a
								href={link.href}
								target="_blank"
								rel="noopener noreferrer"
								class="text-sm text-muted-foreground transition-colors hover:text-foreground"
							>
								{link.label}
							</a>
						</li>
					{/each}
				</ul>
			</div>
		</div>

		<!-- Legal / disclaimer -->
		<div class="mt-12 border-t border-border pt-8">
			<p class="text-xs leading-relaxed text-muted-foreground">
				PrintYourVehicle is an independent, non-commercial research and community project. We are
				not affiliated with or endorsed by any vehicle manufacturer. All trademarks and intellectual
				property remain the property of their respective owners. Rights holders may submit removal
				requests
				{#if config.contactEmail}
					at
					<a
						href="mailto:{config.contactEmail}"
						class="underline transition-colors hover:text-foreground">{config.contactEmail}</a
					>.
				{:else}
					through our
					<a
						href="{config.repoUrl}/issues"
						target="_blank"
						rel="noopener noreferrer"
						class="underline transition-colors hover:text-foreground">GitHub issue tracker</a
					>.
				{/if}
			</p>
		</div>

		<!-- Bottom bar -->
		<div
			class="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 md:flex-row"
		>
			<p class="text-sm text-muted-foreground">
				© {year} Print Your Vehicle. Free for personal use,
				<a href={resolve('/license')} class="underline transition-colors hover:text-foreground"
					>see the license</a
				>.
			</p>
			<p class="text-sm text-muted-foreground">Made with ❤️ by the PYV community</p>
		</div>
	</div>
</footer>
