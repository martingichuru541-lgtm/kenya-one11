import React, { useState } from "react";
import { Link } from "wouter";
import {
  Calendar,
  Clock,
  MapPin,
  Sprout,
  Droplets,
  DollarSign,
  TrendingUp,
  Download,
  AlertCircle,
  CheckCircle2,
  Layers,
  Sparkles,
  Tractor,
  Milk,
  Calculator,
  ShieldCheck,
  RefreshCw,
  Info,
  ChevronRight,
  ChevronDown,
} from "lucide-react";

// ============================================================
// 1. INTERACTIVE CROP CALENDAR GENERATOR
// ============================================================

export interface CropCalendarStage {
  phase: string;
  daysRange: string;
  title: string;
  actionItems: string[];
  inputsNeeded: string[];
  waterRequirement: string;
  riskAlert: string;
}

export interface CropProfile {
  id: string;
  name: string;
  commonVarieties: string[];
  ecologicalZones: string[];
  typicalMaturityDays: number;
  stages: CropCalendarStage[];
  source: string;
}

export const KENYA_CROP_PROFILES: CropProfile[] = [
  {
    id: "maize",
    name: "Maize (Highland / Medium Altitude)",
    commonVarieties: ["H614D (Highlands)", "H6213", "DK8031", "DH04 (Drylands)"],
    ecologicalZones: ["Trans Nzoia", "Uasin Gishu", "Nakuru", "Bungoma", "Kakamega", "Nandi", "Machakos"],
    typicalMaturityDays: 150,
    source: "KALRO Katumani & Kitale Maize Research Centre",
    stages: [
      {
        phase: "Stage 1: Land Prep & Basal Dressing",
        daysRange: "Day -21 to 0",
        title: "Soil Testing, Plowing & Basal Fertilizer",
        actionItems: [
          "Deep rip or chisel plow to break hardpan layer at 30cm depth",
          "Conduct soil pH test (ideal 5.8 - 6.5); apply agricultural lime if pH < 5.5",
          "Broadcast well-composted manure (2 - 3 tonnes/acre) during second harrowing",
        ],
        inputsNeeded: ["DAP / NPK 23:23:0 (50kg/acre)", "Agricultural Lime (if required)", "Certified Seed (10kg/acre)"],
        waterRequirement: "Pre-season soil moisture soaking (40mm rain equivalent)",
        riskAlert: "Avoid planting in waterlogged or unharrowed heavy clay soils without drainage.",
      },
      {
        phase: "Stage 2: Planting & Emergence",
        daysRange: "Day 1 to 20",
        title: "Precision Sowing & Early Emergence",
        actionItems: [
          "Plant at 75cm row spacing and 25cm between plants (approx 22,000 plants/acre)",
          "Place seed 5cm deep with fertilizer placed 5cm away to prevent seed scorch",
          "Monitor germination at Day 7; scout for cutworms and wireworms",
        ],
        inputsNeeded: ["Pre-emergence herbicide or timely manual hoe weeding"],
        waterRequirement: "25 - 30mm/week (critical germination window)",
        riskAlert: "Scout for Fall Armyworm (FAW) egg masses beneath leaf whorls starting Day 10.",
      },
      {
        phase: "Stage 3: Vegetative Growth & Top Dressing",
        daysRange: "Day 21 to 55",
        title: "Knee-High Stage & Nitrogen Boost",
        actionItems: [
          "Apply first CAN / Urea top dressing when crop is knee-high (V6 to V8 stage)",
          "Second weeding / earthing up to support root stability and suppress weeds",
          "Inspect leaf funnels weekly for Fall Armyworm damage using pheromone traps",
        ],
        inputsNeeded: ["CAN (50kg/acre)", "Approved bio-pesticide or registered FAW spray"],
        waterRequirement: "40 - 50mm/week (rapid stem elongation)",
        riskAlert: "High Nitrogen loss if top-dressed on dry soil; apply immediately after rainfall or irrigation.",
      },
      {
        phase: "Stage 4: Tasseling & Silking",
        daysRange: "Day 56 to 90",
        title: "Flowering & Pollination (Most Sensitive Phase)",
        actionItems: [
          "Ensure zero water stress during tassel emergence and silk emergence",
          "Second light top-dressing if high-yielding hybrid (H6213 / DK8031)",
          "Monitor for Northern Corn Leaf Blight and Gray Leaf Spot in humid highlands",
        ],
        inputsNeeded: ["Trace micronutrient foliar spray (Zinc & Boron)", "Approved fungicide if blight present"],
        waterRequirement: "60 - 70mm/week (peak water demand of crop cycle)",
        riskAlert: "Drought stress at silking reduces kernel set by up to 50%. Keep drip/supplementary irrigation active.",
      },
      {
        phase: "Stage 5: Grain Filling & Maturity",
        daysRange: "Day 91 to 140",
        title: "Dough Stage to Black Layer Formation",
        actionItems: [
          "Monitor kernel denting and black layer formation at kernel base indicating physiological maturity",
          "Prepare clean storage bags, tarpaulins, and moisture meter",
          "Ensure maize cobs drop naturally to prevent rain water pooling in husks",
        ],
        inputsNeeded: ["Hermetic storage bags (PICS bags)", "Approved dust protectant (Actellic Super)"],
        waterRequirement: "Tapering to 15mm/week; allow field dry-down",
        riskAlert: "Harvest promptly when moisture reaches 18-20% to avoid field aflatoxin contamination.",
      },
      {
        phase: "Stage 6: Harvesting & Hermetic Storage",
        daysRange: "Day 141 to 160",
        title: "Shelling, Solar Drying & Safe Storage",
        actionItems: [
          "Sun-dry on tarpaulins until grain moisture reaches 12.5% - 13.5%",
          "Winnow thoroughly to remove broken kernels, dust, and chaff",
          "Store in multi-layer hermetic bags without chemical fumigation for up to 2 years",
        ],
        inputsNeeded: ["Moisture meter testing", "Food-grade hermetic bags"],
        waterRequirement: "0mm (Dry environment required)",
        riskAlert: "Never store maize directly on concrete floors; place on wooden pallets 15cm above ground.",
      },
    ],
  },
  {
    id: "beans",
    name: "Common Beans (Nyayo, Mwitemania, Rosecoco)",
    commonVarieties: ["GLP 2 (Nyayo)", "GLP 1004", "KAT B1 (Drought tolerant)", "KAT B9"],
    ecologicalZones: ["Machakos", "Makueni", "Embu", "Kirinyaga", "Kakamega", "Kisii", "Baringo"],
    typicalMaturityDays: 85,
    source: "KALRO Dryland Agricultural Research Institute",
    stages: [
      {
        phase: "Stage 1: Field Prep & Seed Inoculation",
        daysRange: "Day -14 to 0",
        title: "Fine Tilth & Rhizobium Seed Coating",
        actionItems: [
          "Prepare fine tilth free of weed rhizomes",
          "Inoculate certified seed with Biofix Rhizobium inoculant in shade to maximize nitrogen fixation",
        ],
        inputsNeeded: ["Certified Bean Seed (20-25kg/acre)", "Biofix Inoculant", "Sympal or DAP (25kg/acre)"],
        waterRequirement: "30mm pre-plant soil moisture",
        riskAlert: "Do not expose inoculated seed to direct hot sunlight.",
      },
      {
        phase: "Stage 2: Sowing & Vegetative",
        daysRange: "Day 1 to 30",
        title: "Planting & Shallow Weeding",
        actionItems: [
          "Sow at 45cm between rows and 10cm within rows (1 seed per hill at 3cm depth)",
          "Shallow weed at 2 weeks to avoid damaging shallow bean roots",
        ],
        inputsNeeded: ["Foliar booster with organic amino acids at 3-leaf stage"],
        waterRequirement: "25mm/week",
        riskAlert: "Bean fly (Ophiomyia) attack at seedling stage can cause total seedling wilt.",
      },
      {
        phase: "Stage 3: Flowering & Podding",
        daysRange: "Day 31 to 65",
        title: "Peak Bloom & Pod Development",
        actionItems: [
          "Do not weed during flowering to prevent blossom drop",
          "Scout for aphids and pod borers on young pods",
        ],
        inputsNeeded: ["Approved bio-insecticide for thrips and aphids"],
        waterRequirement: "35mm/week (critical pod-fill window)",
        riskAlert: "Anthracnose and angular leaf spot during heavy rains; spray copper-based fungicide if humid.",
      },
      {
        phase: "Stage 4: Maturity & Harvest",
        daysRange: "Day 66 to 85",
        title: "Pod Drying & Winnowing",
        actionItems: [
          "Harvest in early morning when pods are brittle to prevent shattering losses",
          "Dry on clean canvas to 12% moisture",
          "Pack in airtight hermetic bags",
        ],
        inputsNeeded: ["Hermetic bags", "Storage pallets"],
        waterRequirement: "0mm dry period",
        riskAlert: "Bean bruchid weevils multiply rapidly if stored above 13% moisture.",
      },
    ],
  },
  {
    id: "avocado-hass",
    name: "Export Hass Avocado Orchard",
    commonVarieties: ["Hass grafted on Fuerte / Duke 7 rootstock"],
    ecologicalZones: ["Murang'a", "Kiambu", "Nyeri", "Kisii", "Bomet", "Nakuru", "Embu", "Trans Nzoia"],
    typicalMaturityDays: 1095, // 3 years to first commercial crop
    source: "AFA Horticultural Crops Directorate & KEPHIS",
    stages: [
      {
        phase: "Stage 1: Site Survey & Orchard Layout",
        daysRange: "Month 1 to 2",
        title: "Soil Profiling & Hole Excavation",
        actionItems: [
          "Dig 2ft x 2ft x 2ft planting holes spaced 5m x 5m (approx 150 trees/acre)",
          "Mix topsoil with 20kg well-decomposed cattle/poultry manure and 250g rock phosphate per hole",
          "Install micro-sprinkler or dual-button drip lines to each hole",
        ],
        inputsNeeded: ["KEPHIS certified Hass seedlings", "Manure", "Rock phosphate", "Drip lateral 16mm"],
        waterRequirement: "40 Liters per tree per week",
        riskAlert: "Never plant avocado in poorly drained waterlogged soil; avocado roots die within 48 hours of saturation.",
      },
      {
        phase: "Stage 2: Graft Establishment & Formative Pruning",
        daysRange: "Month 3 to 12",
        title: "Canopy Architecture & Weed Free Basin",
        actionItems: [
          "Maintain 1-meter weed-free mulch basin around trunk (keep mulch 10cm away from collar)",
          "Formative tip-pruning at 1m height to encourage 3-4 strong scaffold branches",
          "Paint trunk with white diluted water-based paint to prevent sunburn and borer entry",
        ],
        inputsNeeded: ["Grass mulch", "Organic copper trunk wash", "Balanced NPK fertigation"],
        waterRequirement: "30 - 50 L/tree/week during dry months",
        riskAlert: "Inspect graft union for rootstock sucker regrowth and prune immediately.",
      },
      {
        phase: "Stage 3: Flowering, Fruit Set & Biosecurity",
        daysRange: "Month 24 to 36+",
        title: "GlobalGAP Orchard Sanitation & Fruit Fly Trapping",
        actionItems: [
          "Install Methyl Eugenol fruit fly pheromone traps (4 traps per acre) as mandated by KEPHIS",
          "Introduce 2 honeybee hives per acre for pollination during peak flowering (July-August)",
          "Apply calcium and boron foliar sprays during fruit set to prevent blossom end drop",
        ],
        inputsNeeded: ["Pheromone traps", "Beehives", "Boron/Calcium foliar feed"],
        waterRequirement: "60 - 80 L/tree/week during fruit swelling",
        riskAlert: "False Codling Moth (FCM) interception in EU export shipments triggers severe export quarantine.",
      },
      {
        phase: "Stage 4: Maturity Testing & Packhouse Harvest",
        daysRange: "Month 36+ (Annual Feb-July Harvest)",
        title: "Dry Matter Testing (≥21%) & Sanitized Clipping",
        actionItems: [
          "Verify minimum 21% dry matter content before AFA export window opening",
          "Harvest using sanitized pole clippers with 5mm stem attached (never pull fruit)",
          "Transfer fruit to ventilated plastic crates in shade; deliver to refrigerated packhouse within 4 hours",
        ],
        inputsNeeded: ["Sanitized clippers", "Ventilated harvest crates", "Refractometer/Oven dry-matter testing"],
        waterRequirement: "Standard maintenance",
        riskAlert: "Harvesting premature fruit (<21% dry matter) causes shriveling and export rejection.",
      },
    ],
  },
];

export function InteractiveCropCalendar() {
  const [selectedCropId, setSelectedCropId] = useState<string>("maize");
  const [selectedCounty, setSelectedCounty] = useState<string>("Trans Nzoia");
  const [plantingMonth, setPlantingMonth] = useState<string>("March (Long Rains)");
  const [irrigationAvailable, setIrrigationAvailable] = useState<boolean>(true);
  const [activeStageIndex, setActiveStageIndex] = useState<number>(0);

  const crop = KENYA_CROP_PROFILES.find((c) => c.id === selectedCropId) || KENYA_CROP_PROFILES[0];
  const activeStage = crop.stages[activeStageIndex] || crop.stages[0];

  return (
    <div className="crop-calendar-card liquid-glass-card" style={{ padding: "30px 26px", borderRadius: "24px" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "22px" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
            <Calendar size={14} />
            <span>Interactive Kenyan Farm Planning Engine</span>
          </div>
          <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#034E32", margin: 0 }}>
            Precision Agronomic Crop Calendar
          </h3>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
            Step-by-step planting, inputs, water specs, and biosecurity protocols calibrated for Kenyan agro-ecological zones.
          </p>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span style={{ fontSize: "11px", color: "#64748B", fontWeight: 600 }}>Source:</span>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#034E32", background: "rgba(3, 78, 50, 0.08)", padding: "4px 10px", borderRadius: "8px" }}>
            {crop.source}
          </span>
        </div>
      </div>

      {/* Selectors Bar */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
          padding: "18px",
          background: "rgba(255, 255, 255, 0.75)",
          borderRadius: "16px",
          border: "1px solid rgba(56, 189, 248, 0.25)",
          marginBottom: "24px",
        }}
      >
        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "5px" }}>
            Select Crop
          </label>
          <select
            value={selectedCropId}
            onChange={(e) => {
              setSelectedCropId(e.target.value);
              setActiveStageIndex(0);
            }}
            style={{
              width: "100%",
              padding: "9px 12px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              fontSize: "13px",
              fontWeight: 600,
              background: "#FFF",
              cursor: "pointer",
            }}
          >
            {KENYA_CROP_PROFILES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "5px" }}>
            County / Zone
          </label>
          <select
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 12px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              fontSize: "13px",
              fontWeight: 600,
              background: "#FFF",
              cursor: "pointer",
            }}
          >
            {crop.ecologicalZones.map((z) => (
              <option key={z} value={z}>
                {z} County
              </option>
            ))}
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "5px" }}>
            Season Window
          </label>
          <select
            value={plantingMonth}
            onChange={(e) => setPlantingMonth(e.target.value)}
            style={{
              width: "100%",
              padding: "9px 12px",
              borderRadius: "10px",
              border: "1px solid #CBD5E1",
              fontSize: "13px",
              fontWeight: 600,
              background: "#FFF",
              cursor: "pointer",
            }}
          >
            <option>March (Long Rains Season)</option>
            <option>October (Short Rains Season)</option>
            <option>Off-Season (Full Drip Irrigation)</option>
          </select>
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "5px" }}>
            Irrigation Access
          </label>
          <div style={{ display: "flex", gap: "6px" }}>
            <button
              type="button"
              onClick={() => setIrrigationAvailable(true)}
              style={{
                flex: 1,
                padding: "8px",
                fontSize: "12px",
                fontWeight: 600,
                borderRadius: "8px",
                border: irrigationAvailable ? "1.5px solid #0284C7" : "1px solid #CBD5E1",
                background: irrigationAvailable ? "rgba(14, 165, 233, 0.15)" : "#FFF",
                color: irrigationAvailable ? "#0284C7" : "#64748B",
                cursor: "pointer",
              }}
            >
              Drip / Solar
            </button>
            <button
              type="button"
              onClick={() => setIrrigationAvailable(false)}
              style={{
                flex: 1,
                padding: "8px",
                fontSize: "12px",
                fontWeight: 600,
                borderRadius: "8px",
                border: !irrigationAvailable ? "1.5px solid #059669" : "1px solid #CBD5E1",
                background: !irrigationAvailable ? "rgba(5, 150, 105, 0.15)" : "#FFF",
                color: !irrigationAvailable ? "#059669" : "#64748B",
                cursor: "pointer",
              }}
            >
              Rainfed Only
            </button>
          </div>
        </div>
      </div>

      {/* Stage Timeline Navigation */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          overflowX: "auto",
          paddingBottom: "12px",
          marginBottom: "20px",
        }}
      >
        {crop.stages.map((stg, i) => (
          <button
            key={stg.phase}
            type="button"
            onClick={() => setActiveStageIndex(i)}
            style={{
              padding: "10px 16px",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: activeStageIndex === i ? 700 : 500,
              background: activeStageIndex === i ? "#034E32" : "rgba(255, 255, 255, 0.8)",
              color: activeStageIndex === i ? "#FFFFFF" : "#334155",
              border: activeStageIndex === i ? "1.5px solid #034E32" : "1px solid #E2E8F0",
              cursor: "pointer",
              whiteSpace: "nowrap",
              transition: "all 0.15s ease",
            }}
          >
            <span>{stg.phase.split(":")[0]}</span>
            <small style={{ display: "block", fontSize: "10px", opacity: 0.85 }}>{stg.daysRange}</small>
          </button>
        ))}
      </div>

      {/* Active Stage Details Card */}
      <div
        style={{
          background: "linear-gradient(135deg, rgba(248, 250, 252, 0.95), rgba(240, 249, 255, 0.85))",
          borderRadius: "20px",
          border: "1.5px solid rgba(56, 189, 248, 0.35)",
          padding: "24px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
          <div>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase" }}>
              {activeStage.daysRange} · {selectedCounty} County Focus
            </span>
            <h4 style={{ fontSize: "20px", fontWeight: 800, color: "#0F172A", margin: "4px 0 0" }}>
              {activeStage.title}
            </h4>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", background: "rgba(14, 165, 233, 0.12)", padding: "6px 12px", borderRadius: "9999px" }}>
            <Droplets size={14} color="#0284C7" />
            <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#0284C7" }}>
              {activeStage.waterRequirement}
            </span>
          </div>
        </div>

        {/* Action Items */}
        <div style={{ marginBottom: "20px" }}>
          <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#034E32", textTransform: "uppercase", display: "block", marginBottom: "10px" }}>
            Required Agronomic Field Actions:
          </span>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {activeStage.actionItems.map((item, idx) => (
              <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "13px", color: "#334155" }}>
                <CheckCircle2 size={16} color="#059669" style={{ flexShrink: 0, marginTop: "2px" }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Inputs & Risk Box */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: "14px",
            borderTop: "1px solid rgba(226, 232, 240, 0.8)",
            paddingTop: "16px",
          }}
        >
          {/* Inputs Needed */}
          <div style={{ background: "#FFFFFF", padding: "14px", borderRadius: "12px", border: "1px solid #E2E8F0" }}>
            <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
              Certified Inputs &amp; Amendments:
            </span>
            <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12px", color: "#1E293B" }}>
              {activeStage.inputsNeeded.map((inp, idx) => (
                <li key={idx} style={{ marginBottom: "4px" }}>{inp}</li>
              ))}
            </ul>
          </div>

          {/* Biosecurity & Risk Alert */}
          <div style={{ background: "rgba(254, 242, 242, 0.8)", padding: "14px", borderRadius: "12px", border: "1px solid rgba(239, 68, 68, 0.25)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#DC2626", fontSize: "11px", fontWeight: 700, textTransform: "uppercase", marginBottom: "6px" }}>
              <AlertCircle size={14} />
              <span>Agronomic Warning &amp; Biosecurity:</span>
            </div>
            <p style={{ margin: 0, fontSize: "12px", color: "#991B1B", lineHeight: 1.45 }}>
              {activeStage.riskAlert}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 2. INTERACTIVE FARM BUDGET & ROI CALCULATOR
// ============================================================

export function InteractiveFarmBudgetCalculator() {
  const [enterprise, setEnterprise] = useState<"maize" | "avocado" | "french-beans" | "dairy">("maize");
  const [acres, setAcres] = useState<number>(2);
  const [customCostSeed, setCustomCostSeed] = useState<number>(6500);
  const [customCostFertilizer, setCustomCostFertilizer] = useState<number>(18000);
  const [customCostLabor, setCustomCostLabor] = useState<number>(14000);
  const [customCostIrrigation, setCustomCostIrrigation] = useState<number>(5000);
  const [customCostCropProtect, setCustomCostCropProtect] = useState<number>(4500);
  const [expectedYieldBagsOrKg, setExpectedYieldBagsOrKg] = useState<number>(30); // 30 bags/acre
  const [unitSalePriceKes, setUnitSalePriceKes] = useState<number>(3800); // KES 3,800/bag

  // Dynamic presets
  const applyPreset = (ent: "maize" | "avocado" | "french-beans" | "dairy") => {
    setEnterprise(ent);
    if (ent === "maize") {
      setCustomCostSeed(6500);
      setCustomCostFertilizer(18000);
      setCustomCostLabor(14000);
      setCustomCostIrrigation(4000);
      setCustomCostCropProtect(4500);
      setExpectedYieldBagsOrKg(28);
      setUnitSalePriceKes(3800);
    } else if (ent === "french-beans") {
      setCustomCostSeed(18000);
      setCustomCostFertilizer(32000);
      setCustomCostLabor(28000);
      setCustomCostIrrigation(18000);
      setCustomCostCropProtect(14000);
      setExpectedYieldBagsOrKg(4200); // 4200 kg/acre
      setUnitSalePriceKes(90); // KES 90/kg export
    } else if (ent === "avocado") {
      setCustomCostSeed(45000); // 150 grafted Hass seedlings
      setCustomCostFertilizer(22000);
      setCustomCostLabor(24000);
      setCustomCostIrrigation(20000);
      setCustomCostCropProtect(8000);
      setExpectedYieldBagsOrKg(12000); // pieces at year 5
      setUnitSalePriceKes(12); // KES 12 per piece farmgate
    } else if (ent === "dairy") {
      setCustomCostSeed(25000); // AI Straws & Mineral Licks
      setCustomCostFertilizer(40000); // Silage & Dairy Meal
      setCustomCostLabor(30000);
      setCustomCostIrrigation(8000);
      setCustomCostCropProtect(12000); // Vet & Vaccinations
      setExpectedYieldBagsOrKg(6500); // Liters milk
      setUnitSalePriceKes(52); // KES 52/L
    }
  };

  const totalCostPerAcre = customCostSeed + customCostFertilizer + customCostLabor + customCostIrrigation + customCostCropProtect;
  const grandTotalCost = totalCostPerAcre * acres;
  const totalRevenue = expectedYieldBagsOrKg * unitSalePriceKes * acres;
  const netProfit = totalRevenue - grandTotalCost;
  const roiPercent = grandTotalCost > 0 ? Math.round((netProfit / grandTotalCost) * 100) : 0;
  const breakEvenPrice = expectedYieldBagsOrKg > 0 ? Math.round(totalCostPerAcre / expectedYieldBagsOrKg) : 0;

  return (
    <div className="farm-budget-card liquid-glass-card" style={{ padding: "30px 26px", borderRadius: "24px" }}>
      {/* Title */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "22px" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
            <Calculator size={14} />
            <span>Interactive Financial Model &amp; Break-Even Sizer</span>
          </div>
          <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#034E32", margin: 0 }}>
            Kenyan Agribusiness Farm Budget Calculator
          </h3>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
            Itemize land prep, seeds, fertilizers, irrigation, and labor to forecast net margin and break-even sales prices.
          </p>
        </div>

        {/* Enterprise Selector Buttons */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {[
            { id: "maize", label: "Maize" },
            { id: "french-beans", label: "French Beans" },
            { id: "avocado", label: "Hass Avocado" },
            { id: "dairy", label: "Dairy Cows" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => applyPreset(item.id as any)}
              style={{
                padding: "8px 14px",
                borderRadius: "10px",
                fontSize: "12px",
                fontWeight: enterprise === item.id ? 700 : 500,
                background: enterprise === item.id ? "#034E32" : "#FFFFFF",
                color: enterprise === item.id ? "#FFFFFF" : "#334155",
                border: enterprise === item.id ? "1.5px solid #034E32" : "1px solid #CBD5E1",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Inputs Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "14px",
          padding: "18px",
          background: "rgba(255, 255, 255, 0.75)",
          borderRadius: "16px",
          border: "1px solid rgba(56, 189, 248, 0.25)",
          marginBottom: "24px",
        }}
      >
        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "4px" }}>
            Farm Size / Scale: {acres} {enterprise === "dairy" ? "Cows" : "Acres"}
          </label>
          <input
            type="range"
            min={1}
            max={20}
            value={acres}
            onChange={(e) => setAcres(parseInt(e.target.value, 10))}
            style={{ width: "100%", accentColor: "#0284C7" }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "4px" }}>
            Seeds / Breeding (KES / acre)
          </label>
          <input
            type="number"
            value={customCostSeed}
            onChange={(e) => setCustomCostSeed(Number(e.target.value))}
            style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "13px", fontWeight: 600 }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "4px" }}>
            Fertilizer / Feed (KES / acre)
          </label>
          <input
            type="number"
            value={customCostFertilizer}
            onChange={(e) => setCustomCostFertilizer(Number(e.target.value))}
            style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "13px", fontWeight: 600 }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "4px" }}>
            Labor &amp; Mechanization (KES)
          </label>
          <input
            type="number"
            value={customCostLabor}
            onChange={(e) => setCustomCostLabor(Number(e.target.value))}
            style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "13px", fontWeight: 600 }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "4px" }}>
            Yield per Acre (Bags / Kg)
          </label>
          <input
            type="number"
            value={expectedYieldBagsOrKg}
            onChange={(e) => setExpectedYieldBagsOrKg(Number(e.target.value))}
            style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "13px", fontWeight: 600 }}
          />
        </div>

        <div>
          <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: "#475569", textTransform: "uppercase", marginBottom: "4px" }}>
            Market Unit Price (KES)
          </label>
          <input
            type="number"
            value={unitSalePriceKes}
            onChange={(e) => setUnitSalePriceKes(Number(e.target.value))}
            style={{ width: "100%", padding: "8px 10px", borderRadius: "8px", border: "1px solid #CBD5E1", fontSize: "13px", fontWeight: 600 }}
          />
        </div>
      </div>

      {/* Calculated Financial Summary Cards */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
        }}
      >
        {/* Total Production Cost */}
        <div style={{ background: "rgba(255, 255, 255, 0.9)", border: "1.5px solid #E2E8F0", padding: "18px", borderRadius: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
            Total Production Outlay
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0F172A", marginTop: "2px" }}>
            KES {grandTotalCost.toLocaleString()}
          </div>
          <span style={{ fontSize: "11px", color: "#64748B", marginTop: "4px", display: "block" }}>
            KES {totalCostPerAcre.toLocaleString()} per acre
          </span>
        </div>

        {/* Projected Revenue */}
        <div style={{ background: "rgba(240, 249, 255, 0.9)", border: "1.5px solid rgba(56, 189, 248, 0.4)", padding: "18px", borderRadius: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase" }}>
            Gross Projected Sales
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0284C7", marginTop: "2px" }}>
            KES {totalRevenue.toLocaleString()}
          </div>
          <span style={{ fontSize: "11px", color: "#64748B", marginTop: "4px", display: "block" }}>
            {(expectedYieldBagsOrKg * acres).toLocaleString()} units harvested
          </span>
        </div>

        {/* Net Profit Margin */}
        <div
          style={{
            background: netProfit >= 0 ? "rgba(236, 253, 245, 0.95)" : "rgba(254, 242, 242, 0.95)",
            border: netProfit >= 0 ? "1.5px solid rgba(16, 185, 129, 0.4)" : "1.5px solid rgba(239, 68, 68, 0.4)",
            padding: "18px",
            borderRadius: "16px",
          }}
        >
          <span style={{ fontSize: "11px", fontWeight: 700, color: netProfit >= 0 ? "#059669" : "#DC2626", textTransform: "uppercase" }}>
            Estimated Net Margin
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: netProfit >= 0 ? "#047857" : "#DC2626", marginTop: "2px" }}>
            KES {netProfit.toLocaleString()}
          </div>
          <span style={{ fontSize: "11px", color: netProfit >= 0 ? "#059669" : "#DC2626", marginTop: "4px", display: "block", fontWeight: 700 }}>
            {roiPercent}% Return on Operating Capital
          </span>
        </div>

        {/* Break-Even Unit Price */}
        <div style={{ background: "rgba(254, 243, 199, 0.8)", border: "1.5px solid rgba(245, 158, 11, 0.4)", padding: "18px", borderRadius: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#D97706", textTransform: "uppercase" }}>
            Break-Even Sales Price
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#B45309", marginTop: "2px" }}>
            KES {breakEvenPrice.toLocaleString()}
          </div>
          <span style={{ fontSize: "11px", color: "#92400E", marginTop: "4px", display: "block" }}>
            Minimum viable off-take unit price
          </span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 3. LIVESTOCK MANAGEMENT PLANNER
// ============================================================

export function LivestockManagementPlanner() {
  const [livestockType, setLivestockType] = useState<"dairy-cow" | "poultry-broiler" | "dairy-goat">("dairy-cow");
  const [herdSize, setHerdSize] = useState<number>(6);

  const configs = {
    "dairy-cow": {
      name: "Pedigree Friesian / Ayrshire Dairy Herd",
      dailyWaterPerHead: 85, // Litres
      dailyFeedKgPerHead: 24, // Kg silage + 2kg dairy meal
      targetDailyYield: "22 - 28 Litres milk / cow / day",
      vaccinationSchedule: [
        "East Coast Fever (ECF) vaccination: At 1-2 months age (One-off lifetime immunity)",
        "Foot & Mouth Disease (FMD): Every 6 months (Mandatory county schedule)",
        "Anthrax & Blackquarter: Annually before rainy season",
        "Routine deworming: Every 3 months (Albendazole / Levamisole)",
      ],
      keyBreedingAdvice: "Artificial Insemination (AI) using certified semen (KAGRC Kabete) 60-90 days post-calving.",
    },
    "poultry-broiler": {
      name: "Commercial Broiler / Improved Kienyeji Flock",
      dailyWaterPerHead: 0.35, // Litres
      dailyFeedKgPerHead: 0.12, // Kg
      targetDailyYield: "1.8kg - 2.2kg live weight at Day 38 - 42",
      vaccinationSchedule: [
        "Day 1: Marek's disease at hatchery",
        "Day 7: Gumboro (IBD) 1st dose in clean drinking water with skimmed milk stabilizer",
        "Day 14: Newcastle Disease (ND) eye drop / drinking water",
        "Day 21: Gumboro 2nd booster dose",
        "Day 28: Newcastle + Infectious Bronchitis booster",
      ],
      keyBreedingAdvice: "Strict all-in all-out biosecurity with 14-day disinfection rest period between batches.",
    },
    "dairy-goat": {
      name: "Toggenburg & Saanen Dairy Goats",
      dailyWaterPerHead: 8, // Litres
      dailyFeedKgPerHead: 3.5, // Kg
      targetDailyYield: "2.5 - 4.5 Litres milk / goat / day (high butterfat)",
      vaccinationSchedule: [
        "PPR (Peste des Petits Ruminants): Annually",
        "CCPP (Contagious Caprine Pleuropneumonia): Every 6 months",
        "Enterotoxaemia (Pulpy Kidney): Annually before flush feeding",
      ],
      keyBreedingAdvice: "Buck rotation every 18 months to prevent inbreeding depression in dairy goat cooperatives.",
    },
  };

  const current = configs[livestockType];
  const totalDailyWater = Math.round(current.dailyWaterPerHead * herdSize);
  const totalDailyFeed = Math.round(current.dailyFeedKgPerHead * herdSize);

  return (
    <div className="livestock-planner-card liquid-glass-card" style={{ padding: "30px 26px", borderRadius: "24px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px", marginBottom: "22px" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "4px" }}>
            <Milk size={14} />
            <span>Livestock Husbandry &amp; Veterinary Schedule</span>
          </div>
          <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#034E32", margin: 0 }}>
            Livestock Herd &amp; Production Planner
          </h3>
          <p style={{ fontSize: "13px", color: "#64748B", margin: "4px 0 0" }}>
            Calculate daily herd feed and water demand, track target outputs, and follow verified veterinary schedules.
          </p>
        </div>

        <div style={{ display: "flex", gap: "6px" }}>
          {[
            { id: "dairy-cow", label: "Dairy Cows" },
            { id: "poultry-broiler", label: "Poultry Flock" },
            { id: "dairy-goat", label: "Dairy Goats" },
          ].map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLivestockType(item.id as any)}
              style={{
                padding: "8px 12px",
                borderRadius: "10px",
                fontSize: "12px",
                fontWeight: livestockType === item.id ? 700 : 500,
                background: livestockType === item.id ? "#034E32" : "#FFFFFF",
                color: livestockType === item.id ? "#FFFFFF" : "#334155",
                border: livestockType === item.id ? "1.5px solid #034E32" : "1px solid #CBD5E1",
                cursor: "pointer",
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Herd Size Slider */}
      <div style={{ padding: "16px", background: "rgba(255, 255, 255, 0.8)", borderRadius: "14px", border: "1px solid #E2E8F0", marginBottom: "20px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#334155" }}>
            Flock / Herd Size: {herdSize} {livestockType === "poultry-broiler" ? "Birds" : "Animals"}
          </span>
          <span style={{ fontSize: "12px", fontWeight: 700, color: "#059669" }}>
            {livestockType === "poultry-broiler" ? `${herdSize} birds` : `${herdSize} heads`}
          </span>
        </div>
        <input
          type="range"
          min={livestockType === "poultry-broiler" ? 50 : 2}
          max={livestockType === "poultry-broiler" ? 2000 : 50}
          step={livestockType === "poultry-broiler" ? 50 : 1}
          value={herdSize}
          onChange={(e) => setHerdSize(parseInt(e.target.value, 10))}
          style={{ width: "100%", accentColor: "#059669" }}
        />
      </div>

      {/* Daily Requirements Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "16px",
          marginBottom: "20px",
        }}
      >
        <div style={{ background: "rgba(240, 249, 255, 0.9)", border: "1.5px solid rgba(56, 189, 248, 0.4)", padding: "18px", borderRadius: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#0284C7", textTransform: "uppercase" }}>
            Total Daily Clean Water Demand
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0F172A", marginTop: "2px" }}>
            {totalDailyWater.toLocaleString()} <small style={{ fontSize: "13px", fontWeight: 500 }}>Litres / day</small>
          </div>
          <span style={{ fontSize: "11px", color: "#64748B", marginTop: "4px", display: "block" }}>
            {current.dailyWaterPerHead}L per head (drinking + washing)
          </span>
        </div>

        <div style={{ background: "rgba(236, 253, 245, 0.9)", border: "1.5px solid rgba(16, 185, 129, 0.4)", padding: "18px", borderRadius: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase" }}>
            Total Daily Feed / Forage Required
          </span>
          <div style={{ fontSize: "24px", fontWeight: 800, color: "#0F172A", marginTop: "2px" }}>
            {totalDailyFeed.toLocaleString()} <small style={{ fontSize: "13px", fontWeight: 500 }}>Kg / day</small>
          </div>
          <span style={{ fontSize: "11px", color: "#64748B", marginTop: "4px", display: "block" }}>
            Balanced dry matter TMR / silage formulation
          </span>
        </div>

        <div style={{ background: "rgba(255, 251, 235, 0.9)", border: "1.5px solid rgba(245, 158, 11, 0.4)", padding: "18px", borderRadius: "16px" }}>
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#D97706", textTransform: "uppercase" }}>
            Target Productivity Benchmark
          </span>
          <div style={{ fontSize: "16px", fontWeight: 800, color: "#92400E", marginTop: "4px" }}>
            {current.targetDailyYield}
          </div>
          <span style={{ fontSize: "11px", color: "#64748B", marginTop: "4px", display: "block" }}>
            Official Kenya Dairy Board / DVS standard
          </span>
        </div>
      </div>

      {/* Veterinary Schedule Checklist */}
      <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "16px", border: "1px solid #E2E8F0" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#034E32", fontSize: "12px", fontWeight: 700, marginBottom: "12px", textTransform: "uppercase" }}>
          <ShieldCheck size={16} />
          <span>Mandatory Vaccination &amp; Disease Prevention Schedule:</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {current.vaccinationSchedule.map((vax, idx) => (
            <div key={idx} style={{ display: "flex", alignItems: "flex-start", gap: "8px", fontSize: "12.5px", color: "#334155" }}>
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#059669", marginTop: "6px", flexShrink: 0 }} />
              <span>{vax}</span>
            </div>
          ))}
        </div>

        <div style={{ borderTop: "1px dashed #E2E8F0", marginTop: "14px", paddingTop: "12px", fontSize: "12px", color: "#64748B" }}>
          <strong style={{ color: "#034E32" }}>Breeding Guidance: </strong>
          {current.keyBreedingAdvice}
        </div>
      </div>
    </div>
  );
}
