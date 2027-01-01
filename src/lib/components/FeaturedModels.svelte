<script lang="ts">
	import { ArrowRight, ChevronLeft, ChevronRight, Printer, Box } from '@lucide/svelte';
	import { assetUrl } from '$lib/config';
	import peelImg from '$lib/assets/images/models/peel-p50.webp';
	import miuraImg from '$lib/assets/images/models/miura.webp';
	import jeskoImg from '$lib/assets/images/models/jesko.webp';
	import countachImg from '$lib/assets/images/models/countach.webp';
	import f1Img from '$lib/assets/images/models/f1.webp';
	import aventadorImg from '$lib/assets/images/models/aventador.webp';

	interface FeaturedModel {
		name: string;
		image: string;
		href: string;
		type: 'printable' | 'mesh';
	}

	const slides: FeaturedModel[][] = [
		[
			{
				name: 'Peel P50',
				image: peelImg,
				href: '/models/ready-to-print/peel-p50',
				type: 'printable'
			},
			{
				name: 'Lamborghini Miura P400',
				image: miuraImg,
				href: '/models/ready-to-print/lamborghini-miura-p400',
				type: 'printable'
			},
			{
				name: 'Lamborghini Aventador SVJ',
				image: aventadorImg,
				href: '/models/ready-to-print/aventador-svj',
				type: 'printable'
			},
			{
				name: 'Koenigsegg Jesko',
				image: jeskoImg,
				href: '/models/ready-to-print/koenigsegg-jesko',
				type: 'printable'
			}
		],
		[
			{
				name: 'Koenigsegg Jesko',
				image: jeskoImg,
				href: '/models/ready-to-print/koenigsegg-jesko',
				type: 'printable'
			},
			{
				name: 'Ferrari F40',
				image: assetUrl('FER_F40_87/gallery/FER_F40_87_body_front.png'),
				href: '/models/FER_F40_87',
				type: 'mesh'
			},
			{
				name: 'Nissan Skyline GT-R V-Spec II',
				image: assetUrl('NIS_SkylineGTRVSpecII_00/gallery/NIS_SkylineGTRVSpecII_00_body_front.png'),
				href: '/models/NIS_SkylineGTRVSpecII_00',
				type: 'mesh'
			},
			{
				name: 'Porsche 911 GT3 RS',
				image: assetUrl('POR_911GT3RS_23/gallery/POR_911GT3RS_23_body_front.png'),
				href: '/models/POR_911GT3RS_23',
				type: 'mesh'
			}
		],
		[
			{
				name: 'Lamborghini Countach',
				image: countachImg,
				href: '/models/ready-to-print/lamborghini-countach',
				type: 'printable'
			},
			{
				name: 'Toyota Supra Mk IV',
				image: assetUrl('TOY_34_SupraMkIV_95/gallery/TOY_34_SupraMkIV_95_body_front.png'),
				href: '/models/TOY_34_SupraMkIV_95',
				type: 'mesh'
			},
			{
				name: 'McLaren F1',
				image: assetUrl('MCL_F1_93/gallery/MCL_F1_93_body_front.png'),
				href: '/models/MCL_F1_93',
				type: 'mesh'
			},
			{
				name: 'BMW M3 E30',
				image: assetUrl('BMW_M3_88/gallery/BMW_M3_88_body_front.png'),
				href: '/models/BMW_M3_88',
				type: 'mesh'
			}
		],
		[
			{
				name: 'F1 Car',
				image: f1Img,
				href: '/models/ready-to-print/f1-car',
				type: 'printable'
			},
			{
				name: 'Mercedes-Benz AMG One',
				image: assetUrl('MER_AMGOne_21/gallery/MER_AMGOne_21_body_front.png'),
				href: '/models/MER_AMGOne_21',
				type: 'mesh'
			},
			{
				name: 'Ford Mustang 1965',
				image: assetUrl('FOR_Mustang_65/gallery/FOR_Mustang_65_body_front.png'),
				href: '/models/FOR_Mustang_65',
				type: 'mesh'
			},
			{
				name: 'DeLorean DMC-12',
				image: assetUrl('DEL_DMC12_82/gallery/DEL_DMC12_82_body_front.png'),
				href: '/models/DEL_DMC12_82',
				type: 'mesh'
			}
		],
		[
			{
				name: 'Lamborghini Aventador SVJ',
				image: aventadorImg,
				href: '/models/ready-to-print/aventador-svj',
				type: 'printable'
			},
			{
				name: 'Lamborghini Miura P400',
				image: assetUrl('LAM_MiuraP400_67/gallery/LAM_MiuraP400_67_body_front.png'),
				href: '/models/LAM_MiuraP400_67',
				type: 'mesh'
			},
			{
				name: 'Dodge Viper GTS ACR',
				image: assetUrl('DOD_ViperGTSACR_99/gallery/DOD_ViperGTSACR_99_body_front.png'),
				href: '/models/DOD_ViperGTSACR_99',
				type: 'mesh'
			},
			{
				name: 'Chevrolet Corvette Stingray',
				image: assetUrl('CHE_CorvetteStingray_67/gallery/CHE_CorvetteStingray_67_body_front.png'),
				href: '/models/CHE_CorvetteStingray_67',
				type: 'mesh'
			}
		]
	];

	let currentSlide = $state(0);

	function next() {
		currentSlide = (currentSlide + 1) % slides.length;
	}

	function prev() {
		currentSlide = (currentSlide - 1 + slides.length) % slides.length;
	}
</script>

<section class="pt-8 pb-16 md:pt-12 md:pb-24">
	<div>
		<div class="flex items-end justify-between border-b border-border pb-4">
			<h2 class="text-xs font-medium tracking-[0.2em] text-muted-foreground uppercase">
				Featured Models
			</h2>
			<a
				href="/models"
				class="group flex items-center gap-1 text-xs tracking-[0.2em] text-muted-foreground uppercase transition-colors hover:text-foreground"
			>
				All models
				<ArrowRight class="size-3 transition-transform group-hover:translate-x-0.5" />
			</a>
		</div>

		<!-- Carousel -->
		<div class="relative mt-8">
			<div class="overflow-hidden">
				<div
					class="flex transition-transform duration-500 ease-in-out"
					style="transform: translateX(-{currentSlide * 100}%)"
				>
					{#each slides as slide}
						<div class="grid w-full flex-shrink-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
							{#each slide as model}
								<a href={model.href} class="group block">
									<div class="relative overflow-hidden rounded-lg bg-muted">
										<img
											src={model.image}
											alt={model.name}
											class="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
										/>
										<!-- Badge -->
										<div class="absolute top-2 left-2">
											{#if model.type === 'printable'}
												<span
													class="inline-flex items-center gap-1 rounded-full bg-foreground/90 px-2 py-0.5 text-[10px] font-medium text-background backdrop-blur-sm"
												>
													<Printer class="size-2.5" />
													Ready to print
												</span>
											{:else}
												<span
													class="inline-flex items-center gap-1 rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-medium text-foreground backdrop-blur-sm"
												>
													<Box class="size-2.5" />
													Mesh
												</span>
											{/if}
										</div>
									</div>
									<h3 class="mt-3 text-sm font-medium tracking-tight">{model.name}</h3>
								</a>
							{/each}
						</div>
					{/each}
				</div>
			</div>

			<!-- Controls -->
			<div class="mt-6 flex items-center justify-between">
				<div class="flex items-center gap-2">
					{#each slides, i}
						<button
							onclick={() => (currentSlide = i)}
							class="size-2 rounded-full transition-colors {i === currentSlide
								? 'bg-foreground'
								: 'bg-foreground/20'}"
							aria-label="Go to slide {i + 1}"
						></button>
					{/each}
				</div>
				<div class="flex items-center gap-1">
					<button
						onclick={prev}
						class="flex size-8 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
						aria-label="Previous slide"
					>
						<ChevronLeft class="size-4" />
					</button>
					<button
						onclick={next}
						class="flex size-8 items-center justify-center rounded-full border border-border transition-colors hover:bg-muted"
						aria-label="Next slide"
					>
						<ChevronRight class="size-4" />
					</button>
				</div>
			</div>
		</div>
	</div>
</section>
