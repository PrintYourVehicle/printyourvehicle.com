<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import { socials } from '$lib/socials';
</script>

<section class="py-10 md:py-12">
	<div class="rounded-2xl border border-border bg-muted/50 px-6 py-10 sm:px-10 md:px-14 md:py-14">
		<div class="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
			<div>
				<h2 class="text-2xl font-semibold tracking-tight md:text-3xl lg:text-4xl">
					Ready to start building?
				</h2>
				<p class="mt-3 max-w-md text-base text-muted-foreground">
					Join a growing community of makers printing the future of automotive DIY.
				</p>
			</div>
			<div class="flex flex-wrap gap-3">
				<a
					href="/models"
					class="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
				>
					Browse models
					<ArrowRight class="size-3.5" />
				</a>
			</div>
		</div>

		<!-- Social links -->
		<div id="community" class="mt-10 grid gap-4 sm:grid-cols-2">
			<a
				href={socials.discord}
				target="_blank"
				rel="noopener noreferrer"
				class="group flex items-start gap-4 rounded-xl bg-background p-5 transition-colors hover:bg-background/80"
			>
				<div class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
					<svg class="size-5" viewBox="0 0 127.14 96.36" fill="currentColor">
						<path
							d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"
						/>
					</svg>
				</div>
				<div>
					<p class="text-sm font-medium">Discord</p>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Chat with builders, get help, share progress
					</p>
					<span
						class="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground"
					>
						Join
						<ArrowRight class="size-3 transition-transform group-hover:translate-x-0.5" />
					</span>
				</div>
			</a>
			<a
				href={socials.github}
				target="_blank"
				rel="noopener noreferrer"
				class="group flex items-start gap-4 rounded-xl bg-background p-5 transition-colors hover:bg-background/80"
			>
				<div class="flex size-10 shrink-0 items-center justify-center rounded-lg bg-muted">
					<svg class="size-5" viewBox="0 0 24 24" fill="currentColor">
						<path
							d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"
						/>
					</svg>
				</div>
				<div>
					<p class="text-sm font-medium">GitHub</p>
					<p class="mt-0.5 text-xs text-muted-foreground">
						Contribute models, report issues, follow the org
					</p>
					<span
						class="mt-2 inline-flex items-center gap-1 text-xs font-medium text-muted-foreground transition-colors group-hover:text-foreground"
					>
						View org
						<ArrowRight class="size-3 transition-transform group-hover:translate-x-0.5" />
					</span>
				</div>
			</a>
		</div>
	</div>
</section>
