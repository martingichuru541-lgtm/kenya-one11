export type Sector = {
  slug: string;
  name: string;
  category: string;
  image: string;
  description: string;
  regions: string;
  topics: string[];
  source: string;
  varieties?: string[];
  spacingAndDensity?: string;
  sprayProgram?: string;
  offTakers?: string[];
  futureAgriTech?: string[];
  financingPartners?: string[];
};
export const sectors: Sector[] = [
  {
    slug: "dairy",
    name: "Dairy farming",
    category: "LIVESTOCK",
    image: "/images/dairy.jpg",
    description: "Build a healthier herd. Connect your farm to a stronger dairy value chain.",
    regions: "Central & Rift Valley highlands (Kiambu, Nandi, Nyandarua, Uasin Gishu)",
    topics: [
      "Zero-grazing & housing",
      "Breeds & herd management",
      "Fodder, silage & feed planning",
      "Milk hygiene & cooling",
      "Collection centres & cooperatives",
      "Animal health & qualified veterinary care",
      "Value addition & biogas",
    ],
    source: "https://www.kdb.go.ke/",
    varieties: ["Holstein Friesian (High Yield)", "Ayrshire (Hardy & Forage Efficient)", "Jersey (High Butterfat > 4.8%)", "Fleckvieh Dual-Purpose"],
    spacingAndDensity: "Zero-grazing cubicles (1.2m x 2.2m per cow) + 0.5 acre per cow for dedicated Boma Rhodes / Brachiaria grass",
    sprayProgram: "Weekly dipping / pour-on acaricide (amitraz / cypermethrin) for brown ear tick; ECF ITM vaccination at 2 months",
    offTakers: ["Brookside Dairy Limited", "New KCC (Kenya Cooperative Creameries)", "Bio Foods Kenya", "Githunguri Dairy Farmers Co-op (Fresha)"],
    futureAgriTech: ["LoRaWAN cow rumination collars", "Solar-powered thermal battery milk chillers (4°C)", "Circular BSF insect protein for calves", "Biogas slurry fertigation injection"],
    financingPartners: ["Co-op Bank Wezesha Sacco Facility", "Equity Bank Kilimo Biashara", "KCB MobiGrow", "AFC Dairy Concession Loan (8%)"],
  },
  {
    slug: "coffee",
    name: "Coffee",
    category: "CASH CROPS",
    image: "/images/coffee.jpg",
    description: "From highland origins to exceptional cups. Explore Kenya’s specialty coffee economy.",
    regions: "Kiambu, Nyeri, Kirinyaga, Murang’a, Embu & Kisii",
    topics: [
      "Arabica varieties & farm establishment",
      "Cooperative processing & quality",
      "Traceability & origin records",
      "Roasting & value addition",
      "Auction information from official sources",
      "Direct trade & export readiness",
    ],
    source: "https://afa.go.ke/",
    varieties: ["Batian (CBD & Leaf Rust Resistant)", "Ruiru 11 (High-Density Dwarf)", "SL28 (Heritage Specialty Cupping)", "SL34 (High Altitude Acidity)"],
    spacingAndDensity: "2m x 2m (1,000 trees/acre for SL28) or 2m x 1m (2,000 trees/acre for Ruiru 11 high density)",
    sprayProgram: "Copper hydroxide 77% WP pre-flowering for Coffee Berry Disease (CBD); systemic fungicide (Azoxystrobin) for leaf rust",
    offTakers: ["Nairobi Coffee Exchange (NCE Auctions)", "C. Dorman Ltd", "Sasini Plc", "Fairtrade Specialty Exporters"],
    futureAgriTech: ["Multispectral drone NDVI canopy health scouting", "Micro-climate LoRaWAN frost warning sensors", "Solar eco-pulpers saving 80% water", "Blockchain origin batch QR codes"],
    financingPartners: ["Commodity Fund Kenya", "Co-op Bank Coffee Direct Advance", "Equity Bank Kilimo", "AFC Asset Finance"],
  },
  {
    slug: "tea",
    name: "Tea",
    category: "CASH CROPS",
    image: "/images/tea.jpg",
    description: "Discover the people, landscapes and opportunities behind Kenyan tea.",
    regions: "Kericho, Nandi, Bomet, Kakamega, Kiambu & Murang'a",
    topics: [
      "Smallholder production & factories",
      "Crop husbandry & soil conservation",
      "Processing & quality assurance",
      "Specialty teas & packaging",
      "Auction & export resources",
      "Tea tourism & youth enterprise",
    ],
    source: "https://www.teaboard.or.ke/kenya-tea/tea-growing",
    varieties: ["TRFK 306/1 (Purple Tea - Anthocyanin Rich)", "TRFK 31/8 (Drought Tolerant)", "TRFK 6/8 (Classic High Plucking CTC)", "BB35"],
    spacingAndDensity: "4ft x 2.5ft (approx 4,300 bushes per acre) on contour terraces with vetiver grass bands",
    sprayProgram: "NPK 25:5:5 application at 1 bag/1,000 bushes; biological control for red spider mites; zero pesticide plucking schedule",
    offTakers: ["Kenya Tea Development Agency (KTDA)", "Mombasa Tea Auction", "James Finlay Kenya", "Eastern Produce Kenya"],
    futureAgriTech: ["Autonomous battery-electric plucking shears", "IoT factory moisture & fermentation monitors", "Solar withered leaf conveyors", "Geothermal factory heat drying"],
    financingPartners: ["Greenland Fedha (KTDA Microfinance)", "KCB Bank Agri-Structured Finance", "Co-op Bank Wezesha", "Equity Kilimo"],
  },
  {
    slug: "avocado",
    name: "Avocado (Hass & Fuerte)",
    category: "EXPORT CROPS",
    image: "https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=800&q=80",
    description: "Kenya's green gold. Master Hass orchard establishment, GAP certification and direct export links.",
    regions: "Murang'a, Kisii, Kiambu, Meru, Uasin Gishu, Trans Nzoia & Nakuru",
    topics: [
      "Certified Hass grafting & seedling nurseries",
      "High-density orchard spacing (5m x 5m & 7m x 7m)",
      "Solar drip irrigation & organic fertigation",
      "False codling moth (FCM) & fruit fly biosecurity",
      "KEPHIS phytosanitary & EU/China GlobalGAP compliance",
      "Minimum 21% dry matter maturity testing",
      "Packhouse aggregation, cold chain (4°C) & sea freight reefer logistics",
      "Avocado oil cold-press value addition",
    ],
    source: "https://afa.go.ke/horticultural-crops-directorate/",
    varieties: ["Hass (Premier Export > 85% Market)", "Fuerte (Early Green-Skin)", "Pinkerton (Heavy Yielding Long Fruit)", "Puebla (Cold Resistant Rootstock)"],
    spacingAndDensity: "5m x 5m (150 trees/acre) or high-density 5m x 3m (266 trees/acre under drip)",
    sprayProgram: "Pre-flowering Copper Oxychloride; Spinosad protein bait splashes for fruit flies; Delta pheromone traps for FCM",
    offTakers: ["Kakuzi Plc", "Avocado Society of Kenya Exporters", "Biofarms Limited", "Sunripe Group Kenya"],
    futureAgriTech: ["Handheld NIR refractometers for non-destructive dry-matter testing", "Solar cold rooms with Phase Change Material (PCM)", "Drone spraying corridors", "LoRaWAN depth probes"],
    financingPartners: ["Equity Kilimo Biashara (Avocado Tree Loan)", "KCB Export Finance", "AFC 8% Concession Facility", "Stanbic Agri-Finance"],
  },
  {
    slug: "flowers",
    name: "Flowers & horticulture",
    category: "EXPORT CROPS",
    image: "/images/flowers.png",
    description: "Grow for the world. Connect production, quality and cold-chain expertise.",
    regions: "Naivasha, Nakuru, Kiambu, Eldoret & Mount Kenya",
    topics: [
      "Greenhouse & irrigation systems",
      "Flowers, vegetables & fresh herbs",
      "Avocados, mangoes & macadamia",
      "Plant health & sustainable pest management",
      "Phytosanitary certification",
      "Cold chain & air cargo",
      "Traceability & destination standards",
    ],
    source: "https://www.kephis.go.ke/",
    varieties: ["T-Hybrid Cut Roses (Rhodos, Athena, Madam Red)", "Carnations", "Hypericum", "Statice & Gypsophila Fillers"],
    spacingAndDensity: "8 to 10 plants per net m² in volcanic pumice / cocopeat hydroponic troughs (approx 80,000 stems/ha)",
    sprayProgram: "Phytoseiulus persimilis predatory mites for red spider mites; potassium bicarbonate for powdery mildew; GlobalGAP compliant",
    offTakers: ["Royal FloraHolland Auctions", "Direct UK Supermarket Exporters", "JKIA Nairobi Air Cargo Reefer Logistics"],
    futureAgriTech: ["Geothermal direct-use greenhouse heating loops", "UV-C automated disinfection robots", "Automated nutrient fertigation computers", "Satellite solar radiation tracking"],
    financingPartners: ["Stanbic Bank Flower Export Desk", "NCBA Asset Finance", "KCB Commercial Corporate", "Absa Agri-Trade"],
  },
  {
    slug: "potatoes",
    name: "Potatoes (Irish & Sweet)",
    category: "CROPS",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=800&q=80",
    description: "Kenya's food security staple. Clean apical cuttings, mechanized ridging, and certified cold storage.",
    regions: "Nyandarua, Nakuru (Molo), Meru, Narok (Mau Narok) & Elgeyo Marakwet",
    topics: [
      "Certified seed potato production (Apical Cuttings)",
      "Late blight forecasting & systemic protection",
      "Mechanized planting, hilling & tractor harvesting",
      "Diffuse light stores & village aggregation hubs",
      "Processor contracts for French fries and crisps",
      "Soil acidity liming & potassium nutrition",
    ],
    source: "https://npck.org/",
    varieties: ["Shangi (Fast Maturity 75-90 Days)", "Unica (Drought & Heat Resilient)", "Dutch Robijn (Crisp Processing)", "Destiny & Jelly (French Fries)"],
    spacingAndDensity: "75cm between ridges x 30cm between tubers (approx 17,500 tubers / 16 bags per acre)",
    sprayProgram: "Metalaxyl + Mancozeb protective spray every 7 days during rainy spells; preventative Cyazofamid for late blight sporulation",
    offTakers: ["Sereni Fries Limited", "Mid-Nutrifoods Kenya", "Nairobi Wakulima Wholesale Market", "KFC accredited potato aggregators"],
    futureAgriTech: ["Apical Rooted Cuttings (ARC) rapid multiplication", "LoRaWAN blight sporulation predictive models", "Solar cold rooms at 4-7°C", "Automated grading conveyor belts"],
    financingPartners: ["National Potato Council of Kenya (NPCK) Credit Desk", "Equity Bank Kilimo", "KCB MobiGrow", "AFC Crop Advances"],
  },
  {
    slug: "cereals",
    name: "Maize, wheat, rice & cereals",
    category: "CROPS",
    image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80",
    description: "The grain basket of Kenya. Precision fertilization, mechanized combine harvesting, and hermetic grain safety.",
    regions: "Uasin Gishu, Trans Nzoia, Nakuru, Narok, Bungoma & Kirinyaga (Mwea Rice)",
    topics: [
      "Certified drought and MLND tolerant hybrids",
      "Precision basal fertilizer (DAP / NPK @ KES 2,500 e-voucher)",
      "Fall armyworm pheromone scouting & bio-pesticides",
      "Grain moisture testing (< 13.5%) & solar dryers",
      "Hermetic PICS bag storage against aflatoxin",
      "Warehouse Receipt System (WRS) financing",
    ],
    source: "https://www.ncpb.co.ke/",
    varieties: ["DK8031 & DK777 (Highland High Yield)", "SC Duma 43 (Early Maturing)", "H6213 (Kitale/Eldoret Highland Classic)", "Basmati 370 (Mwea Paddies)"],
    spacingAndDensity: "75cm row spacing x 25cm plant spacing (approx 21,300 plants/acre, 10kg seed/acre)",
    sprayProgram: "Emamectin benzoate / Chlorantraniliprole for Fall Armyworm whorl application; herbicide blend (Atrazine) 3 days post-sowing",
    offTakers: ["National Cereals and Produce Board (NCPB Silos)", "Unga Farm Care (Unga Group)", "Capwell Industries", "Pembe Flour Mills"],
    futureAgriTech: ["Autonomous drone scouting & foliar spray swaths", "PICS hermetic oxygen-depletion grain bags", "Mobile NIR grain moisture testers", "Satellite yield estimation"],
    financingPartners: ["Warehouse Receipt System (WRS) Bank Partners", "AFC 8% Crop Advances", "KCB Commercial Grain", "Equity Kilimo"],
  },
  {
    slug: "poultry",
    name: "Poultry (Broilers & Improved Kienyeji)",
    category: "LIVESTOCK",
    image: "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&w=800&q=80",
    description: "High-protein fast-cycle enterprise. Automated drinkers, biosecure housing, and circular insect feed supplements.",
    regions: "Kiambu, Machakos, Nakuru, Kisumu, Kakamega & Coastal regions",
    topics: [
      "Deep litter & slatted floor poultry housing design",
      "Day-old chick brooding & temperature management (35°C down to 21°C)",
      "Gumboro, Newcastle & Fowl Typhoid vaccination schedules",
      "Feed conversion ratio (FCR 1.6 for broilers) & formulation",
      "Black Soldier Fly (BSF) live larvae supplemental protein",
      "Dressed chicken slaughter hygiene & cold-chain distribution",
    ],
    source: "https://www.kalro.org/",
    varieties: ["KARI Improved Kienyeji (KALRO)", "Cobb 500 (Commercial Broiler)", "Ross 308 (Fast Feathering Broiler)", "ISA Brown (High Peak Layers 96%)"],
    spacingAndDensity: "Broilers: 10 to 12 birds per square metre; Layers: 6 to 8 birds per m²; Kienyeji with outdoor run (1m² / 4 birds)",
    sprayProgram: "Day 1 Marek's; Day 7 Gumboro I; Day 14 Newcastle Hitchner B1; Day 21 Gumboro II; Monthly deworming (Piperazine)",
    offTakers: ["Farmer's Choice Kenya", "Kenchic Outgrower Network", "Nairobi & Mombasa Supermarket Chains", "Fast Food Franchises"],
    futureAgriTech: ["Black Soldier Fly (BSF) on-farm protein reactors", "Automated infrared brooding heating lamps", "LoRaWAN ammonia & humidity air sensors", "Mobile cold-boxes"],
    financingPartners: ["Equity Kilimo Poultry Package", "KCB MobiGrow Poultry Advance", "Co-op Bank SACCO Loans", "AFC Livestock Credit"],
  },
  {
    slug: "aquaculture",
    name: "Fisheries and aquaculture",
    category: "FISHERIES",
    image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80",
    description: "Blue economy transformation. HDPE lined earthen ponds, high-density Lake Victoria cages, and solar aerators.",
    regions: "Kisumu, Siaya, Homa Bay, Busia, Kakamega, Meru & Nyeri",
    topics: [
      "HDPE dam-liner pond construction & leak prevention",
      "Mono-sex male Nile Tilapia & African Catfish fingerling sourcing",
      "Extruded floating pellet feeding regimes (32-40% Crude Protein)",
      "Water quality parameters: Dissolved Oxygen (>5mg/L), pH 6.8-8.2, Ammonia",
      "Solar-powered paddlewheel and venturi water aeration",
      "Fish fillet cold-chain aggregation and smoked fish value addition",
    ],
    source: "https://www.kalro.org/",
    varieties: ["Oreochromis niloticus (Genetically Improved Farmed Tilapia - GIFT)", "Clarias gariepinus (African Catfish)", "Rainbow Trout (Cold Mount Kenya Streams)"],
    spacingAndDensity: "Ponds: 5 to 8 fingerlings per m²; Intensive Cage Culture: 100 to 150 fish per m³ of water",
    sprayProgram: "Biosecurity pond liming (quicklime 100g/m²) prior to stocking; potassium permanganate prophylactic baths",
    offTakers: ["Victory Farms Kenya", "Nairobi & Kisumu Fresh Fish Markets", "Lamu & Coastal Hotel Chains", "Dry Salted Fish Regional Exporters"],
    futureAgriTech: ["IoT Dissolved Oxygen & pH telemetry probes", "Solar submersible recirculating aquaculture systems (RAS)", "Automated solar pellet feeders", "BSF insect fish meal"],
    financingPartners: ["Kenya Marine and Fisheries Research Institute (KMFRI) Grants", "AFC Aquaculture Credit", "Equity Blue Economy", "Co-op Bank SACCOs"],
  },
  {
    slug: "macadamia",
    name: "Macadamia and other nuts",
    category: "EXPORT CROPS",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=800&q=80",
    description: "Premium perennial export nuts. Grafted high-yielding integrifolia varietals and certified cracking factories.",
    regions: "Embu, Meru, Murang'a, Kirinyaga, Kiambu & Bungoma",
    topics: [
      "Grafted nursery stock selection & rootstock compatibility",
      "Intercropping with coffee and beans during vegetative years 1 to 4",
      "Nut-borer & stink bug pest management protocols",
      "Moisture testing and on-farm drying racks (< 10% moisture-in-shell)",
      "Direct contracted factory purchasing agreements",
      "Kernel grading: Style 0 (Whole Premium) to Style 4 (Halves)",
    ],
    source: "https://afa.go.ke/nuts-and-oil-crops-directorate/",
    varieties: ["EMBU 1 (High Kernel Recovery > 38%)", "MERU 1 (Drought Tolerant Large Nut)", "KIRINYAGA 1", "Integrifolia Hybrid MRG-20"],
    spacingAndDensity: "8m x 8m (approx 64 trees per acre) or 7m x 7m (82 trees/acre)",
    sprayProgram: "Pheromone traps for macadamia nut borer; early season neem-based bio-spray during floral development",
    offTakers: ["Jungle Nuts Kenya", "Kenya Nut Company", "Wondernut Africa", "AFA Licensed Nut Processors"],
    futureAgriTech: ["NIR moisture testers for nuts-in-shell", "Drone multispectral canopy mapping", "Solar drying greenhouse tunnels", "Digital traceability lot codes"],
    financingPartners: ["AFC Perennial Crop Facility", "Equity Kilimo Tree Crop Advance", "KCB Export Nut Finance", "Co-op Bank Wezesha"],
  },
  {
    slug: "beekeeping",
    name: "Apiculture and honey",
    category: "LIVESTOCK",
    image: "https://images.unsplash.com/photo-1473081556163-2a17de81fc97?auto=format&fit=crop&w=800&q=80",
    description: "Pure organic Acacia and Mangrove honey. Langstroth hives, modern centrifugal extractors, and bee venom value addition.",
    regions: "Kitui, Baringo, Makueni, West Pokot, Taita Taveta & Mount Kenya",
    topics: [
      "Modern Langstroth vs Kenya Top Bar (KTBH) hive placement",
      "Apiary shading, water sources, and predator grease barriers",
      "Honeybee health: Varroa mite and wax moth inspection",
      "Centrifugal stainless steel honey extraction without comb destruction",
      "Propolis, royal jelly, beeswax, and bee venom harvesting",
      "KEBS standard compliance for pure unadulterated honey",
    ],
    source: "https://www.kalro.org/",
    varieties: ["Apis mellifera scutellata (African Honeybee - High Honey Producer)", "Apis mellifera monticola (Gentle Highland Bee)", "Meliponula (Stingless Bee Medicinal Honey)"],
    spacingAndDensity: "Apiary layout: 25 to 50 hives per quarter-acre dedicated foraging sanctuary",
    sprayProgram: "Zero synthetic pesticide tolerance in apiary foraging zone; organic formic acid pads for Varroa mite control",
    offTakers: ["African Beekeepers Limited", "National Beekeeping Institute (NBI)", "Nairobi Organic Health Stores", "Kenyan Pharmaceutical Labs (Beeswax)"],
    futureAgriTech: ["IoT hive weight & internal temperature acoustic sensors", "Automated centrifugal extractors", "Refractometers for moisture < 18%", "Solar solarized wax melters"],
    financingPartners: ["ASAL Microfinance Fund", "Equity Bank Agri-Chama Loans", "AFC Beekeeping Credit", "KCB MobiGrow"],
  },
  {
    slug: "irrigation",
    name: "Irrigation and water management",
    category: "WATER & INFRASTRUCTURE",
    image: "https://images.unsplash.com/photo-1563514227147-6d2ff665a6a0?auto=format&fit=crop&w=800&q=80",
    description: "Insulate your farm from rainfall variability. Solar pumping, HDPE dam liners, and computerized fertigation manifolds.",
    regions: "All 47 Kenyan Counties (Highland, Arid & Semi-Arid Lands)",
    topics: [
      "Rainwater retention pan excavation & HDPE dam lining (500 to 1,000 microns)",
      "Solar photovoltaic borehole pumping systems (DC submersible)",
      "Pressure-compensating (PC) drip irrigation installation",
      "Venturi fertilizer injectors and hydraulic proportional dosers",
      "Soil moisture tensiometers and LoRaWAN IoT telemetry",
      "Water Resource Authority (WRA) abstraction permit compliance",
    ],
    source: "https://www.kalro.org/",
    varieties: ["Drip Irrigation Lines (16mm, 20cm/30cm spacing)", "Micro-Sprinklers (Orchards & Nurseries)", "Rain Gun Sprinklers (Pasture & Fodder)"],
    spacingAndDensity: "Custom engineered to topography; typical drip spacing 0.75m to 1.5m row spacing",
    sprayProgram: "Automated disc filtration backwashing; mild nitric acid flushing every 6 months to remove carbonate scale",
    offTakers: ["National Irrigation Authority (NIA)", "Commercial Outgrower Schemers", "Kenyan Horticulture Producers"],
    futureAgriTech: ["LoRaWAN automatic solenoid valves triggered by soil VWC", "Solar VFD frequency inverters", "Satellite evapotranspiration scheduling", "Greywater bio-filtration"],
    financingPartners: ["NCBA Asset Finance (Solar & Pumps)", "Equity Bank Clean Energy & Water Loan", "KCB Green Energy Facility", "AFC Water Infrastructure"],
  },
  {
    slug: "greenhouses",
    name: "Greenhouses & controlled agriculture",
    category: "SMART FARMING",
    image: "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=800&q=80",
    description: "High-yield climate-shielded production. UV-stabilized polytunnels, hydroponic cocopeat, and automated fertigation.",
    regions: "Naivasha, Kiambu, Machakos, Nakuru, Uasin Gishu & Kajiado",
    topics: [
      "Galvanized steel vs treated timber arch greenhouse construction",
      "200-micron UV-stabilized polyethylene cladding & insect nets (40 mesh)",
      "Indeterminate tomato trellising, de-suckering & Dutch pruning",
      "Hydroponic cocopeat and volcanic pumice grow bags",
      "EC and pH management for recirculating nutrient solutions",
      "Tuta absoluta and whitefly exclusion biological barriers",
    ],
    source: "https://www.kalro.org/",
    varieties: ["Anna F1 (High Disease Resistance)", "Chonto F1 (Blocky Sweet Capsicum)", "Tylka F1 (TYLCV Resistant Tomato)", "English Gourmet Cucumbers"],
    spacingAndDensity: "Standard 8m x 15m (120m²) greenhouse accommodates 450 to 500 indeterminate tomato plants",
    sprayProgram: "Biological encarsia formosa wasps for whitefly; weekly foliar calcium chloride to eliminate blossom end rot",
    offTakers: ["High-End Nairobi & Mombasa Supermarkets", "Top Tier Hotels & Safari Lodges", "Fresh Horticultural Exporters"],
    futureAgriTech: ["Geothermal direct-use night thermal circulation loops", "Smart LoRaWAN climate automation controllers", "Automated motorized ridge vents", "LED photoperiod lighting"],
    financingPartners: ["Equity Kilimo Greenhouse Package", "KCB Commercial Agri-Finance", "Co-op Bank Wezesha", "AFC Greenhouse Credit"],
  },
  {
    slug: "agroforestry",
    name: "Agroforestry & regenerative agriculture",
    category: "SUSTAINABILITY",
    image: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=800&q=80",
    description: "Regenerate farm soils while growing high-value timber, nitrogen fixing leguminous trees, and carbon credits.",
    regions: "Central Kenya, Eastern ASALs, Western Kenya & Rift Valley",
    topics: [
      "Boundary planting with Grevillea robusta and Melia volkensii",
      "Fodder trees: Calliandra calothyrsus and Leucaena for dairy protein",
      "Soil moisture retention mulching and minimum soil disturbance",
      "Biochar production and soil microbial inoculation",
      "Certified carbon credit aggregation for smallholder shambas",
      "Sustainable on-farm timber and firewood self-sufficiency",
    ],
    source: "https://www.kefri.org/",
    varieties: ["Melia volkensii (Mukau - High Value Arid Timber)", "Grevillea robusta (Companion Crop Tree)", "Calliandra calothyrsus (Fodder Tree 22% CP)", "Acacia senegal (Gum Arabic)"],
    spacingAndDensity: "Boundary planting: 3m spacing along fence lines; Alley cropping: 10m alley rows between crop plots",
    sprayProgram: "Organic bio-pesticides and natural companion planting; zero synthetic chemical use for certified carbon standard",
    offTakers: ["Kenya Forestry Research Institute (KEFRI)", "East Africa Carbon Exchange", "Local Timber & Furniture Manufacturers", "Dairy Cooperatives"],
    futureAgriTech: ["Satellite LiDAR biomass and carbon sequestration auditing", "Mobile tree geo-tagging apps", "Pyrolysis biochar kilns", "Automated drone tree seed dispersal"],
    financingPartners: ["Kenya Climate Ventures", "Equity Bank Clean Energy & Trees Facility", "KCB Sustainability Desk", "AFC Green Credit"],
  },
];

export const institutions = [
  {
    short: "KALRO",
    name: "Kenya Agricultural & Livestock Research Organization",
    description: "National agricultural and livestock research, certified seeds, climate-smart technologies, and agronomic knowledge.",
    url: "https://www.kalro.org/",
    category: "Research & training",
    logoKey: "kalro",
  },
  {
    short: "KEPHIS",
    name: "Kenya Plant Health Inspectorate Service",
    description: "Plant health surveillance, certified seed testing, avocado/horticulture phytosanitary export certification, and quarantine controls.",
    url: "https://www.kephis.go.ke/",
    category: "Export & certification",
    logoKey: "kephis",
  },
  {
    short: "AFA",
    name: "Agriculture and Food Authority",
    description: "Horticulture, coffee, tea, sugar, and food crops regulatory directorates. Issuance of export licenses and value-chain standards.",
    url: "https://afa.go.ke/",
    category: "Crop regulation",
    logoKey: "afa",
  },
  {
    short: "KDB",
    name: "Kenya Dairy Board",
    description: "Dairy sector regulation, milk processor licensing, cold-chain aggregation compliance, and farmgate milk price monitoring.",
    url: "https://www.kdb.go.ke/",
    category: "Livestock regulation",
    logoKey: "kdb",
  },
  {
    short: "NCPB",
    name: "National Cereals and Produce Board",
    description: "National grain strategic reserve, grain drying, warehouse receipting, and distribution of government subsidized fertilizer (KES 2,500/bag).",
    url: "https://www.ncpb.co.ke/",
    category: "Grain & fertilizer",
    logoKey: "ncpb",
  },
  {
    short: "TBK",
    name: "Tea Board of Kenya",
    description: "Tea industry licensing, KTDA smallholder oversight, Mombasa tea auction regulations, and specialty purple/orthodox tea development.",
    url: "https://www.teaboard.or.ke/",
    category: "Crop regulation",
    logoKey: "teaboard",
  },
  {
    short: "CBK",
    name: "Central Bank of Kenya",
    description: "Agricultural sector credit monitoring, monetary policy, foreign exchange stability for commodity exports, and diaspora remittance gateways.",
    url: "https://www.centralbank.go.ke/",
    category: "Monetary & finance",
    logoKey: "cbk",
  },
];

export interface TelcoPartner {
  name: string;
  brand: string;
  ussd: string;
  tagline: string;
  description: string;
  farmerBenefits: string[];
  url: string;
  logoKey: string;
}

export const telecomPartnerships: TelcoPartner[] = [
  {
    name: "Safaricom PLC",
    brand: "DigiFarm by Safaricom",
    ussd: "*283#",
    tagline: "Connecting smallholder farmers to inputs, agronomy, and guaranteed markets",
    description: "Kenya's largest digital agriculture ecosystem. Enables farmers to register land, obtain certified seed & fertilizer on digital credit with zero paperwork, receive agronomic SMS alerts tailored to county weather, and receive instant M-Pesa B2C payments when cooperatives aggregate produce.",
    farmerBenefits: [
      "Access discount certified seeds and fertilizer at approved DigiFarm agro-dealers via *283#",
      "Instant produce off-take settlement straight into farmer's M-Pesa wallet with zero deductions",
      "Integrated ACRE Africa crop and livestock micro-insurance shielding against drought/flood",
      "Access to certified veterinary officers and soil health testing agents in 34 agricultural counties",
    ],
    url: "https://www.safaricom.co.ke/sustainability/digifarm/",
    logoKey: "digifarm",
  },
  {
    name: "Airtel Kenya",
    brand: "Airtel Money Kilimo Hub",
    ussd: "*334#",
    tagline: "Zero-fee bulk payments and agricultural cooperative member collections",
    description: "Empowering farmer groups, coffee factories, and dairy cooperatives with zero-fee B2B merchant clearing, automated member ledger payouts, and agricultural weather and market price SMS broadcasts in rural Kenya.",
    farmerBenefits: [
      "0% transaction fees on cooperative produce disbursements under KES 1,000",
      "Dedicated merchant tills for rural agricultural aggregators and tea collection stations",
      "County market commodity price updates (Nairobi, Nakuru, Eldoret, Mombasa wholesale prices)",
      "Cooperative society bulk payroll and dividend distribution portal",
    ],
    url: "https://www.airtel.kenya.com/airtel-money",
    logoKey: "airtel",
  },
  {
    name: "Telkom Kenya",
    brand: "Telkom Agri-Connect & IoT",
    ussd: "*180#",
    tagline: "Smart agriculture IoT sensor connectivity and rural broadband networks",
    description: "Partners with commercial horticultural greenhouses, flower exporters, and dairy chilling facilities to deploy dedicated 4G/IoT data pipes, soil moisture sensor telemetry, and cold-chain temperature telemetry.",
    farmerBenefits: [
      "Low-power LoRaWAN and 4G IoT SIM cards for real-time soil moisture and weather telemetry",
      "Cold-chain refrigerated truck GPS and milk tank temperature automated compliance monitoring",
      "High-speed broadband bundles for agricultural cooperative societies and sorting packhouses",
    ],
    url: "https://telkom.co.ke/",
    logoKey: "telkom",
  },
];

export interface BankPartner {
  name: string;
  program: string;
  tag: string;
  interestRate: string;
  description: string;
  targetFarmers: string;
  products: string[];
  url: string;
  logoKey: string;
}

export const bankPartnerships: BankPartner[] = [
  {
    name: "Equity Bank Kenya",
    program: "Kilimo Biashara & Agribusiness Fund",
    tag: "COMMERCIAL & SMALLHOLDER AGRI-FINANCE",
    interestRate: "Concessional (from 12.5% p.a.)",
    description: "Equity Bank's specialized agriculture division supporting over 2 million Kenyan farmers with working capital, input credit, climate-smart irrigation financing, and post-harvest storage facilities across all 47 counties.",
    targetFarmers: "Smallholders, commercial horticulture growers, tea & coffee farmers, and input suppliers.",
    products: [
      "Kilimo Biashara working capital loans with crop-cycle grace periods matching harvest dates",
      "Asset financing for tractors (John Deere, Massey Ferguson), water pumps, and milk coolers",
      "ACRE Africa indexed weather micro-insurance bundled directly with credit",
      "Warehouse Receipt Financing enabling farmers to hold grain at NCPB and borrow against grain stocks",
    ],
    url: "https://equitygroupholdings.com/ke/borrow/agribusiness-loans",
    logoKey: "equity",
  },
  {
    name: "KCB Bank Kenya",
    program: "KCB MobiGrow & Dairy Asset Finance",
    tag: "DIGITAL & ENTERPRISE AGRIBUSINESS",
    interestRate: "Market-linked / subsidized facilities",
    description: "Pioneering digital mobile loans (*225#) for livestock and crop farming, bundled with asset loans for pedigree dairy cows, solar water pumps, biodigesters, and cooperative society working capital.",
    targetFarmers: "Dairy farmers, youth agri-entrepreneurs, grain growers, and agricultural cooperatives.",
    products: [
      "MobiGrow mobile credit for certified seed, veterinary medicine, and silage supplies",
      "Pedigree Dairy Cow financing with 3-year repayment structure tied to milk processor off-take",
      "KCB Maji Loan: 100% solar water pumping and borehole irrigation finance",
      "Cooperative Society bulk milk cooling plants and coffee pulping machinery leases",
    ],
    url: "https://kcbgroup.com/ke/borrow/loans/agribusiness-loans",
    logoKey: "kcb",
  },
  {
    name: "Co-operative Bank of Kenya",
    program: "Wezesha Agri & Cooperative Society Banking",
    tag: "COOPERATIVE CORE BANKING & AGGREGATION",
    interestRate: "Competitive cooperative member rates",
    description: "The primary banker of Kenya's cooperative movement. Provides core banking to over 14,000 cooperatives, bulk harvest advances, export trade finance, and subsidized farm machinery asset financing.",
    targetFarmers: "Agricultural cooperatives, SACCOs, coffee and tea societies, and smallholder member networks.",
    products: [
      "Harvest advance loans for coffee, tea, and macadamia farmers awaiting auction proceeds",
      "Cooperative Society digital core banking for instant member M-Pesa aggregation payouts",
      "Cold-chain and packhouse infrastructure project finance for fresh produce exporters",
      "Fertilizer and input bulk importation letters of credit for cooperative unions",
    ],
    url: "https://www.co-opbank.co.ke/business/agribusiness/",
    logoKey: "coop",
  },
  {
    name: "Agricultural Finance Corporation (AFC)",
    program: "Government Concessional Agricultural Credit",
    tag: "GOVERNMENT STATE CORPORATION",
    interestRate: "Subsidized 8% – 10% p.a. fixed",
    description: "Kenya's premier state-owned agricultural development finance institution. Mandated by the Government of Kenya to provide affordable credit for national food security, mechanization, and youth/women inclusion.",
    targetFarmers: "All Kenyan citizens engaged in agriculture, livestock, fisheries, and agro-processing.",
    products: [
      "Development loans for land preparation, borehole drilling, and greenhouse construction",
      "Youth in Agriculture (YAgri) and Women Affirmative Action loans at 8% concessional interest",
      "Livestock and pastoralist restocking credit in ASAL counties",
      "Commercial grain and cereal production seasonal loans",
    ],
    url: "https://agrifinance.org/access-to-credit/",
    logoKey: "afc",
  },
  {
    name: "Absa Bank Kenya",
    program: "Absa Agribusiness Enterprise Fund",
    tag: "COMMERCIAL VALUE-CHAIN & ESG FINANCE",
    interestRate: "Concessional ESG & risk-based",
    description: "Focusing on sustainable agribusiness, horticulture value-chains, commercial avocado export outgrower schemes, and solarized greenhouse farming across Kenya.",
    targetFarmers: "Commercial outgrowers, fresh produce exporters, agro-processors, and large poultry farms.",
    products: [
      "Hass avocado outgrower pre-export finance and GlobalG.A.P. certification funding",
      "Green asset loans with up to 10-year tenure for commercial solar water pumping",
      "Agribusiness overdraft facilities to manage seasonal harvesting cash-flow swings",
    ],
    url: "https://www.absabank.co.ke/business/business-lending/agribusiness-loans/",
    logoKey: "absa",
  },
  {
    name: "NCBA Bank Kenya",
    program: "NCBA Asset Finance for Agricultural Mechanization",
    tag: "MACHINERY, TRACTORS & COLD CHAIN",
    interestRate: "Competitive asset leasing",
    description: "The market leader in asset financing in East Africa. Enables Kenyan farmers and agricultural contractors to acquire new and certified pre-owned tractors, combine harvesters, and commercial milk tankers with up to 90% financing.",
    targetFarmers: "Commercial farm owners, cooperative societies, and machinery hiring contractors.",
    products: [
      "Up to 90% financing on John Deere, Case IH, and Massey Ferguson tractors with 60-month terms",
      "Stainless steel milk road tankers and insulated refrigeration transport trucks",
      "Combine harvester lease schemes for large-scale wheat, barley, and maize growers in Narok & Kitale",
    ],
    url: "https://ke.ncbagroup.com/business/asset-finance/",
    logoKey: "ncba",
  },
  {
    name: "Family Bank",
    program: "Kilimo Boost & Table Banking Chama Linkage",
    tag: "COMMUNITY GROUPS & SMALL SCALE GROWERS",
    interestRate: "From 13% p.a.",
    description: "Bridging the gap for registered farmer chamas, women groups, and small poultry/dairy producers with fast credit appraisal, group guarantees, and zero collateral requirements for qualifying tables.",
    targetFarmers: "Savings groups, women farmer chamas, poultry producers, and peri-urban vegetable growers.",
    products: [
      "Kilimo Boost micro-loans for poultry cages, solar lighting, and hybrid dairy feeds",
      "Table-banking Chama revolving fund multiplication credit up to 3x group savings",
      "Digital input financing for local agrovet purchases",
    ],
    url: "https://familybank.co.ke/borrow/agribusiness-loans/",
    logoKey: "family",
  },
  {
    name: "Stanbic Bank Kenya",
    program: "Structured Commodity & Agri-Export Trade Finance",
    tag: "EXPORT COMMODITIES & AGRO-PROCESSING",
    interestRate: "US Dollar & KES Structured Facilities",
    description: "Tailored for large tea factories, coffee millers, avocado oil extractors, and international commodity traders requiring trade finance and cross-border currency hedging.",
    targetFarmers: "Agricultural export processors, tea factories, grain aggregators, and commercial macadamia exporters.",
    products: [
      "Structured trade finance backing Mombasa tea and Nairobi coffee auction purchases",
      "Foreign currency forward contracts hedging against KES/USD volatility for exporters",
      "Commodity inventory financing backed by third-party collateral managers",
    ],
    url: "https://www.stanbicbank.co.ke/kenya/business/commercial-banking/agribusiness",
    logoKey: "stanbic",
  },
];

export const funding = [
  {
    title: "Agricultural Finance Corporation (AFC)",
    tag: "GOVERNMENT CREDIT (8% P.A.)",
    description:
      "Apply for concessional, government-subsidized agricultural credit for food crops, dairy pedigree herds, tractor mechanization, and youth/women agribusiness.",
    url: "https://agrifinance.org/access-to-credit/",
    eligibility:
      "Kenyan citizens engaged in agriculture. Favorable terms for youth and women under the affirmative action window.",
    documents:
      "National ID, KRA PIN, farm plan / budget, land title or lease agreement, and local administration recommendation.",
    deadline: "Open rolling applications across 50 branch offices nationwide",
    logoKey: "afc",
  },
  {
    title: "Equity Bank Kilimo Biashara",
    tag: "FARM INPUTS & MACHINERY",
    description:
      "Working capital and equipment loans customized to Kenyan crop cycles with grace periods until harvest.",
    url: "https://equitygroupholdings.com/ke/borrow/agribusiness-loans",
    eligibility: "Farmers with at least 1 season verified production records or active cooperative membership.",
    documents: "Bank/M-Pesa statements, produce delivery vouchers, national ID, and supplier pro-forma invoice.",
    deadline: "Available year-round via branches and Equitel mobile banking",
    logoKey: "equity",
  },
  {
    title: "Safaricom DigiFarm *283#",
    tag: "INSTANT MOBILE INPUT CREDIT",
    description:
      "Instant zero-paperwork input credit for certified seeds, fertilizer, and crop insurance with direct off-take settlement.",
    url: "https://www.safaricom.co.ke/sustainability/digifarm/",
    eligibility: "All Safaricom subscribers with active M-Pesa accounts in participating counties.",
    documents: "Dial *283# to self-register with National ID. No paperwork required.",
    deadline: "Instant approval on mobile 24/7",
    logoKey: "digifarm",
  },
  {
    title: "KCB MobiGrow & Dairy Fund",
    tag: "DAIRY COWS & SOLAR IRRIGATION",
    description:
      "Financing for high-yielding Holstein/Friesian dairy cows, solar water pumping, and cooperative bulk aggregation advances.",
    url: "https://kcbgroup.com/ke/borrow/loans/agribusiness-loans",
    eligibility: "Commercial smallholders or members of registered dairy/coffee cooperatives.",
    documents: "Milk intake delivery records, national ID, KRA PIN, and cooperative guarantee.",
    deadline: "Continuous open enrollment",
    logoKey: "kcb",
  },
  {
    title: "Co-operative Bank Wezesha Agri",
    tag: "COOPERATIVE SOCIETY FINANCING",
    description:
      "Direct banking, bulk member aggregation payments, and cold-chain infrastructure loans for registered cooperatives and SACCOs.",
    url: "https://www.co-opbank.co.ke/business/agribusiness/",
    eligibility: "Registered cooperative societies, farmer groups, and member farmers.",
    documents: "Society registration certificate, audited accounts, and resolution of management committee.",
    deadline: "Rolling applications via national cooperative branch network",
    logoKey: "coop",
  },
];
export const previews = [
  {
    id: "demo-avocado",
    title: "Fresh Hass avocados",
    sector: "Flowers & horticulture",
    county: "Murang’a",
    quantity: "500 kg",
    price: 120,
    unit: "kg",
    image: "/images/youth.jpg",
    description: "Illustrative farm-gate listing. Not available to purchase.",
  },
  {
    id: "demo-coffee",
    title: "Kenyan Arabica coffee",
    sector: "Coffee",
    county: "Nyeri",
    quantity: "1,000 kg",
    price: 850,
    unit: "kg",
    image: "/images/coffee.jpg",
    description: "Illustrative producer listing. Price is sample data, not a market quote.",
  },
  {
    id: "demo-milk",
    title: "Fresh farm milk",
    sector: "Dairy farming",
    county: "Nakuru",
    quantity: "200 litres",
    price: 55,
    unit: "litre",
    image: "/images/dairy.jpg",
    description: "Illustrative dairy listing. No seller or availability has been verified.",
  },
  {
    id: "demo-flowers",
    title: "Premium cut roses",
    sector: "Flowers & horticulture",
    county: "Nakuru",
    quantity: "2,000 stems",
    price: 25,
    unit: "stem",
    image: "/images/flowers.png",
    description: "Illustrative horticultural listing. Not a real exporter offer.",
  },
];
export const courses = [
  {
    title: "Your first agribusiness",
    category: "Business",
    duration: "Self-paced guide",
    steps: [
      "Identify a specific customer and ask what they buy, when and in what quantities.",
      "Assess water, soil, land rights and labour before selecting an enterprise.",
      "Obtain at least three local supplier quotations and include transport and working capital.",
      "Pilot at a manageable scale, record costs and validate demand before expansion.",
    ],
  },
  {
    title: "Dairy management essentials",
    category: "Dairy",
    duration: "Practical learning guide",
    steps: [
      "Work with a qualified local veterinarian on herd health and breeding plans.",
      "Plan a year-round fodder budget and test feed quality where possible.",
      "Maintain clean milking routines, safe water and prompt milk cooling.",
      "Record daily milk yield, feed use and expenses; review trends weekly.",
    ],
  },
  {
    title: "Export readiness",
    category: "Trade",
    duration: "Compliance checklist",
    steps: [
      "Identify product-specific rules and the destination market requirements.",
      "Confirm plant health requirements directly with KEPHIS.",
      "Prepare traceability, packaging and quality assurance documentation.",
      "Agree Incoterms and cold-chain responsibilities with a qualified freight operator.",
    ],
  },
  {
    title: "Climate-smart farming",
    category: "Sustainability",
    duration: "Field planning guide",
    steps: [
      "Ask your extension officer about locally suitable crops and soil testing.",
      "Use mulching, cover crops and suitable soil-conservation practices.",
      "Plan water storage and efficient irrigation based on actual water access.",
      "Diversify carefully, monitor field conditions and document what works.",
    ],
  },
];
export const navigation = [
  ["Farming", "/sectors"],
  ["Youth in Agriculture", "/youth"],
  ["Marketplace", "/marketplace"],
  ["Government Services", "/government"],
  ["Logistics", "/logistics"],
  ["Finance & Investments", "/finance"],
  ["Smart Farming", "/smart-farming"],
  ["Training", "/training"],
  ["Export", "/export"],
  ["Agriculture News", "/news"],
  ["AI Tools & Intelligence", "/agri-ai"],
];
export const regionHighlights: Record<
  string,
  { products: string[]; source: string; summary: string }
> = {
  Kericho: {
    products: ["Tea"],
    source:
      "https://cra.go.ke/2023/09/15/kericho-county-where-tea-fields-merge-with-breath-taking-landscapes/",
    summary: "Kenya’s highland tea landscape. Explore tea production and official sector guidance.",
  },
  Nandi: {
    products: ["Tea"],
    source: "https://www.teaboard.or.ke/kenya-tea/tea-growing",
    summary:
      "A highland tea-growing region. Confirm local soil and farm suitability with extension services.",
  },
  Kiambu: {
    products: ["Coffee"],
    source: "https://afa.go.ke/",
    summary:
      "Explore Kenya’s central highland coffee value chain with official crop-sector resources.",
  },
  Nyeri: {
    products: ["Coffee"],
    source: "https://afa.go.ke/",
    summary: "A central highland coffee region. Producer directories await local verification.",
  },
  Kirinyaga: {
    products: ["Coffee"],
    source: "https://afa.go.ke/",
    summary: "Explore coffee-sector guidance and county-specific extension resources.",
  },
  "Murang'a": {
    products: ["Coffee"],
    source: "https://afa.go.ke/",
    summary: "Central highland agriculture. Confirm product suitability and market access locally.",
  },
  Nakuru: {
    products: ["Flowers & horticulture"],
    source: "https://www.kephis.go.ke/",
    summary:
      "Naivasha is a gateway to horticulture and floriculture. See plant health and export guidance.",
  },
};

// -------------------------------------------------------------
// LIVE KENYA MACROECONOMIC & SECTOR INTELLIGENCE
// Sources: KNBS, CBK, KDB, AFA, NCE, Tea Board of Kenya, NCPB
// -------------------------------------------------------------
export interface MacroMetric {
  id: string;
  label: string;
  value: string;
  change: string;
  trend: "up" | "down" | "neutral";
  source: string;
  notes: string;
  category: "Macro" | "Dairy" | "Cash Crops" | "Horticulture" | "Inputs";
}

export const kenyaMacroInsights: MacroMetric[] = [
  {
    id: "inflation",
    label: "Headline Inflation (KNBS)",
    value: "4.60%",
    change: "-0.2% MoM",
    trend: "down",
    source: "Kenya National Bureau of Statistics (KNBS)",
    notes: "Food basket inflation tempered by steady harvest supplies across western grain baskets.",
    category: "Macro",
  },
  {
    id: "kes_usd",
    label: "CBK Indicative KES / USD",
    value: "KES 129.20",
    change: "+0.15% KES gain",
    trend: "up",
    source: "Central Bank of Kenya (CBK)",
    notes: "Stabilizing foreign exchange reserves backed by tea and horticulture export earnings.",
    category: "Macro",
  },
  {
    id: "agri_gdp",
    label: "Agriculture GDP Contribution",
    value: "21.8%",
    change: "+4.1% YoY real growth",
    trend: "up",
    source: "Kenya Economic Survey / KNBS",
    notes: "Remains the backbone of Kenyan employment (over 56% direct and indirect livelihoods).",
    category: "Macro",
  },
  {
    id: "kdb_intake",
    label: "KDB Formal Milk Intake",
    value: "78.4M Litres / mo",
    change: "+6.8% YoY",
    trend: "up",
    source: "Kenya Dairy Board (KDB)",
    notes: "Highest intake recorded in Central and Rift Valley milksheds due to bumper silage harvests.",
    category: "Dairy",
  },
  {
    id: "dairy_farmgate",
    label: "Raw Milk Farmgate Average",
    value: "KES 54.50 / Litre",
    change: "Range KES 50 - 58",
    trend: "neutral",
    source: "KDB Field Pricing Intelligence",
    notes: "Premium prices offered by farmer-owned processors (Brookside, New KCC, Meru Dairy, Githunguri).",
    category: "Dairy",
  },
  {
    id: "dairy_retail",
    label: "Retail Pasteurized (500ml Pouch)",
    value: "KES 65.00",
    change: "Steady",
    trend: "neutral",
    source: "KNBS Consumer Price Index",
    notes: "Retail demand resilient with increased preference for probiotic sour milk (Mala).",
    category: "Dairy",
  },
  {
    id: "avocado_export",
    label: "Hass Avocado Exports YTD",
    value: "115,400 Metric Tonnes",
    change: "+14.2% YoY volume",
    trend: "up",
    source: "AFA Horticultural Crops Directorate",
    notes: "Strong shipments to Netherlands, UAE, China and Spain via sea freight cold chain.",
    category: "Horticulture",
  },
  {
    id: "avocado_farmgate",
    label: "Hass Farmgate (Export Grade)",
    value: "KES 115 - 140 / Kg",
    change: "+12% peak season",
    trend: "up",
    source: "FPC-Kenya Producer Index",
    notes: "Enforcing minimum 21% dry matter maturity standard before harvesting window opens.",
    category: "Horticulture",
  },
  {
    id: "coffee_auction",
    label: "Nairobi Coffee Exchange (NCE)",
    value: "USD 248.50 / 50kg bag",
    change: "Grade AA up to USD 318",
    trend: "up",
    source: "Nairobi Coffee Exchange Weekly Sale",
    notes: "Direct settlement system (DSS) accelerating farmer payment disbursements to cooperatives.",
    category: "Cash Crops",
  },
  {
    id: "tea_auction",
    label: "Mombasa Tea Auction Average",
    value: "USD 2.24 / Kg",
    change: "+3.5% MoM",
    trend: "up",
    source: "East African Tea Trade Association (EATTA)",
    notes: "Consistent black CTC leaf demand from Pakistan, Egypt, UK and emerging Central Asian markets.",
    category: "Cash Crops",
  },
  {
    id: "fertilizer_ncpb",
    label: "Govt Subsidized Fertilizer (NCPB)",
    value: "KES 2,500 / 50kg Bag",
    change: "4.8M bags dispatched",
    trend: "neutral",
    source: "Ministry of Agriculture & Livestock (MoALD)",
    notes: "Available via digital farmer registration voucher system at all NCPB and KNTC depots.",
    category: "Inputs",
  },
];

// -------------------------------------------------------------
// AGRICULTURAL INVENTORY ERP (ODOO FOR AGRICULTURE STYLE)
// -------------------------------------------------------------
export type InventoryCategory =
  | "Feeds & Nutrition"
  | "Fertilizer & Soil"
  | "Seeds & Seedlings"
  | "Crop & Vet Protection"
  | "Harvest & Produce"
  | "Packaging & Tools";

export interface FarmInventoryItem {
  id: string;
  sku: string;
  name: string;
  category: InventoryCategory;
  location: string;
  lotNumber: string;
  quantity: number;
  unit: string;
  minReorderLevel: number;
  unitCostKes: number;
  expiryDate?: string;
  notes?: string;
}

export interface InventoryMovement {
  id: string;
  itemId: string;
  itemName: string;
  type: "IN" | "OUT" | "TRANSFER";
  quantity: number;
  unit: string;
  date: string;
  sourceDestination: string;
  referenceDoc: string;
  handler: string;
}

export const initialInventoryItems: FarmInventoryItem[] = [
  {
    id: "inv-1",
    sku: "FEE-MLK-001",
    name: "Dairy Meal High-Yield 24% CP",
    category: "Feeds & Nutrition",
    location: "Main Barn Store",
    lotNumber: "LOT-DM-2024-88",
    quantity: 45,
    unit: "50kg Bags",
    minReorderLevel: 20,
    unitCostKes: 2650,
    expiryDate: "2025-08-30",
    notes: "Formulated with bypassed protein and mineral premix for 20L+ lactating cows.",
  },
  {
    id: "inv-2",
    sku: "FEE-SIL-002",
    name: "Ensilaged Whole-Crop Maize",
    category: "Feeds & Nutrition",
    location: "Silo Pit A",
    lotNumber: "SIL-MAY-24",
    quantity: 18500,
    unit: "Kg",
    minReorderLevel: 5000,
    unitCostKes: 9,
    notes: "Tightly packed with inoculant. 65% moisture, excellent lactic fermentation smell.",
  },
  {
    id: "inv-3",
    sku: "FERT-DAP-003",
    name: "NCPB Subsidized Planting DAP",
    category: "Fertilizer & Soil",
    location: "Fertilizer Bay 1",
    lotNumber: "NCPB-VOUCH-701",
    quantity: 32,
    unit: "50kg Bags",
    minReorderLevel: 15,
    unitCostKes: 2500,
    notes: "Redeemed via digital voucher. 18-46-0 formulation for root establishment.",
  },
  {
    id: "inv-4",
    sku: "FERT-CAN-004",
    name: "Calcium Ammonium Nitrate (CAN 26% N)",
    category: "Fertilizer & Soil",
    location: "Fertilizer Bay 1",
    lotNumber: "CAN-KE-992",
    quantity: 8,
    unit: "50kg Bags",
    minReorderLevel: 12,
    unitCostKes: 2500,
    notes: "LOW STOCK ALERT: Needs replenishment before second top-dressing season.",
  },
  {
    id: "inv-5",
    sku: "SED-AVO-005",
    name: "Certified Hass Grafted Seedlings (KEPHIS registered)",
    category: "Seeds & Seedlings",
    location: "Shade Nursery",
    lotNumber: "NUR-HASS-042",
    quantity: 340,
    unit: "Seedlings",
    minReorderLevel: 50,
    unitCostKes: 350,
    notes: "Grafted onto vigorous Mexican rootstock. Certified disease-free by KEPHIS.",
  },
  {
    id: "inv-6",
    sku: "VET-VAC-006",
    name: "East Coast Fever (ECF-ITM) Vaccine Doses",
    category: "Crop & Vet Protection",
    location: "Vet Cold Box (4°C)",
    lotNumber: "MUGUGA-441",
    quantity: 60,
    unit: "Doses",
    minReorderLevel: 20,
    unitCostKes: 1200,
    expiryDate: "2025-04-15",
    notes: "Administered with oxytetracycline protocol by licensed county veterinary officer.",
  },
  {
    id: "inv-7",
    sku: "PROD-MLK-007",
    name: "Grade-A Raw Whole Milk (Chilled)",
    category: "Harvest & Produce",
    location: "Milk Cooler Tank (3.5°C)",
    lotNumber: "MILK-AM-TODAY",
    quantity: 480,
    unit: "Litres",
    minReorderLevel: 0,
    unitCostKes: 55,
    notes: "Morning milking collection. Lactometer reading 1.030, butterfat 3.8%.",
  },
  {
    id: "inv-8",
    sku: "PROD-AVO-008",
    name: "Export Grade Hass Avocados (180-220g)",
    category: "Harvest & Produce",
    location: "Sorting & Packing Shed",
    lotNumber: "AVO-BLK-01",
    quantity: 1450,
    unit: "Kg",
    minReorderLevel: 200,
    unitCostKes: 125,
    notes: "Dry matter tested at 23.1%. Awaiting refrigerated reefer truck pickup.",
  },
  {
    id: "inv-9",
    sku: "PROD-COF-009",
    name: "Arabica Parchment Coffee (Grade 1)",
    category: "Harvest & Produce",
    location: "Dry Parchment Silo",
    lotNumber: "COF-PARCH-82",
    quantity: 2200,
    unit: "Kg",
    minReorderLevel: 500,
    unitCostKes: 420,
    notes: "Moisture content 10.8%. Ready for transport to Central Kenya Mill.",
  },
];

export const initialInventoryMovements: InventoryMovement[] = [
  {
    id: "mov-101",
    itemId: "inv-7",
    itemName: "Grade-A Raw Whole Milk",
    type: "IN",
    quantity: 480,
    unit: "Litres",
    date: "Today, 07:15 AM",
    sourceDestination: "Milking Parlour -> Cooler Tank",
    referenceDoc: "MILK-LOG-00412",
    handler: "Wanjiku M. (Milking Lead)",
  },
  {
    id: "mov-102",
    itemId: "inv-1",
    itemName: "Dairy Meal High-Yield",
    type: "OUT",
    quantity: 4,
    unit: "50kg Bags",
    date: "Today, 06:45 AM",
    sourceDestination: "Main Barn -> Lactating Herd Ration",
    referenceDoc: "FEED-DIST-89",
    handler: "Juma K. (Feeds Mgr)",
  },
  {
    id: "mov-103",
    itemId: "inv-8",
    itemName: "Export Grade Hass Avocados",
    type: "IN",
    quantity: 1450,
    unit: "Kg",
    date: "Yesterday, 04:30 PM",
    sourceDestination: "Orchard Block B -> Sorting Shed",
    referenceDoc: "HARV-AVO-24-11",
    handler: "Ochieng P. (Harvest Lead)",
  },
  {
    id: "mov-104",
    itemId: "inv-3",
    itemName: "NCPB Subsidized Planting DAP",
    type: "IN",
    quantity: 50,
    unit: "50kg Bags",
    date: "3 days ago",
    sourceDestination: "NCPB Depot -> Fertilizer Bay 1",
    referenceDoc: "NCPB-RCPT-55102",
    handler: "Kipchumba E.",
  },
];

// -------------------------------------------------------------
// COOPERATIVE & CHAMA MEMBER AGGREGATION SYSTEM
// Designed for Dairy Co-ops, Coffee FCS, Avocado VACs & VSLAs
// -------------------------------------------------------------
export interface MemberDelivery {
  id: string;
  memberId: string;
  memberName: string;
  groupName: string;
  commodity: string;
  quantity: number;
  unit: string;
  qualityMetric: string;
  qualityPassed: boolean;
  ratePerUnitKes: number;
  totalPayoutKes: number;
  payoutStatus: "Pending" | "Approved" | "Paid (M-Pesa)";
  timestamp: string;
}

export const initialMemberDeliveries: MemberDelivery[] = [
  {
    id: "DEL-801",
    memberId: "MEM-042",
    memberName: "Faith Chebet",
    groupName: "Ainabkoi Dairy Cooperative",
    commodity: "Morning Raw Milk",
    quantity: 42.5,
    unit: "Litres",
    qualityMetric: "Lactometer: 1.030 | Temp: 4.2°C",
    qualityPassed: true,
    ratePerUnitKes: 55,
    totalPayoutKes: 2337.5,
    payoutStatus: "Approved",
    timestamp: "Today, 06:40 AM",
  },
  {
    id: "DEL-802",
    memberId: "MEM-119",
    memberName: "Peter Mwangi",
    groupName: "Kandara Avocado Growers CBO",
    commodity: "Hass Avocado Grade 1",
    quantity: 380,
    unit: "Kg",
    qualityMetric: "Dry Matter: 23.5% | No FCM",
    qualityPassed: true,
    ratePerUnitKes: 130,
    totalPayoutKes: 49400,
    payoutStatus: "Paid (M-Pesa)",
    timestamp: "Today, 08:15 AM",
  },
  {
    id: "DEL-803",
    memberId: "MEM-087",
    memberName: "Mary Achieng",
    groupName: "Kipkelion Coffee Farmers Society",
    commodity: "Red Ripe Cherry",
    quantity: 210,
    unit: "Kg",
    qualityMetric: "Ripe Cherry: 97% | Reject: 3%",
    qualityPassed: true,
    ratePerUnitKes: 110,
    totalPayoutKes: 23100,
    payoutStatus: "Approved",
    timestamp: "Yesterday, 05:20 PM",
  },
  {
    id: "DEL-804",
    memberId: "MEM-204",
    memberName: "David Kiprono",
    groupName: "Ainabkoi Dairy Cooperative",
    commodity: "Morning Raw Milk",
    quantity: 64.0,
    unit: "Litres",
    qualityMetric: "Lactometer: 1.029 | Resazurin: 1",
    qualityPassed: true,
    ratePerUnitKes: 55,
    totalPayoutKes: 3520,
    payoutStatus: "Paid (M-Pesa)",
    timestamp: "Today, 07:10 AM",
  },
  {
    id: "DEL-805",
    memberId: "MEM-332",
    memberName: "Grace Wanjiku",
    groupName: "Kandara Avocado Growers CBO",
    commodity: "Hass Avocado Grade 2",
    quantity: 120,
    unit: "Kg",
    qualityMetric: "Dry Matter: 21.2% | Blemish minor",
    qualityPassed: true,
    ratePerUnitKes: 85,
    totalPayoutKes: 10200,
    payoutStatus: "Pending",
    timestamp: "Today, 09:00 AM",
  },
];

export interface ChamaStats {
  groupName: string;
  memberCount: number;
  totalSavingsPoolKes: number;
  activeInputLoansKes: number;
  repaymentRatePercent: number;
  fertilizerBagsProcured: number;
  meetingCycle: string;
}

export const sampleChamaStats: ChamaStats = {
  groupName: "Tumaini Women Agribusiness Table Banking VSLA",
  memberCount: 38,
  totalSavingsPoolKes: 1450000,
  activeInputLoansKes: 820000,
  repaymentRatePercent: 99.4,
  fertilizerBagsProcured: 320,
  meetingCycle: "Bi-weekly (2nd & 4th Saturdays)",
};

