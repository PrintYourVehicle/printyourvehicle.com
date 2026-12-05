import type { CarData } from './cars';

/**
 * Vehicle category (a.k.a. "Type") taxonomy for the model library.
 *
 * The mapping is rules-based: we keyword/regex-match on make + model (with a
 * small explicit override map for edge cases the rules can't cleanly resolve)
 * so we don't have to hand-write a category for all 628 cars, and so newly
 * added cars get a sensible default. Every car resolves to exactly one of
 * these categories — there is no "Uncategorized" bucket.
 */
export const CAR_CATEGORIES = [
	'Hypercar',
	'Supercar',
	'Sports Car',
	'Muscle Car',
	'Sedan',
	'Hatchback',
	'SUV',
	'Truck/Pickup',
	'Off-Road',
	'Van',
	'Kei/Compact',
	'Classic/Vintage',
	'Race Car'
] as const;

export type CarCategory = (typeof CAR_CATEGORIES)[number];

/**
 * Explicit per-id overrides for cars the generic rules would miscategorize
 * (limited-run hypercars, historic classics, race-only specials, badge-shared
 * SUVs, etc.). Keys are car ids exactly as they appear in cars_merged.json.
 */
const OVERRIDES: Record<string, CarCategory> = {
	// Hypercars — limited-production, flagship performance
	FER_LaFerrari_13: 'Hypercar',
	FER_Enzo_02: 'Hypercar',
	FER_F50_95: 'Hypercar',
	FER_MonzaSP2_19: 'Hypercar',
	FER_SF90Stradale_20: 'Hypercar',
	MCL_P1_13: 'Hypercar',
	MCL_F1_93: 'Hypercar',
	MCL_Speedtail_19: 'Hypercar',
	MCL_Sabre_21: 'Hypercar',
	POR_918Spyder_14: 'Hypercar',
	POR_CarreraGT_03: 'Hypercar',
	LAM_Veneno_13: 'Hypercar',
	LAM_SianRoadster_21: 'Hypercar',
	LAM_SestoElemento_11: 'Hypercar',
	LAM_Revuelto_24: 'Hypercar',
	LAM_Bellissima_17: 'Hypercar',
	AST_Valkyrie_23: 'Hypercar',
	AST_ValkyrieAMRPro_22: 'Hypercar',
	AST_Valhalla_21: 'Hypercar',
	AST_Vulcan_16: 'Hypercar',
	AST_VulcanAMRPro_19: 'Hypercar',
	APO_Intensa_18: 'Hypercar',
	GMA_T50_22: 'Hypercar',
	MER_AMGOne_21: 'Hypercar',
	HEN_VenomF5_21: 'Hypercar',
	HEN_VenomGT_12: 'Hypercar',
	JAG_CX75_10: 'Hypercar',
	JAG_XJ220_93: 'Hypercar',
	JAG_XJ220S_93: 'Hypercar',
	JAG_XJR15_91: 'Supercar',
	NOB_M600_10: 'Hypercar',
	SAL_S7LM_17: 'Hypercar',
	TVR_Cerbera_98: 'Hypercar',
	RIM_Nevera_21: 'Hypercar',
	LUC_Air_23: 'Sedan',
	LOT_Evija_20: 'Hypercar',
	LOT_EvijaFE_20: 'Hypercar',
	ZEN_TSRS_19: 'Hypercar',
	BUG_Chiron_17: 'Hypercar',
	BUG_Divo_19: 'Hypercar',
	BUG_EB110SS_92: 'Hypercar',
	BUG_VeyronSS_11: 'Hypercar',
	BUG_Type35_24: 'Classic/Vintage',
	KOE_AgeraRS_17: 'Hypercar',
	KOE_Agera_11: 'Hypercar',
	KOE_Gemera_24: 'Hypercar',
	KOE_Jesko_20: 'Hypercar',
	koe_one_15: 'Hypercar',
	koe_regera_16: 'Hypercar',
	KOE_CCGT_08: 'Race Car',
	PAG_HuayraR_22: 'Hypercar',
	PAG_ZondaCinque_09: 'Hypercar',
	PAG_ZondaR_10: 'Hypercar',
	pag_huayra_16: 'Hypercar',
	MAS_MC12_04: 'Hypercar',
	MAS_MC12Corsa_06: 'Race Car',

	// Classics / vintage exotics
	FER_250GTO_64: 'Classic/Vintage',
	FER_250GTLusso_63: 'Classic/Vintage',
	FER_Dino246_69: 'Classic/Vintage',
	FER_24_330P4_67: 'Race Car',
	LAM_MiuraP400_67: 'Classic/Vintage',
	MER_300SL_54: 'Classic/Vintage',
	MER_300slr_55: 'Race Car',
	JAG_Etype_61: 'Classic/Vintage',
	JAG_EtypeLightweight_64: 'Classic/Vintage',
	JAG_DType_56: 'Race Car',
	ALF_33Stradale_68: 'Classic/Vintage',
	SHE_Cobra427_65: 'Classic/Vintage',
	SHE_CobraDaytona_65: 'Classic/Vintage',
	AST_DB5Vantage_64: 'Classic/Vintage',
	DEL_DMC12_82: 'Classic/Vintage',
	FOR_Coupe_32: 'Classic/Vintage',
	AH_3000_65: 'Classic/Vintage',
	TOY_2000GT_69: 'Classic/Vintage',
	DAT_2000_69: 'Classic/Vintage',
	DAT_269_240Z_72: 'Classic/Vintage',
	LIN_Continental_62: 'Classic/Vintage',
	PLY_Fury_58: 'Classic/Vintage',
	CHE_BelAir_57: 'Classic/Vintage',
	CHE_150UtilitySedan_55: 'Classic/Vintage',
	CHE_Corvette_53: 'Classic/Vintage',
	CHE_Corvette_60: 'Classic/Vintage',
	ALF_GiuliaTZ2_65: 'Classic/Vintage',
	ALF_GTA_65: 'Classic/Vintage',
	HON_S800_70: 'Classic/Vintage',
	MIN_CooperS_65: 'Classic/Vintage',
	REN_8Gordini_67: 'Classic/Vintage',
	NIS_Skyline2000GTR_71: 'Classic/Vintage',
	NIS_SkylineGTR_73: 'Classic/Vintage',
	NIS_Fairlady432Z_69: 'Classic/Vintage',
	NIS_510_70: 'Classic/Vintage',
	MAZ_Cosmo_72: 'Classic/Vintage',
	MAZ_123_808Wagon_74: 'Classic/Vintage',
	TOY_Sports800_65: 'Classic/Vintage',
	TOY_Sports800Fanta_65: 'Classic/Vintage',
	FER_512S_70: 'Race Car',
	POR_carrerars_73: 'Classic/Vintage',
	por_carrerars_73: 'Classic/Vintage',
	POR_911Turbo_82: 'Classic/Vintage',
	BMW_2002Turbo_73: 'Classic/Vintage',
	BMW_M1_81: 'Classic/Vintage',

	// Race-only specials / motorsport
	FER_FXX_05: 'Race Car',
	FER_FXXK_16: 'Race Car',
	FER_FXXKEvo_18: 'Race Car',
	FER_FXXKEvoWP_18: 'Race Car',
	FER_599XX_10: 'Race Car',
	FER_599XXEvolution_12: 'Race Car',
	FER_F40Competizione_89: 'Race Car',
	FER_J50_17: 'Supercar',
	FER_J50PO_17: 'Supercar',
	FER_F142_10: 'Supercar',
	fer_f50gt_96: 'Race Car',
	MCL_F1GT_97: 'Race Car',
	MER_CLKGTR_98: 'Race Car',
	LAM_63_Essenza_21: 'Race Car',
	LAM_DiabloGTR_99: 'Race Car',
	MAZ_Furai_08: 'Race Car',
	MAZ_55_787B_91: 'Race Car',
	NIS_R390_98: 'Race Car',
	nis_gtrlm_95: 'Race Car',
	POR_3_917LH_70: 'Race Car',
	POR_3_917LHFE_70: 'Race Car',
	POR_962CRS_93: 'Race Car',
	POR_996GT1_98: 'Race Car',
	POR_70_935_19: 'Race Car',
	POR_MissionR_22: 'Race Car',
	AUD_R8LMS_09: 'Race Car',
	KTM_XBowGT4_18: 'Race Car',
	LOT_EliseGT1_97: 'Race Car',
	RAD_RXC_15: 'Race Car',
	ULT_EvolutionCoupe_15: 'Supercar',
	HYU_NVision74_22: 'Supercar',
	FOR_Phoenix_16: 'Race Car',

	// SUVs (incl. performance & badge-shared exotics)
	LAM_Urus_19: 'SUV',
	AST_DBX_19: 'SUV',
	POR_Cayenne_18: 'SUV',
	BEN_ContinentalGTC_21: 'Supercar',
	ben_bentayga_16: 'SUV',
	BMW_X5M_11: 'SUV',
	BMW_X6M_24: 'SUV',
	BMW_iX_22: 'SUV',
	JEE_Trackhawk_18: 'SUV',
	JEE_Trailcat_17: 'SUV',
	DOD_DurangoHellcat_21: 'SUV',
	lr_rangeroversvr_15: 'SUV',
	LR_Defender_20: 'SUV',
	GMC_HummerEV_22: 'SUV',
	MIT_Pajero_95: 'SUV',
	MIT_PajeroEvo_97: 'SUV',
	TOY_LandCruiser_25: 'SUV',
	TOY_LandCruiserArctic_16: 'SUV',
	TOY_FJ40_75: 'SUV',
	TOY_4RunnerTRDPro_19: 'SUV',
	NIS_Safari_85: 'SUV',
	JEE_Wrangler_12: 'SUV',
	JEE_DebertiWrangler_13: 'SUV',
	MER_G63AMG6x6_14: 'SUV',
	MER_G65AMG_13: 'SUV',
	GMC_Jimmy_70: 'SUV',
	GMC_Typhoon_93: 'SUV',
	HYU_Ioniq5N_23: 'SUV',
	AUD_Etron_18: 'SUV',
	min_xraidcountryman_13: 'Off-Road',

	// Vans
	FOR_TransitSSV_11: 'Van',
	FOR_Supervan3_94: 'Van',
	FOR_4_ElectricSupervan_22: 'Van',
	REL_SupervanIII_72: 'Van',
	VW_Type2_63: 'Van',
	NIS_SCargo_89: 'Van',
	NIS_SCargoFE_89: 'Van',
	HON_Acty_94: 'Kei/Compact',
	HON_Acty_Jobs_94: 'Van',
	MIT_269_Minicab_90: 'Van',
	MER_Unimog_17: 'Off-Road',

	// Trucks / pickups
	FOR_F150_83: 'Truck/Pickup',
	FOR_F150FE_83: 'Truck/Pickup',
	CHE_CKPickup_73: 'Truck/Pickup',
	SUB_BRAT_81: 'Truck/Pickup',
	CHE_ElCaminoSS_70: 'Muscle Car',
	FOR_PursuitUte_15: 'Truck/Pickup',
	GMC_Syclone_92: 'Truck/Pickup',
	MER_XClass_18: 'Truck/Pickup',
	JEE_Gladiator_20: 'Truck/Pickup',
	RIV_R1T_22: 'Truck/Pickup',
	FOR_F150Lightning_22: 'Truck/Pickup',

	// Kei / microcars
	AZM_AZ1_93: 'Kei/Compact',
	HON_Beat_91: 'Kei/Compact',
	HON_City_84: 'Kei/Compact',
	NIS_BE1_87: 'Kei/Compact',
	NIS_Pao_89: 'Kei/Compact',
	NIS_Figaro_91: 'Kei/Compact',
	TOY_Sera_91: 'Kei/Compact',
	PEE_P50_62: 'Kei/Compact',
	PEE_P50Trolli_62: 'Kei/Compact',
	bmw_isetta_62: 'Kei/Compact',
	WUL_MiniEV_22: 'Kei/Compact',
	WUL_HongguangS_20: 'Kei/Compact',
	WUL_HongguangSFE_20: 'Kei/Compact',
	SUB_VivioRXR_94: 'Kei/Compact',
	SUB_VivioRXRFE_94: 'Kei/Compact',
	HON_e_22: 'Kei/Compact',

	// Off-road buggies / desert / rally-raid oddities
	MEY_Manx_71: 'Off-Road',
	MEY_Manx_23: 'Off-Road',
	ARI_Nomad_16: 'Off-Road',
	'343_Warthog_15': 'Off-Road',
	SUB_00_VT18X_18: 'Off-Road',

	// Sedans / limos / taxis
	CAD_XTSLimo_13: 'Sedan',
	TOY_CrownTaxi_05: 'Sedan',
	TOY_JPNTaxi_17: 'Sedan',
	for_crownvictoria_10: 'Sedan',
	NIS_Gloria_95: 'Sedan',
	NIS_Stagea_97: 'Sedan',
	MER_AMGGT4_18: 'Sedan',
	MER_AMGHammer_87: 'Sedan',
	CAD_ATSV_16: 'Sedan',
	CAD_CT4VBlackwing_22: 'Sedan',
	CAD_CT5VBlackwing_22: 'Sedan',
	CAD_CTSVSedan_16: 'Sedan',
	POR_TaycanTurboS_20: 'Sedan',

	// American muscle vs sports coupe disambiguation
	PLY_Barracuda_68: 'Muscle Car',

	// Supercars mis-hit by generic rules
	ACU_NSXTypeS_22: 'Supercar',
	HON_NSXR_92: 'Supercar',
	HON_NSXR_05: 'Supercar',
	HON_NSXRGT_05: 'Supercar',
	LEX_LFA_10: 'Supercar',
	LEX_LFAFE_10: 'Supercar',
	ALF_8C_08: 'Supercar',
	MAS_MC20_22: 'Supercar',
	LOT_Emira_23: 'Sports Car',
	aud_r8v10plus_16: 'Supercar',
	AUD_R8_20: 'Supercar',
	AUD_R8GT_23: 'Supercar',
	AUD_R8Plus_13: 'Supercar',
	VIP_Viper_13: 'Supercar',
	FER_F12tdf_15: 'Supercar',

	// Hatchbacks / hot hatches / compacts
	ACU_Integra_23: 'Hatchback',
	ACU_IntegraR_01: 'Sports Car',
	ACU_RSXTypeS_02: 'Hatchback',
	HON_CRXMugen_84: 'Hatchback',
	HON_CRXsi_91: 'Hatchback',

	// Misc sports coupes
	MIT_GTO_97: 'Sports Car',
	NUL_CAR_00: 'Sports Car',
	SIE_00_700R_21: 'Sports Car',
	SIE_00_RX3_21: 'Sports Car',
	SIE_23_Alpha_20: 'Sports Car'
};

/**
 * Rules-based classifier. Order matters: the most specific/derived buckets
 * (drift, race, off-road, trucks, SUVs, vans) are matched before the broad
 * make-based muscle/supercar/sports buckets.
 */
function classify(car: CarData): CarCategory {
	const override = OVERRIDES[car.id];
	if (override) return override;

	const make = car.make;
	const model = car.model;
	const year = car.year;
	const m = model.toLowerCase();
	const idl = car.id.toLowerCase();

	// Motorsport specials
	if (/formula drift/.test(m) || idl.includes('_fd_')) return 'Race Car';
	if (/\bwta\b|track garage|time attack|track toy/.test(m)) return 'Race Car';
	if (/trophy truck|baja truck|pro-2|pro-4/.test(m)) return 'Off-Road';
	if (/\bgrc\b|\bwrc\b|super 2000/.test(m)) return 'Race Car';

	// Off-road buggies / desert racers
	if (/buggy|class \d|rally raid|ultra4|rzr|maverick|hammerhead|dakar/.test(m)) return 'Off-Road';
	if (['AC', 'Funco', 'Jimco', 'Penhall', 'Polaris', 'RJ Anderson', 'Can-Am'].includes(make))
		return 'Off-Road';
	if (m.includes('raptor') || m.includes('trx')) return 'Truck/Pickup';

	// Trucks / pickups
	if (
		/\bf-?150\b|\bf-?250\b|\bf-?450\b|silverado|pickup|\bram\b|tacoma|ranger|gladiator|\bute\b|lightning|drift truck/.test(
			m
		)
	)
		return 'Truck/Pickup';
	if (make === 'Ram') return 'Truck/Pickup';
	if (m.includes('velociraptor')) return 'Truck/Pickup';

	// SUVs
	if (
		/land cruiser|4runner|defender|wrangler|cherokee|durango|cayenne|urus|bentayga|macan|\bx5\b|\bx6\b|hummer|pajero|bronco|range rover|fj40|jimmy|safari|dbx|unimog/.test(
			m
		)
	)
		return 'SUV';

	// Vans
	if (/\bvan\b|transit|supervan|caddy|s-cargo|minicab/.test(m)) return 'Van';

	// American muscle
	if (
		['Dodge', 'Chevrolet', 'Ford', 'Plymouth', 'Pontiac', 'Chrysler', 'Buick', 'Mercury'].includes(
			make
		)
	) {
		if (m.includes('corvette')) {
			if (year >= 1990 && (m.includes('zr1') || m.includes('z06') || m.includes('e-ray')))
				return 'Supercar';
			return 'Sports Car';
		}
		if (
			/charger|challenger|hellcat|demon|super bee|cuda|barracuda|dart|camaro|chevelle|nova|el camino|monte carlo|impala ss|firebird|trans am|boss|gnx|regal/.test(
				m
			)
		)
			return 'Muscle Car';
		if (m.includes('mustang') || m.includes('shelby')) return 'Muscle Car';
	}

	// Supercars
	if (
		/aventador|huracan|gallardo|murcielago|countach|diablo|458|488|296|812|f8|portofino|roma|355|512 tr|f430|570s|600lt|620r|650s|765lt|artura|mp4|carrera gt|911 gt3|911 gt2|db11|dbs|superleggera|mc20|griffith|sagaris|x-bow|revuelto|xbow/.test(
			m
		)
	)
		return 'Supercar';
	if (
		/\br8\b|vantage|amg gt|gt black series|sl 6|slc 4|hammer|f12|f40|\bgto\b|gt40|xjr-?15|959|911 turbo|928 gts|968 turbo|992|996 gt3|718 cayman gt4|viper|f50 gt|\bgt\b|f8 tributo|f12tdf/.test(
			m
		)
	)
		return 'Supercar';

	// Hatchbacks / hot hatches / compacts
	if (
		/golf|fiesta|clio|megane|205|207|i20|i30|veloster|yaris|swift|starlet|glanza|mini|cooper|jcw|scirocco|corrado|beetle|abarth|595|695|131|focus rs|focus st|rs3|\bs1\b|tt rs|cr-x|mazdaspeed|5 turbo|racing puma|countryman/.test(
			m
		)
	)
		return 'Hatchback';
	if (/civic|corolla|integra|rsx/.test(m)) return 'Hatchback';

	// Rally-bred turbo AWD sports models
	if (
		/wrx|sti|impreza|lancer|evo\b|evolution|delta|stratos|quattro|cosworth|escort|rs200|metro 6r4|manta 400|galant|eclipse gsx|pulsar|legacy|svx/.test(
			m
		)
	)
		return 'Sports Car';

	// Sports cars (coupes, roadsters, 2-seaters)
	if (
		/mx-?5|miata|elise|exige|emira|atom|nomad|mono|z4\b|brz|gt86|gt 86|gr86|\b86\b|s2000|supra|rx-?7|rx-?8|rx-?3|rx3|350z|370z|fairlady|silvia|240sx|\bz nismo|z formula|celica|mr2|prelude|nsx|soarer|chaser|altezza|cerbera|cobra|spyder|roadster|skyline|gt-?r|lfa|8c|4c|i8|beat|sera|s800|cayman|rc f|lc 500|sprinter|944 turbo|242 turbo|scallop|325i/.test(
			m
		)
	)
		return 'Sports Car';

	// Performance sedans
	if (
		/\brs4\b|rs5\b|rs6\b|rs7\b|rs3 sedan|\bm5\b|\bm3\b|\bm2\b|\bm4\b|\bm8\b|c 63|c63|e 63|e63|a 45|a45|190e|blackwing|ats-v|cts-v|giulia|155\b|air\b|taycan|panamera|ghibli|continental|850|gloria|stagea|hsv|maloo|torana|falcon|camry|crown|taxi/.test(
			m
		)
	)
		return 'Sedan';

	// Sensible default: most remaining unmatched cars in this dataset are
	// sporty coupes/performance models rather than economy vehicles.
	return 'Sports Car';
}

const categoryCache = new Map<string, CarCategory>();

/**
 * Returns the vehicle category for a car. Results are memoized by id.
 */
export function getCarCategory(car: CarData): CarCategory {
	const cached = categoryCache.get(car.id);
	if (cached) return cached;
	const cat = classify(car);
	categoryCache.set(car.id, cat);
	return cat;
}

/**
 * Returns the ordered list of all categories (for building filter UIs).
 */
export function getAllCategories(): readonly CarCategory[] {
	return CAR_CATEGORIES;
}
