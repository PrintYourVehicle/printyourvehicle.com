<script lang="ts">
	import SEO from '$lib/components/SEO.svelte';
	import Hero from '$lib/components/Hero.svelte';
	import PipelineResults from '$lib/components/PipelineResults.svelte';
	import About from '$lib/components/About.svelte';
	import FeaturedModels from '$lib/components/FeaturedModels.svelte';
	import CommunityBuilds from '$lib/components/CommunityBuilds.svelte';
	import HowItWorks from '$lib/components/HowItWorks.svelte';
	import JoinCommunity from '$lib/components/JoinCommunity.svelte';
	import ScanDonations from '$lib/components/ScanDonations.svelte';

	import peelHero from '$lib/assets/images/home/peel-p50-hero.webp';
	import peelHeroMobile from '$lib/assets/images/home/peel-p50-hero-mobile.webp';
	import miuraHero from '$lib/assets/images/home/miura-hero.webp';
	import miuraHeroMobile from '$lib/assets/images/home/miura-hero-mobile.webp';
	import jeskoHero from '$lib/assets/images/home/jesko-hero.webp';
	import countachHero from '$lib/assets/images/home/countach-hero.webp';
	import f1Hero from '$lib/assets/images/home/f1-hero.webp';
	import aventadorHero from '$lib/assets/images/home/aventador-hero.webp';
	import jeskoHeroMobile from '$lib/assets/images/home/jesko-hero-mobile.webp';
	import countachHeroMobile from '$lib/assets/images/home/countach-hero-mobile.webp';
	import f1HeroMobile from '$lib/assets/images/home/f1-hero-mobile.webp';
	import aventadorHeroMobile from '$lib/assets/images/home/aventador-hero-mobile.webp';
	import jeskoSfx from '$lib/assets/sfx/jesko_startup.mp3';
	import countachSfx from '$lib/assets/sfx/countach_startup.mp3';
	import f1Sfx from '$lib/assets/sfx/f1-flyby.mp3';
	import aventadorSfx from '$lib/assets/sfx/aventador_startup.mp3';

	const heroModels = [
		{
			name: 'Lamborghini Miura P400',
			href: '/models/ready-to-print/lamborghini-miura-p400',
			image: miuraHero,
			mobileImage: miuraHeroMobile
		},
		{
			name: 'Peel P50',
			href: '/models/ready-to-print/peel-p50',
			image: peelHero,
			mobileImage: peelHeroMobile
		},
		{
			name: 'Koenigsegg Jesko',
			href: '/models/ready-to-print/koenigsegg-jesko',
			sfx: jeskoSfx,
			image: jeskoHero,
			mobileImage: jeskoHeroMobile
		},
		{
			name: 'Lamborghini Aventador SVJ',
			href: '/models/ready-to-print/aventador-svj',
			sfx: aventadorSfx,
			image: aventadorHero,
			mobileImage: aventadorHeroMobile
		},
		{
			name: 'Lamborghini Countach',
			href: '/models/ready-to-print/lamborghini-countach',
			sfx: countachSfx,
			image: countachHero,
			mobileImage: countachHeroMobile
		},
		{
			name: 'F1 Car',
			href: '/models/ready-to-print/f1-car',
			sfx: f1Sfx,
			image: f1Hero,
			mobileImage: f1HeroMobile,
			bgPosition: 'center 65%'
		}
	];
</script>

<SEO
	title="Free 3D Car Models for Printing | Print Your Vehicle"
	description="Free 1:1 car files: 600+ car meshes and ready-to-print models, including the Peel P50 and Lamborghini Miura rebuilt by our own mesh-to-CAD pipeline."
/>

<Hero models={heroModels} />
<div class="mx-auto px-4 sm:px-6 md:w-9/12 lg:px-0">
	<PipelineResults />
	<About />
	<FeaturedModels />
	<CommunityBuilds />
	<HowItWorks />
	<JoinCommunity />
	<ScanDonations />
</div>
