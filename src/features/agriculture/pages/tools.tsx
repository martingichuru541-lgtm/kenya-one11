import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  ArrowRight,
  ArrowLeft,
  Sprout,
  Check,
  Sparkles,
  Send,
  Download,
  Calculator,
  BookOpen,
  CheckCircle2,
  FileText,
  TrendingUp,
  Layers,
  Users,
  Wheat,
  ShieldAlert,
  Award,
  Globe,
  Coins,
} from "lucide-react";
import jsPDF from "jspdf";
import { PageHero, ButtonLink, Notice, SectionHeading } from "../components/layout";
import { Field, CountyOptions, SectorOptions } from "./account";
import { authClient } from "../lib/auth";
import { useShamba } from "../queries/gateway";
import { courses } from "../lib/data";
import { CountyMap } from "../components/county-map";
import { generateAgribusinessRoadmapPdf } from "../lib/agriRoadmapPdfGenerator";

// -------------------------------------------------------------
// START BUSINESS WIZARD (ENHANCED WITH AVOCADO, ACRES & PDF)
// -------------------------------------------------------------
export function StartBusiness() {
  const [step, setStep] = useState(1);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [values, setValues] = useState({
    county: "Murang'a",
    budget: 150000,
    sector: "Avocado (Hass & Fuerte)",
    acreage: "1.0 Acre (Commercial Smallholder)",
    land: "Own land",
    experience: "Some practical experience",
    goal: "Build an export business",
  });

  const equipment = values.sector.toLowerCase().includes("avocado")
    ? [
        "Certified grafted Hass seedlings (KEPHIS registered nursery)",
        "Pressurized drip irrigation line & 5,000L water storage tank",
        "Pruning shears, copper fungicide & FCM delta pheromone traps",
        "Digital refractometer / dry matter test kit & harvest picking bags",
      ]
    : values.sector.toLowerCase().includes("dairy")
      ? [
          "Zero-grazing housing, concrete drainage & free-stall cubicles",
          "Forage chopper/ensiler & clean water reticulation system",
          "Stainless-steel milk churns & California Mastitis Test (CMT) kit",
          "Lactating herd ration records & automated heat detection",
        ]
      : values.sector.toLowerCase().includes("coffee")
        ? [
            "Pruning saws, secateurs & knapsack spraying kit",
            "Pulping machine access & fermentation washing channels",
            "Raised drying beds with moisture measurement meter",
            "Cherry delivery collection passbook & cooperative ID",
          ]
        : [
            "Certified high-yield seed stock & basal fertilization",
            "Land preparation, tillage & drip irrigation reticulation",
            "Crop protection protective equipment & calibrated sprayers",
            "Field production logbook & post-harvest storage crates",
          ];

  const breakdown = [
    ["Certified inputs & establishment", 0.35],
    ["Equipment & infrastructure", 0.25],
    ["Working capital & operational labour", 0.25],
    ["Contingency & biosecurity reserve", 0.15],
  ] as const;

  function roadmapText() {
    return `KENYA AGRICULTURE GATEWAY — STRATEGIC AGRIBUSINESS ROADMAP\nEnterprise: ${values.sector}\nCounty: ${values.county}\nScale: ${values.acreage}\nBudget Ceiling: KES ${values.budget.toLocaleString()}\nLand Tenure: ${values.land}\nExperience: ${values.experience}\nBusiness Goal: ${values.goal}\n\n1. PHASE 1 (Days 1–30): Pre-feasibility, soil sampling, boundary confirmation and water retention excavation.\n2. PHASE 2 (Days 31–60): Sourcing certified planting materials / stock from KEPHIS-approved suppliers, basal nutrition and planting.\n3. PHASE 3 (Days 61–150): Canopy husbandry, integrated pest management (IPM), GAP record-keeping and biosecurity maintenance.\n4. PHASE 4 (Days 151+): Harvest maturity index testing, cold chain handling and off-take aggregation.\n\nILLUSTRATIVE BUDGET ALLOCATION:\n${breakdown.map(([n, p]) => `${n}: KES ${Math.round(values.budget * p).toLocaleString()}`).join("\n")}\n\nRecommended Technical Equipment:\n${equipment.map((e) => `• ${e}`).join("\n")}\n\nConsult official extension officers at KALRO, KEPHIS, and your County Department of Agriculture.`;
  }

  return (
    <>
      <PageHero
        eyebrow="YOUR IDEA. YOUR AGRIBUSINESS FUTURE."
        title="Let’s build your precision agribusiness roadmap."
        description="A practical, tailored strategy for your county, capital, acreage, and enterprise ambition."
        image="/images/youth.jpg"
      />
      <section className="section">
        <div className="container wizard-container">
          <div className="wizard-progress">
            {["Your starting point", "Your ambition & scale", "Your comprehensive roadmap"].map(
              (t, i) => (
                <div key={t} className={step >= i + 1 ? "active" : ""}>
                  <span>{step > i + 1 ? <Check size={16} /> : i + 1}</span>
                  {t}
                </div>
              ),
            )}
          </div>
          {step < 3 ? (
            <div className="wizard-panel">
              <span className="eyebrow">STEP {step} OF 3</span>
              <h2>{step === 1 ? "Where are you starting?" : "What scale do you plan to build?"}</h2>
              <p className="muted">
                Every successful farm in Kenya begins with clear baseline numbers. Let’s calibrate
                yours.
              </p>
              <form
                className="form-grid"
                onSubmit={(e) => {
                  e.preventDefault();
                  const f = new FormData(e.currentTarget);
                  if (step === 1) {
                    setValues({
                      ...values,
                      county: String(f.get("county")),
                      budget: Number(f.get("budget")),
                      sector: String(f.get("sector")),
                    });
                  } else {
                    setValues({
                      ...values,
                      acreage: String(f.get("acreage")),
                      land: String(f.get("land")),
                      experience: String(f.get("experience")),
                      goal: String(f.get("goal")),
                    });
                  }
                  setStep(step + 1);
                }}
                key={step}
              >
                {step === 1 ? (
                  <>
                    <Field
                      name="county"
                      label="Which county will you operate in?"
                      defaultValue={values.county}
                    >
                      <CountyOptions />
                    </Field>
                    <Field
                      name="sector"
                      label="Which enterprise interests you?"
                      defaultValue={values.sector}
                    >
                      <SectorOptions />
                    </Field>
                    <div className="full">
                      <Field
                        name="budget"
                        label="Available capital budget (KES)"
                        type="number"
                        min={1000}
                        max={100000000}
                        defaultValue={values.budget}
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <Field
                      name="acreage"
                      label="Land scale (Acreage)"
                      defaultValue={values.acreage}
                    >
                      {[
                        "0.5 Acre (Smallholder Pilot)",
                        "1.0 Acre (Commercial Smallholder)",
                        "2.5 Acres (Progressive Farmer)",
                        "5.0 Acres (Commercial Enterprise)",
                        "10.0 Acres (Commercial Shamba)",
                        "20+ Acres (Commercial Estate)",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </Field>
                    <Field name="land" label="Land tenure situation" defaultValue={values.land}>
                      {[
                        "Own land with title deed",
                        "Access to family land",
                        "Leased land (long-term 3-5+ yrs)",
                        "Short-term lease (1-2 seasons)",
                        "Urban / peri-urban plot",
                        "Looking to acquire land",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </Field>
                    <Field
                      name="experience"
                      label="Your agricultural experience"
                      defaultValue={values.experience}
                    >
                      {[
                        "New to agriculture / beginner",
                        "Some practical experience",
                        "Experienced commercial farmer",
                        "Agribusiness investor / cooperative leader",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </Field>
                    <Field name="goal" label="Primary enterprise goal" defaultValue={values.goal}>
                      {[
                        "Build an export business",
                        "Start a profitable small business",
                        "Create youth & community employment",
                        "Grow and modernize an existing shamba",
                        "Value addition & farm processing",
                        "Learn and pilot before large investment",
                      ].map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </Field>
                  </>
                )}
                <div className="wizard-actions full">
                  {step > 1 && (
                    <button
                      type="button"
                      className="button secondary"
                      onClick={() => setStep(step - 1)}
                    >
                      <ArrowLeft size={16} />
                      Back
                    </button>
                  )}
                  <button className="button">
                    {step === 1 ? "Continue to Scale & Ambition" : "Generate Strategic Roadmap"}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="roadmap-result">
              <div className="roadmap-title">
                <span className="icon-square">
                  <Sprout size={28} />
                </span>
                <div>
                  <p className="eyebrow">STRATEGIC PLANNING ROADMAP</p>
                  <h2>
                    {values.sector} in {values.county}
                  </h2>
                  <p className="muted" style={{ margin: "4px 0 0", fontSize: "11px" }}>
                    Calibrated for <strong>{values.acreage}</strong> with a capital ceiling of{" "}
                    <strong>KES {values.budget.toLocaleString()}</strong>.
                  </p>
                </div>
              </div>

              {/* Notice Banner with Download Highlight */}
              <div
                style={{
                  background: "#f0f7ec",
                  border: "1px solid #c9dec1",
                  borderRadius: "10px",
                  padding: "18px 22px",
                  marginBottom: "26px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "20px",
                  flexWrap: "wrap",
                }}
              >
                <div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      color: "var(--forest)",
                      fontWeight: 700,
                      fontSize: "14px",
                    }}
                  >
                    <Award size={18} color="var(--emerald)" />
                    Official Executive Roadmap Ready (750+ Words AI Strategy)
                  </div>
                  <p style={{ margin: "4px 0 0", fontSize: "11px", color: "var(--sub)" }}>
                    Includes 4-phase calendar, soil testing diagnostics, itemized KES budget
                    execution schedule, GAP compliance & official Kenyan contacts.
                  </p>
                </div>
                <button
                  className="button"
                  style={{
                    background: "var(--forest)",
                    color: "var(--lime)",
                    border: "none",
                    boxShadow: "0 4px 14px rgba(7,61,43,0.25)",
                    fontSize: "11px",
                    padding: "12px 20px",
                  }}
                  disabled={downloadingPdf}
                  onClick={() => {
                    setDownloadingPdf(true);
                    try {
                      generateAgribusinessRoadmapPdf(values);
                    } finally {
                      setDownloadingPdf(false);
                    }
                  }}
                >
                  <Download size={17} />
                  {downloadingPdf ? "Generating PDF…" : "DOWNLOAD THE ROADMAP (PDF)"}
                </button>
              </div>

              <div className="roadmap-grid">
                <div>
                  <h3>Your 4-Phase Operational Execution Path</h3>
                  {[
                    {
                      title: "Phase 1: Pre-Feasibility & Water Setup",
                      time: "DAYS 1–30",
                      text: `Conduct soil pH & nutrient analysis in ${values.county}. Excavate rainwater storage or connect drip lines for ${values.acreage}. Confirm lawful land tenure.`,
                    },
                    {
                      title: "Phase 2: Certified Planting & Establishment",
                      time: "DAYS 31–60",
                      text: `Procure exclusively KEPHIS-certified seedlings/stock. Dig planting pits with composted manure and basal phosphate fertilizer according to agronomic spacing.`,
                    },
                    {
                      title: "Phase 3: Husbandry, IPM & GAP Records",
                      time: "DAYS 61–150",
                      text: "Deploy pheromone traps, maintain biosecurity fencing, and log all fertilizer and pest applications in your farm ledger for export traceability.",
                    },
                    {
                      title: "Phase 4: Harvest Quality & Off-Take Links",
                      time: "DAYS 151+",
                      text: "Verify harvest maturity indices (e.g., 21% dry matter for avocados or milk chilling at 4°C). Consolidate volume through cooperatives or Village Aggregation Centers.",
                    },
                  ].map((s, i) => (
                    <div className="roadmap-step" key={s.title}>
                      <span>{i + 1}</span>
                      <div>
                        <p className="mini-label">{s.time}</p>
                        <h3>{s.title}</h3>
                        <p>{s.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <div className="budget-card">
                    <Calculator size={23} />
                    <h3>Capital Allocation Ceiling</h3>
                    <strong>KES {values.budget.toLocaleString()}</strong>
                    <p>Disciplined breakdown calibrated for {values.acreage}:</p>
                    {breakdown.map(([name, ratio]) => (
                      <div key={name}>
                        <span>{name}</span>
                        <b>KES {Math.round(values.budget * ratio).toLocaleString()}</b>
                      </div>
                    ))}
                  </div>
                  <div className="resource-card">
                    <h3>Essential Equipment for {values.acreage}</h3>
                    {equipment.map((e) => (
                      <p key={e}>
                        <Check size={15} />
                        {e}
                      </p>
                    ))}
                  </div>
                </div>
              </div>

              <div className="notice">
                Official Advisory: Budget percentages are practical financial allocations based on
                your capital. Prior to field implementation, consult your local County Extension
                Officer and register with KALRO / KEPHIS to access certified inputs and subsidized
                fertilizer via the national e-voucher portal.
              </div>

              <div className="roadmap-links">
                <button
                  className="button"
                  onClick={() => generateAgribusinessRoadmapPdf(values)}
                  style={{
                    background: "var(--forest)",
                    color: "var(--lime)",
                    borderColor: "var(--forest)",
                  }}
                >
                  <Download size={16} />
                  Download Complete Institutional PDF Roadmap (5,000+ Words & 15 Diagrams)
                </button>
                <ButtonLink href="/smart-farming" secondary>
                  Open Farm Planners
                </ButtonLink>
                <button className="text-link" onClick={() => setStep(1)}>
                  Edit My Answers
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

// -------------------------------------------------------------
// YOUTH & WOMEN IN AGRICULTURE (FARM AFRICA & USDA MODELS)
// -------------------------------------------------------------
export function Youth() {
  return (
    <>
      <PageHero
        eyebrow="EMPOWERING KENYA'S AGRIBUSINESS FUTURE"
        title="Youth & Women in Agriculture: The New Generation of Shamba Leaders."
        description="Combining climate-smart practices, village aggregation centers, regenerative soil health, and USDA-standard market transparency to build profitable agricultural enterprises."
        image="/images/youth.jpg"
      >
        <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", marginTop: "22px" }}>
          <ButtonLink href="/start">Start My Agribusiness Roadmap</ButtonLink>
          <ButtonLink href="/smart-farming" secondary>
            Explore Interactive Planners
          </ButtonLink>
        </div>
      </PageHero>

      {/* Farm Africa Kenya & USDA Strategic Models */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="GLOBAL BEST PRACTICES • LOCAL IMPACT"
            title="Models Inspired by Farm Africa Kenya & USDA Agribusiness Standards"
            description="Proven operational frameworks driving smallholder productivity, value addition, and inclusive rural economic growth."
          />
          <div className="resource-grid">
            <div className="resource-card">
              <span className="mini-label">FARM AFRICA KENYA MODEL</span>
              <Users size={26} />
              <h3>Village Aggregation Centers (VACs)</h3>
              <p>
                Eliminating middlemen by establishing village collection hubs where smallholders,
                women, and youth pool milk, avocados, and grain to achieve truckload bulk volumes,
                negotiate direct processor prices, and access shared solar cold rooms.
              </p>
              <div
                style={{
                  marginTop: "14px",
                  fontSize: "11px",
                  color: "var(--forest)",
                  fontWeight: 600,
                }}
              >
                Key impact: +28% higher farmgate prices through collective bargaining.
              </div>
            </div>

            <div className="resource-card">
              <span className="mini-label">WOMEN IN AGRIBUSINESS</span>
              <Coins size={26} />
              <h3>Table Banking & Input Revolving Funds</h3>
              <p>
                Self-managed Village Savings and Loan Associations (VSLAs) and chamas that mobilize
                member equity to bulk purchase NCPB subsidized fertilizers, certified seeds, and
                drip equipment without prohibitive commercial bank collateral.
              </p>
              <div
                style={{
                  marginTop: "14px",
                  fontSize: "11px",
                  color: "var(--forest)",
                  fontWeight: 600,
                }}
              >
                Key impact: Over 99% loan repayment rate across Kenyan agricultural chamas.
              </div>
            </div>

            <div className="resource-card">
              <span className="mini-label">USDA BEGINNING FARMER STANDARDS</span>
              <Award size={26} />
              <h3>Good Agricultural Practices (GAP) & Biosecurity</h3>
              <p>
                Standardized on-farm food safety checklists, water quality testing, chemical
                pre-harvest intervals (PHI), and digital traceability that prepare Kenyan youth to
                qualify for premium domestic supermarkets and GlobalGAP export off-take.
              </p>
              <div
                style={{
                  marginTop: "14px",
                  fontSize: "11px",
                  color: "var(--forest)",
                  fontWeight: 600,
                }}
              >
                Key impact: Zero chemical residue rejections on export shipments.
              </div>
            </div>

            <div className="resource-card">
              <span className="mini-label">REGENERATIVE FARMING</span>
              <Sprout size={26} />
              <h3>Bio-Slurry, Composting & Soil Carbon</h3>
              <p>
                Transforming livestock dung into bio-fertilizer slurry and domestic cooking biogas.
                Enriching degraded soils with high organic matter, reducing synthetic input costs by
                up to 40% while enhancing water holding capacity.
              </p>
              <div
                style={{
                  marginTop: "14px",
                  fontSize: "11px",
                  color: "var(--forest)",
                  fontWeight: 600,
                }}
              >
                Key impact: Restores soil fertility naturally in high-intensity farming zones.
              </div>
            </div>

            <div className="resource-card">
              <span className="mini-label">USDA &amp; FARM AFRICA ACCELERATOR</span>
              <TrendingUp size={26} />
              <h3>USDA GAP &amp; AMS Grading Engine</h3>
              <p>
                Direct access to USDA Good Agricultural Practices (GAP/GHP) food safety audits,
                AMS grain quality grading standards (moisture, aflatoxin &lt; 10 ppb), and Farm Africa
                Rabobank Acorn carbon credit monetization.
              </p>
              <div style={{ marginTop: "14px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Link href="/international-standards" className="text-link" style={{ fontWeight: 700, color: "var(--emerald)", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                  <span>Launch Standards Hub</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <div className="resource-card">
              <span className="mini-label">CLIMATE RESILIENCE</span>
              <ShieldAlert size={26} />
              <h3>Index-Based Crop & Livestock Insurance</h3>
              <p>
                Integrating satellite weather triggers through the Kenya Livestock Insurance Program
                (KLIP) and agricultural de-risking instruments so droughts do not wipe out youth
                startup capital.
              </p>
              <div
                style={{
                  marginTop: "14px",
                  fontSize: "11px",
                  color: "var(--forest)",
                  fontWeight: 600,
                }}
              >
                Key impact: Automatic payout triggers when seasonal NDVI vegetation indices drop.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pathways for Young Agribusiness Entrepreneurs */}
      <section className="section soft-section">
        <div className="container">
          <SectionHeading
            eyebrow="YOUR ACTIONABLE ENTRY POINTS"
            title="Six Pathways to Build Your Agricultural Enterprise"
          />
          <div className="resource-grid">
            {[
              {
                title: "Avocado & High-Value Tree Fruit",
                text: "Establish a 1-acre Hass avocado orchard. Low labour requirements, high export demand, and intercropping cash-flow with beans or vegetables during formative years.",
                href: "/start",
              },
              {
                title: "Intensive Dairy & Fodder Production",
                text: "Master zero-grazing, silage making, and pedigree artificial insemination (AI) to produce 25+ litres per cow daily on compact land parcels.",
                href: "/smart-farming",
              },
              {
                title: "Export Horticulture & Greenhouse Veg",
                text: "Drip-irrigated tomatoes, capsicums, French beans, and herbs with structured supermarket or export packhouse contracts.",
                href: "/sectors/flowers",
              },
              {
                title: "Broiler & Layer Poultry Batches",
                text: "Short-cycle protein production with rapid cash conversion. 6-week broiler batches or consistent daily cash flow from layer egg crates.",
                href: "/smart-farming",
              },
              {
                title: "Agricultural Aggregation & Logistics",
                text: "Provide first-mile refrigerated transport, collection center weighing, digital sorting, or farm machinery rental services to other farmers.",
                href: "/logistics",
              },
              {
                title: "Table Banking & Cooperative Leadership",
                text: "Mobilize youth or women chamas to pool savings, secure group input loans, and operate community farm supply depots.",
                href: "/dashboard",
              },
            ].map((r) => (
              <Link className="resource-card" key={r.title} href={r.href}>
                <Sprout size={22} color="var(--emerald)" />
                <h3>{r.title}</h3>
                <p>{r.text}</p>
                <span className="text-link">
                  Explore pathway <ArrowRight size={15} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

// -------------------------------------------------------------
// SMART FARMING & MULTI-ENTERPRISE INTERACTIVE PLANNERS
// Includes: Milk, Avocado Orchard, Crop Season, Poultry, Chama
// -------------------------------------------------------------
export function SmartFarming() {
  const ai = useShamba();
  const [text, setText] = useState("");
  const [lang, setLang] = useState<"English" | "Kiswahili">("English");
  const [messages, setMessages] = useState<{ question: string; answer: string }[]>([]);
  const { data: session } = authClient.useSession();
  const [, navigate] = useLocation();

  // Active planner tab
  const [plannerTab, setPlannerTab] = useState<
    "dairy" | "avocado" | "crops" | "poultry" | "chama"
  >("dairy");

  // Dairy Planner State
  const [dailyMilk, setDailyMilk] = useState(60);
  const [planningDays, setPlanningDays] = useState(30);
  const [milkPrice, setMilkPrice] = useState(55);
  const [dairyFeedCost, setDairyFeedCost] = useState(42000);
  const [dairyVetCost, setDairyVetCost] = useState(8000);

  // Avocado Orchard Planner State
  const [avoTrees, setAvoTrees] = useState(100);
  const [avoTreeAge, setAvoTreeAge] = useState<number>(4); // Years: 3, 4, 5, 6, 8+
  const [avoExportPrice, setAvoExportPrice] = useState(125); // KES per Kg
  const [avoLocalPrice, setAvoLocalPrice] = useState(35); // KES per Kg for domestic/oil
  const [avoMaintenancePerTree, setAvoMaintenancePerTree] = useState(850); // Annual KES per tree (fertilizer, irrigation, spraying)

  // Yield per tree based on maturity (Kg)
  const avoYieldPerTree =
    avoTreeAge === 3
      ? 25
      : avoTreeAge === 4
        ? 60
        : avoTreeAge === 5
          ? 110
          : avoTreeAge === 6
            ? 160
            : 220; // 8+ yrs
  const totalAvoHarvestKg = avoTrees * avoYieldPerTree;
  const avoExportVolumeKg = totalAvoHarvestKg * 0.75; // 75% export grade
  const avoLocalVolumeKg = totalAvoHarvestKg * 0.25; // 25% local/oil
  const avoExportRevenueKes = avoExportVolumeKg * avoExportPrice;
  const avoLocalRevenueKes = avoLocalVolumeKg * avoLocalPrice;
  const totalAvoRevenueKes = avoExportRevenueKes + avoLocalRevenueKes;
  const totalAvoMaintenanceCostKes = avoTrees * avoMaintenancePerTree;
  const netAvoAnnualProfitKes = totalAvoRevenueKes - totalAvoMaintenanceCostKes;

  // Crop / Horticulture Season Planner State
  const [cropType, setCropType] = useState<"Maize" | "French Beans" | "Tomatoes" | "Potatoes">(
    "Maize",
  );
  const [cropAcreage, setCropAcreage] = useState(2);
  const [seedCostPerAcre, setSeedCostPerAcre] = useState(6500);
  const [basalDapBagsPerAcre, setBasalDapBagsPerAcre] = useState(2); // Bags
  const [topdressCanBagsPerAcre, setTopdressCanBagsPerAcre] = useState(2); // Bags
  const [fertilizerBagPrice, setFertilizerBagPrice] = useState(2500); // NCPB subsidized
  const [labourPrepCostPerAcre, setLabourPrepCostPerAcre] = useState(14000);
  const [expectedYieldPerAcre, setExpectedYieldPerAcre] = useState(30); // 90kg bags for maize, tons for others
  const [cropSalePricePerUnit, setCropSalePricePerUnit] = useState(3800); // KES per 90kg bag

  const totalCropDirectCosts =
    cropAcreage *
    (seedCostPerAcre +
      (basalDapBagsPerAcre + topdressCanBagsPerAcre) * fertilizerBagPrice +
      labourPrepCostPerAcre);
  const totalCropGrossOutput = cropAcreage * expectedYieldPerAcre * cropSalePricePerUnit;
  const netCropGrossMargin = totalCropGrossOutput - totalCropDirectCosts;

  // Poultry Batch Planner State
  const [poultryType, setPoultryType] = useState<"broilers" | "layers">("broilers");
  const [flockSize, setFlockSize] = useState(500);
  const [chickPrice, setChickPrice] = useState(110); // Day-old chick KES
  const [feedBagsNeeded, setFeedBagsNeeded] = useState(32); // 50kg bags
  const [feedPricePerBag, setFeedPricePerBag] = useState(3600); // KES
  const [poultryVetCost, setPoultryVetCost] = useState(12000); // Vaccines + vitamins
  const [mortalityPercent, setMortalityPercent] = useState(4); // 4%
  const [broilerSalePrice, setBroilerSalePrice] = useState(520); // KES per bird at 1.8kg

  // Layer specific
  const [layerEggsPerDay, setLayerEggsPerDay] = useState(14); // Crates (30 eggs/crate) for 500 birds @ 84% lay
  const [eggCratePrice, setEggCratePrice] = useState(420); // KES per crate
  const [layerMonthlyFeedBags, setLayerMonthlyFeedBags] = useState(38); // 50kg bags/month

  const effectiveFlockHarvest = Math.round(flockSize * (1 - mortalityPercent / 100));
  const totalBroilerExpenses =
    flockSize * chickPrice + feedBagsNeeded * feedPricePerBag + poultryVetCost;
  const totalBroilerRevenue = effectiveFlockHarvest * broilerSalePrice;
  const netBroilerBatchMargin = totalBroilerRevenue - totalBroilerExpenses;

  const layerMonthlyRevenue = layerEggsPerDay * 30 * eggCratePrice;
  const layerMonthlyExpenses = layerMonthlyFeedBags * feedPricePerBag + 6000; // feed + vet/litter
  const netLayerMonthlyMargin = layerMonthlyRevenue - layerMonthlyExpenses;

  // Chama & Table Banking Planner State
  const [chamaMembers, setChamaMembers] = useState(35);
  const [chamaMonthlySavings, setChamaMonthlySavings] = useState(2500); // KES per member
  const [chamaLoanCycleMonths, setChamaLoanCycleMonths] = useState(6);
  const [chamaBulkDiscountPercent, setChamaBulkDiscountPercent] = useState(15); // 15% discount on bulk fertilizer

  const totalChamaCapital =
    chamaMembers * chamaMonthlySavings * chamaLoanCycleMonths;
  const chamaLoanPoolKes = Math.round(totalChamaCapital * 0.85); // 85% lent out as seasonal input credit
  const chamaBulkFertilizerBags = Math.floor(chamaLoanPoolKes / 2500);
  const estimatedGroupSavingsKes = Math.round(
    chamaBulkFertilizerBags * 2500 * (chamaBulkDiscountPercent / 100),
  );

  return (
    <>
      <PageHero
        eyebrow="SMART FARMING & AGRIBUSINESS INTELLIGENCE"
        title="Interactive Agricultural Planners & Advisory Intelligence."
        description="Comprehensive planning tools for dairy, avocado orchards, field crops, poultry batches, and community table-banking."
      />

      <section className="section">
        <div className="container">
          {/* Planner Selector Tabs */}
          <div
            style={{
              display: "flex",
              gap: "10px",
              flexWrap: "wrap",
              borderBottom: "2px solid var(--border)",
              paddingBottom: "14px",
              marginBottom: "32px",
            }}
          >
            {[
              { id: "dairy", label: "Milk & Dairy Margin Planner", icon: Sprout },
              { id: "avocado", label: "Avocado Orchard ROI Forecaster", icon: Award },
              { id: "crops", label: "Crop & Horticulture Season Planner", icon: Wheat },
              { id: "poultry", label: "Poultry (Broiler & Layer) Batch Planner", icon: Layers },
              { id: "chama", label: "Chama & Table Banking Calculator", icon: Users },
            ].map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPlannerTab(id as typeof plannerTab)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  padding: "10px 18px",
                  borderRadius: "8px",
                  fontSize: "12px",
                  fontWeight: plannerTab === id ? 700 : 500,
                  background: plannerTab === id ? "var(--forest)" : "#f5f8f2",
                  color: plannerTab === id ? "#fff" : "var(--sub)",
                  border:
                    plannerTab === id ? "1px solid var(--forest)" : "1px solid var(--border)",
                }}
              >
                <Icon size={16} />
                {label}
              </button>
            ))}
          </div>

          <div className="smart-tools">
            {/* Left Column: Shamba AI Chat */}
            <div className="ai-chat">
              <div className="shamba-title">
                <span>
                  <Sparkles size={25} />
                </span>
                <div>
                  <strong>Shamba AI Advisor</strong>
                  <small>Grounded in Kenyan agronomic standards.</small>
                </div>
                <select
                  aria-label="AI response language"
                  value={lang}
                  onChange={(e) => setLang(e.target.value as typeof lang)}
                >
                  <option>English</option>
                  <option>Kiswahili</option>
                </select>
              </div>
              <div className="chat-history" aria-live="polite">
                <div className="chat-bubble">
                  Habari! Ask about avocado orchard establishment, feed formulations, fertilizer
                  schedules, poultry disease prevention, or table-banking management.
                </div>
                {messages.map((m, i) => (
                  <div key={i}>
                    <p className="user-bubble">{m.question}</p>
                    <div className="chat-bubble answer">{m.answer}</div>
                  </div>
                ))}
                {ai.isPending && <p className="muted">Shamba AI is calculating guidance…</p>}
              </div>
              {ai.error && (
                <p className="form-error" role="alert">
                  {ai.error.message || "AI service is currently busy. Please retry in a moment."}
                </p>
              )}
              <form
                className="chat-input"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!session) {
                    navigate("/sign-in");
                    return;
                  }
                  const question = text;
                  try {
                    const r = await ai.mutateAsync({ question, language: lang });
                    setMessages([...messages, { question, answer: r.text }]);
                    setText("");
                  } catch {}
                }}
              >
                <input
                  aria-label="Your question for Shamba AI"
                  placeholder={session ? "Ask your agricultural question…" : "Sign in to ask Shamba AI"}
                  required
                  minLength={3}
                  maxLength={2500}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
                <button aria-label="Send question" disabled={ai.isPending}>
                  <Send size={18} />
                </button>
              </form>
              <p className="ai-disclaimer">
                Advisory estimates only. Consult licensed veterinarians, KALRO, and KEPHIS
                specialists for high-stakes operational choices.
              </p>
            </div>

            {/* Right Column: Active Interactive Planner */}
            <div className="calculator-panel">
              {/* TAB 1: DAIRY PLANNER */}
              {plannerTab === "dairy" && (
                <>
                  <span className="eyebrow">
                    <Calculator size={16} />
                    DAIRY VALUE CHAIN
                  </span>
                  <h2>Milk Income & Feed Margin Planner</h2>
                  <p className="muted">
                    Calculate monthly revenue and feed margin based on daily production and input
                    costs.
                  </p>
                  <label className="field">
                    <span>Daily milk sold (litres)</span>
                    <input
                      type="number"
                      min={0}
                      value={dailyMilk}
                      onChange={(e) => setDailyMilk(Math.max(0, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Days in planning period</span>
                    <input
                      type="number"
                      min={1}
                      max={366}
                      value={planningDays}
                      onChange={(e) => setPlanningDays(Math.max(1, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Sale price per litre (KES) — KDB avg KES 50–58</span>
                    <input
                      type="number"
                      min={0}
                      value={milkPrice}
                      onChange={(e) => setMilkPrice(Math.max(0, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Commercial feed & silage costs (KES)</span>
                    <input
                      type="number"
                      min={0}
                      value={dairyFeedCost}
                      onChange={(e) => setDairyFeedCost(Math.max(0, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Veterinary & mineral salt costs (KES)</span>
                    <input
                      type="number"
                      min={0}
                      value={dairyVetCost}
                      onChange={(e) => setDairyVetCost(Math.max(0, Number(e.target.value)))}
                    />
                  </label>
                  <div className="calculator-result">
                    <span>Gross Milk Revenue</span>
                    <strong>KES {(dailyMilk * planningDays * milkPrice).toLocaleString()}</strong>
                    <span>Net Margin Over Feeds & Vet</span>
                    <b>
                      KES{" "}
                      {(
                        dailyMilk * planningDays * milkPrice -
                        (dairyFeedCost + dairyVetCost)
                      ).toLocaleString()}
                    </b>
                    <small>
                      Gross production: {(dailyMilk * planningDays).toLocaleString()} litres. Feed
                      cost per litre: KES{" "}
                      {(dailyMilk * planningDays > 0
                        ? (dairyFeedCost + dairyVetCost) / (dailyMilk * planningDays)
                        : 0
                      ).toFixed(1)}
                      .
                    </small>
                  </div>
                </>
              )}

              {/* TAB 2: AVOCADO ORCHARD ROI FORECASTER */}
              {plannerTab === "avocado" && (
                <>
                  <span className="eyebrow">
                    <Award size={16} />
                    EXPORT HORTICULTURE
                  </span>
                  <h2>Avocado Orchard Yield & ROI Forecaster</h2>
                  <p className="muted">
                    Forecast annual harvest volumes, export revenue, and net returns for Hass &
                    Fuerte.
                  </p>
                  <label className="field">
                    <span>Number of planted trees</span>
                    <input
                      type="number"
                      min={10}
                      max={10000}
                      value={avoTrees}
                      onChange={(e) => setAvoTrees(Math.max(1, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Tree maturity age</span>
                    <select
                      value={avoTreeAge}
                      onChange={(e) => setAvoTreeAge(Number(e.target.value))}
                    >
                      <option value={3}>Year 3 (First Harvest ~25 kg/tree)</option>
                      <option value={4}>Year 4 (Developing ~60 kg/tree)</option>
                      <option value={5}>Year 5 (Established ~110 kg/tree)</option>
                      <option value={6}>Year 6–7 (High Production ~160 kg/tree)</option>
                      <option value={8}>Year 8+ (Full Maturity ~220 kg/tree)</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Export farmgate price (KES / Kg) — FPC-K benchmark</span>
                    <input
                      type="number"
                      min={50}
                      max={250}
                      value={avoExportPrice}
                      onChange={(e) => setAvoExportPrice(Math.max(1, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Annual maintenance per tree (KES) — Manure, spray, water</span>
                    <input
                      type="number"
                      min={100}
                      max={5000}
                      value={avoMaintenancePerTree}
                      onChange={(e) =>
                        setAvoMaintenancePerTree(Math.max(0, Number(e.target.value)))
                      }
                    />
                  </label>
                  <div className="calculator-result">
                    <span>Total Projected Annual Harvest</span>
                    <strong>{totalAvoHarvestKg.toLocaleString()} Kg ({Math.round(totalAvoHarvestKg / 1000)} MT)</strong>
                    <span>Total Estimated Revenue</span>
                    <b style={{ color: "var(--lime)" }}>KES {totalAvoRevenueKes.toLocaleString()}</b>
                    <span>Net Annual Orchard Profit</span>
                    <b>KES {netAvoAnnualProfitKes.toLocaleString()}</b>
                    <small>
                      75% Export Grade ({avoExportVolumeKg.toLocaleString()} kg @ KES {avoExportPrice})
                      + 25% Domestic ({avoLocalVolumeKg.toLocaleString()} kg @ KES {avoLocalPrice}).
                      Annual maintenance: KES {totalAvoMaintenanceCostKes.toLocaleString()}.
                    </small>
                  </div>
                </>
              )}

              {/* TAB 3: CROPS & HORTICULTURE PLANNER */}
              {plannerTab === "crops" && (
                <>
                  <span className="eyebrow">
                    <Wheat size={16} />
                    SEASONAL CROPS
                  </span>
                  <h2>Crop Season & Input Budget Planner</h2>
                  <p className="muted">
                    Calculate input needs, subsidized fertilizer costs, and expected gross margins.
                  </p>
                  <label className="field">
                    <span>Crop enterprise</span>
                    <select
                      value={cropType}
                      onChange={(e) =>
                        setCropType(e.target.value as typeof cropType)
                      }
                    >
                      <option>Maize</option>
                      <option>French Beans</option>
                      <option>Tomatoes</option>
                      <option>Potatoes</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Acreage under cultivation</span>
                    <input
                      type="number"
                      min={0.5}
                      step={0.5}
                      max={100}
                      value={cropAcreage}
                      onChange={(e) => setCropAcreage(Math.max(0.5, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Certified seed cost per acre (KES)</span>
                    <input
                      type="number"
                      value={seedCostPerAcre}
                      onChange={(e) => setSeedCostPerAcre(Math.max(0, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Expected yield per acre (90kg bags or tonnes)</span>
                    <input
                      type="number"
                      value={expectedYieldPerAcre}
                      onChange={(e) => setExpectedYieldPerAcre(Math.max(0, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Expected market price per unit (KES)</span>
                    <input
                      type="number"
                      value={cropSalePricePerUnit}
                      onChange={(e) =>
                        setCropSalePricePerUnit(Math.max(0, Number(e.target.value)))
                      }
                    />
                  </label>
                  <div className="calculator-result">
                    <span>Total Direct Production Costs</span>
                    <strong>KES {totalCropDirectCosts.toLocaleString()}</strong>
                    <span>Total Projected Gross Revenue</span>
                    <b style={{ color: "var(--lime)" }}>KES {totalCropGrossOutput.toLocaleString()}</b>
                    <span>Net Crop Gross Margin</span>
                    <b>KES {netCropGrossMargin.toLocaleString()}</b>
                    <small>
                      Calculated for {cropAcreage} acres with {basalDapBagsPerAcre * cropAcreage} bags
                      planting DAP and {topdressCanBagsPerAcre * cropAcreage} bags top-dressing CAN at
                      NCPB subsidized rate (KES 2,500/bag).
                    </small>
                  </div>
                </>
              )}

              {/* TAB 4: POULTRY BATCH PLANNER */}
              {plannerTab === "poultry" && (
                <>
                  <span className="eyebrow">
                    <Layers size={16} />
                    POULTRY VALUE CHAIN
                  </span>
                  <h2>Poultry (Broilers & Layers) Batch Calculator</h2>
                  <p className="muted">
                    Calculate feed conversion, bird mortality allowance, and batch profit margins.
                  </p>
                  <label className="field">
                    <span>Poultry enterprise</span>
                    <select
                      value={poultryType}
                      onChange={(e) =>
                        setPoultryType(e.target.value as typeof poultryType)
                      }
                    >
                      <option value="broilers">Broilers (6-Week Meat Cycle)</option>
                      <option value="layers">Commercial Layers (Egg Production)</option>
                    </select>
                  </label>
                  <label className="field">
                    <span>Flock size (number of birds)</span>
                    <input
                      type="number"
                      min={50}
                      max={20000}
                      value={flockSize}
                      onChange={(e) => setFlockSize(Math.max(10, Number(e.target.value)))}
                    />
                  </label>
                  {poultryType === "broilers" ? (
                    <>
                      <label className="field">
                        <span>Day-old chick price (KES)</span>
                        <input
                          type="number"
                          value={chickPrice}
                          onChange={(e) => setChickPrice(Math.max(0, Number(e.target.value)))}
                        />
                      </label>
                      <label className="field">
                        <span>Sale price per mature broiler (KES)</span>
                        <input
                          type="number"
                          value={broilerSalePrice}
                          onChange={(e) =>
                            setBroilerSalePrice(Math.max(0, Number(e.target.value)))
                          }
                        />
                      </label>
                      <div className="calculator-result">
                        <span>Total 6-Week Batch Cost</span>
                        <strong>KES {totalBroilerExpenses.toLocaleString()}</strong>
                        <span>Total Broiler Meat Sales</span>
                        <b style={{ color: "var(--lime)" }}>
                          KES {totalBroilerRevenue.toLocaleString()}
                        </b>
                        <span>Net Batch Profit</span>
                        <b>KES {netBroilerBatchMargin.toLocaleString()}</b>
                        <small>
                          {effectiveFlockHarvest} birds marketed ({mortalityPercent}% mortality
                          allowance). Feed requirement: {feedBagsNeeded} bags (Starter + Finisher).
                        </small>
                      </div>
                    </>
                  ) : (
                    <>
                      <label className="field">
                        <span>Estimated daily egg crates (30 eggs/crate)</span>
                        <input
                          type="number"
                          value={layerEggsPerDay}
                          onChange={(e) => setLayerEggsPerDay(Math.max(0, Number(e.target.value)))}
                        />
                      </label>
                      <label className="field">
                        <span>Price per egg crate (KES) — Market avg KES 380–440</span>
                        <input
                          type="number"
                          value={eggCratePrice}
                          onChange={(e) => setEggCratePrice(Math.max(0, Number(e.target.value)))}
                        />
                      </label>
                      <div className="calculator-result">
                        <span>Estimated Monthly Egg Revenue</span>
                        <strong>KES {layerMonthlyRevenue.toLocaleString()}</strong>
                        <span>Monthly Feed & Vet Expenses</span>
                        <b>KES {layerMonthlyExpenses.toLocaleString()}</b>
                        <span>Net Monthly Cash Margin</span>
                        <b style={{ color: "var(--lime)" }}>
                          KES {netLayerMonthlyMargin.toLocaleString()}
                        </b>
                        <small>
                          Based on {layerEggsPerDay * 30} crates monthly and {layerMonthlyFeedBags}{" "}
                          bags commercial layers mash.
                        </small>
                      </div>
                    </>
                  )}
                </>
              )}

              {/* TAB 5: CHAMA & TABLE BANKING CALCULATOR */}
              {plannerTab === "chama" && (
                <>
                  <span className="eyebrow">
                    <Users size={16} />
                    COMMUNITY & SAVINGS GROUPS
                  </span>
                  <h2>Chama & Table Banking Input Loan Calculator</h2>
                  <p className="muted">
                    Model group equity accumulation, input revolving fund capacity, and bulk purchase
                    discounts.
                  </p>
                  <label className="field">
                    <span>Number of group members</span>
                    <input
                      type="number"
                      min={5}
                      max={500}
                      value={chamaMembers}
                      onChange={(e) => setChamaMembers(Math.max(5, Number(e.target.value)))}
                    />
                  </label>
                  <label className="field">
                    <span>Monthly savings contribution per member (KES)</span>
                    <input
                      type="number"
                      min={500}
                      max={50000}
                      step={500}
                      value={chamaMonthlySavings}
                      onChange={(e) =>
                        setChamaMonthlySavings(Math.max(100, Number(e.target.value)))
                      }
                    />
                  </label>
                  <label className="field">
                    <span>Seasonal cycle duration (months)</span>
                    <input
                      type="number"
                      min={3}
                      max={12}
                      value={chamaLoanCycleMonths}
                      onChange={(e) =>
                        setChamaLoanCycleMonths(Math.max(1, Number(e.target.value)))
                      }
                    />
                  </label>
                  <div className="calculator-result">
                    <span>Total Group Capital Accumulated</span>
                    <strong>KES {totalChamaCapital.toLocaleString()}</strong>
                    <span>Seasonal Input Loan Capacity</span>
                    <b style={{ color: "var(--lime)" }}>KES {chamaLoanPoolKes.toLocaleString()}</b>
                    <span>Fertilizer Bulk Purchase Power</span>
                    <b>{chamaBulkFertilizerBags.toLocaleString()} Bags (50kg)</b>
                    <small>
                      Estimated member savings via bulk purchase: KES{" "}
                      {estimatedGroupSavingsKes.toLocaleString()} ({chamaBulkDiscountPercent}% wholesale
                      negotiation benefit).
                    </small>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Official Extension & Institutional Resources */}
      <section className="section soft-section">
        <div className="container">
          <SectionHeading
            eyebrow="OFFICIAL REGULATORY & TECHNICAL LINKS"
            title="Grounded in Kenya's Established Agricultural Institutions"
          />
          <div className="resource-grid">
            {[
              {
                title: "KALRO Agricultural & Soil Research",
                url: "https://www.kalro.org/",
                desc: "Certified crop seed varieties, soil fertility mapping, and dairy breeding resources.",
              },
              {
                title: "KEPHIS Plant Health & Phytosanitary",
                url: "https://www.kephis.go.ke/",
                desc: "Seed certification, nursery registration, and export compliance verification.",
              },
              {
                title: "Kenya Dairy Board (KDB)",
                url: "https://www.kdb.go.ke/",
                desc: "Dairy industry licensing, cooling plant hygiene, and farmgate price intelligence.",
              },
            ].map((r) => (
              <a
                className="resource-card"
                key={r.title}
                href={r.url}
                target="_blank"
                rel="noreferrer"
              >
                <BookOpen size={24} color="var(--emerald)" />
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <span className="text-link">Visit official website ↗</span>
              </a>
            ))}
          </div>
          <Notice>
            Always verify local planting conditions and livestock vaccination schedules with your
            designated sub-county extension officer before making high-stakes capital purchases.
          </Notice>
        </div>
      </section>
    </>
  );
}

// -------------------------------------------------------------
// TRAINING & CAPACITY BUILDING
// -------------------------------------------------------------
export function Training() {
  const [selected, setSelected] = useState(
    Number(new URLSearchParams(window.location.search).get("course") || 0),
  );
  const [completed, setCompleted] = useState<number[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("kag-learning") || "[]");
    } catch {
      return [];
    }
  });
  const [quiz, setQuiz] = useState("");
  const c = courses[selected] || courses[0];
  return (
    <>
      <PageHero
        eyebrow="AGRICULTURAL EDUCATION & TRAINING"
        title="Knowledge is your best agricultural investment."
        description="Practical learning guides for production, farm records, biosecurity, and export readiness."
      />
      <section className="section">
        <div className="container learning-layout">
          <aside className="learning-nav">
            <h3>Your learning paths</h3>
            {courses.map((course, i) => (
              <button
                key={course.title}
                className={selected === i ? "active" : ""}
                onClick={() => {
                  setSelected(i);
                  setQuiz("");
                }}
              >
                <BookOpen size={18} />
                <span>
                  {course.title}
                  <small>
                    {course.category} · {course.duration}
                  </small>
                </span>
                {completed.includes(i) && (
                  <CheckCircle2 size={16} style={{ marginLeft: "auto", color: "var(--emerald)" }} />
                )}
              </button>
            ))}
            <p className="muted">
              Certificates and structured assessments belong to accredited agricultural training
              colleges (e.g. Bukura, AHITI, Egerton).
            </p>
          </aside>
          <div className="lesson-panel">
            <span className="mini-label">{c.category.toUpperCase()}</span>
            <h2>{c.title}</h2>
            <p>{c.duration}</p>
            <div className="lesson-steps">
              {c.steps.map((s, i) => (
                <div className="lesson-step" key={i}>
                  <span>{i + 1}</span>
                  <p>{s}</p>
                </div>
              ))}
            </div>
            <div className="quiz">
              <h3>Check your understanding</h3>
              <p>What should you confirm before committing capital to production?</p>
              <select
                aria-label="Quiz answer"
                value={quiz}
                onChange={(e) => {
                  setQuiz(e.target.value);
                  if (e.target.value === "correct" && !completed.includes(selected)) {
                    const next = [...completed, selected];
                    setCompleted(next);
                    localStorage.setItem("kag-learning", JSON.stringify(next));
                  }
                }}
              >
                <option value="">Choose an answer…</option>
                <option value="correct">
                  Customer demand, water access, and verified three-quote local budgeting.
                </option>
                <option value="wrong1">Buy equipment immediately without market checks.</option>
                <option value="wrong2">Rely on social media profit promises without a farm ledger.</option>
              </select>
              {quiz === "correct" && (
                <p className="form-success">
                  <CheckCircle2 size={17} /> Sahihi! That is the core discipline of sustainable
                  agribusiness.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

// -------------------------------------------------------------
// COUNTIES DIRECTORY
// -------------------------------------------------------------
export function Counties() {
  return (
    <>
      <PageHero
        eyebrow="KENYA'S 47 COUNTIES"
        title="Explore County Agriculture Profiles"
        description="Discover local agro-ecological conditions, high-priority value chains, and official agricultural extension contacts."
      />
      <section className="section">
        <div className="container">
          <CountyMap />
        </div>
      </section>
    </>
  );
}
