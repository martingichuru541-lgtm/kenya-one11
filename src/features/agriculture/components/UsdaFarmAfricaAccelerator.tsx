import React, { useState, useId } from "react";
import { Link } from "wouter";
import {
  ShieldCheck,
  Sprout,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Scale,
  TreeDeciduous,
  DollarSign,
  Droplets,
  Layers,
  Award,
  Globe2,
  Building,
  HelpCircle,
  ExternalLink,
  Download,
  Info,
  Calendar,
  Sparkles,
  Users,
  Wheat,
  BarChart3,
  Percent,
} from "lucide-react";

// =====================================================================
// DATA & TYPES: USDA & FARM AFRICA FRAMEWORKS
// =====================================================================

interface GapAuditItem {
  id: string;
  category: "water" | "hygiene" | "manure" | "biosecurity" | "coldchain" | "traceability";
  title: string;
  requirement: string;
  usdaStandard: string;
  kenyaStandardEquivalent: string;
  points: number;
}

const GAP_AUDIT_ITEMS: GapAuditItem[] = [
  {
    id: "water-source",
    category: "water",
    title: "Irrigation Water Microbial Verification",
    requirement: "Agricultural water used for foliar contact on edible crops is tested annually for generic E. coli (geometric mean ≤ 126 CFU/100mL, STV ≤ 410 CFU/100mL).",
    usdaStandard: "USDA GAP Harmonized Standard §1.2 / FDA FSMA PSR §112.44",
    kenyaStandardEquivalent: "KEBS KS-1758 Part 2 Horticulture Standard §4.3",
    points: 10,
  },
  {
    id: "water-potable",
    category: "water",
    title: "Post-Harvest Washing Water Potability",
    requirement: "Wash water and ice in direct contact with harvested produce has zero detectable generic E. coli per 100mL sample, with continuous residual sanitizing agent monitoring.",
    usdaStandard: "USDA GHP Standard §2.1 (Zero tolerance E. coli)",
    kenyaStandardEquivalent: "KEPHIS Packhouse Compliance Directive §6.1",
    points: 10,
  },
  {
    id: "hygiene-handwash",
    category: "hygiene",
    title: "Field Sanitation & Handwashing Facilities",
    requirement: "Properly supplied handwashing stations (potable water, soap, single-use paper towels, greywater capture) located within a 5-minute walk (max 400m) of all working harvesters.",
    usdaStandard: "USDA GAP General Questions §G-4 & Worker Health §1.4",
    kenyaStandardEquivalent: "KS-1758 Field Harvester Welfare §5.2",
    points: 10,
  },
  {
    id: "hygiene-training",
    category: "hygiene",
    title: "Documented Worker Health & Hygiene Training",
    requirement: "All field laborers and handlers receive documented annual training in communicable illness notification, open wound protection, and clean harvest attire before picking.",
    usdaStandard: "USDA GAP §1.1 Training & Supervision",
    kenyaStandardEquivalent: "GlobalG.A.P. IFA v6 Workers Health & Safety",
    points: 5,
  },
  {
    id: "manure-120day",
    category: "manure",
    title: "Raw Animal Manure 120-Day Harvest Interval",
    requirement: "Untreated livestock manure is incorporated into soil at least 120 days prior to harvest for crops in contact with soil (or 90 days for crops not touching soil).",
    usdaStandard: "USDA National Organic Program §205.203 & USDA GAP §2.2",
    kenyaStandardEquivalent: "KALRO Good Soil Fertility Practice Note 14",
    points: 10,
  },
  {
    id: "manure-compost",
    category: "manure",
    title: "Aerobic Thermophilic Composting Records",
    requirement: "If applying composted manure, temperatures maintained at 55°C–77°C (131°F–170°F) for 15 days with minimum 5 turnings to eliminate Salmonella and E. coli pathogens.",
    usdaStandard: "USDA GAP Composting Verification Log §2.3",
    kenyaStandardEquivalent: "AFA Organic Soil Amendment Regulation §3.2",
    points: 5,
  },
  {
    id: "biosecurity-fence",
    category: "biosecurity",
    title: "Domestic Livestock & Wildlife Exclusion",
    requirement: "Perimeter fencing or vegetative deterrence prevents cattle, goats, pigs, dogs, and monkeys from entering commercial vegetable orchards and packing areas.",
    usdaStandard: "USDA GAP Field Hazards & Domestic Animals §3.1",
    kenyaStandardEquivalent: "KEPHIS Phytosanitary Orchard Registration §2.4",
    points: 10,
  },
  {
    id: "biosecurity-adjacent",
    category: "biosecurity",
    title: "Adjacent Land Use Hazard Assessment",
    requirement: "Documented seasonal risk assessment evaluating upslope cattle bomas, latrines, or chemical runoff, with minimum 10-meter physical vegetative buffer strip.",
    usdaStandard: "USDA GAP Harmonized §1.1 Environmental Hazards",
    kenyaStandardEquivalent: "NEMA Agricultural Land-Use Buffer Standard",
    points: 5,
  },
  {
    id: "coldchain-chill",
    category: "coldchain",
    title: "Pre-Cooling & 4°C Cold Storage Compliance",
    requirement: "Harvested produce pre-cooled within 2 hours of harvest; cold storage rooms maintained at commodity-specific temperatures (e.g. 4°C–6°C for beans/herbs; 5.5°C for avocados) with continuous data loggers.",
    usdaStandard: "USDA AMS Postharvest Cooling & Cold Chain §3.4",
    kenyaStandardEquivalent: "AFA Cold-Chain Transport Directive 2024",
    points: 10,
  },
  {
    id: "coldchain-contact",
    category: "coldchain",
    title: "Food Contact Surfaces & Crate Sanitization",
    requirement: "Harvest crates, grading belts, and packing tables made of non-porous washable food-grade materials, sanitized daily with food-safe chlorine dioxide or peracetic acid.",
    usdaStandard: "USDA GHP Packing House Sanitation §2.2",
    kenyaStandardEquivalent: "KS-1758 Packing Material Sanitization §7.1",
    points: 10,
  },
  {
    id: "traceability-lot",
    category: "traceability",
    title: "One-Step-Back & One-Step-Forward Lot Traceability",
    requirement: "Every export box or sack carries an indelible barcode/QR tag detailing County, Sub-County, Registered Farmer Group, KEPHIS Farm Code, Block ID, and Harvest Date.",
    usdaStandard: "USDA Traceability & Recall Readiness Protocol §4.1",
    kenyaStandardEquivalent: "KEPHIS Electronic Phytosanitary System (e-Phyto)",
    points: 10,
  },
  {
    id: "traceability-mock",
    category: "traceability",
    title: "Annual Mock Recall Drill Documentation",
    requirement: "Farm or cooperative executes an annual mock recall drill capable of tracing 100% of affected product back to specific field blocks within 4 hours.",
    usdaStandard: "USDA GHP Standard Mock Recall Requirement §4.2",
    kenyaStandardEquivalent: "GlobalG.A.P. Traceability Recall Procedure §AF 1.2",
    points: 5,
  },
];

// Agroforestry Tree Species for Farm Africa Rabobank Acorn Model
interface AgroforestrySpecies {
  id: string;
  name: string;
  botanical: string;
  annualSequestrationKgPerTree: number; // kg CO2e / tree / year
  timberValueKES: number;
  fodderOrFruitingBenefit: string;
  suitabilityCounties: string;
}

const FARM_AFRICA_TREE_SPECIES: AgroforestrySpecies[] = [
  {
    id: "melia",
    name: "Mukau (African Mahogany)",
    botanical: "Melia volkensii",
    annualSequestrationKgPerTree: 34,
    timberValueKES: 18000,
    fodderOrFruitingBenefit: "Excellent drought fodder for goats, natural biopesticide leaf extract",
    suitabilityCounties: "Kitui, Tharaka Nithi, Embu, Makueni, Machakos (ASAL Drylands)",
  },
  {
    id: "grevillea",
    name: "Silky Oak / Grevillea",
    botanical: "Grevillea robusta",
    annualSequestrationKgPerTree: 28,
    timberValueKES: 12000,
    fodderOrFruitingBenefit: "Deep-rooting, does not compete with companion maize or coffee crops; mulch leaves",
    suitabilityCounties: "Meru, Kiambu, Murang'a, Nyeri, Kirinyaga, Embu (Highlands)",
  },
  {
    id: "calliandra",
    name: "Calliandra (Nitrogen-Fixing)",
    botanical: "Calliandra calothyrsus",
    annualSequestrationKgPerTree: 19,
    timberValueKES: 4500,
    fodderOrFruitingBenefit: "Crude protein (22%) dairy fodder; replaces commercial dairy meal; fixes nitrogen",
    suitabilityCounties: "Kiambu, Nyandarua, Nandi, Kakamega, Kisii (Highlands & Dairy belt)",
  },
  {
    id: "hass-avocado",
    name: "Grafted Hass Avocado",
    botanical: "Persea americana",
    annualSequestrationKgPerTree: 24,
    timberValueKES: 6000,
    fodderOrFruitingBenefit: "High-value export fruit yielding 400–600 fruits/tree annually from Year 4",
    suitabilityCounties: "Murang'a, Kisii, Nakuru, Uasin Gishu, Trans Nzoia, Meru",
  },
  {
    id: "sesbania",
    name: "Sesbania (Soil Restorer)",
    botanical: "Sesbania sesban",
    annualSequestrationKgPerTree: 16,
    timberValueKES: 3000,
    fodderOrFruitingBenefit: "Super-fast nitrogen fixation (120kg N/ha/yr) + nutritious goat fodder",
    suitabilityCounties: "Western Kenya (Kisumu, Siaya, Busia, Kakamega) & Striga-prone zones",
  },
];

// USDA AMS Commodity Standard Tiers
interface CommodityStandard {
  id: string;
  name: string;
  unit: string;
  usdaSpec: string;
  kenyaStandardRef: string;
  parameters: {
    name: string;
    description: string;
    unit: string;
    idealMax: number;
    acceptableMax: number;
    weight: number;
  }[];
}

const COMMODITY_STANDARDS: CommodityStandard[] = [
  {
    id: "maize",
    name: "Dry White & Yellow Maize (Grain)",
    unit: "90kg bag",
    usdaSpec: "USDA Grain Inspection Service (FGIS) Grade 1 vs Grade 2 Standards",
    kenyaStandardRef: "KEBS KS EAS 2:2017 Maize Grain Standard",
    parameters: [
      {
        name: "Moisture Content",
        description: "Max percentage of moisture to prevent fungal growth and mold in storage",
        unit: "%",
        idealMax: 13.5,
        acceptableMax: 14.5,
        weight: 35,
      },
      {
        name: "Total Aflatoxin (B1, B2, G1, G2)",
        description: "Carcinogenic mycotoxin produced by Aspergillus flavus fungus",
        unit: "ppb (ug/kg)",
        idealMax: 4.0,
        acceptableMax: 10.0,
        weight: 45,
      },
      {
        name: "Foreign Matter & Broken Kernels",
        description: "Chaff, stones, insect-damaged or split grain fragments",
        unit: "%",
        idealMax: 1.5,
        acceptableMax: 3.0,
        weight: 20,
      },
    ],
  },
  {
    id: "beans",
    name: "Common Dry Edible Beans (Rosecoco, Yellow, Nyayo)",
    unit: "90kg bag",
    usdaSpec: "USDA Agricultural Marketing Service (AMS) Grade Standards for Dry Beans",
    kenyaStandardRef: "KEBS KS EAS 46:2017 Dry Beans Standard",
    parameters: [
      {
        name: "Moisture Content",
        description: "Optimal dryness for long hermetic storage without hardening",
        unit: "%",
        idealMax: 13.0,
        acceptableMax: 15.0,
        weight: 30,
      },
      {
        name: "Insect-Damaged / Weevil Perforation",
        description: "Kernels showing bean bruchid weevil boreholes or internal frass",
        unit: "%",
        idealMax: 1.0,
        acceptableMax: 3.0,
        weight: 40,
      },
      {
        name: "Contrasting Varieties & Discolored Seeds",
        description: "Off-type seeds or weathered coat defects affecting market uniformity",
        unit: "%",
        idealMax: 2.0,
        acceptableMax: 4.0,
        weight: 30,
      },
    ],
  },
  {
    id: "avocado",
    name: "Fresh Hass Avocado (Export Grade)",
    unit: "4kg export carton",
    usdaSpec: "USDA Grade Standards for Avocados (7 CFR Part 51)",
    kenyaStandardRef: "AFA Horticultural Directorate / KEBS KS 1758 Part 2",
    parameters: [
      {
        name: "Minimum Dry Matter Content",
        description: "Oil maturity threshold (higher is better; must meet minimum to ripen evenly)",
        unit: "%",
        idealMax: 26.0,
        acceptableMax: 21.0,
        weight: 45,
      },
      {
        name: "Surface Scars & Thrips Blemishes",
        description: "Skin imperfections not penetrating fruit pulp",
        unit: "% surface",
        idealMax: 5.0,
        acceptableMax: 10.0,
        weight: 30,
      },
      {
        name: "Pedicel / Stem Cut Length",
        description: "Uniform 3-5mm cut with sanitized shears to prevent stem-end rot",
        unit: "mm",
        idealMax: 4.0,
        acceptableMax: 8.0,
        weight: 25,
      },
    ],
  },
  {
    id: "milk",
    name: "Raw Cow Milk (Farmgate & Chiller Intake)",
    unit: "Litre",
    usdaSpec: "USDA Grade 'A' Pasteurized Milk Ordinance (PMO) Farmgate Benchmark",
    kenyaStandardRef: "Kenya Dairy Board (KDB) & KEBS KS EAS 67:2006",
    parameters: [
      {
        name: "Temperature at Collection",
        description: "Chilled within 2 hours of milking to arrest bacterial bloom",
        unit: "°C",
        idealMax: 4.0,
        acceptableMax: 7.0,
        weight: 35,
      },
      {
        name: "Resazurin Test Grade",
        description: "Dye-reduction assay measuring bacterial microbial activity (1=worst, 6=pure)",
        unit: "Score 1-6",
        idealMax: 6.0,
        acceptableMax: 4.0,
        weight: 40,
      },
      {
        name: "Specific Gravity (Lactometer)",
        description: "Assures milk has not been adulterated with water or solids (normal 1.028–1.034)",
        unit: "Sp. Gr.",
        idealMax: 1.032,
        acceptableMax: 1.028,
        weight: 25,
      },
    ],
  },
];

// =====================================================================
// MAIN COMPONENT: USDA & FARM AFRICA ACCELERATOR
// =====================================================================

export default function UsdaFarmAfricaAccelerator() {
  const [activeTab, setActiveTab] = useState<
    "gap-audit" | "carbon-calc" | "ams-grading" | "vba-network" | "soil-nrcs"
  >("gap-audit");

  // Tab 1: USDA GAP Audit State
  const [auditAnswers, setAuditAnswers] = useState<Record<string, "yes" | "no" | "partial">>({
    "water-source": "yes",
    "water-potable": "partial",
    "hygiene-handwash": "yes",
    "hygiene-training": "partial",
    "manure-120day": "yes",
    "manure-compost": "no",
    "biosecurity-fence": "yes",
    "biosecurity-adjacent": "partial",
    "coldchain-chill": "no",
    "coldchain-contact": "yes",
    "traceability-lot": "yes",
    "traceability-mock": "no",
  });
  const [auditFilter, setAuditFilter] = useState<string>("all");

  // Tab 2: Farm Africa Carbon & Agroforestry Calculator State
  const [acreage, setAcreage] = useState<number>(3);
  const [selectedSpecies, setSelectedSpecies] = useState<string>("melia");
  const [treeDensityPerAcre, setTreeDensityPerAcre] = useState<number>(75);
  const [usesBioSlurry, setUsesBioSlurry] = useState<boolean>(true);
  const [usesReducedTillage, setUsesReducedTillage] = useState<boolean>(true);
  const [carbonPriceUsd, setCarbonPriceUsd] = useState<number>(26); // $26/CRU Rabobank Acorn market avg

  // Tab 3: USDA AMS Grading Simulator State
  const [selectedCommodityId, setSelectedCommodityId] = useState<string>("maize");
  const [maizeMoisture, setMaizeMoisture] = useState<number>(13.2);
  const [maizeAflatoxin, setMaizeAflatoxin] = useState<number>(3.5);
  const [maizeForeignMatter, setMaizeForeignMatter] = useState<number>(1.2);

  // Tab 4: Farm Africa VAC & VBA Aggregation State
  const [farmerCount, setFarmerCount] = useState<number>(45);
  const [bagsPerFarmer, setBagsPerFarmer] = useState<number>(18);
  const [farmgateDistressPrice, setFarmgateDistressPrice] = useState<number>(3100); // KES per 90kg maize at harvest
  const [vacStructuredPrice, setVacStructuredPrice] = useState<number>(4400); // KES per 90kg maize via VAC off-taker
  const [picsBagInvestment, setPicsBagInvestment] = useState<number>(280); // KES per PICS hermetic bag

  // Calculate GAP Audit Score
  const totalAuditPoints = GAP_AUDIT_ITEMS.reduce((sum, item) => sum + item.points, 0);
  const earnedPoints = GAP_AUDIT_ITEMS.reduce((sum, item) => {
    const status = auditAnswers[item.id] || "no";
    if (status === "yes") return sum + item.points;
    if (status === "partial") return sum + item.points * 0.5;
    return sum;
  }, 0);
  const auditScorePercent = Math.round((earnedPoints / totalAuditPoints) * 100);

  // Calculate Farm Africa Carbon & Bio-Slurry Metrics
  const currentTreeSpec =
    FARM_AFRICA_TREE_SPECIES.find((s) => s.id === selectedSpecies) ||
    FARM_AFRICA_TREE_SPECIES[0];
  const totalTrees = acreage * treeDensityPerAcre;
  const annualTreeSequestrationTonnes = (totalTrees * currentTreeSpec.annualSequestrationKgPerTree) / 1000;
  const soilPracticeBonusTonnes =
    acreage * (usesBioSlurry ? 0.8 : 0) + acreage * (usesReducedTillage ? 0.5 : 0);
  const totalAnnualTonnesCo2e = Number(
    (annualTreeSequestrationTonnes + soilPracticeBonusTonnes).toFixed(2),
  );
  const kesPerUsd = 130;
  const grossCarbonRevenueUsd = totalAnnualTonnesCo2e * carbonPriceUsd;
  const netFarmerShareUsd = grossCarbonRevenueUsd * 0.8; // 80% direct to smallholder under Farm Africa Acorn
  const netFarmerShareKES = Math.round(netFarmerShareUsd * kesPerUsd);
  const syntheticFertilizerSavingsKES = usesBioSlurry ? acreage * 18500 : 0; // KES 18,500/acre saved on DAP/CAN
  const matureTimberAssetKES = totalTrees * currentTreeSpec.timberValueKES;

  // Calculate VAC Aggregation Savings
  const totalAggregatedBags = farmerCount * bagsPerFarmer;
  const totalFarmgateRevenueKES = totalAggregatedBags * farmgateDistressPrice;
  const totalVacRevenueKES = totalAggregatedBags * vacStructuredPrice;
  const grossFarmerSurplusKES = totalVacRevenueKES - totalFarmgateRevenueKES;
  const totalPicsBagCostKES = totalAggregatedBags * picsBagInvestment;
  const netCommunitySurplusKES = grossFarmerSurplusKES - totalPicsBagCostKES;
  const avgSurplusPerFarmerKES = Math.round(netCommunitySurplusKES / farmerCount);

  // Calculate USDA AMS Grading Score for Maize
  let gradeResult = {
    grade: "USDA Grade 1 / Premium Export Grade",
    status: "pass",
    color: "#059669",
    bgColor: "#ECFDF5",
    action: "Approved for National Strategic Food Reserve (NCPB) & International WFP / EABL Contract Delivery.",
    priceMultiplier: 1.15,
  };

  if (maizeAflatoxin > 10.0) {
    gradeResult = {
      grade: "REJECTED · CONTAMINATED",
      status: "fail",
      color: "#DC2626",
      bgColor: "#FEF2F2",
      action: "CRITICAL: Total Aflatoxin exceeds 10 ppb KEBS/USDA statutory limit. Unfit for human consumption or animal feed. Must be destroyed or bio-converted to industrial alcohol.",
      priceMultiplier: 0,
    };
  } else if (maizeMoisture > 14.5 || maizeForeignMatter > 3.0 || maizeAflatoxin > 4.0) {
    gradeResult = {
      grade: "USDA Grade 3 / Discounted Commercial Milling",
      status: "warning",
      color: "#D97706",
      bgColor: "#FFFBEB",
      action: "Requires mandatory re-drying (target < 13.5%) and mechanical aspirator cleaning before milling storage.",
      priceMultiplier: 0.9,
    };
  } else if (maizeMoisture > 13.5 || maizeForeignMatter > 1.5) {
    gradeResult = {
      grade: "USDA Grade 2 / Standard Commercial Grade",
      status: "good",
      color: "#2563EB",
      bgColor: "#EFF6FF",
      action: "Acceptable for general market milling. Standard warehouse receipting eligible.",
      priceMultiplier: 1.0,
    };
  }

  return (
    <div className="usda-farm-africa-container" style={{ padding: "8px 0 40px" }}>
      {/* Hero Header */}
      <div
        className="liquid-glass-card"
        style={{
          padding: "36px 32px",
          borderRadius: "24px",
          background: "linear-gradient(135deg, rgba(3, 78, 50, 0.95) 0%, rgba(5, 150, 105, 0.9) 100%)",
          color: "#FFFFFF",
          marginBottom: "28px",
          boxShadow: "0 20px 40px -15px rgba(3, 78, 50, 0.4)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div style={{ position: "relative", zIndex: 2, maxWidth: "880px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255, 255, 255, 0.18)",
              backdropFilter: "blur(8px)",
              padding: "6px 14px",
              borderRadius: "999px",
              fontSize: "12px",
              fontWeight: 700,
              letterSpacing: "0.06em",
              marginBottom: "16px",
              textTransform: "uppercase",
            }}
          >
            <Globe2 size={15} />
            <span>International Benchmarks · USDA &amp; Farm Africa Frameworks</span>
          </div>

          <h1
            style={{
              fontSize: "clamp(26px, 4vw, 38px)",
              fontWeight: 900,
              lineHeight: 1.15,
              margin: "0 0 14px",
              color: "#FFFFFF",
            }}
          >
            US &amp; East Africa Agricultural Standards Accelerator
          </h1>

          <p
            style={{
              fontSize: "15px",
              lineHeight: 1.55,
              color: "rgba(255, 255, 255, 0.92)",
              margin: "0 0 22px",
              maxWidth: "760px",
            }}
          >
            Real-world agricultural engineering tools adapted directly from the <strong>United States Department of Agriculture (USDA)</strong> and <strong>Farm Africa Kenya</strong>. Implement export-grade food safety audits, Rabobank Acorn carbon credit calculations, commodity grading matrices, and Village Aggregation Center models across Kenya and Africa.
          </p>

          {/* Institutional Badges */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255, 255, 255, 0.12)",
                padding: "8px 14px",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            >
              <Award size={16} color="#FDE047" />
              <span>
                <strong>USDA AMS &amp; GAP:</strong> Food safety &amp; commodity grade benchmarks
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255, 255, 255, 0.12)",
                padding: "8px 14px",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            >
              <TreeDeciduous size={16} color="#86EFAC" />
              <span>
                <strong>Farm Africa STRAK:</strong> Regenerative agroforestry &amp; Acorn CRUs
              </span>
            </div>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255, 255, 255, 0.12)",
                padding: "8px 14px",
                borderRadius: "12px",
                fontSize: "12px",
              }}
            >
              <Layers size={16} color="#BAE6FD" />
              <span>
                <strong>USDA NRCS:</strong> 4 Principles of tropical soil health
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Navigation Tabs */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "12px",
          marginBottom: "24px",
          borderBottom: "1px solid #E2E8F0",
        }}
      >
        {[
          {
            id: "gap-audit",
            label: "USDA GAP/GHP Self-Audit",
            icon: ShieldCheck,
            badge: `${auditScorePercent}% Compliant`,
          },
          {
            id: "carbon-calc",
            label: "Farm Africa Carbon & Agroforestry",
            icon: TreeDeciduous,
            badge: `${totalAnnualTonnesCo2e} tCO₂e/yr`,
          },
          {
            id: "ams-grading",
            label: "USDA AMS Commodity Quality Matrix",
            icon: Scale,
            badge: "Grading Engine",
          },
          {
            id: "vba-network",
            label: "Farm Africa VAC & VBA Network",
            icon: Users,
            badge: "+KES 1.3K/bag",
          },
          {
            id: "soil-nrcs",
            label: "USDA NRCS 4 Soil Principles",
            icon: Sprout,
            badge: "Tropical Soil Code",
          },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "12px 18px",
                borderRadius: "14px",
                background: isActive ? "#034E32" : "#FFFFFF",
                color: isActive ? "#FFFFFF" : "#1E293B",
                border: isActive ? "2px solid #034E32" : "1.5px solid #E2E8F0",
                fontWeight: 700,
                fontSize: "13px",
                cursor: "pointer",
                whiteSpace: "nowrap",
                transition: "all 0.2s ease",
                boxShadow: isActive ? "0 8px 16px -4px rgba(3, 78, 50, 0.25)" : "none",
              }}
            >
              <Icon size={16} color={isActive ? "#86EFAC" : "#059669"} />
              <span>{tab.label}</span>
              <span
                style={{
                  fontSize: "10.5px",
                  padding: "2px 8px",
                  borderRadius: "999px",
                  background: isActive ? "rgba(255, 255, 255, 0.2)" : "#F1F5F9",
                  color: isActive ? "#FFFFFF" : "#475569",
                  fontWeight: 600,
                }}
              >
                {tab.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* ================================================================= */}
      {/* TAB 1: USDA GAP / GHP FOOD SAFETY AUDIT ENGINE                    */}
      {/* ================================================================= */}
      {activeTab === "gap-audit" && (
        <div className="gap-audit-section">
          {/* Audit Scorecard Banner */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: "20px",
              marginBottom: "28px",
            }}
          >
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                border: "1.5px solid #E2E8F0",
                padding: "24px",
                display: "flex",
                alignItems: "center",
                gap: "20px",
                boxShadow: "0 4px 12px rgba(0, 0, 0, 0.03)",
              }}
            >
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  background:
                    auditScorePercent >= 80
                      ? "#ECFDF5"
                      : auditScorePercent >= 50
                        ? "#FFFBEB"
                        : "#FEF2F2",
                  border: `4px solid ${
                    auditScorePercent >= 80
                      ? "#10B981"
                      : auditScorePercent >= 50
                        ? "#F59E0B"
                        : "#EF4444"
                  }`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    fontSize: "22px",
                    fontWeight: 900,
                    color:
                      auditScorePercent >= 80
                        ? "#047857"
                        : auditScorePercent >= 50
                          ? "#B45309"
                          : "#B91C1C",
                  }}
                >
                  {auditScorePercent}%
                </span>
                <span style={{ fontSize: "9px", textTransform: "uppercase", fontWeight: 700, color: "#64748B" }}>
                  Readiness
                </span>
              </div>
              <div>
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "11px",
                    fontWeight: 800,
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    color:
                      auditScorePercent >= 80
                        ? "#059669"
                        : auditScorePercent >= 50
                          ? "#D97706"
                          : "#DC2626",
                    marginBottom: "4px",
                  }}
                >
                  {auditScorePercent >= 80
                    ? "Export-Ready · Fully Compliant"
                    : auditScorePercent >= 50
                      ? "Conditional · Minor Corrective Actions Needed"
                      : "Audit Failure · Critical Pathogen Hazards Detected"}
                </span>
                <h3 style={{ fontSize: "18px", fontWeight: 800, margin: "0 0 6px", color: "#0F172A" }}>
                  USDA Good Agricultural Practices Score
                </h3>
                <p style={{ fontSize: "12.5px", color: "#64748B", margin: 0, lineHeight: 1.4 }}>
                  Harmonized with KEPHIS Export Certification, Kenya Standard KS-1758 Part 2, and GlobalG.A.P. IFA v6.
                </p>
              </div>
            </div>

            <div
              style={{
                background: "#F8FAFC",
                borderRadius: "20px",
                border: "1.5px solid #E2E8F0",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "12px", fontWeight: 700, color: "#475569" }}>
                    Verified Points: {earnedPoints} / {totalAuditPoints}
                  </span>
                  <span style={{ fontSize: "11px", color: "#059669", fontWeight: 700 }}>
                    Passing Threshold: 80% (80 pts)
                  </span>
                </div>
                <div style={{ height: "8px", background: "#E2E8F0", borderRadius: "999px", overflow: "hidden" }}>
                  <div
                    style={{
                      width: `${auditScorePercent}%`,
                      height: "100%",
                      background:
                        auditScorePercent >= 80
                          ? "linear-gradient(90deg, #10B981, #059669)"
                          : auditScorePercent >= 50
                            ? "linear-gradient(90deg, #F59E0B, #D97706)"
                            : "linear-gradient(90deg, #EF4444, #DC2626)",
                      transition: "width 0.4s ease",
                    }}
                  />
                </div>
              </div>
              <div style={{ display: "flex", gap: "10px", marginTop: "16px" }}>
                <button
                  onClick={() => {
                    window.print();
                  }}
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "8px 14px",
                    borderRadius: "10px",
                    background: "#034E32",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 700,
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  <Download size={14} />
                  <span>Export Official Audit Certificate</span>
                </button>
                <a
                  href="https://www.ams.usda.gov/services/auditing/gap-ghp"
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    padding: "8px 12px",
                    borderRadius: "10px",
                    background: "#FFFFFF",
                    border: "1px solid #CBD5E1",
                    color: "#475569",
                    fontSize: "12px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>USDA AMS Manual</span>
                  <ExternalLink size={12} />
                </a>
              </div>
            </div>
          </div>

          {/* Module Filter Buttons */}
          <div
            style={{
              display: "flex",
              gap: "8px",
              flexWrap: "wrap",
              marginBottom: "18px",
            }}
          >
            {[
              { id: "all", label: "All 6 Modules (12 Controls)" },
              { id: "water", label: "1. Water Quality & E. coli" },
              { id: "hygiene", label: "2. Worker Health & Sanitation" },
              { id: "manure", label: "3. Soil Amendments (120-Day Rule)" },
              { id: "biosecurity", label: "4. Wildlife & Biosecurity" },
              { id: "coldchain", label: "5. Cold-Chain & 4°C Intake" },
              { id: "traceability", label: "6. QR Traceability & Recalls" },
            ].map((filt) => (
              <button
                key={filt.id}
                onClick={() => setAuditFilter(filt.id)}
                style={{
                  padding: "6px 12px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: 600,
                  cursor: "pointer",
                  border: auditFilter === filt.id ? "1px solid #034E32" : "1px solid #CBD5E1",
                  background: auditFilter === filt.id ? "#ECFDF5" : "#FFFFFF",
                  color: auditFilter === filt.id ? "#034E32" : "#475569",
                }}
              >
                {filt.label}
              </button>
            ))}
          </div>

          {/* Audit Items Checklist */}
          <div style={{ display: "grid", gap: "14px" }}>
            {GAP_AUDIT_ITEMS.filter(
              (item) => auditFilter === "all" || item.category === auditFilter,
            ).map((item) => {
              const currentStatus = auditAnswers[item.id] || "no";
              return (
                <div
                  key={item.id}
                  style={{
                    background: "#FFFFFF",
                    borderRadius: "16px",
                    border: "1.5px solid #E2E8F0",
                    padding: "20px",
                    transition: "box-shadow 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                      flexWrap: "wrap",
                      gap: "12px",
                      marginBottom: "10px",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "6px",
                          fontSize: "10.5px",
                          fontWeight: 700,
                          textTransform: "uppercase",
                          color: "#059669",
                          marginBottom: "4px",
                        }}
                      >
                        <span>{item.usdaStandard}</span>
                        <span>·</span>
                        <span>{item.kenyaStandardEquivalent}</span>
                      </div>
                      <h4 style={{ fontSize: "16px", fontWeight: 800, margin: 0, color: "#0F172A" }}>
                        {item.title}
                      </h4>
                    </div>

                    <div style={{ display: "flex", gap: "6px" }}>
                      <button
                        onClick={() =>
                          setAuditAnswers((prev) => ({ ...prev, [item.id]: "yes" }))
                        }
                        style={{
                          padding: "6px 12px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                          border: currentStatus === "yes" ? "2px solid #059669" : "1px solid #CBD5E1",
                          background: currentStatus === "yes" ? "#ECFDF5" : "#FFFFFF",
                          color: currentStatus === "yes" ? "#047857" : "#64748B",
                        }}
                      >
                        ✓ Compliant (+{item.points} pts)
                      </button>
                      <button
                        onClick={() =>
                          setAuditAnswers((prev) => ({ ...prev, [item.id]: "partial" }))
                        }
                        style={{
                          padding: "6px 12px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                          border: currentStatus === "partial" ? "2px solid #D97706" : "1px solid #CBD5E1",
                          background: currentStatus === "partial" ? "#FFFBEB" : "#FFFFFF",
                          color: currentStatus === "partial" ? "#B45309" : "#64748B",
                        }}
                      >
                        ~ In Progress (+{item.points * 0.5} pts)
                      </button>
                      <button
                        onClick={() =>
                          setAuditAnswers((prev) => ({ ...prev, [item.id]: "no" }))
                        }
                        style={{
                          padding: "6px 12px",
                          borderRadius: "8px",
                          fontSize: "12px",
                          fontWeight: 700,
                          cursor: "pointer",
                          border: currentStatus === "no" ? "2px solid #DC2626" : "1px solid #CBD5E1",
                          background: currentStatus === "no" ? "#FEF2F2" : "#FFFFFF",
                          color: currentStatus === "no" ? "#B91C1C" : "#64748B",
                        }}
                      >
                        ✕ Non-Compliant (0 pts)
                      </button>
                    </div>
                  </div>

                  <p style={{ fontSize: "13px", color: "#475569", margin: "0 0 12px", lineHeight: 1.5 }}>
                    {item.requirement}
                  </p>

                  <div
                    style={{
                      background: "#F8FAFC",
                      borderRadius: "10px",
                      padding: "10px 14px",
                      fontSize: "11.5px",
                      color: "#475569",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    <Info size={14} color="#059669" />
                    <span>
                      <strong>Audit Verification Evidence:</strong> Laboratory water certificate, daily calibration log, or signed farm worker roster must be presented during KEPHIS / USDA inspector audit.
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 2: FARM AFRICA REGENERATIVE CARBON & AGROFORESTRY CALCULATOR   */}
      {/* ================================================================= */}
      {activeTab === "carbon-calc" && (
        <div className="carbon-calc-section">
          {/* Farm Africa STRAK Banner */}
          <div
            style={{
              background: "#F0FDF4",
              border: "1.5px solid #BBF7D0",
              borderRadius: "18px",
              padding: "20px 24px",
              marginBottom: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              flexWrap: "wrap",
              gap: "16px",
            }}
          >
            <div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 800,
                  textTransform: "uppercase",
                  color: "#166534",
                  letterSpacing: "0.06em",
                }}
              >
                Farm Africa STRAK · Rabobank Acorn Carbon Removal Units (CRUs)
              </span>
              <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#14532D", margin: "4px 0" }}>
                Smallholder Carbon Monetization &amp; Agroforestry Simulator
              </h3>
              <p style={{ fontSize: "13px", color: "#334155", margin: 0, maxWidth: "680px" }}>
                Based on Farm Africa's agroforestry work across Embu, Tharaka Nithi, Kitui, and Machakos. 80% of carbon credit revenue goes directly to the smallholder farmer, verified via satellite biomass LiDAR monitoring.
              </p>
            </div>
            <a
              href="https://www.farmafrica.org/our-work/countries-we-work-in/kenya/"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                padding: "9px 16px",
                borderRadius: "12px",
                background: "#166534",
                color: "#FFFFFF",
                fontSize: "12.5px",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              <span>Farm Africa Kenya</span>
              <ExternalLink size={13} />
            </a>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {/* Input Controls */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                border: "1.5px solid #E2E8F0",
                padding: "24px",
              }}
            >
              <h4 style={{ fontSize: "16px", fontWeight: 800, margin: "0 0 18px", color: "#0F172A" }}>
                1. Configure Your Shamba Agroforestry Profile
              </h4>

              {/* Acreage Slider */}
              <div style={{ marginBottom: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <label htmlFor="fa-acreage-slider" style={{ fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                    Total Farm Acreage:
                  </label>
                  <span style={{ fontSize: "14px", fontWeight: 800, color: "#059669" }}>
                    {acreage} Acres ({(acreage * 0.4047).toFixed(1)} ha)
                  </span>
                </div>
                <input
                  id="fa-acreage-slider"
                  type="range"
                  min="0.5"
                  max="20"
                  step="0.5"
                  value={acreage}
                  onChange={(e) => setAcreage(parseFloat(e.target.value))}
                  style={{ width: "100%", accentColor: "#059669" }}
                />
              </div>

              {/* Tree Species Selector */}
              <div style={{ marginBottom: "18px" }}>
                <label htmlFor="fa-tree-species-select" style={{ fontSize: "13px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "6px" }}>
                  Primary Multipurpose Agroforestry Tree Species:
                </label>
                <select
                  id="fa-tree-species-select"
                  value={selectedSpecies}
                  onChange={(e) => setSelectedSpecies(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "10px 14px",
                    borderRadius: "10px",
                    border: "1.5px solid #CBD5E1",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#0F172A",
                    background: "#FFFFFF",
                  }}
                >
                  {FARM_AFRICA_TREE_SPECIES.map((spec) => (
                    <option key={spec.id} value={spec.id}>
                      {spec.name} ({spec.botanical}) · ~{spec.annualSequestrationKgPerTree} kg CO₂/tree/yr
                    </option>
                  ))}
                </select>
                <div style={{ fontSize: "11px", color: "#64748B", marginTop: "4px" }}>
                  {currentTreeSpec.fodderOrFruitingBenefit} · Active in {currentTreeSpec.suitabilityCounties}
                </div>
              </div>

              {/* Tree Density Slider */}
              <div style={{ marginBottom: "18px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <label htmlFor="fa-density-slider" style={{ fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                    Tree Density (Border &amp; Intercrop):
                  </label>
                  <span style={{ fontSize: "14px", fontWeight: 800, color: "#059669" }}>
                    {treeDensityPerAcre} trees/acre ({totalTrees} total trees)
                  </span>
                </div>
                <input
                  id="fa-density-slider"
                  type="range"
                  min="20"
                  max="250"
                  step="5"
                  value={treeDensityPerAcre}
                  onChange={(e) => setTreeDensityPerAcre(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#059669" }}
                />
              </div>

              {/* Regenerative Soil Practices */}
              <div style={{ marginBottom: "18px" }}>
                <label style={{ fontSize: "13px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "8px" }}>
                  Compliant Farm Africa Soil Practices:
                </label>

                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#334155",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={usesBioSlurry}
                      onChange={(e) => setUsesBioSlurry(e.target.checked)}
                      style={{ width: "16px", height: "16px", accentColor: "#059669" }}
                    />
                    <span>
                      <strong>Bio-Digester Slurry &amp; Composting:</strong> Replaces chemical DAP/CAN fertilizers (+0.8 tCO₂e/acre)
                    </span>
                  </label>

                  <label
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                      fontSize: "13px",
                      color: "#334155",
                      cursor: "pointer",
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={usesReducedTillage}
                      onChange={(e) => setUsesReducedTillage(e.target.checked)}
                      style={{ width: "16px", height: "16px", accentColor: "#059669" }}
                    />
                    <span>
                      <strong>Minimum Tillage &amp; Crop Residue Armor:</strong> Prevents soil carbon oxidation (+0.5 tCO₂e/acre)
                    </span>
                  </label>
                </div>
              </div>

              {/* Carbon Unit Price */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <label htmlFor="fa-carbon-price-slider" style={{ fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                    Acorn Carbon Price per CRU (tCO₂e):
                  </label>
                  <span style={{ fontSize: "13px", fontWeight: 800, color: "#2563EB" }}>
                    ${carbonPriceUsd} USD (~KES {carbonPriceUsd * kesPerUsd})
                  </span>
                </div>
                <input
                  id="fa-carbon-price-slider"
                  type="range"
                  min="18"
                  max="45"
                  step="1"
                  value={carbonPriceUsd}
                  onChange={(e) => setCarbonPriceUsd(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#2563EB" }}
                />
              </div>
            </div>

            {/* Simulated Revenue & Environmental Output */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                border: "1.5px solid #E2E8F0",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <h4 style={{ fontSize: "16px", fontWeight: 800, margin: "0 0 16px", color: "#0F172A" }}>
                  2. Projected Annual Carbon &amp; Farm Economics
                </h4>

                <div
                  style={{
                    background: "linear-gradient(135deg, #034E32 0%, #059669 100%)",
                    borderRadius: "16px",
                    padding: "20px",
                    color: "#FFFFFF",
                    marginBottom: "16px",
                  }}
                >
                  <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em", color: "#86EFAC" }}>
                    Net Farmer Carbon Payout (80% Direct Share)
                  </div>
                  <div style={{ fontSize: "32px", fontWeight: 900, margin: "6px 0 2px" }}>
                    KES {netFarmerShareKES.toLocaleString()} / year
                  </div>
                  <div style={{ fontSize: "12.5px", color: "rgba(255, 255, 255, 0.85)" }}>
                    ${netFarmerShareUsd.toFixed(1)} USD annually credited via M-PESA / Cooperative SACCO
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ background: "#F8FAFC", borderRadius: "12px", padding: "12px", border: "1px solid #E2E8F0" }}>
                    <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 600 }}>Total CO₂ Sequestered</div>
                    <div style={{ fontSize: "18px", fontWeight: 800, color: "#0F172A", marginTop: "2px" }}>
                      {totalAnnualTonnesCo2e} Tonnes / yr
                    </div>
                    <div style={{ fontSize: "10.5px", color: "#059669" }}>
                      {(totalAnnualTonnesCo2e / acreage).toFixed(1)} tCO₂e per acre
                    </div>
                  </div>

                  <div style={{ background: "#F8FAFC", borderRadius: "12px", padding: "12px", border: "1px solid #E2E8F0" }}>
                    <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 600 }}>Synthetic Fertilizer Saved</div>
                    <div style={{ fontSize: "18px", fontWeight: 800, color: "#0F172A", marginTop: "2px" }}>
                      KES {syntheticFertilizerSavingsKES.toLocaleString()}
                    </div>
                    <div style={{ fontSize: "10.5px", color: "#059669" }}>
                      {usesBioSlurry ? "Bio-slurry replacement" : "0 (No bio-slurry)"}
                    </div>
                  </div>
                </div>

                <div style={{ background: "#FFFBEB", borderRadius: "14px", padding: "14px", border: "1px solid #FDE68A", marginBottom: "16px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", fontWeight: 700, color: "#B45309", marginBottom: "4px" }}>
                    <TreeDeciduous size={15} />
                    <span>Long-Term Farm Timber &amp; Fruit Capital Asset</span>
                  </div>
                  <div style={{ fontSize: "18px", fontWeight: 900, color: "#92400E" }}>
                    KES {matureTimberAssetKES.toLocaleString()}
                  </div>
                  <div style={{ fontSize: "11px", color: "#78350F" }}>
                    Estimated maturity value of {totalTrees} {currentTreeSpec.name} trees at year 8–10 rotation.
                  </div>
                </div>
              </div>

              <div
                style={{
                  borderTop: "1px dashed #CBD5E1",
                  paddingTop: "14px",
                  fontSize: "11.5px",
                  color: "#64748B",
                  lineHeight: 1.45,
                }}
              >
                <strong>Farmer Verification Protocol:</strong> Farm Africa village-based advisors register GPS farm polygon boundaries. Rabobank Acorn conducts bi-annual satellite biomass tree height radar scans to issue accredited Carbon Removal Units (CRUs) without costly manual ground certifiers.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 3: USDA AMS COMMODITY QUALITY & AFLATOXIN GRADING ENGINE       */}
      {/* ================================================================= */}
      {activeTab === "ams-grading" && (
        <div className="ams-grading-section">
          {/* Commodity Selector Bar */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              marginBottom: "20px",
            }}
          >
            {COMMODITY_STANDARDS.map((comm) => (
              <button
                key={comm.id}
                onClick={() => setSelectedCommodityId(comm.id)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 16px",
                  borderRadius: "12px",
                  border: selectedCommodityId === comm.id ? "2px solid #034E32" : "1px solid #CBD5E1",
                  background: selectedCommodityId === comm.id ? "#ECFDF5" : "#FFFFFF",
                  color: selectedCommodityId === comm.id ? "#034E32" : "#334155",
                  fontWeight: 700,
                  fontSize: "13px",
                  cursor: "pointer",
                }}
              >
                <Wheat size={16} />
                <span>{comm.name}</span>
              </button>
            ))}
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
              gap: "24px",
            }}
          >
            {/* Live Parameter Tester */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                border: "1.5px solid #E2E8F0",
                padding: "24px",
              }}
            >
              <div style={{ marginBottom: "16px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase" }}>
                  USDA AMS Grade Inspector Simulator
                </span>
                <h3 style={{ fontSize: "18px", fontWeight: 800, margin: "2px 0 6px", color: "#0F172A" }}>
                  Adjust Grain Physical &amp; Mycotoxin Attributes
                </h3>
                <p style={{ fontSize: "12.5px", color: "#64748B", margin: 0 }}>
                  Enter moisture meter readings and aflatoxin strip results to determine legal grading and market price.
                </p>
              </div>

              {/* Slider 1: Moisture */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <label htmlFor="usda-moisture-slider" style={{ fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                    Grain Moisture Content (%):
                  </label>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      color: maizeMoisture <= 13.5 ? "#059669" : maizeMoisture <= 14.5 ? "#D97706" : "#DC2626",
                    }}
                  >
                    {maizeMoisture}% (Target: ≤ 13.5%)
                  </span>
                </div>
                <input
                  id="usda-moisture-slider"
                  type="range"
                  min="10.0"
                  max="19.0"
                  step="0.1"
                  value={maizeMoisture}
                  onChange={(e) => setMaizeMoisture(parseFloat(e.target.value))}
                  style={{ width: "100%", accentColor: maizeMoisture <= 13.5 ? "#059669" : "#DC2626" }}
                />
                <div style={{ fontSize: "11px", color: "#64748B", marginTop: "4px" }}>
                  Above 13.5% triggers rapid mold sporulation and discounted drying deductions at NCPB depots.
                </div>
              </div>

              {/* Slider 2: Aflatoxin */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <label htmlFor="usda-aflatoxin-slider" style={{ fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                    Total Aflatoxin Level (ppb):
                  </label>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      color: maizeAflatoxin <= 4.0 ? "#059669" : maizeAflatoxin <= 10.0 ? "#D97706" : "#DC2626",
                    }}
                  >
                    {maizeAflatoxin} ppb (Legal Max: 10.0 ppb)
                  </span>
                </div>
                <input
                  id="usda-aflatoxin-slider"
                  type="range"
                  min="0.5"
                  max="25.0"
                  step="0.5"
                  value={maizeAflatoxin}
                  onChange={(e) => setMaizeAflatoxin(parseFloat(e.target.value))}
                  style={{ width: "100%", accentColor: maizeAflatoxin <= 10.0 ? "#059669" : "#DC2626" }}
                />
                <div style={{ fontSize: "11px", color: "#64748B", marginTop: "4px" }}>
                  USDA FDA action level: 20 ppb (dairy feed) / 4 ppb (human infant foods). Kenya KEBS statutory limit: 10 ppb.
                </div>
              </div>

              {/* Slider 3: Foreign Matter */}
              <div style={{ marginBottom: "20px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
                  <label htmlFor="usda-foreign-matter-slider" style={{ fontSize: "13px", fontWeight: 700, color: "#334155" }}>
                    Foreign Matter &amp; Broken Kernels (%):
                  </label>
                  <span
                    style={{
                      fontSize: "14px",
                      fontWeight: 800,
                      color: maizeForeignMatter <= 1.5 ? "#059669" : maizeForeignMatter <= 3.0 ? "#D97706" : "#DC2626",
                    }}
                  >
                    {maizeForeignMatter}% (Ideal: ≤ 1.5%)
                  </span>
                </div>
                <input
                  id="usda-foreign-matter-slider"
                  type="range"
                  min="0.2"
                  max="6.0"
                  step="0.1"
                  value={maizeForeignMatter}
                  onChange={(e) => setMaizeForeignMatter(parseFloat(e.target.value))}
                  style={{ width: "100%", accentColor: "#059669" }}
                />
              </div>

              {/* Benchmark Reference */}
              <div
                style={{
                  background: "#F8FAFC",
                  borderRadius: "12px",
                  padding: "12px 16px",
                  fontSize: "11.5px",
                  color: "#475569",
                  border: "1px solid #E2E8F0",
                }}
              >
                <strong>Official Calibration Standards:</strong> Moisture verified using Dickey-John GAC2500 / Farmpoint grain meter. Aflatoxin tested via Charm ROSA lateral flow strip or HPLC fluorometry.
              </div>
            </div>

            {/* Simulated Grade & Price Result */}
            <div
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                border: "1.5px solid #E2E8F0",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
                  Automated Commodity Grading Output
                </span>

                <div
                  style={{
                    background: gradeResult.bgColor,
                    border: `2px solid ${gradeResult.color}`,
                    borderRadius: "16px",
                    padding: "20px",
                    margin: "12px 0 16px",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                    {gradeResult.status === "pass" && <CheckCircle2 size={20} color={gradeResult.color} />}
                    {gradeResult.status === "good" && <CheckCircle2 size={20} color={gradeResult.color} />}
                    {gradeResult.status === "warning" && <AlertTriangle size={20} color={gradeResult.color} />}
                    {gradeResult.status === "fail" && <AlertTriangle size={20} color={gradeResult.color} />}
                    <h3 style={{ fontSize: "18px", fontWeight: 900, color: gradeResult.color, margin: 0 }}>
                      {gradeResult.grade}
                    </h3>
                  </div>
                  <p style={{ fontSize: "13px", color: "#1E293B", margin: 0, lineHeight: 1.5 }}>
                    {gradeResult.action}
                  </p>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
                  <div style={{ background: "#F8FAFC", borderRadius: "12px", padding: "14px", border: "1px solid #E2E8F0" }}>
                    <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 600 }}>Commercial Payout Multiplier</div>
                    <div style={{ fontSize: "22px", fontWeight: 900, color: gradeResult.color, marginTop: "2px" }}>
                      {(gradeResult.priceMultiplier * 100).toFixed(0)}%
                    </div>
                    <div style={{ fontSize: "10.5px", color: "#64748B" }}>
                      {gradeResult.priceMultiplier >= 1.0 ? "+15% Grade 1 Premium" : "Deduction Applied"}
                    </div>
                  </div>

                  <div style={{ background: "#F8FAFC", borderRadius: "12px", padding: "14px", border: "1px solid #E2E8F0" }}>
                    <div style={{ fontSize: "11px", color: "#64748B", fontWeight: 600 }}>Benchmarked Price (90kg Bag)</div>
                    <div style={{ fontSize: "22px", fontWeight: 900, color: "#0F172A", marginTop: "2px" }}>
                      KES {Math.round(4000 * gradeResult.priceMultiplier).toLocaleString()}
                    </div>
                    <div style={{ fontSize: "10.5px", color: "#64748B" }}>
                      Baseline: KES 4,000 NCPB purchase price
                    </div>
                  </div>
                </div>
              </div>

              <div
                style={{
                  borderTop: "1px dashed #CBD5E1",
                  paddingTop: "14px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ fontSize: "11.5px", color: "#64748B" }}>
                  Harmonized standard: USDA AMS &amp; KEBS KS EAS 2:2017
                </div>
                <Link
                  href="/marketplace"
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "#034E32",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px",
                    textDecoration: "none",
                  }}
                >
                  <span>List in KenyaOne Marketplace</span>
                  <ArrowRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 4: FARM AFRICA VILLAGE AGGREGATION & VBA CHAMPION NETWORK     */}
      {/* ================================================================= */}
      {activeTab === "vba-network" && (
        <div className="vba-network-section">
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "1.5px solid #E2E8F0",
              padding: "24px",
              marginBottom: "24px",
            }}
          >
            <div style={{ maxWidth: "780px", marginBottom: "20px" }}>
              <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", color: "#059669" }}>
                Farm Africa Community Blueprint
              </span>
              <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#034E32", margin: "4px 0 8px" }}>
                Village Aggregation Centers (VAC) &amp; Village-Based Advisor (VBA) Model
              </h3>
              <p style={{ fontSize: "13.5px", color: "#475569", margin: 0, lineHeight: 1.5 }}>
                Smallholders who sell individually at harvest suffer low farmgate prices to opportunistic middlemen. Farm Africa organizes farmers into Village Aggregation Centers (VACs) equipped with PICS hermetic bags, managed by trusted Village-Based Advisors (VBAs) to command institutional bulk contracts.
              </p>
            </div>

            {/* VAC Aggregation Calculator */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "20px",
                background: "#F8FAFC",
                borderRadius: "16px",
                padding: "20px",
                border: "1px solid #E2E8F0",
                marginBottom: "20px",
              }}
            >
              <div>
                <label htmlFor="fa-chama-farmers-slider" style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginBottom: "4px" }}>
                  Smallholder Farmers in Cluster: {farmerCount} Farmers
                </label>
                <input
                  id="fa-chama-farmers-slider"
                  type="range"
                  min="10"
                  max="150"
                  step="5"
                  value={farmerCount}
                  onChange={(e) => setFarmerCount(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#059669" }}
                />

                <label htmlFor="fa-bags-per-farmer-slider" style={{ fontSize: "12px", fontWeight: 700, color: "#334155", display: "block", marginTop: "12px", marginBottom: "4px" }}>
                  Bags per Farmer (90kg): {bagsPerFarmer} Bags
                </label>
                <input
                  id="fa-bags-per-farmer-slider"
                  type="range"
                  min="5"
                  max="50"
                  step="1"
                  value={bagsPerFarmer}
                  onChange={(e) => setBagsPerFarmer(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#059669" }}
                />
              </div>

              <div>
                <label htmlFor="fa-farmgate-distress-slider" style={{ fontSize: "12px", fontWeight: 700, color: "#DC2626", display: "block", marginBottom: "4px" }}>
                  Harvest Farmgate Distress Price: KES {farmgateDistressPrice.toLocaleString()} / bag
                </label>
                <input
                  id="fa-farmgate-distress-slider"
                  type="range"
                  min="2200"
                  max="3500"
                  step="50"
                  value={farmgateDistressPrice}
                  onChange={(e) => setFarmgateDistressPrice(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#DC2626" }}
                />

                <label htmlFor="fa-vac-offtaker-slider" style={{ fontSize: "12px", fontWeight: 700, color: "#059669", display: "block", marginTop: "12px", marginBottom: "4px" }}>
                  VAC Contract Off-Taker Price: KES {vacStructuredPrice.toLocaleString()} / bag
                </label>
                <input
                  id="fa-vac-offtaker-slider"
                  type="range"
                  min="3800"
                  max="5200"
                  step="50"
                  value={vacStructuredPrice}
                  onChange={(e) => setVacStructuredPrice(parseInt(e.target.value))}
                  style={{ width: "100%", accentColor: "#059669" }}
                />
              </div>
            </div>

            {/* Aggregation Surplus Highlights */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "16px",
                marginBottom: "20px",
              }}
            >
              <div style={{ background: "#ECFDF5", border: "1.5px solid #A7F3D0", borderRadius: "14px", padding: "16px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#047857", textTransform: "uppercase" }}>
                  Total Aggregated Volume
                </div>
                <div style={{ fontSize: "24px", fontWeight: 900, color: "#065F46", margin: "4px 0" }}>
                  {totalAggregatedBags.toLocaleString()} Bags
                </div>
                <div style={{ fontSize: "11.5px", color: "#047857" }}>
                  ~{((totalAggregatedBags * 90) / 1000).toFixed(1)} Metric Tonnes
                </div>
              </div>

              <div style={{ background: "#EFF6FF", border: "1.5px solid #BFDBFE", borderRadius: "14px", padding: "16px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#1D4ED8", textTransform: "uppercase" }}>
                  Community Surplus Unlocked
                </div>
                <div style={{ fontSize: "24px", fontWeight: 900, color: "#1E40AF", margin: "4px 0" }}>
                  KES {netCommunitySurplusKES.toLocaleString()}
                </div>
                <div style={{ fontSize: "11.5px", color: "#1D4ED8" }}>
                  After deducting KES {totalPicsBagCostKES.toLocaleString()} PICS bags
                </div>
              </div>

              <div style={{ background: "#FEF3C7", border: "1.5px solid #FDE68A", borderRadius: "14px", padding: "16px" }}>
                <div style={{ fontSize: "11px", fontWeight: 700, color: "#B45309", textTransform: "uppercase" }}>
                  Average Boost per Farmer
                </div>
                <div style={{ fontSize: "24px", fontWeight: 900, color: "#92400E", margin: "4px 0" }}>
                  +KES {avgSurplusPerFarmerKES.toLocaleString()}
                </div>
                <div style={{ fontSize: "11.5px", color: "#B45309" }}>
                  Direct extra family income
                </div>
              </div>
            </div>

            {/* Farm Africa VBA Champion Roles */}
            <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "20px" }}>
              <h4 style={{ fontSize: "16px", fontWeight: 800, margin: "0 0 14px", color: "#0F172A" }}>
                Key Pillars of the Farm Africa Champion Model
              </h4>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                  gap: "14px",
                }}
              >
                {[
                  {
                    title: "1. Village-Based Advisor (VBA)",
                    text: "Selected champion farmer trained in mother-baby demo plots, soil testing, and certified seed selection. Operates as self-sustaining rural extension agent.",
                  },
                  {
                    title: "2. Hermetic PICS Storage",
                    text: "Triple-layer chemical-free hermetic bags stop weevil reproduction. Enables farmers to store grain for 6 months and capture off-season peak prices.",
                  },
                  {
                    title: "3. Direct Institutional Contracts",
                    text: "Connecting VAC clusters directly to millers (Unga Group, Capwell, Pembe) and brewers (EABL) to bypass exploitative roadside middlemen.",
                  },
                  {
                    title: "4. Women & Youth Chamas",
                    text: "VSLA table-banking integrated into VACs to finance early weeding labor and school fees without selling immature crops.",
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.title}
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      padding: "16px",
                    }}
                  >
                    <h5 style={{ fontSize: "14px", fontWeight: 800, color: "#034E32", margin: "0 0 6px" }}>
                      {pillar.title}
                    </h5>
                    <p style={{ fontSize: "12px", color: "#475569", margin: 0, lineHeight: 1.45 }}>
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================================================================= */}
      {/* TAB 5: USDA NRCS 4 CORE SOIL HEALTH PRINCIPLES FOR TROPICAL SOILS */}
      {/* ================================================================= */}
      {activeTab === "soil-nrcs" && (
        <div className="soil-nrcs-section">
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "20px",
              border: "1.5px solid #E2E8F0",
              padding: "24px",
            }}
          >
            <div style={{ maxWidth: "800px", marginBottom: "22px" }}>
              <span style={{ fontSize: "11px", fontWeight: 800, textTransform: "uppercase", color: "#059669" }}>
                USDA Natural Resources Conservation Service (NRCS) Standard
              </span>
              <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#034E32", margin: "4px 0 8px" }}>
                The 4 Core Principles of Soil Health Adapted for East African Terrains
              </h3>
              <p style={{ fontSize: "13.5px", color: "#475569", margin: 0, lineHeight: 1.5 }}>
                Decades of intensive monoculture and excessive synthetic fertilization have acidified Kenya's volcanic soils (pH &lt; 5.2 in Western &amp; Central). Applying the USDA NRCS 4-pillar doctrine rebuilds soil biology, mycorrhizal networks, and drought moisture reserves.
              </p>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                gap: "18px",
                marginBottom: "24px",
              }}
            >
              {[
                {
                  number: "01",
                  title: "Armor the Soil Surface",
                  usdaRef: "USDA NRCS Code 340 / Cover Crop Standard",
                  africanAdaptation:
                    "Keep 100% of the soil shaded with maize stover mulch, lablab cover, or Desmodium. Drops soil temperature by up to 12°C during hot dry spells, preventing beneficial microbe die-off and stopping rain splash erosion.",
                  metric: "Saves 40–60mm of soil moisture per dry spell",
                },
                {
                  number: "02",
                  title: "Minimize Physical Disturbance",
                  usdaRef: "USDA NRCS Code 329 / Residue & Tillage Management",
                  africanAdaptation:
                    "Replace disc plowing with ox-drawn or tractor rippers (subsoiling) and direct jab planters. Preserves the fungal hyphae network and earthworm tunnels that channel monsoon rains into deep aquifers.",
                  metric: "Reduces diesel / ox-plowing expense by 50%",
                },
                {
                  number: "03",
                  title: "Maximize Plant & Root Diversity",
                  usdaRef: "USDA NRCS Code 328 / Conservation Crop Rotation",
                  africanAdaptation:
                    "Rotate or intercrop cereals with nitrogen-fixing pulses (pigeon peas, cowpeas, groundnuts) and deep-rooting sunflower or Brachiaria. Breaks Striga weed seed dormancy and eliminates fall armyworm monoculture cycles.",
                  metric: "Adds 60–90kg biologically fixed Nitrogen/acre",
                },
                {
                  number: "04",
                  title: "Maintain Continuous Living Roots",
                  usdaRef: "USDA NRCS Agroforestry & Perennial Root Standard",
                  africanAdaptation:
                    "Ensure living roots pump carbon sugars (exudates) into the soil 365 days a year by combining annual crops with perennial boundary trees (Calliandra, Mukau, Napier grass contour strips).",
                  metric: "Prevents soil crusting & gully formation",
                },
              ].map((p) => (
                <div
                  key={p.number}
                  style={{
                    background: "#F8FAFC",
                    borderRadius: "16px",
                    border: "1.5px solid #E2E8F0",
                    padding: "20px",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                    <span style={{ fontSize: "20px", fontWeight: 900, color: "#059669" }}>
                      {p.number}
                    </span>
                    <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#64748B", background: "#FFFFFF", padding: "3px 8px", borderRadius: "6px", border: "1px solid #E2E8F0" }}>
                      {p.usdaRef}
                    </span>
                  </div>
                  <h4 style={{ fontSize: "16px", fontWeight: 800, color: "#0F172A", margin: "0 0 8px" }}>
                    {p.title}
                  </h4>
                  <p style={{ fontSize: "12.5px", color: "#475569", margin: "0 0 14px", lineHeight: 1.45 }}>
                    {p.africanAdaptation}
                  </p>
                  <div
                    style={{
                      marginTop: "auto",
                      background: "#FFFFFF",
                      borderRadius: "10px",
                      padding: "8px 12px",
                      border: "1px solid #BBF7D0",
                      fontSize: "11.5px",
                      fontWeight: 700,
                      color: "#166534",
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <CheckCircle2 size={14} color="#059669" />
                    <span>{p.metric}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Practical Action Steps */}
            <div
              style={{
                background: "linear-gradient(135deg, rgba(3, 78, 50, 0.05) 0%, rgba(5, 150, 105, 0.08) 100%)",
                borderRadius: "16px",
                padding: "20px 24px",
                border: "1.5px solid rgba(5, 150, 105, 0.2)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "16px",
              }}
            >
              <div>
                <h4 style={{ fontSize: "16px", fontWeight: 800, color: "#034E32", margin: "0 0 4px" }}>
                  Ready to test your farm's soil pH and fertility?
                </h4>
                <p style={{ fontSize: "12.5px", color: "#475569", margin: 0 }}>
                  Order an accredited soil testing kit from KALRO NARL or private agro-labs via KenyaOne Directory.
                </p>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <Link
                  href="/directory"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 16px",
                    borderRadius: "10px",
                    background: "#034E32",
                    color: "#FFFFFF",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    textDecoration: "none",
                  }}
                >
                  <span>Find Soil Testing Labs</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  href="/start"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "9px 14px",
                    borderRadius: "10px",
                    background: "#FFFFFF",
                    border: "1.5px solid #CBD5E1",
                    color: "#334155",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    textDecoration: "none",
                  }}
                >
                  <span>Start Shamba Plan</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
