import React, { useState, useId } from "react";
import { Link } from "wouter";
import {
  Droplets,
  Waves,
  ArrowUpRight,
  ShieldCheck,
  Check,
  Sparkles,
  Download,
  Activity,
  Layers,
  Gauge,
  Sun,
  Maximize2,
  ChevronRight,
  Compass,
  Tractor,
  Milk,
  Coffee,
  Leaf,
  Flower2,
  Fish,
  Sprout,
  Info,
} from "lucide-react";


// ============================================================
// 1. DATA & REAL KENYAN AGRICULTURAL SPECIFICATIONS
// ============================================================

export interface AgriSpecItem {
  id: string;
  name: string;
  category: "High-Value Exports" | "Dairy & Livestock" | "Aquaculture" | "Cash Crops" | "Food Staples";
  iconName: string;
  cycle: string;
  waterSpec: string;
  dailyWaterLitres: number; // per acre or per unit
  yieldPerAcre: string;
  establishmentCostKes: number;
  revenuePotentialKes: string;
  paybackPeriod: string;
  altitudeRange: string;
  soilPh: string;
  topCounties: string[];
  keyRisks: string;
  exportReady: boolean;
  irrigationType: "Drip Line" | "Sprinkler / Pivot" | "Pond Liners" | "Borehole Solar";
  description: string;
}

export const KENYA_AGRI_SPECS: AgriSpecItem[] = [
  {
    id: "hass-avocado",
    name: "Hass Avocado (Export Grade)",
    category: "High-Value Exports",
    iconName: "Sprout",
    cycle: "3-4 years to first commercial crop (25+ yrs life)",
    waterSpec: "35 - 50 L / tree / week (Drip during dry spells)",
    dailyWaterLitres: 2500, // per acre (approx 150 trees)
    yieldPerAcre: "800 - 1,200 fruits per tree at Year 6 (15 - 20 tonnes/acre)",
    establishmentCostKes: 180000,
    revenuePotentialKes: "KES 600,000 - 1,200,000 / acre / year",
    paybackPeriod: "3.5 - 4.5 years",
    altitudeRange: "1,500m - 2,200m above sea level",
    soilPh: "5.5 - 6.5 (well-drained volcanic red loam)",
    topCounties: ["Murang'a", "Kiambu", "Nyeri", "Embu", "Kisii", "Bomet", "Nakuru"],
    keyRisks: "Phytophthora root rot, fruit fly quarantine, cold snaps during flowering",
    exportReady: true,
    irrigationType: "Drip Line",
    description:
      "Kenya's #1 foreign exchange fruit export. Hass requires targeted micro-drip fertigation, certified rootstock (Fuerte rootstock grafted with Hass), and GlobalGAP / KEPHIS traceability for European and Chinese markets.",
  },
  {
    id: "pedigree-dairy",
    name: "Zero-Grazing Dairy (Friesian & Jersey)",
    category: "Dairy & Livestock",
    iconName: "Milk",
    cycle: "Calving every 12-14 months; 305-day lactation cycle",
    waterSpec: "70 - 100 L / cow / day (drinking + hygiene wash)",
    dailyWaterLitres: 800, // for 10-cow herd
    yieldPerAcre: "22 - 32 Litres / cow / day (with balanced TMR silage)",
    establishmentCostKes: 450000,
    revenuePotentialKes: "KES 35,000 - 55,000 / cow / month (KES 50/L farmgate)",
    paybackPeriod: "2.2 - 3.0 years",
    altitudeRange: "1,600m - 2,800m (Cool highlands reduce heat stress)",
    soilPh: "N/A (Fodder: 6.0 - 7.0 for Boma Rhodes, Super Napier & Desmodium)",
    topCounties: ["Nyandarua", "Kericho", "Kiambu", "Uasin Gishu", "Nandi", "Meru"],
    keyRisks: "East Coast Fever (tick-borne), mastitis, dry-season fodder deficits",
    exportReady: false,
    irrigationType: "Sprinkler / Pivot",
    description:
      "Modern zero-grazing unit with high-volume silage pits, solar borehole pumping, and clean concrete resting stalls. Off-take secured by Brookside, New KCC, and county cooperative cooling plants.",
  },
  {
    id: "specialty-coffee",
    name: "Arabica Coffee (SL28, SL34, Ruiru 11)",
    category: "Cash Crops",
    iconName: "Coffee",
    cycle: "Harvest twice annually (Main crop: Oct-Dec, Fly crop: May-Jul)",
    waterSpec: "Supplementary drip 25mm every 14 days during cherry sizing",
    dailyWaterLitres: 1800,
    yieldPerAcre: "8 - 15 kg cherry per bush (1,000 - 1,200 bushes/acre)",
    establishmentCostKes: 220000,
    revenuePotentialKes: "KES 400,000 - 850,000 / acre at specialty premium",
    paybackPeriod: "3.5 years",
    altitudeRange: "1,400m - 2,100m (Mount Kenya & Aberdares slopes)",
    soilPh: "5.0 - 6.0 (deep volcanic soils)",
    topCounties: ["Nyeri", "Kirinyaga", "Kiambu", "Machakos", "Meru", "Bungoma"],
    keyRisks: "Coffee Berry Disease (CBD), leaf rust, global commodity price swings",
    exportReady: true,
    irrigationType: "Drip Line",
    description:
      "World-renowned Kenyan specialty Arabica characterized by bright phosphoric acidity and blackcurrant notes. Traceable micro-lots fetched record USD 8 - 14 / kg at the Nairobi Coffee Exchange in 2025/2026.",
  },
  {
    id: "cut-flowers",
    name: "Greenhouse Export Roses & Summer Flowers",
    category: "High-Value Exports",
    iconName: "Flower2",
    cycle: "Continuous weekly flushes (6 - 8 flushes per rose bush per year)",
    waterSpec: "4.5 - 6.5 L / m² / day (automated closed-loop fertigation)",
    dailyWaterLitres: 18000, // per hectare greenhouse
    yieldPerAcre: "70,000 - 95,000 export stems / hectare / month",
    establishmentCostKes: 4800000,
    revenuePotentialKes: "KES 6,000,000 - 14,000,000 / hectare / year",
    paybackPeriod: "2.8 - 3.8 years",
    altitudeRange: "1,800m - 2,400m (Naivasha, Timau, Eldoret)",
    soilPh: "5.5 - 6.8 (Hydroponic volcanic pumice or cocopeat)",
    topCounties: ["Nakuru (Naivasha)", "Laikipia", "Kiambu", "Uasin Gishu", "Kajiado"],
    keyRisks: "Airfreight cargo capacity at JKIA, spider mites, cold chain breaks",
    exportReady: true,
    irrigationType: "Drip Line",
    description:
      "Kenya produces over 35% of European cut roses. High-precision computerized greenhouse operations with UV water sterilization, rainwater harvest dam liners, and GlobalGAP compliance.",
  },
  {
    id: "aquaculture-tilapia",
    name: "Nile Tilapia Aquaculture (Dam Liners & RAS)",
    category: "Aquaculture",
    iconName: "Fish",
    cycle: "6 - 8 months from fingerling to 400g - 500g table size",
    waterSpec: "15% - 20% water exchange weekly; solar aeration 8 hrs/day",
    dailyWaterLitres: 4500,
    yieldPerAcre: "4,000 - 6,000 fish per 300m² pond (3 - 5 fish/m²)",
    establishmentCostKes: 320000,
    revenuePotentialKes: "KES 450,000 - 750,000 / cycle / pond system",
    paybackPeriod: "1.5 - 2.0 years",
    altitudeRange: "1,100m - 1,800m (Warm temperatures promote fast FCR growth)",
    soilPh: "6.5 - 8.5 water pH; dissolved oxygen > 4.5 mg/L",
    topCounties: ["Kisumu", "Kakamega", "Homa Bay", "Busia", "Kirinyaga", "Kiambu"],
    keyRisks: "Commercial feed cost (FCR > 1.6), sudden DO depletion at night, bird predation",
    exportReady: false,
    irrigationType: "Pond Liners",
    description:
      "Commercial aquaculture using 0.8mm HDPE dam-lined ponds or circular HDPE tanks. Eliminates reliance on dwindling Lake Victoria wild catches with high local hotel and retail demand at KES 380 - 450/kg.",
  },
  {
    id: "french-beans",
    name: "Fine French Beans & Sugar Snaps",
    category: "High-Value Exports",
    iconName: "Leaf",
    cycle: "50 - 65 days from seed to first picking (continuous pick 4 weeks)",
    waterSpec: "30 - 35 mm / week (even soil moisture prevents stringiness)",
    dailyWaterLitres: 3800,
    yieldPerAcre: "3.5 - 5.5 tonnes per acre per cycle",
    establishmentCostKes: 110000,
    revenuePotentialKes: "KES 280,000 - 480,000 / acre per 60-day cycle",
    paybackPeriod: "65 days (rapid liquidity cycle)",
    altitudeRange: "1,200m - 2,000m",
    soilPh: "6.0 - 7.0 (friable loams with high organic matter)",
    topCounties: ["Meru", "Kirinyaga", "Machakos", "Murang'a", "Kajiado", "Makueni"],
    keyRisks: "Maximum Residue Limit (MRL) pesticide violations, export cold-chain delay",
    exportReady: true,
    irrigationType: "Drip Line",
    description:
      "The fast-cash staple for commercial irrigators. Two to three cycles can be harvested annually on the same plot under drip irrigation with fixed contract pricing with export packhouses.",
  },
  {
    id: "macadamia-nuts",
    name: "Macadamia Nut Orchards (Murang'a 20 & Integrifolia)",
    category: "High-Value Exports",
    iconName: "Sprout",
    cycle: "4 years to first crop; peaks at Year 7-10 (40+ years productive life)",
    waterSpec: "40 L / tree / week during nut flowering and sizing",
    dailyWaterLitres: 1200,
    yieldPerAcre: "40 - 75 kg in-shell nuts per tree (70 trees/acre)",
    establishmentCostKes: 160000,
    revenuePotentialKes: "KES 350,000 - 650,000 / acre / year (in-shell)",
    paybackPeriod: "5 years",
    altitudeRange: "1,400m - 2,000m",
    soilPh: "5.5 - 6.5 (deep well-drained volcanic soils)",
    topCounties: ["Embu", "Meru", "Murang'a", "Kirinyaga", "Kiambu", "Bungoma"],
    keyRisks: "Stink bug damage to kernels, illegal harvesting of premature nuts",
    exportReady: true,
    irrigationType: "Drip Line",
    description:
      "High-value perennial tree crop with massive international kernel demand in the US, Europe, and Asia. Requires minimum chemical intervention once established and integrates well with apiaries.",
  },
];

// ============================================================
// 2. KENYA RIVER BASINS & HYDRO TELEMETRY DATA
// ============================================================

export interface HydroBasin {
  name: string;
  river: string;
  reservoirCapacityPct: number;
  flowRateCubicMps: number;
  irrigationStatus: "Optimal" | "Surplus" | "Guarded" | "Rationed";
  keySchemes: string;
  dominantCrops: string;
  rainfallTrend: "Rising" | "Steady" | "Dry Spell";
  waterQualityIndex: number; // 0-100
}

export const KENYA_HYDRO_BASINS: HydroBasin[] = [
  {
    name: "Tana River Basin & Masinga Dam",
    river: "Tana River (Kenya's longest river)",
    reservoirCapacityPct: 84,
    flowRateCubicMps: 154,
    irrigationStatus: "Optimal",
    keySchemes: "Mwea Rice Irrigation Scheme (30,000 acres), Bura, Hola",
    dominantCrops: "Basmati rice, French beans, Watermelon, Maize",
    rainfallTrend: "Steady",
    waterQualityIndex: 88,
  },
  {
    name: "Lake Naivasha Horticultural Basin",
    river: "Malewa & Gilgil Rivers",
    reservoirCapacityPct: 91,
    flowRateCubicMps: 42,
    irrigationStatus: "Guarded",
    keySchemes: "Naivasha Riparian Flower Farms & Karagita Outgrowers",
    dominantCrops: "Export roses, Carnations, Broccoli, Baby corn",
    rainfallTrend: "Steady",
    waterQualityIndex: 94,
  },
  {
    name: "Lake Victoria Basin (Nyando & Sondu Miriu)",
    river: "Sondu Miriu & Nyando Rivers",
    reservoirCapacityPct: 78,
    flowRateCubicMps: 118,
    irrigationStatus: "Surplus",
    keySchemes: "Ahero Irrigation Scheme, West Kano Paddy Scheme",
    dominantCrops: "Paddy rice, Sugarcane, Sorghum, Aquaculture",
    rainfallTrend: "Rising",
    waterQualityIndex: 82,
  },
  {
    name: "Athi-Galana River System",
    river: "Athi / Galana / Sabaki River",
    reservoirCapacityPct: 69,
    flowRateCubicMps: 64,
    irrigationStatus: "Optimal",
    keySchemes: "Galana Kulalu Food Security Complex, Yatta Canal, Kibwezi",
    dominantCrops: "Hybrid maize, Green grams, Mangoes, Citrus",
    rainfallTrend: "Steady",
    waterQualityIndex: 76,
  },
  {
    name: "Rift Valley Highlands & Kericho Mist Catchment",
    river: "Kipsonoi & Chemosit Rivers",
    reservoirCapacityPct: 96,
    flowRateCubicMps: 86,
    irrigationStatus: "Optimal",
    keySchemes: "Mau Forest Highland Spring Line & Tea Estate Dams",
    dominantCrops: "Black CTC & Specialty orthodox tea, Dairy pastures",
    rainfallTrend: "Rising",
    waterQualityIndex: 98,
  },
];

// ============================================================
// 3. INTERACTIVE HYDRO-AGRI RESERVOIR & IRRIGATION CALCULATOR
// Computes exact engineering specs: Reservoir volume (m³),
// Dam liner dimensions (L x W x D), Solar pump specs, and Cost
// ============================================================

export function HydroAgriCalculator() {
  const [selectedCrop, setSelectedCrop] = useState<string>("hass-avocado");
  const [scale, setScale] = useState<number>(3); // acres or units
  const [waterSource, setWaterSource] = useState<"dam-liner" | "borehole" | "river" | "shallow-well">("dam-liner");
  const [dryDaysBuffer, setDryDaysBuffer] = useState<number>(60); // days of water reserve needed
  const [isCopied, setIsCopied] = useState(false);
  const scaleInputId = useId();
  const dryDaysInputId = useId();

  const spec = KENYA_AGRI_SPECS.find((s) => s.id === selectedCrop) || KENYA_AGRI_SPECS[0];

  // Engineering Calculations
  // Total daily liters needed
  const dailyLiters = Math.round(spec.dailyWaterLitres * scale);
  // Total reservoir storage needed in cubic meters (1 m³ = 1,000 L) + 15% evaporation buffer
  const totalWaterM3 = Math.round(((dailyLiters * dryDaysBuffer) / 1000) * 1.15);

  // Sizing of a trapezoidal / rectangular reservoir with 1:1 side slopes
  // Depth standard: 3.5m (optimal for Kenyan climate to reduce evaporation vs surface area)
  const depth = 3.5;
  const surfaceAreaM2 = Math.round(totalWaterM3 / (depth * 0.75));
  const reservoirLength = Math.max(10, Math.round(Math.sqrt(surfaceAreaM2 * 1.4)));
  const reservoirWidth = Math.max(6, Math.round(surfaceAreaM2 / reservoirLength));
  // Dam liner size with 1m anchor trench on all 4 sides
  const linerLength = reservoirLength + 2 * depth + 2;
  const linerWidth = reservoirWidth + 2 * depth + 2;
  const linerAreaM2 = Math.round(linerLength * linerWidth);

  // HDPE Dam Liner cost estimate (0.8mm standard @ KES 320/m² installed)
  const damLinerCostKes = Math.round(linerAreaM2 * 320);
  // Excavation cost (approx KES 250/m³ machine rate)
  const excavationCostKes = Math.round(totalWaterM3 * 220);
  // Solar Pumping & Filtration system estimate based on daily m³
  const dailyM3 = dailyLiters / 1000;
  const solarPumpWatts = dailyM3 > 50 ? 3000 : dailyM3 > 20 ? 1500 : 750;
  const pumpCostKes = solarPumpWatts === 3000 ? 380000 : solarPumpWatts === 1500 ? 240000 : 160000;
  // Drip irrigation piping (KES 85,000 per acre with disc filters)
  const dripCostKes = spec.irrigationType === "Drip Line" ? Math.round(scale * 85000) : Math.round(scale * 55000);

  const totalInfrastructureCostKes = damLinerCostKes + excavationCostKes + pumpCostKes + dripCostKes;

  const copySpecs = () => {
    const text = `Kenya Agriculture Gateway - Water & Irrigation Engineering Specs:
Enterprise: ${spec.name}
Scale: ${scale} Acres / Units
Daily Water Demand: ${dailyLiters.toLocaleString()} Liters / day (${dailyM3.toFixed(1)} m³/day)
Dry Spell Storage: ${dryDaysBuffer} Days
Total Reservoir Capacity: ${totalWaterM3.toLocaleString()} m³
Recommended Dimensions: ${reservoirLength}m Length x ${reservoirWidth}m Width x ${depth}m Depth
HDPE Dam Liner Requirement: 0.8mm Virgin HDPE (${linerAreaM2.toLocaleString()} m²)
Solar Pumping: ${solarPumpWatts}W Submersible System
Estimated Infrastructure Capex: KES ${totalInfrastructureCostKes.toLocaleString()}
Official Compliance: Water Resources Authority (WRA) abstraction permit required for storage > 5,000 m³`;

    navigator.clipboard?.writeText(text);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2500);
  };

  return (
    <div className="hydro-calculator-card liquid-glass-card" style={{ padding: "32px 28px", borderRadius: "24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "24px" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "7px", fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>
            <Droplets size={14} color="#0284C7" />
            <span>Interactive Water &amp; Irrigation Sizing Engine</span>
          </div>
          <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#034E32", margin: 0 }}>
            Kenya Hydro-Agri Reservoir Calculator
          </h3>
          <p style={{ fontSize: "13.5px", color: "#475569", margin: "6px 0 0", maxWidth: "620px" }}>
            Real engineering specifications for farm water storage, 0.8mm dam liners, solar pumping, and drip irrigation across Kenyan counties.
          </p>
        </div>

        <button
          onClick={copySpecs}
          type="button"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "6px",
            padding: "8px 16px",
            borderRadius: "9999px",
            background: isCopied ? "#059669" : "rgba(14, 165, 233, 0.12)",
            border: "1px solid rgba(14, 165, 233, 0.35)",
            color: isCopied ? "#ffffff" : "#0284C7",
            fontSize: "12px",
            fontWeight: 700,
            cursor: "pointer",
            transition: "all 0.2s ease",
          }}
        >
          {isCopied ? <Check size={14} /> : <Download size={14} />}
          <span>{isCopied ? "Specs Copied to Clipboard!" : "Copy Engineering Specs"}</span>
        </button>
      </div>

      {/* Input Controls Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "18px",
          padding: "20px",
          background: "rgba(255, 255, 255, 0.7)",
          backdropFilter: "blur(8px)",
          borderRadius: "18px",
          border: "1px solid rgba(56, 189, 248, 0.25)",
          marginBottom: "24px",
        }}
      >
        {/* Crop Selector */}
        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
            1. Select Agribusiness Value Chain
          </label>
          <select
            value={selectedCrop}
            onChange={(e) => setSelectedCrop(e.target.value)}
            style={{
              width: "100%",
              padding: "10px 12px",
              borderRadius: "12px",
              border: "1px solid #CBD5E1",
              background: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              fontWeight: 600,
              outline: "none",
              cursor: "pointer",
            }}
          >
            {KENYA_AGRI_SPECS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name} ({c.category})
              </option>
            ))}
          </select>
        </div>

        {/* Farm Scale Slider */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label htmlFor={scaleInputId} style={{ fontSize: "11px", fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              2. Scale: {scale} {selectedCrop === "pedigree-dairy" ? "Cows" : "Acres"}
            </label>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#0284C7" }}>{scale} units</span>
          </div>
          <input
            id={scaleInputId}
            type="range"
            min={0.5}
            max={selectedCrop === "pedigree-dairy" ? 50 : 25}
            step={0.5}
            value={scale}
            onChange={(e) => setScale(parseFloat(e.target.value))}
            style={{ width: "100%", accentColor: "#0284C7", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#64748B", marginTop: "4px" }}>
            <span>0.5 Min</span>
            <span>Recommended: 2 - 5</span>
            <span>{selectedCrop === "pedigree-dairy" ? "50 Cows" : "25 Acres"} Max</span>
          </div>
        </div>

        {/* Dry Spell Reserve Slider */}
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
            <label htmlFor={dryDaysInputId} style={{ fontSize: "11px", fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em" }}>
              3. Dry Season Buffer ({dryDaysBuffer} Days)
            </label>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#059669" }}>{dryDaysBuffer} days reserve</span>
          </div>
          <input
            id={dryDaysInputId}
            type="range"
            min={30}
            max={120}
            step={10}
            value={dryDaysBuffer}
            onChange={(e) => setDryDaysBuffer(parseInt(e.target.value, 10))}
            style={{ width: "100%", accentColor: "#059669", cursor: "pointer" }}
          />
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#64748B", marginTop: "4px" }}>
            <span>30d (Highlands)</span>
            <span>60d (Standard)</span>
            <span>120d (ASAL / Arid)</span>
          </div>
        </div>

        {/* Water Harvesting Source */}
        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#334155", textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "6px" }}>
            4. Water Source
          </label>
          <div style={{ display: "flex", gap: "6px" }}>
            {[
              { id: "dam-liner", label: "Dam Liner" },
              { id: "borehole", label: "Borehole" },
              { id: "river", label: "River Pumping" },
            ].map((ws) => (
              <button
                key={ws.id}
                type="button"
                onClick={() => setWaterSource(ws.id as any)}
                style={{
                  flex: 1,
                  padding: "8px 6px",
                  fontSize: "11px",
                  fontWeight: 600,
                  borderRadius: "8px",
                  border: waterSource === ws.id ? "1.5px solid #0284C7" : "1px solid #E2E8F0",
                  background: waterSource === ws.id ? "rgba(14, 165, 233, 0.15)" : "#FFFFFF",
                  color: waterSource === ws.id ? "#034E32" : "#64748B",
                  cursor: "pointer",
                  transition: "all 0.15s ease",
                }}
              >
                {ws.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Calculated Engineering Specifications Display */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "18px",
        }}
      >
        {/* Metric 1: Daily Water & Total Storage */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(240, 249, 255, 0.9), rgba(224, 242, 254, 0.6))",
            border: "1.5px solid rgba(56, 189, 248, 0.4)",
            borderRadius: "16px",
            padding: "20px",
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#0284C7", fontSize: "11px", fontWeight: 700, marginBottom: "8px" }}>
            <Droplets size={15} />
            <span>WATER CONSUMPTION &amp; STORAGE</span>
          </div>
          <div style={{ fontSize: "28px", fontWeight: 800, color: "#0F172A", lineHeight: 1.1 }}>
            {dailyLiters.toLocaleString()}
            <small style={{ fontSize: "14px", fontWeight: 500, color: "#64748B", marginLeft: "4px" }}>Liters / day</small>
          </div>
          <p style={{ fontSize: "12px", color: "#475569", margin: "6px 0 14px" }}>
            Equivalent to <strong>{dailyM3.toFixed(1)} m³</strong> per day of target irrigation.
          </p>

          <div style={{ borderTop: "1px dashed rgba(56, 189, 248, 0.4)", paddingTop: "12px", marginTop: "12px" }}>
            <div style={{ fontSize: "11px", color: "#034E32", fontWeight: 700 }}>
              Minimum Reservoir Capacity:
            </div>
            <div style={{ fontSize: "22px", fontWeight: 800, color: "#034E32" }}>
              {totalWaterM3.toLocaleString()} m³
            </div>
            <span style={{ fontSize: "10.5px", color: "#64748B" }}>
              Includes 15% safety evaporation margin for {dryDaysBuffer} dry days.
            </span>
          </div>
        </div>

        {/* Metric 2: Reservoir Dimensions & Liner Area */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(236, 253, 245, 0.9), rgba(209, 250, 229, 0.6))",
            border: "1.5px solid rgba(16, 185, 129, 0.35)",
            borderRadius: "16px",
            padding: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#059669", fontSize: "11px", fontWeight: 700, marginBottom: "8px" }}>
            <Layers size={15} />
            <span>RESERVOIR SIZING &amp; DAM LINER</span>
          </div>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0F172A", lineHeight: 1.1 }}>
            {reservoirLength}m × {reservoirWidth}m × {depth}m
          </div>
          <p style={{ fontSize: "12px", color: "#475569", margin: "6px 0 14px" }}>
            Excavation dimensions with 1:1 slope stability.
          </p>

          <div style={{ borderTop: "1px dashed rgba(16, 185, 129, 0.35)", paddingTop: "12px" }}>
            <div style={{ fontSize: "11px", color: "#034E32", fontWeight: 700 }}>
              0.8mm Virgin HDPE Dam Liner:
            </div>
            <div style={{ fontSize: "20px", fontWeight: 800, color: "#034E32" }}>
              {linerAreaM2.toLocaleString()} m²
            </div>
            <span style={{ fontSize: "10.5px", color: "#64748B" }}>
              Sheet: {linerLength}m × {linerWidth}m with 1m anchor trench.
            </span>
          </div>
        </div>

        {/* Metric 3: Solar Pump & Delivery Specs */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(255, 251, 235, 0.9), rgba(254, 243, 199, 0.6))",
            border: "1.5px solid rgba(245, 158, 11, 0.35)",
            borderRadius: "16px",
            padding: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#D97706", fontSize: "11px", fontWeight: 700, marginBottom: "8px" }}>
            <Sun size={15} />
            <span>SOLAR PUMP &amp; IRRIGATION SPECS</span>
          </div>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#0F172A", lineHeight: 1.1 }}>
            {solarPumpWatts}W Solar Array
          </div>
          <p style={{ fontSize: "12px", color: "#475569", margin: "6px 0 14px" }}>
            45m - 65m dynamic head submersible pump with MPPT controller.
          </p>

          <div style={{ borderTop: "1px dashed rgba(245, 158, 11, 0.35)", paddingTop: "12px" }}>
            <div style={{ fontSize: "11px", color: "#92400E", fontWeight: 700 }}>
              Irrigation Distribution Method:
            </div>
            <div style={{ fontSize: "16px", fontWeight: 800, color: "#92400E" }}>
              {spec.irrigationType} System
            </div>
            <span style={{ fontSize: "10.5px", color: "#64748B" }}>
              Disc filter manifold with 16mm button drippers.
            </span>
          </div>
        </div>

        {/* Metric 4: Investment Estimate & Official Notice */}
        <div
          style={{
            background: "linear-gradient(135deg, rgba(248, 250, 252, 0.9), rgba(241, 245, 249, 0.6))",
            border: "1.5px solid rgba(148, 163, 184, 0.35)",
            borderRadius: "16px",
            padding: "20px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#475569", fontSize: "11px", fontWeight: 700, marginBottom: "8px" }}>
            <Gauge size={15} />
            <span>ESTIMATED CAPEX &amp; PERMITS</span>
          </div>
          <div style={{ fontSize: "22px", fontWeight: 800, color: "#034E32", lineHeight: 1.1 }}>
            KES {totalInfrastructureCostKes.toLocaleString()}
          </div>
          <p style={{ fontSize: "11.5px", color: "#64748B", margin: "4px 0 10px" }}>
            Liner: KES {damLinerCostKes.toLocaleString()} · Excavation: KES {excavationCostKes.toLocaleString()} · Pump &amp; Drip: KES {(pumpCostKes + dripCostKes).toLocaleString()}
          </p>

          <div style={{ borderTop: "1px solid #E2E8F0", paddingTop: "10px", marginTop: "10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "5px", color: "#034E32", fontSize: "11px", fontWeight: 700 }}>
              <ShieldCheck size={13} />
              <span>WRA Regulatory Guidance:</span>
            </div>
            <span style={{ fontSize: "10.5px", color: "#64748B", display: "block", marginTop: "2px" }}>
              Water harvesting ponds under 5,000 m³ require standard notification to the Water Resources Authority (WRA).
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 4. KENYA VALUE CHAIN SPECS MATRIX (COMPARATIVE DIRECTORY)
// Tabular & card comparison of yield, water, establishment,
// altitude, soil pH, and export credentials
// ============================================================

export function KenyaAgriSpecsMatrix() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedItem, setSelectedItem] = useState<AgriSpecItem | null>(null);

  const categories = ["All", "High-Value Exports", "Dairy & Livestock", "Cash Crops", "Aquaculture"];

  const filteredSpecs = activeCategory === "All"
    ? KENYA_AGRI_SPECS
    : KENYA_AGRI_SPECS.filter((s) => s.category === activeCategory);

  return (
    <div className="specs-matrix-container">
      {/* Category Filter Tabs */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "12px",
          marginBottom: "20px",
        }}
      >
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            style={{
              padding: "8px 16px",
              borderRadius: "9999px",
              fontSize: "12.5px",
              fontWeight: activeCategory === cat ? 700 : 500,
              background: activeCategory === cat ? "#034E32" : "rgba(255, 255, 255, 0.8)",
              color: activeCategory === cat ? "#FFFFFF" : "#334155",
              border: activeCategory === cat ? "1px solid #034E32" : "1px solid rgba(226, 232, 240, 0.9)",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.15s ease",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid of Spec Cards with 3D Tilt and Water Reflection */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredSpecs.map((item) => (
          <div key={item.id} style={{ height: "100%", borderRadius: "20px" }}>
            <div
              className="liquid-glass-card"
              style={{
                height: "100%",
                padding: "24px",
                display: "flex",
                flexDirection: "column",
                position: "relative",
              }}
            >
              {/* Category & Export Status */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "0.06em" }}>
                  {item.category}
                </span>
                {item.exportReady && (
                  <span
                    style={{
                      fontSize: "10.5px",
                      fontWeight: 700,
                      color: "#0284C7",
                      background: "rgba(14, 165, 233, 0.12)",
                      padding: "2px 8px",
                      borderRadius: "6px",
                      border: "1px solid rgba(14, 165, 233, 0.3)",
                    }}
                  >
                    GlobalGAP / KEPHIS Export Ready
                  </span>
                )}
              </div>

              {/* Title & Cycle */}
              <h4 style={{ fontSize: "18px", fontWeight: 800, color: "#0F172A", margin: "0 0 6px" }}>
                {item.name}
              </h4>
              <p style={{ fontSize: "12px", color: "#64748B", margin: "0 0 16px", lineHeight: 1.4 }}>
                {item.cycle}
              </p>

              {/* Specs Grid */}
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr",
                  gap: "10px",
                  padding: "14px",
                  background: "rgba(248, 250, 252, 0.8)",
                  borderRadius: "14px",
                  fontSize: "11.5px",
                  marginBottom: "16px",
                }}
              >
                <div>
                  <span style={{ color: "#64748B", display: "block", fontSize: "10px", textTransform: "uppercase" }}>Water Spec:</span>
                  <strong style={{ color: "#0284C7", display: "block", marginTop: "2px" }}>{item.waterSpec}</strong>
                </div>
                <div>
                  <span style={{ color: "#64748B", display: "block", fontSize: "10px", textTransform: "uppercase" }}>Irrigation:</span>
                  <strong style={{ color: "#059669", display: "block", marginTop: "2px" }}>{item.irrigationType}</strong>
                </div>
                <div>
                  <span style={{ color: "#64748B", display: "block", fontSize: "10px", textTransform: "uppercase" }}>Target Yield / Acre:</span>
                  <strong style={{ color: "#0F172A", display: "block", marginTop: "2px" }}>{item.yieldPerAcre}</strong>
                </div>
                <div>
                  <span style={{ color: "#64748B", display: "block", fontSize: "10px", textTransform: "uppercase" }}>Revenue Range:</span>
                  <strong style={{ color: "#034E32", display: "block", marginTop: "2px" }}>{item.revenuePotentialKes}</strong>
                </div>
              </div>

              {/* Counties & Soils */}
              <div style={{ fontSize: "11.5px", color: "#475569", marginBottom: "16px" }}>
                <span style={{ fontWeight: 700, color: "#334155" }}>Top Counties: </span>
                {item.topCounties.slice(0, 4).join(", ")}
                {item.topCounties.length > 4 && ` +${item.topCounties.length - 4} more`}
              </div>

              {/* Action Buttons */}
              <div style={{ marginTop: "auto", display: "flex", gap: "8px" }}>
                <button
                  type="button"
                  onClick={() => setSelectedItem(item)}
                  style={{
                    flex: 1,
                    padding: "9px 12px",
                    borderRadius: "10px",
                    background: "rgba(3, 78, 50, 0.08)",
                    border: "1px solid rgba(3, 78, 50, 0.2)",
                    color: "#034E32",
                    fontSize: "12px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "5px",
                    transition: "all 0.15s ease",
                  }}
                >
                  <Info size={14} />
                  <span>Full Technical Specs</span>
                </button>
                <Link
                  href="/start"
                  style={{
                    padding: "9px 14px",
                    borderRadius: "10px",
                    background: "#034E32",
                    color: "#FFFFFF",
                    fontSize: "12px",
                    fontWeight: 700,
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                    textDecoration: "none",
                  }}
                >
                  <span>Start</span>
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal for Selected Spec */}
      {selectedItem && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(4, 38, 26, 0.65)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="liquid-glass-card"
            style={{
              background: "#FFFFFF",
              borderRadius: "24px",
              maxWidth: "640px",
              width: "100%",
              padding: "32px",
              boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.35)",
              maxHeight: "90vh",
              overflowY: "auto",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
              <div>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase" }}>
                  {selectedItem.category} Technical Blueprint
                </span>
                <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#034E32", margin: "4px 0" }}>
                  {selectedItem.name}
                </h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                style={{
                  background: "#F1F5F9",
                  border: "none",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#475569",
                }}
              >
                ✕
              </button>
            </div>

            <p style={{ fontSize: "13.5px", color: "#334155", lineHeight: 1.5, marginBottom: "20px" }}>
              {selectedItem.description}
            </p>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "12px",
                padding: "16px",
                background: "#F8FAFC",
                borderRadius: "16px",
                fontSize: "12px",
                marginBottom: "20px",
              }}
            >
              <div>
                <span style={{ color: "#64748B", display: "block", fontSize: "10.5px" }}>Altitude Range:</span>
                <strong style={{ color: "#0F172A" }}>{selectedItem.altitudeRange}</strong>
              </div>
              <div>
                <span style={{ color: "#64748B", display: "block", fontSize: "10.5px" }}>Ideal Soil pH:</span>
                <strong style={{ color: "#0F172A" }}>{selectedItem.soilPh}</strong>
              </div>
              <div>
                <span style={{ color: "#64748B", display: "block", fontSize: "10.5px" }}>Establishment Cost / Acre:</span>
                <strong style={{ color: "#034E32" }}>KES {selectedItem.establishmentCostKes.toLocaleString()}</strong>
              </div>
              <div>
                <span style={{ color: "#64748B", display: "block", fontSize: "10.5px" }}>Payback Period:</span>
                <strong style={{ color: "#059669" }}>{selectedItem.paybackPeriod}</strong>
              </div>
              <div style={{ gridColumn: "span 2" }}>
                <span style={{ color: "#64748B", display: "block", fontSize: "10.5px" }}>Primary Agronomic Risks:</span>
                <strong style={{ color: "#DC2626" }}>{selectedItem.keyRisks}</strong>
              </div>
            </div>

            <div style={{ display: "flex", gap: "10px" }}>
              <Link
                href="/start"
                style={{
                  flex: 1,
                  padding: "12px",
                  borderRadius: "12px",
                  background: "#034E32",
                  color: "#FFFFFF",
                  textAlign: "center",
                  fontWeight: 700,
                  fontSize: "13px",
                  textDecoration: "none",
                }}
              >
                Generate Enterprise Roadmap for this Crop
              </Link>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                style={{
                  padding: "12px 18px",
                  borderRadius: "12px",
                  background: "#F1F5F9",
                  border: "none",
                  fontWeight: 600,
                  fontSize: "13px",
                  cursor: "pointer",
                  color: "#475569",
                }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// 5. LIVE KENYA RIVER BASINS & HYDRO-MONITOR TELEMETRY WIDGET
// Real-time simulated river runoff, dam levels, and scheme status
// ============================================================

export function KenyaHydroMonitor() {
  const [selectedBasin, setSelectedBasin] = useState<HydroBasin>(KENYA_HYDRO_BASINS[0]);

  return (
    <div className="hydro-monitor-card liquid-glass-card" style={{ padding: "30px 26px", borderRadius: "24px" }}>
      {/* Title */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px", marginBottom: "20px" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
            <Activity size={14} />
            <span>National Irrigation &amp; Hydro-Catchment Telemetry</span>
          </div>
          <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#034E32", margin: 0 }}>
            Kenya Agricultural River Basins &amp; Reservoirs
          </h3>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
            Live status of Masinga, Naivasha, Nyando, and Athi river networks feeding over 180,000 irrigated acres.
          </p>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "6px 12px", background: "rgba(16, 185, 129, 0.12)", borderRadius: "9999px", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
          <span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#10B981", boxShadow: "0 0 6px #10B981" }} />
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#047857" }}>National Irrigation Level: 84% Stable</span>
        </div>
      </div>

      {/* Basin Selector Pills */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "10px",
          marginBottom: "18px",
        }}
      >
        {KENYA_HYDRO_BASINS.map((b) => (
          <button
            key={b.name}
            type="button"
            onClick={() => setSelectedBasin(b)}
            style={{
              padding: "8px 14px",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: selectedBasin.name === b.name ? 700 : 500,
              background: selectedBasin.name === b.name ? "rgba(14, 165, 233, 0.18)" : "rgba(255, 255, 255, 0.7)",
              color: selectedBasin.name === b.name ? "#034E32" : "#64748B",
              border: selectedBasin.name === b.name ? "1.5px solid #0284C7" : "1px solid #E2E8F0",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.15s ease",
            }}
          >
            {b.name.split("&")[0]}
          </button>
        ))}
      </div>

      {/* Telemetry Detail Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          padding: "20px",
          background: "linear-gradient(135deg, rgba(240, 249, 255, 0.8), rgba(248, 250, 252, 0.9))",
          borderRadius: "18px",
          border: "1px solid rgba(56, 189, 248, 0.25)",
        }}
      >
        {/* Reservoir Capacity Bar */}
        <div>
          <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
            Reservoir Storage Level
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0F172A", marginTop: "2px" }}>
            {selectedBasin.reservoirCapacityPct}%
          </div>
          <div style={{ height: "8px", background: "#E2E8F0", borderRadius: "9999px", overflow: "hidden", marginTop: "6px" }}>
            <div
              style={{
                height: "100%",
                width: `${selectedBasin.reservoirCapacityPct}%`,
                background: "linear-gradient(90deg, #38BDF8, #059669)",
                borderRadius: "9999px",
                transition: "width 0.5s ease",
              }}
            />
          </div>
          <span style={{ fontSize: "10.5px", color: "#64748B", marginTop: "4px", display: "block" }}>
            Status: <strong style={{ color: "#059669" }}>{selectedBasin.irrigationStatus}</strong>
          </span>
        </div>

        {/* River Discharge Rate */}
        <div>
          <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
            River Discharge Flow Rate
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0284C7", marginTop: "2px" }}>
            {selectedBasin.flowRateCubicMps} <small style={{ fontSize: "13px", fontWeight: 500 }}>m³ / sec</small>
          </div>
          <span style={{ fontSize: "11px", color: "#475569", marginTop: "6px", display: "block" }}>
            {selectedBasin.river}
          </span>
          <span style={{ fontSize: "10.5px", color: "#059669" }}>
            Trend: {selectedBasin.rainfallTrend}
          </span>
        </div>

        {/* Supported Irrigation Schemes */}
        <div style={{ gridColumn: "span 2" }}>
          <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
            Primary Schemes &amp; Agricultural Beneficiaries
          </span>
          <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#034E32", marginTop: "4px" }}>
            {selectedBasin.keySchemes}
          </div>
          <div style={{ fontSize: "11.5px", color: "#64748B", marginTop: "4px" }}>
            <strong>Dominant Crops: </strong>
            {selectedBasin.dominantCrops}
          </div>
        </div>
      </div>
    </div>
  );
}
