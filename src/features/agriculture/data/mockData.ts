import {
  InvestmentProject,
  G2GCountry,
  PPPProject,
  CountyProfile,
  TradeRequirement,
  InnovationOpportunity,
  DiasporaOpportunity,
  PartnershipProposal
} from '../types';

export const INVESTMENT_PROJECTS: InvestmentProject[] = [
  {
    id: 'proj-01',
    title: 'Kirinyaga Arabica Specialty Coffee Wet-Mill & Roasting Hub',
    slug: 'kirinyaga-specialty-coffee',
    sector: 'Coffee Value Addition',
    county: 'Kirinyaga',
    region: 'Central',
    sponsor: 'Kirinyaga Central Coffee Farmers Cooperative Union & AgDevco',
    sponsorType: 'Farmer Cooperative',
    investmentRequiredUSD: 8500000,
    projectStage: 'Shovel-Ready / Permitted',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 8.5,
    landOwnershipStatus: 'Cooperative Title Deed (Clean Freehold with NEMA Clearance)',
    productionCapacity: '12,000 MT/year green beans; 3,500 MT/year roasted and vacuum-sealed retail packaging',
    infrastructureAvailable: ['3-phase 33kV Grid Power', 'Borehole & Recirculation Water', 'Tarmac Road Frontage to A2 Highway', 'Fiber Optic Internet'],
    partnershipStructures: ['Joint Venture', 'Private Equity', 'Project Financing'],
    commercialModel: 'Export off-take with European & North American specialty roasters (Fairtrade & Rainforest Alliance certified)',
    marketAccess: 'Direct trade links to Hamburg, Rotterdam, and Seattle specialty coffee auctions',
    esgImpact: {
      jobsCreated: 420,
      youthPercentage: 65,
      smallholdersSupported: 28000,
      carbonOffsetTonsPerYear: 1800,
      waterEfficiencyScore: 'Eco-pulpers reduce water consumption by 85%'
    },
    applicablePermits: ['NEMA ESIA License #002910', 'Coffee Directorate Export Milling Permit', 'Water Resources Authority (WRA) Discharge Permit'],
    documents: [
      { title: 'Project Information Memorandum (PIM)', type: 'PDF', size: '4.2 MB', isConfidential: false },
      { title: 'NEMA Environmental Impact Assessment', type: 'PDF', size: '8.1 MB', isConfidential: false },
      { title: 'Financial Model & 10-Year Projections (Audited)', type: 'XLSX', size: '2.8 MB', isConfidential: true },
      { title: 'Off-taker Letters of Intent (European Importers)', type: 'PDF', size: '1.9 MB', isConfidential: true }
    ],
    contactPerson: {
      name: 'Dr. Mwangi Gathuru',
      role: 'Chief Executive Officer',
      organization: 'Kirinyaga Central Cooperative Union',
      email: 'investments@kirinyagacoffee.co.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=80',
    summary: 'Development of an ultra-modern Arabica coffee wet-mill, optical sorting line, and specialty roasting facility targeting European and US high-margin direct trade markets.',
    financialProjections: {
      indicativeIRR: '21.4%',
      paybackYears: '4.6 Years',
      ebitdaMarginYear3: '27.8%',
      note: 'Based on KPMG Kenya audited market study with coffee FOB baseline at $6.80/kg.'
    }
  },
  {
    id: 'proj-02',
    title: 'Nyandarua High-Altitude Certified Seed & Potato Processing Plant',
    slug: 'nyandarua-potato-processing',
    sector: 'Grain Storage & Silos',
    county: 'Nyandarua',
    region: 'Central',
    sponsor: 'County Government of Nyandarua & Highland Agrotech Ltd',
    sponsorType: 'Public Entity (State Corp)',
    investmentRequiredUSD: 14200000,
    projectStage: 'Under Construction / Brownfield',
    verificationStatus: 'County Endorsed',
    landRequirementHa: 15.0,
    landOwnershipStatus: 'Ol Kalou Industrial Park 99-Year Special Economic Zone Lease',
    productionCapacity: '60,000 MT/year fresh potatoes processed into frozen french fries, flakes, and starch',
    infrastructureAvailable: ['Substation dedicated 2.5 MVA', 'Central Effluent Treatment Plant', 'Direct Standard Gauge Rail Feeder connection nearby'],
    partnershipStructures: ['Public-Private Partnership (PPP)', 'Joint Venture', 'Concessional Debt'],
    commercialModel: 'Offtake agreements with regional quick-service restaurant chains (KFC, Java House) and local supermarkets',
    marketAccess: 'Domestic Kenya market currently importing $40M+ frozen fries annually; East African Community (EAC) tariff-free corridor',
    esgImpact: {
      jobsCreated: 680,
      youthPercentage: 58,
      smallholdersSupported: 34000,
      carbonOffsetTonsPerYear: 3200,
      waterEfficiencyScore: 'Closed-loop hydro-recycling system'
    },
    applicablePermits: ['Special Economic Zone (SEZ) Enterprise License', 'KEPHIS Seed Potato Multiplication Authorization', 'KEBS Quality Mark'],
    documents: [
      { title: 'Nyandarua Agribusiness Investment Dossier', type: 'PDF', size: '5.6 MB', isConfidential: false },
      { title: 'Feasibility Study by PwC East Africa', type: 'PDF', size: '12.4 MB', isConfidential: true },
      { title: 'County Government Concession Framework', type: 'PDF', size: '3.1 MB', isConfidential: false }
    ],
    contactPerson: {
      name: 'Eng. Francis Ndung’u',
      role: 'County Executive Committee Member (CECM) Agriculture',
      organization: 'County Government of Nyandarua',
      email: 'agribusiness@nyandarua.go.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=80',
    summary: 'Strategic agro-processing facility to curb 40% post-harvest loss in Kenya’s potato capital, replacing imports with domestic frozen fries and potato starch.',
    financialProjections: {
      indicativeIRR: '24.2%',
      paybackYears: '4.1 Years',
      ebitdaMarginYear3: '31.2%',
      note: 'Includes 5-year corporate tax holiday under Kenya Special Economic Zones Authority (SEZA).'
    }
  },
  {
    id: 'proj-03',
    title: 'Naivasha Geothermal Agripark & Climate-Controlled Floriculture Complex',
    slug: 'naivasha-geothermal-greenhouses',
    sector: 'Floriculture & Horticulture',
    county: 'Nakuru',
    region: 'Rift Valley',
    sponsor: 'KenGen Green Energy Park & Rift Flora Consortium',
    sponsorType: 'Public Entity (State Corp)',
    investmentRequiredUSD: 36000000,
    projectStage: 'Shovel-Ready / Permitted',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 60.0,
    landOwnershipStatus: 'KenGen Industrial Park Title 99-Year Leasehold',
    productionCapacity: '140 Million rose & summer flower stems per annum, plus 5,000 MT soft fruits (strawberries, raspberries)',
    infrastructureAvailable: ['Direct Direct-Use Geothermal Brine (low-cost thermal heating & CO2 enrichment)', '24/7 Green Power tariff at $0.05/kWh', 'Lake Naivasha Water Intake License'],
    partnershipStructures: ['Public-Private Partnership (PPP)', 'Private Equity', 'Joint Venture'],
    commercialModel: 'Auction and direct fixed-contract supply to Dutch flower auctions (Aalsmeer) and major UK supermarkets',
    marketAccess: 'Air freight via Nairobi JKIA Cargo Village (1.5h transit) and newly connected Naivasha Inland Container Depot (ICD)',
    esgImpact: {
      jobsCreated: 1450,
      youthPercentage: 70,
      smallholdersSupported: 4200,
      carbonOffsetTonsPerYear: 14500,
      waterEfficiencyScore: '100% drip with precision sensor closed drainage'
    },
    applicablePermits: ['KenGen Master Concession Agreement', 'KCAA Aviation Clearance for Drone Crop Scouting', 'NEMA EIA Certified'],
    documents: [
      { title: 'Geothermal Direct-Use Technical Feasibility', type: 'PDF', size: '15.2 MB', isConfidential: false },
      { title: 'Floriculture Export Logistics Optimization Study', type: 'PDF', size: '6.4 MB', isConfidential: false }
    ],
    contactPerson: {
      name: 'Victoria Chepkwony',
      role: 'Head of Agribusiness Infrastructure',
      organization: 'KenGen Green Energy Parks',
      email: 'invest@kengenagripark.co.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80',
    summary: 'World-first commercial greenhouse complex powered directly by geothermal steam for nocturnal heating and CO2 enrichment, reducing energy costs by 60%.',
    financialProjections: {
      indicativeIRR: '19.8%',
      paybackYears: '5.2 Years',
      ebitdaMarginYear3: '26.4%',
      note: 'Significant operational margin advantage derived from zero diesel fuel heating costs.'
    }
  },
  {
    id: 'proj-04',
    title: 'Meru & Nyeri Dairy Cold-Chain Expansion & UHT Processing Facility',
    slug: 'meru-nyeri-dairy-coldchain',
    sector: 'Dairy & Milk Processing',
    county: 'Meru',
    region: 'Eastern',
    sponsor: 'Meru Central Dairy Cooperative Union (Mount Kenya Milk)',
    sponsorType: 'Farmer Cooperative',
    investmentRequiredUSD: 18500000,
    projectStage: 'Operational & Scaling',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 10.0,
    landOwnershipStatus: 'Cooperative Clean Freehold Title',
    productionCapacity: 'Expand from 300,000 to 750,000 Litres/Day of UHT Milk, Extended Shelf Life (ESL) packaging, Butter, and Cheese',
    infrastructureAvailable: ['Solar PV 1.2MW Rooftop Array', 'Bulk Ammonia Chilling Plant', 'Automated Tetra Pak aseptic lines'],
    partnershipStructures: ['Private Equity', 'Equipment Leasing', 'Project Financing'],
    commercialModel: 'Wholesale distribution across Kenya, Uganda, South Sudan, and Democratic Republic of Congo',
    marketAccess: 'Registered supplier across all tier-1 East African retailers with active export permits',
    esgImpact: {
      jobsCreated: 560,
      youthPercentage: 62,
      smallholdersSupported: 85000,
      carbonOffsetTonsPerYear: 5100,
      waterEfficiencyScore: 'Whey byproduct diverted to commercial biogas digester'
    },
    applicablePermits: ['Kenya Dairy Board Processing License', 'KEBS Standard Mark #KDB-9941', 'EAC Sanitary & Phytosanitary Clearance'],
    documents: [
      { title: 'Dairy Expansion Teaser & Financial Summary', type: 'PDF', size: '3.9 MB', isConfidential: false },
      { title: 'Cold-Chain Telemetry & Milk Aggregation Report', type: 'PDF', size: '4.8 MB', isConfidential: true }
    ],
    contactPerson: {
      name: 'Kenneth Gitonga',
      role: 'Director of Strategic Capital',
      organization: 'Meru Central Dairy Union',
      email: 'capital@mountkenyadairy.co.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1527153857715-3908f2ae5e81?auto=format&fit=crop&w=1200&q=80',
    summary: 'Expansion of Mount Kenya’s largest cooperative dairy processor into high-value aseptic milk and cheese lines, providing guaranteed daily income to 85,000 smallholders.',
    financialProjections: {
      indicativeIRR: '22.9%',
      paybackYears: '4.4 Years',
      ebitdaMarginYear3: '23.5%',
      note: 'Robust operational track record with 14 consecutive years of audited profitability.'
    }
  },
  {
    id: 'proj-05',
    title: 'Galana-Kulalu Climate-Smart Commercial Maize & Cereal PPP Concession',
    slug: 'galana-kulalu-commercial-cereal',
    sector: 'Irrigation & Commercial Farming',
    county: 'Kilifi',
    region: 'Coast',
    sponsor: 'National Irrigation Authority (NIA) & State Department for Agriculture',
    sponsorType: 'Public Entity (State Corp)',
    investmentRequiredUSD: 110000000,
    projectStage: 'Shovel-Ready / Permitted',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 20000.0,
    landOwnershipStatus: 'National Government Agricultural Reserve 25-Year Concession',
    productionCapacity: 'Targeting 2.4 Million 90-kg bags of maize per annum across two cropping cycles with mechanized pivot irrigation',
    infrastructureAvailable: ['Sabaki River Water Intake & Canal infrastructure', 'Airstrip for aerial application', 'Heavy equipment depots on-site'],
    partnershipStructures: ['Public-Private Partnership (PPP)', 'Joint Venture', 'Project Financing'],
    commercialModel: 'Long-term strategic grain off-take contract with National Cereals and Produce Board (NCPB) + commercial milling',
    marketAccess: 'Strategic national food reserve buffer and direct rail-link to Mombasa port for regional distribution',
    esgImpact: {
      jobsCreated: 2400,
      youthPercentage: 60,
      smallholdersSupported: 15000,
      carbonOffsetTonsPerYear: 18000,
      waterEfficiencyScore: 'Sensor-governed center pivot with variable rate irrigation'
    },
    applicablePermits: ['Cabinet Approved PPP Concession Notice', 'Water Resources Authority 180M m3/yr Abstraction License', 'NEMA Clearance'],
    documents: [
      { title: 'Galana-Kulalu PPP Concession Tender Document', type: 'PDF', size: '22.8 MB', isConfidential: false },
      { title: 'Sabaki River Hydrology & Soil Agronomic Survey', type: 'PDF', size: '14.1 MB', isConfidential: false }
    ],
    contactPerson: {
      name: 'Dr. Charles Muasya',
      role: 'Director General',
      organization: 'National Irrigation Authority',
      email: 'investments@irrigation.go.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=1200&q=80',
    summary: 'Flagship national food security PPP concession across 20,000 hectares of commercial irrigated grain production, mitigating climate shocks.',
    financialProjections: {
      indicativeIRR: '18.1%',
      paybackYears: '6.8 Years',
      ebitdaMarginYear3: '29.5%',
      note: 'Long-tenor concession with sovereign risk mitigation and partial capital risk guarantees under MIGA/World Bank.'
    }
  },
  {
    id: 'proj-06',
    title: 'Murang’a & Kisii Avocado Cold-Chain, Packing & Extra-Virgin Oil Mill',
    slug: 'muranga-avocado-oil-coldchain',
    sector: 'Cold-Chain & Logistics',
    county: 'Murang’a',
    region: 'Central',
    sponsor: 'SunAgro Exporters Ltd & Murang’a County Avocado Farmers Union',
    sponsorType: 'Private Agribusiness',
    investmentRequiredUSD: 11200000,
    projectStage: 'Feasibility Study Completed',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 6.0,
    landOwnershipStatus: 'Clean Industrial Title Deed',
    productionCapacity: '35,000 MT/year fresh Hass & Fuerte avocados packed for export; 4,000 MT/year cold-pressed extra virgin avocado oil',
    infrastructureAvailable: ['Controlled Atmosphere (CA) cold rooms', 'Optical sizer grading line (Compac 4-lane)', 'Bio-diesel generator back-up'],
    partnershipStructures: ['Private Equity', 'Joint Venture', 'Contract Farming'],
    commercialModel: 'Direct supermarket contracts in Germany, China, Spain, and UAE with traceability to individual smallholder GPS farms',
    marketAccess: 'China GACC phytosanitary approval protocols in place; bilateral sea-freight reefer protocols via Mombasa Port',
    esgImpact: {
      jobsCreated: 390,
      youthPercentage: 68,
      smallholdersSupported: 22000,
      carbonOffsetTonsPerYear: 2400,
      waterEfficiencyScore: 'Avocado seed byproduct used for cosmetic peelings and bio-fuel'
    },
    applicablePermits: ['KEPHIS Export Packhouse Registration', 'GACC Protocol China Approval', 'GlobalGAP & SMETA Ethical Audit'],
    documents: [
      { title: 'Avocado Packhouse Investment Prospectus', type: 'PDF', size: '5.1 MB', isConfidential: false },
      { title: 'Global Avocado Market Analysis 2026-2035', type: 'PDF', size: '3.7 MB', isConfidential: false }
    ],
    contactPerson: {
      name: 'Catherine Njoki',
      role: 'Managing Director',
      organization: 'SunAgro Exporters Ltd',
      email: 'invest@sunagro.co.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?auto=format&fit=crop&w=1200&q=80',
    summary: 'Modern controlled-atmosphere cold storage and centrifuge oil extraction hub converting Grade 1 avocados to export and processing B-grades into high-value cosmetic & culinary oil.',
    financialProjections: {
      indicativeIRR: '25.6%',
      paybackYears: '3.9 Years',
      ebitdaMarginYear3: '33.1%',
      note: 'Hass avocado global demand compound annual growth rate projected at 8.2% through 2032.'
    }
  },
  {
    id: 'proj-07',
    title: 'Kericho & Nandi Specialty Purple & Orthodox Tea Processing Facility',
    slug: 'kericho-specialty-purple-tea',
    sector: 'Tea Processing & Specialty',
    county: 'Kericho',
    region: 'Rift Valley',
    sponsor: 'Highland Specialty Teas & Tea Research Institute (TRI) Incubator',
    sponsorType: 'Private Agribusiness',
    investmentRequiredUSD: 7800000,
    projectStage: 'Shovel-Ready / Permitted',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 4.5,
    landOwnershipStatus: 'Clean Freehold Title Deed',
    productionCapacity: '8,000 MT/year specialty orthodox, green, white, and anthocyanin-rich purple teas',
    infrastructureAvailable: ['Hydro-electric miniature plant 500kW', 'Steam withering troughs', 'Clean mountain stream water supply'],
    partnershipStructures: ['Joint Venture', 'Private Equity', 'Cooperative Investment'],
    commercialModel: 'Direct container export to specialty tea blenders and luxury hotels in Japan, Germany, USA, and UK',
    marketAccess: 'Specialty purple tea realizes $12-$25/kg compared to standard CTC auction average of $2.20/kg',
    esgImpact: {
      jobsCreated: 310,
      youthPercentage: 64,
      smallholdersSupported: 12500,
      carbonOffsetTonsPerYear: 1400,
      waterEfficiencyScore: 'Biomass boiler fueled exclusively by sustainable pruned tea wood'
    },
    applicablePermits: ['Tea Board of Kenya Specialty Manufacturer License', 'KEBS Diamond Mark', 'Organic Certification (ECOCERT)'],
    documents: [
      { title: 'Specialty Purple Tea Health Attributes & Market Study', type: 'PDF', size: '6.8 MB', isConfidential: false },
      { title: 'Project Teaser & Factory Floorplan', type: 'PDF', size: '4.5 MB', isConfidential: false }
    ],
    contactPerson: {
      name: 'Philip Lang’at',
      role: 'Executive Chairman',
      organization: 'Highland Specialty Teas Ltd',
      email: 'investors@highlandteas.co.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=1200&q=80',
    summary: 'Pioneering specialty tea value-addition manufacturing plant converting Kenya’s patented purple tea clone TRFK 306 into premium health tea, nutraceutical extracts, and ready-to-drink beverages.',
    financialProjections: {
      indicativeIRR: '26.8%',
      paybackYears: '3.7 Years',
      ebitdaMarginYear3: '36.5%',
      note: 'Significant margin premium over conventional bulk commodity tea auctions.'
    }
  },
  {
    id: 'proj-08',
    title: 'Trans Nzoia & Uasin Gishu Organic Bio-Fertilizer & Circular Nutrient Plant',
    slug: 'trans-nzoia-bio-fertilizer',
    sector: 'Fertilizer & Animal Feeds',
    county: 'Trans Nzoia',
    region: 'Rift Valley',
    sponsor: 'AfriNutrient Technologies & Kitale Agro-Dealers Association',
    sponsorType: 'Private Agribusiness',
    investmentRequiredUSD: 16500000,
    projectStage: 'Feasibility Study Completed',
    verificationStatus: 'County Endorsed',
    landRequirementHa: 12.0,
    landOwnershipStatus: 'Kitale County Industrial Zone Leasehold',
    productionCapacity: '120,000 MT/year microbial bio-fertilizers, humic acid, and balanced organo-mineral pellets',
    infrastructureAvailable: ['Rail siding connected to Western Kenya grain corridor', 'Heavy industrial power', 'Borehole water supply'],
    partnershipStructures: ['Joint Venture', 'Private Equity', 'Equipment Leasing'],
    commercialModel: 'Distribution via 3,500 licensed agro-dealers across Kenya’s primary maize belt',
    marketAccess: 'Approved under Ministry of Agriculture Soil Health Restoration Policy to counteract soil acidity',
    esgImpact: {
      jobsCreated: 480,
      youthPercentage: 60,
      smallholdersSupported: 65000,
      carbonOffsetTonsPerYear: 28000,
      waterEfficiencyScore: 'Eliminates chemical leaching into Rift Valley water tables'
    },
    applicablePermits: ['KALRO Soil Bio-efficacy Testing Certificate', 'KEBS Standard for Organic Fertilizers KS 2290', 'NEMA EIA'],
    documents: [
      { title: 'Kenya Soil Acidity Mapping & Bio-Fertilizer Opportunity', type: 'PDF', size: '7.9 MB', isConfidential: false },
      { title: 'Financial Model & Scalability Plan', type: 'XLSX', size: '2.1 MB', isConfidential: true }
    ],
    contactPerson: {
      name: 'Dr. Joseph Wafula',
      role: 'Chief Scientific Officer',
      organization: 'AfriNutrient Technologies Ltd',
      email: 'wafula@afrinutrient.co.ke'
    },
    featuredImage: 'https://images.unsplash.com/photo-1589923188900-85dae523342b?auto=format&fit=crop&w=1200&q=80',
    summary: 'Industrial-scale biological fertilizer synthesis plant utilizing local rock phosphate, volcanic ash, and agricultural residue composting to reverse severe soil acidification across Kenya’s breadbasket.',
    financialProjections: {
      indicativeIRR: '23.5%',
      paybackYears: '4.3 Years',
      ebitdaMarginYear3: '28.9%',
      note: 'Protected under national priority import substitution incentives.'
    }
  },
  {
    id: 'proj-09',
    title: 'Lake Victoria Solar-Powered Floating Cage Aquaculture & Fish Processing Plant',
    slug: 'lake-victoria-solar-aquaculture',
    sector: 'Aquaculture & Livestock',
    county: 'Kisumu',
    region: 'Nyanza',
    sponsor: 'Lake AquaHoldings & Kisumu Fisherfolk Federation',
    sponsorType: 'Joint Venture',
    investmentRequiredUSD: 13500000,
    projectStage: 'Shovel-Ready / Permitted',
    verificationStatus: 'Independently Verified',
    landRequirementHa: 4.0, // shore processing + 50 ha water concession
    landOwnershipStatus: 'Kisumu Port Shoreline Industrial Lease + KMFRI Water Concession',
    productionCapacity: '15,000 MT/year Tilapia and African Catfish with blast-freezing and vacuum fillet packaging',
    infrastructureAvailable: ['Solar floating pontoon system 450kW', 'Liquid nitrogen fast-freezing facility', 'Reefer dock loading berths'],
    partnershipStructures: ['Joint Venture', 'Private Equity', 'Concessional Debt'],
    commercialModel: 'Supplying fresh and frozen fillets to hotel chains, schools, and export to regional cities (Kigali, Kampala)',
    marketAccess: 'Kenya has an annual fish deficit of over 350,000 MT currently bridged by overseas imports',
    esgImpact: {
      jobsCreated: 520,
      youthPercentage: 72,
      smallholdersSupported: 8500,
      carbonOffsetTonsPerYear: 6200,
      waterEfficiencyScore: 'Zero antibiotics; automated acoustic feeding sensors preventing feed waste'
    },
    applicablePermits: ['Kenya Marine & Fisheries Research Institute (KMFRI) Concession', 'NEMA Water Quality License', 'Fisheries Service Certificate'],
    documents: [
      { title: 'Lake Victoria Aquaculture Masterplan', type: 'PDF', size: '11.5 MB', isConfidential: false },
      { title: 'Aquatic Environmental Impact Baseline', type: 'PDF', size: '8.4 MB', isConfidential: false }
    ],
    contactPerson: {
      name: 'Fredrick Ochieng',
      role: 'Managing Director',
      organization: 'Lake AquaHoldings Ltd',
      email: 'invest@lakeaquaholdings.com'
    },
    featuredImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    summary: 'High-tech floating cage aquaculture installation on Lake Victoria paired with a modern processing factory to substitute foreign frozen fish imports with traceable, sustainably farmed Kenyan tilapia.',
    financialProjections: {
      indicativeIRR: '27.4%',
      paybackYears: '3.6 Years',
      ebitdaMarginYear3: '34.0%',
      note: 'Direct market off-take pricing supported by soaring consumer demand for fresh tilapia.'
    }
  },
  {
    id: 'proj-10',
    title: 'Machakos & Athi River Farm Machinery & Modular Solar Cold Room Assembly Hub',
    slug: 'machakos-machinery-assembly',
    sector: 'Farm Machinery & Assembly',
    county: 'Machakos',
    region: 'Eastern',
    sponsor: 'Athi River Agromach Ltd & East African Agri-Equipment Alliance',
    sponsorType: 'Private Agribusiness',
    investmentRequiredUSD: 22000000,
    projectStage: 'Feasibility Study Completed',
    verificationStatus: 'County Endorsed',
    landRequirementHa: 18.0,
    landOwnershipStatus: 'Athi River Export Processing Zone (EPZ) Freehold',
    productionCapacity: '1,200 two-wheel walking tractors, 300 mini-combine harvesters, and 800 modular walk-in solar cold rooms per year',
    infrastructureAvailable: ['EPZ Special Corporate Tax Exemption', 'Adjacent to Nairobi-Mombasa SGR Freight Terminal', '132kV Athi River Substation'],
    partnershipStructures: ['Joint Venture', 'Equipment Leasing', 'Private Equity'],
    commercialModel: 'Direct sales, lease-to-own syndicates with SACCOs, and export to EAC / COMESA trade zone',
    marketAccess: 'Duty-free importation of CKD (Completely Knocked Down) components under Kenya EAC Industrial Tariff schedule',
    esgImpact: {
      jobsCreated: 750,
      youthPercentage: 80,
      smallholdersSupported: 45000,
      carbonOffsetTonsPerYear: 9800,
      waterEfficiencyScore: 'Solar cold rooms eliminate diesel generator emissions in rural aggregation centres'
    },
    applicablePermits: ['EPZ Developer & Enterprise License', 'Ministry of Investments, Trade and Industry Local Assembly Clearance', 'KEBS Standard KS 2841'],
    documents: [
      { title: 'Agricultural Mechanization Assembly PIM', type: 'PDF', size: '6.7 MB', isConfidential: false },
      { title: 'EPZ Athi River Site Allocation Letter', type: 'PDF', size: '2.4 MB', isConfidential: true }
    ],
    contactPerson: {
      name: 'Eng. Patrick Mutiso',
      role: 'Operations Director',
      organization: 'Athi River Agromach Ltd',
      email: 'invest@agromach-ke.com'
    },
    featuredImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1200&q=80',
    summary: 'Manufacturing and assembly facility for smallholder-tailored 2-wheel tractors, solar-powered mobile cold-storage hubs, and precision seed drills.',
    financialProjections: {
      indicativeIRR: '20.5%',
      paybackYears: '4.8 Years',
      ebitdaMarginYear3: '25.0%',
      note: 'Benefits from 10-year EPZ corporate tax holiday and VAT exemptions.'
    }
  }
];

export const G2G_PARTNERS: G2GCountry[] = [
  {
    id: 'g2g-nl',
    country: 'Kingdom of the Netherlands',
    flagEmoji: '🇳🇱',
    ministry: 'Ministry of Agriculture, Nature and Food Quality (LNV)',
    agency: 'Netherlands Enterprise Agency (RVO) & Wageningen University',
    cooperationFocus: [
      'Floriculture & Horticultural Cold-Chain Logistics',
      'Maritime Sea Freight for Flowers & Vegetables',
      'Circular Dairy & Sustainable Soil Management',
      'Water-Efficient Horticulture Greenhouses'
    ],
    activeProgrammes: [
      {
        name: 'Cool-Chain Green Corridor Pilot (Mombasa - Rotterdam Sea Reefer Protocol)',
        budgetUSD: '$18.5 Million',
        counterpart: 'Kenya Ports Authority & KEPHIS',
        status: 'Active',
        signedYear: 2024,
        description: 'Enabling large-scale sea freight shipment of Kenyan flowers and avocados to Europe, slashing carbon emissions by 80% compared to airfreight.'
      },
      {
        name: 'Kenya-Netherlands Dairy Excellence & Fodder Resilience Programme',
        budgetUSD: '$12.0 Million',
        counterpart: 'Kenya Dairy Board & KALRO Naivasha',
        status: 'Active',
        signedYear: 2023,
        description: 'Upskilling smallholder dairy farmers in silage making, heat detection, and genetic lineage improvement.'
      }
    ],
    bilateralAgreementsCount: 7,
    openCooperationWindows: [
      'Horticulture Seed Trade Regulatory Harmonization',
      'Solar-Powered Mobile Cold Hubs Grant Window 2026'
    ],
    leadDiplomatContact: 'Agricultural Counsellor, Embassy of the Netherlands, Nairobi'
  },
  {
    id: 'g2g-jp',
    country: 'Japan',
    flagEmoji: '🇯🇵',
    ministry: 'Ministry of Agriculture, Forestry and Fisheries (MAFF)',
    agency: 'Japan International Cooperation Agency (JICA)',
    cooperationFocus: [
      'Rice Mechanization & Mwea Irrigation Expansion',
      'Post-Harvest Cold Chain Technology',
      'Precision Agricultural Equipment',
      'Youth Agritech Incubation'
    ],
    activeProgrammes: [
      {
        name: 'Mwea Irrigation Scheme Rehabilitation & Thiba Dam Optimization Phase II',
        budgetUSD: '$115 Million',
        counterpart: 'National Irrigation Authority (NIA)',
        status: 'Active',
        signedYear: 2023,
        description: 'Doubling double-cropping acreage of aromatic Basmati rice, directly targeting Kenya’s self-sufficiency in cereal production.'
      },
      {
        name: 'Smallholder Horticulture Empowerment and Promotion (SHEP) Core',
        budgetUSD: '$14.2 Million',
        counterpart: 'State Department for Agriculture Extension',
        status: 'Active',
        signedYear: 2024,
        description: 'Empowering 120,000 farmers to transition from "grow and sell" to "grow to sell" market-driven agriculture.'
      }
    ],
    bilateralAgreementsCount: 6,
    openCooperationWindows: [
      'Digital Sensor Soil Analytics Transfer Program',
      'Agro-Machinery Operator Technical Training'
    ],
    leadDiplomatContact: 'JICA Kenya Chief Representative & First Secretary (Agriculture), Embassy of Japan'
  },
  {
    id: 'g2g-de',
    country: 'Federal Republic of Germany',
    flagEmoji: '🇩🇪',
    ministry: 'Federal Ministry for Economic Cooperation and Development (BMZ)',
    agency: 'GIZ & KfW Development Bank',
    cooperationFocus: [
      'Vocational Training in Agriculture (ATVET)',
      'Climate-Resilient Agriculture & Renewable Energy',
      'Coffee & Cocoa Value Chain Deforestation-Free Compliance',
      'Digital Agricultural Finance & Smallholder Micro-Credit'
    ],
    activeProgrammes: [
      {
        name: 'EU Deforestation Regulation (EUDR) Traceability Compliance System',
        budgetUSD: '$9.8 Million',
        counterpart: 'Agriculture and Food Authority (AFA) & Coffee Directorate',
        status: 'Active',
        signedYear: 2025,
        description: 'Mapping GPS polygon farm boundaries for 450,000 smallholder coffee and tea growers to ensure seamless compliance with EU trade requirements.'
      },
      {
        name: 'Green Energy in Agribusiness (Solar Mill & Cold Hubs)',
        budgetUSD: '$21.0 Million',
        counterpart: 'Rural Electrification and Renewable Energy Corporation (REREC)',
        status: 'Active',
        signedYear: 2024,
        description: 'Financing solar-powered mini-grids and clean energy milling equipment for rural cooperatives.'
      }
    ],
    bilateralAgreementsCount: 8,
    openCooperationWindows: [
      'Youth ATVET Dual-Training Apprenticeship Initiative',
      'Soil Carbon Credit Measurement Bilateral Framework'
    ],
    leadDiplomatContact: 'Head of Development Cooperation, German Embassy, Nairobi'
  },
  {
    id: 'g2g-us',
    country: 'United States of America',
    flagEmoji: '🇺🇸',
    ministry: 'United States Department of Agriculture (USDA)',
    agency: 'USAID & U.S. International Development Finance Corporation (DFC)',
    cooperationFocus: [
      'Strategic Grain Reserve Modernization',
      'Agricultural Biotechnology & Seed Systems',
      'AGOA Duty-Free Agricultural Trade Optimization',
      'Private Equity Agribusiness Co-Financing'
    ],
    activeProgrammes: [
      {
        name: 'Feed the Future Kenya Private Sector Agribusiness Pipeline',
        budgetUSD: '$65 Million',
        counterpart: 'Ministry of Agriculture and Livestock Development',
        status: 'Active',
        signedYear: 2023,
        description: 'Unlocking commercial bank lending to high-growth agro-processors via partial credit guarantee facilities.'
      },
      {
        name: 'US-Kenya Strategic Trade and Investment Partnership (STIP) Agricultural Pillar',
        budgetUSD: '$18.0 Million',
        counterpart: 'State Department for Trade & KEPHIS',
        status: 'Active',
        signedYear: 2025,
        description: 'Streamlining sanitary and phytosanitary clearance for specialty food exports to US retail distribution networks.'
      }
    ],
    bilateralAgreementsCount: 9,
    openCooperationWindows: [
      'DFC Direct Debt Facility for Agribusiness ($5M-$50M ticket size)',
      'USDA Climate-Smart Commodity Partnership'
    ],
    leadDiplomatContact: 'Regional Agricultural Counselor, USDA Foreign Agricultural Service, U.S. Embassy Nairobi'
  },
  {
    id: 'g2g-ae',
    country: 'United Arab Emirates',
    flagEmoji: '🇦🇪',
    ministry: 'Ministry of Climate Change and Environment (MOCCAE)',
    agency: 'ADQ & Dubai Multi Commodities Centre (DMCC)',
    cooperationFocus: [
      'Food Security & Strategic Grain Concessions',
      'Meat & Halal Livestock Export Corridors',
      'Aviation Cargo Logistics & Pre-Clearance',
      'Avocado, Tea & Horticultural Trade Hubs'
    ],
    activeProgrammes: [
      {
        name: 'Comprehensive Economic Partnership Agreement (CEPA) Agri-Trade Fast Track',
        budgetUSD: '$45 Million committed',
        counterpart: 'Ministry of Agriculture & Livestock Development',
        status: 'Under Ratification',
        signedYear: 2025,
        description: 'Bilateral zero-tariff regime for Kenyan fresh meat, horticultural items, and tea destined for GCC distribution.'
      },
      {
        name: 'Modern Livestock Export Quarantine & Abattoir Facility (Taita Taveta / Kilifi)',
        budgetUSD: '$28 Million',
        counterpart: 'State Department for Livestock Development',
        status: 'In Scoping',
        signedYear: 2026,
        description: 'Disease-free zone modern feedlot and certified abattoir dedicated to live animal and chilled carcass export to Gulf countries.'
      }
    ],
    bilateralAgreementsCount: 4,
    openCooperationWindows: [
      'Direct Sovereign Investment in Irrigation Infrastructure',
      'DMCC Coffee & Tea Trading Floor Dedicated Kenya Window'
    ],
    leadDiplomatContact: 'Economic Affairs Division, UAE Embassy, Nairobi'
  },
  {
    id: 'g2g-gb',
    country: 'United Kingdom',
    flagEmoji: '🇬🇧',
    ministry: 'Foreign, Commonwealth & Development Office (FCDO)',
    agency: 'British International Investment (BII) & TradeMark Africa',
    cooperationFocus: [
      'Green Trade Logistics & Port of Mombasa Upgrades',
      'Specialty Tea Direct Sourcing & Fair Pay',
      'Climate Adaptation & Agricultural Insurance',
      'Agritech Scale-Up Acceleration'
    ],
    activeProgrammes: [
      {
        name: 'Kenya-UK Economic Partnership Agreement (EPA) Value Chain Support',
        budgetUSD: '$32 Million',
        counterpart: 'Agriculture and Food Authority (AFA)',
        status: 'Active',
        signedYear: 2023,
        description: 'Supporting 80 Kenyan horticulture exporter SMEs to meet UK retail carbon labeling and plastic packaging standards.'
      }
    ],
    bilateralAgreementsCount: 7,
    openCooperationWindows: [
      'BII Agri-Infrastructure Debt Financing',
      'UK-Kenya Innovation Agritech Bridge'
    ],
    leadDiplomatContact: 'Country Director, British High Commission & BII Regional Director'
  }
];

export const PPP_PROJECTS: PPPProject[] = [
  {
    id: 'ppp-01',
    projectName: 'National County Aggregation & Industrial Parks (CAIPs) Network',
    category: 'County Aggregation & Industrial Park (CAIP)',
    sponsoringAuthority: 'Council of Governors & State Department for Industry',
    county: 'Multi-County (24 Counties Phase 1)',
    capitalExpenditureUSD: 72000000,
    procurementStatus: 'Request for Proposal (RFP)',
    legalFramework: 'Kenya Public Private Partnerships Act, 2021 (Design-Build-Finance-Operate-Maintain)',
    procurementPortalUrl: 'https://ppp.treasury.go.ke/opportunities/caips-phase-1',
    concessionTenorYears: 20,
    targetClosingDate: '2026-12-15',
    summary: 'Concession for private operators to equip, manage, and commercialize aggregation centres, solar cold storage, and primary processing lines across 24 county industrial parks.',
    verifiedOfficialContact: 'Director General, PPP Directorate, National Treasury, Nairobi'
  },
  {
    id: 'ppp-02',
    projectName: 'Galana-Kulalu Mega-Irrigation Commercial Farm Concession (Block A)',
    category: 'Irrigation Concession',
    sponsoringAuthority: 'National Irrigation Authority (NIA)',
    county: 'Kilifi / Tana River',
    capitalExpenditureUSD: 110000000,
    procurementStatus: 'Preferred Bidder Negotiations',
    legalFramework: 'PPP Act 2021, Section 58 (Public Infrastructure Concessions)',
    procurementPortalUrl: 'https://ppp.treasury.go.ke/opportunities/galana-block-a',
    concessionTenorYears: 25,
    targetClosingDate: '2026-11-30',
    summary: '20,000-hectare commercial center-pivot irrigated maize and cereal grain production project backed by Sabaki river intake water concessions.',
    verifiedOfficialContact: 'PPP Unit Coordinator, Ministry of Agriculture & NIA'
  },
  {
    id: 'ppp-03',
    projectName: 'Strategic Milk Cooling & Bulk Transport Cold-Chain Network',
    category: 'Cold-Chain Network',
    sponsoringAuthority: 'Kenya Dairy Board (KDB) & Ministry of Agriculture',
    county: 'Multi-County (Rift Valley & Central Kenya)',
    capitalExpenditureUSD: 24500000,
    procurementStatus: 'Expression of Interest (EOI)',
    legalFramework: 'PPP Act 2021 (Availability Payment & User Fee Hybrid Concession)',
    procurementPortalUrl: 'https://ppp.treasury.go.ke/opportunities/kdb-coldchain',
    concessionTenorYears: 15,
    targetClosingDate: '2027-01-20',
    summary: 'Installation and telemetry management of 120 solar-backed milk collection tanks (5,000L each) with a centralized refrigerated milk tanker logistics fleet.',
    verifiedOfficialContact: 'Managing Director, Kenya Dairy Board'
  },
  {
    id: 'ppp-04',
    projectName: 'Eldoret Transshipment Grain Silo & Bulk Handling Terminal',
    category: 'Grain Silo Terminal',
    sponsoringAuthority: 'National Cereals and Produce Board (NCPB)',
    county: 'Uasin Gishu',
    capitalExpenditureUSD: 31000000,
    procurementStatus: 'Feasibility Cleared',
    legalFramework: 'PPP Act 2021 (Build-Own-Operate-Transfer)',
    procurementPortalUrl: 'https://ppp.treasury.go.ke/opportunities/eldoret-silos',
    concessionTenorYears: 20,
    targetClosingDate: '2027-03-10',
    summary: 'Modern 150,000 MT steel silo complex equipped with automated aeration, drying, grading, and standard gauge rail transshipment siding.',
    verifiedOfficialContact: 'Managing Director, National Cereals and Produce Board'
  }
];

export const COUNTY_PROFILES: CountyProfile[] = [
  {
    name: 'Kirinyaga',
    code: 20,
    region: 'Central',
    governor: 'H.E. Anne Waiguru',
    capital: 'Kerugoya',
    arableLandSqKm: 1205,
    primaryValueChains: ['Coffee (Arabica)', 'Tea', 'Rice (Mwea Basmati)', 'French Beans', 'Avocado', 'Dairy'],
    processingOpportunities: ['Paddy rice modern milling & bran oil', 'Specialty coffee roasting', 'Tomato puree processing in Mwea', 'Macadamia nut cracking'],
    infrastructureRating: 'High',
    investmentIncentives: ['Expedited County Development Permits within 7 days', 'Subsidized land leases in Sagana Industrial Hub', 'Access to Thiba Dam irrigation canals'],
    activeProjectsCount: 4,
    cecmAgricultureContact: 'cecm-agriculture@kirinyaga.go.ke'
  },
  {
    name: 'Nakuru',
    code: 32,
    region: 'Rift Valley',
    governor: 'H.E. Susan Kihika',
    capital: 'Nakuru City',
    arableLandSqKm: 5400,
    primaryValueChains: ['Floriculture (Roses, Carnations)', 'Potatoes', 'Dairy', 'Pyrethrum', 'Carrots', 'Maize'],
    processingOpportunities: ['Geothermal direct-use greenhouses in Naivasha', 'Pyrethrin extraction plant', 'Dairy cold-chain & cheese processing', 'Vegetable freezing & dehydrated packaging'],
    infrastructureRating: 'High',
    investmentIncentives: ['Naivasha Special Economic Zone (SEZ) tax holidays', 'KenGen Green Energy Park power discounts', 'Direct SGR connection to Mombasa Port'],
    activeProjectsCount: 7,
    cecmAgricultureContact: 'investments@nakuru.go.ke'
  },
  {
    name: 'Uasin Gishu',
    code: 27,
    region: 'Rift Valley',
    governor: 'H.E. Jonathan Bii',
    capital: 'Eldoret City',
    arableLandSqKm: 3345,
    primaryValueChains: ['Maize', 'Wheat', 'Dairy', 'Poultry', 'Seed Multiplication', 'Passion Fruit'],
    processingOpportunities: ['Commercial animal feed manufacturing', 'Wheat flour milling & pasta line', 'Bulk grain storage silos', 'Dairy processing'],
    infrastructureRating: 'High',
    investmentIncentives: ['Eldoret International Airport Cargo Village access', 'Eldoret Agro-Industrial Park plots', 'High density of skilled agricultural university graduates'],
    activeProjectsCount: 5,
    cecmAgricultureContact: 'agriculture@uasingishu.go.ke'
  },
  {
    name: 'Meru',
    code: 12,
    region: 'Eastern',
    governor: 'H.E. Kawira Mwangaza',
    capital: 'Meru',
    arableLandSqKm: 3600,
    primaryValueChains: ['Dairy Cattle', 'Tea (Mount Kenya Slopes)', 'Coffee', 'Bananas (Tissue Culture)', 'Macadamia', 'Miraa / Khat'],
    processingOpportunities: ['Banana flour and snack chips factory', 'Dairy powder and UHT expansion', 'Avocado cold-pressing oil mill', 'Macadamia export packing'],
    infrastructureRating: 'Moderate',
    investmentIncentives: ['Free land allocation in Meru County Investment Park', 'Water connection from Mount Kenya glacial springs', 'Strong cooperative union infrastructure'],
    activeProjectsCount: 3,
    cecmAgricultureContact: 'invest@meru.go.ke'
  },
  {
    name: 'Kisumu',
    code: 42,
    region: 'Nyanza',
    governor: 'H.E. Prof. Anyang’ Nyong’o',
    capital: 'Kisumu City',
    arableLandSqKm: 1450,
    primaryValueChains: ['Aquaculture (Tilapia, Catfish)', 'Rice (Ahero Scheme)', 'Sugarcane', 'Cotton', 'Horticulture'],
    processingOpportunities: ['Fish processing & cold storage at Kisumu Port', 'Ahero rice husk biomass energy generation', 'Fruit juice processing (Mango & Guava)'],
    infrastructureRating: 'High',
    investmentIncentives: ['Kisumu Port lake transport access to Uganda and Tanzania', 'Kisumu International Airport freight cold rooms', 'Kisumu Special Economic Zone (SEZ) at Miwani'],
    activeProjectsCount: 4,
    cecmAgricultureContact: 'agribusiness@kisumu.go.ke'
  },
  {
    name: 'Kilifi',
    code: 3,
    region: 'Coast',
    governor: 'H.E. Gideon Mung’aro',
    capital: 'Kilifi',
    arableLandSqKm: 5800,
    primaryValueChains: ['Cashew Nuts', 'Coconuts & Copra', 'Cassava', 'Commercial Beef / Feedlots', 'Mangoes', 'Pineapples'],
    processingOpportunities: ['Cashew nut processing and CNSL oil extraction', 'Coconut desiccation, milk & virgin oil facility', 'Cassava industrial starch production', 'Commercial abattoir and livestock quarantine zone'],
    infrastructureRating: 'Moderate',
    investmentIncentives: ['Vipingo Special Economic Zone benefits', 'Immediate proximity to Mombasa Port (1.5h road transit)', 'Sabaki River irrigation water availability'],
    activeProjectsCount: 3,
    cecmAgricultureContact: 'agriculture@kilifi.go.ke'
  }
];

export const TRADE_SOURCING_REQUIREMENTS: TradeRequirement[] = [
  {
    id: 'req-01',
    buyerCompany: 'Carrefour International Sourcing (Majid Al Futtaim)',
    country: 'United Arab Emirates / GCC',
    commodity: 'Hass Avocados (Size 14 - 24, Extra Class)',
    volumeRequired: '450 Metric Tons / Month (Year-Round)',
    deliveryTerms: 'Airfreight JKIA & Reefer Sea Freight to Jebel Ali',
    requiredCertifications: ['GlobalGAP', 'SMETA Ethical Audit', 'BRCGS Food Safety'],
    closingDate: '2026-11-20',
    status: 'Open for Offers',
    contactOffice: 'Dubai GCC Procurement Desk via Kenya Agriculture Gateway'
  },
  {
    id: 'req-02',
    buyerCompany: 'Nordic Specialty Coffee Roasters Alliance',
    country: 'Denmark / Sweden / Norway',
    commodity: 'Arabica Micro-lots (Grade AA & AB, Cupping Score 86+)',
    volumeRequired: '24 Containers (480 MT green beans)',
    deliveryTerms: 'FOB Mombasa Port or CIF Gothenburg',
    requiredCertifications: ['Rainforest Alliance', 'Fairtrade', 'Organic EU (preferred)'],
    closingDate: '2026-12-05',
    status: 'Open for Offers',
    contactOffice: 'Copenhagen Coffee Desk'
  },
  {
    id: 'req-03',
    buyerCompany: 'Royal FloraHolland Dutch Auction B2B Partner',
    country: 'The Netherlands',
    commodity: 'Cut Stem Roses (T-Hybrid 50cm - 70cm, Red Naomi, Rhodos, Madame Red)',
    volumeRequired: '1.2 Million Stems / Week',
    deliveryTerms: 'CIF Amsterdam Schiphol (Air) or Rotterdam Port (Sea Reefer Pilot)',
    requiredCertifications: ['Floriculture Sustainability Initiative (FSI)', 'KFC Silver/Gold standard', 'MPS-ABC'],
    closingDate: '2026-11-15',
    status: 'Open for Offers',
    contactOffice: 'Aalsmeer Trading Floor Kenya Liaison'
  },
  {
    id: 'req-04',
    buyerCompany: 'Almarai Food Group',
    country: 'Kingdom of Saudi Arabia',
    commodity: 'High-Protein Alfalfa & Rhodes Grass Hay Bales',
    volumeRequired: '15,000 Metric Tons / Quarter',
    deliveryTerms: 'FOB Mombasa Bulk Cargo',
    requiredCertifications: ['KEPHIS Phytosanitary Clearance', 'Moisture < 12% Lab Analysis'],
    closingDate: '2027-01-10',
    status: 'Open for Offers',
    contactOffice: 'Riyadh Sourcing Department'
  }
];

export const INNOVATION_OPPORTUNITIES: InnovationOpportunity[] = [
  {
    id: 'inno-01',
    title: 'Drought-Resilient Sorghum & Finger Millet Hybrid Commercialization',
    leadInstitution: 'Kenya Agricultural and Livestock Research Organization (KALRO) Katumani',
    partnerInstitutions: ['International Crops Research Institute for the Semi-Arid Tropics (ICRISAT)', 'Egerton University'],
    focusArea: 'Climate-Smart Seeds & ASAL Agriculture',
    trlLevel: 7,
    fundingSoughtUSD: 3500000,
    seekingPartnershipType: 'Commercialization Partner',
    abstract: 'Field-tested dual-purpose sweet sorghum hybrid yielding 4.2 MT/ha with 30% less water, producing both high-energy human cereal and livestock fodder silage.',
    verifiedPrincipalInvestigator: 'Dr. Jane Chege, Senior Plant Geneticist, KALRO'
  },
  {
    id: 'inno-02',
    title: 'IoT AI-Powered Satellite & Drone Pest Surveillance Early Warning System',
    leadInstitution: 'Jomo Kenyatta University of Agriculture and Technology (JKUAT)',
    partnerInstitutions: ['Wageningen University', 'CABI International'],
    focusArea: 'Digital Agriculture & AI',
    trlLevel: 6,
    fundingSoughtUSD: 1800000,
    seekingPartnershipType: 'Pilot Farm Testbed',
    abstract: 'Hyperspectral drone scouting coupled with edge-computed machine learning models to detect Fall Armyworm and False Codling Moth 14 days before visible crop damage.',
    verifiedPrincipalInvestigator: 'Prof. Bernard Mburu, Department of Geomatic Engineering, JKUAT'
  },
  {
    id: 'inno-03',
    title: 'Black Soldier Fly (BSF) Industrial Larvae Protein Bio-Refinery for Poultry & Fish Feed',
    leadInstitution: 'International Centre of Insect Physiology and Ecology (icipe)',
    partnerInstitutions: ['University of Nairobi College of Agriculture & Veterinary Sciences'],
    focusArea: 'Alternative Protein & Circular Economy',
    trlLevel: 8,
    fundingSoughtUSD: 4200000,
    seekingPartnershipType: 'IP Licensing',
    abstract: 'Continuous automated bioreactor recycling urban vegetable waste into 60% crude protein meal and rich organic frass fertilizer, substituting imported soya bean meal.',
    verifiedPrincipalInvestigator: 'Dr. Chrysantus Tanga, Head of Insects for Food and Feed, icipe'
  }
];

export const DIASPORA_OPPORTUNITIES: DiasporaOpportunity[] = [
  {
    id: 'diaspora-01',
    title: 'Nakuru Valley 5-Acre Turnkey Export Avocado Orchard Syndicate',
    assetClass: 'Turnkey Avocado Orchard',
    location: 'Subukia, Nakuru County',
    minimumInvestmentUSD: 15000,
    tenorYears: 7,
    titleDeedStatus: 'Verified Clean Freehold',
    managementPartner: 'AgriPro Kenya Farm Management (ISO 9001 Certified)',
    remoteMonitoringFeatures: ['Live HD IP Camera Streaming', 'Automated Soil Moisture Telemetry', 'Quarterly Drone Canopy Health NDVI Reports', 'Direct Escrow Banking via KCB Bank Kenya'],
    escrowBank: 'KCB Bank Kenya Ltd (Diaspora Banking Division)'
  },
  {
    id: 'diaspora-02',
    title: 'Mount Kenya Cooperative Dairy Expansion Preferred Equity Notes',
    assetClass: 'Cooperative Dairy Share',
    location: 'Nyeri & Meru Highlands',
    minimumInvestmentUSD: 10000,
    tenorYears: 5,
    titleDeedStatus: 'Cooperative Shareholder Registry',
    managementPartner: 'Mount Kenya Dairy Farmers Union Board of Trustees',
    remoteMonitoringFeatures: ['Audited Monthly Milk Intake Dashboards', 'Direct Dividends Remitted in USD / GBP to Diaspora Bank Accounts', 'Annual General Meeting Virtual Access'],
    escrowBank: 'Co-operative Bank of Kenya (Diaspora Unit)'
  },
  {
    id: 'diaspora-03',
    title: 'Naivasha Precision Geothermal Strawberry & Herb Greenhouse Share',
    assetClass: 'Greenhouse Horticulture',
    location: 'Naivasha Green Energy Park',
    minimumInvestmentUSD: 25000,
    tenorYears: 4,
    titleDeedStatus: 'Leasehold 99-yr',
    managementPartner: 'Highland Controlled Environment Agriculture Ltd',
    remoteMonitoringFeatures: ['Digital Climate Computer Telemetry', 'Supermarket Off-take Contract Verification Portal', 'Blockchain-secured Batch Traceability'],
    escrowBank: 'Standard Chartered Bank Kenya'
  }
];

export const INITIAL_PROPOSALS: PartnershipProposal[] = [
  {
    referenceNumber: 'KAG-2026-G2G-8910',
    organizationName: 'Ministry of Agriculture, Nature and Food Quality (LNV)',
    country: 'The Netherlands',
    entityType: 'Foreign Government',
    contactPerson: 'Bart Pauwels',
    email: 'bart.pauwels@minlnv.nl',
    partnershipType: 'G2G Maritime Cold-Chain Sea Freight Protocol Expansion',
    sector: 'Cold-Chain & Logistics',
    projectDescription: 'Expansion of controlled atmosphere sea-reefer container protocols from Mombasa Port to Rotterdam for avocado and summer cut flowers, reducing aviation carbon footprint by 80%.',
    estimatedFundingUSD: 18500000,
    expectedOutcomes: 'Shift 40% of bulky horticultural airfreight to green maritime routes, lowering freight costs by 50% for smallholder exporters.',
    submissionDate: '2026-03-12',
    status: 'AGREEMENT SIGNED',
    statusHistory: [
      { status: 'SUBMITTED', date: '2026-03-12', remarks: 'Formal bilateral proposal submitted through the diplomatic channel.' },
      { status: 'UNDER REVIEW', date: '2026-04-02', remarks: 'Reviewed by State Department for Crop Development and Kenya Ports Authority.' },
      { status: 'QUALIFIED', date: '2026-05-10', remarks: 'Endorsed by National Trade Facilitation Committee.' },
      { status: 'DUE DILIGENCE', date: '2026-06-22', remarks: 'Technical trial shipments successfully monitored from Naivasha to Rotterdam.' },
      { status: 'NEGOTIATION', date: '2026-08-15', remarks: 'Bilateral agreement text finalized with Ministry of Transport and Port Authority.' },
      { status: 'AGREEMENT SIGNED', date: '2026-09-30', remarks: 'Formally signed during the Kenya-Netherlands Agricultural Business Summit.' }
    ],
    assignedSpecialist: 'Amb. Esther Nduta (Director of Bilateral Agri-Trade)',
    nextMilestone: 'Commissioning of the first 50 CA reefer berths at Mombasa Port Container Terminal 2'
  },
  {
    referenceNumber: 'KAG-2026-DFI-4421',
    organizationName: 'British International Investment (BII) & AgDevco',
    country: 'United Kingdom',
    entityType: 'Development Finance Institution',
    contactPerson: 'David Harland',
    email: 'dharland@bii.co.uk',
    partnershipType: 'Specialty Coffee Processing Debt & Equity Package',
    sector: 'Coffee Value Addition',
    projectDescription: 'Concessional debt facility for co-investing with farmer cooperatives in Murang’a and Kirinyaga to install wet-mills and solar drying domes.',
    estimatedFundingUSD: 25000000,
    expectedOutcomes: 'Direct inclusion of 35,000 smallholders with 20% higher farm-gate cherry payment.',
    submissionDate: '2026-06-18',
    status: 'DUE DILIGENCE',
    statusHistory: [
      { status: 'SUBMITTED', date: '2026-06-18', remarks: 'Application registered on Kenya Agriculture Gateway portal.' },
      { status: 'UNDER REVIEW', date: '2026-07-04', remarks: 'Initial review completed by Gateway Agribusiness Advisory Desk.' },
      { status: 'QUALIFIED', date: '2026-07-28', remarks: 'Met all DFI priority sector criteria.' },
      { status: 'INTRODUCTION REQUESTED', date: '2026-08-12', remarks: 'Facilitated high-level introduction to Kirinyaga Cooperative Union leadership.' },
      { status: 'DUE DILIGENCE', date: '2026-09-20', remarks: 'Independent financial audit and ESIA verification underway by Deloitte East Africa.' }
    ],
    assignedSpecialist: 'Patrick Kimani (Lead Agribusiness Investment Analyst)',
    nextMilestone: 'Investment Committee credit sign-off scheduled for Q4 2026'
  },
  {
    referenceNumber: 'KAG-2026-YTH-1192',
    organizationName: 'ShambaSense Agtech Solutions Ltd',
    country: 'Kenya',
    entityType: 'Youth-led Enterprise',
    contactPerson: 'Mercy Akinyi',
    email: 'mercy@shambasense.co.ke',
    partnershipType: 'Youth Innovation Challenge - AI Micro-Climate Sensors',
    sector: 'Agritech & AI Platforms',
    projectDescription: 'Manufacture of low-cost $35 solar-powered GSM soil nitrogen and moisture probes with Swahili SMS advisory for 50,000 smallholders.',
    estimatedFundingUSD: 750000,
    expectedOutcomes: '25% fertilizer savings and 30% yield boost for smallholder maize and vegetable growers.',
    submissionDate: '2026-08-01',
    status: 'QUALIFIED',
    statusHistory: [
      { status: 'SUBMITTED', date: '2026-08-01', remarks: 'Proposal submitted under National Youth Agribusiness Challenge.' },
      { status: 'UNDER REVIEW', date: '2026-08-15', remarks: 'Technical vetting by KALRO digital agriculture division.' },
      { status: 'QUALIFIED', date: '2026-09-02', remarks: 'Shortlisted among top 5 national youth agritech innovations.' }
    ],
    assignedSpecialist: 'Faith Wanjiku (Youth Agribusiness Accelerator Lead)',
    nextMilestone: 'Matching with matched investor fund and piloting across 5 county extension centers'
  }
];

export const DASHBOARD_METRICS = {
  totalPublishedOpportunitiesUSD: '1,840,000,000',
  totalProjectsCount: 68,
  participatingOrganizationsCount: 142,
  verifiedPartnerCountriesCount: 28,
  activeBilateralDiscussionsCount: 31,
  confirmedSignedAgreementsUSD: '420,000,000',
  projectsUnderImplementationCount: 19,
  verifiedYouthJobsCreated: '18,450',
  activeExportTradeCorridorsCount: 45,
  capitalBreakdown: {
    proposedPipeline: 1840,
    expressionsOfInterest: 860,
    activeDueDiligence: 540,
    confirmedSignedAgreements: 420,
    disbursedFunds: 285
  }
};
