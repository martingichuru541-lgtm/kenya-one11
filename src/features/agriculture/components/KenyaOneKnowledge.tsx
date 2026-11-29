import React, { useState } from "react";
import { Link } from "wouter";
import {
  BookOpen,
  Search,
  FileText,
  ExternalLink,
  ShieldCheck,
  Download,
  Sprout,
  Users,
  Leaf,
  Globe2,
  CheckCircle2,
  HelpCircle,
  Tag,
  Calendar,
  Building2,
  Coins,
  ArrowUpRight,
} from "lucide-react";
import UsdaFarmAfricaAccelerator from "./UsdaFarmAfricaAccelerator";

// ============================================================
// 1. KNOWLEDGE ARTICLES & PRACTICAL GUIDES DATA
// ============================================================

export interface KnowledgeArticle {
  id: string;
  title: string;
  category: string;
  authorInstitution: string;
  targetAudience: string;
  summary: string;
  keyTakeaways: string[];
  readingTimeMinutes: number;
  sourceUrl: string;
  verifiedDate: string;
}

export const KNOWLEDGE_ARTICLES: KnowledgeArticle[] = [
  {
    id: "soil-fertility-testing",
    title: "Comprehensive Soil Testing & Lime Application Guide for Acidic Soils",
    category: "Soil & Fertilizers",
    authorInstitution: "KALRO National Agricultural Research Laboratories (NARL)",
    targetAudience: "Smallholders & Commercial Cereal Growers",
    summary:
      "Acidic soils (pH < 5.5) in Western Kenya, Rift Valley, and Central Highlands lock up phosphorus and reduce fertilizer efficiency by up to 60%. Learn proper zigzag sampling, laboratory soil tests, and optimal agricultural lime (calcium carbonate) application rates.",
    keyTakeaways: [
      "Collect 15-20 core sub-samples across a 5-acre field in a zigzag pattern avoiding ant hills and compost heaps",
      "Apply agricultural lime at 1.5 - 2.5 tonnes/acre 30 days before planting to elevate soil pH to 6.2",
      "Combine inorganic basal fertilizer (DAP/NPK) with well-rotted animal manure to rebuild soil organic carbon",
    ],
    readingTimeMinutes: 6,
    sourceUrl: "https://www.kalro.org/",
    verifiedDate: "2025/2026 Season",
  },
  {
    id: "fall-armyworm-ipm",
    title: "Integrated Pest Management (IPM) for Fall Armyworm (Spodoptera frugiperda)",
    category: "Pest & Disease Management",
    authorInstitution: "CABI & KEPHIS Plant Health Directorate",
    targetAudience: "Maize, Sorghum & Cereal Farmers",
    summary:
      "Avoid pesticide resistance with an integrated pest management approach combining push-pull companion cropping (Desmodium & Napier grass), pheromone scouting traps, and selective bio-pesticides.",
    keyTakeaways: [
      "Intercrop maize with silverleaf Desmodium (push) and border with Brachiaria or Napier grass (pull)",
      "Scout fields twice weekly from crop emergence; treat when 20% of whorls show pinhole damage",
      "Rotate chemical modes of action; never spray the same active ingredient back-to-back",
    ],
    readingTimeMinutes: 5,
    sourceUrl: "https://www.kephis.go.ke/",
    verifiedDate: "Verified 2026",
  },
  {
    id: "hass-export-protocols",
    title: "GlobalGAP & KEPHIS Phytosanitary Standards for Hass Avocado Export",
    category: "Export & Trade",
    authorInstitution: "Agriculture and Food Authority (AFA) - Horticultural Crops Directorate",
    targetAudience: "Avocado Farmers, Cooperatives & Export Packhouses",
    summary:
      "Complete step-by-step checklist for achieving GlobalGAP option 1 and option 2 certification, KEPHIS farm registration, maximum residue limit (MRL) compliance, and cold chain handling.",
    keyTakeaways: [
      "Every export orchard must possess a valid KEPHIS Farm Code for complete traceability",
      "Comply with strict pesticide withholding periods (PHI); maintain verifiable farm spray logs",
      "Ensure harvest fruit tests ≥ 21% dry matter before picking to avoid export bans",
    ],
    readingTimeMinutes: 8,
    sourceUrl: "https://afa.go.ke/horticultural-crops-directorate/",
    verifiedDate: "Current AFA Guidelines",
  },
  {
    id: "dairy-silage-tmr",
    title: "High-Dry-Matter Maize Silage Preparation & Total Mixed Ration (TMR)",
    category: "Dairy & Livestock",
    authorInstitution: "Kenya Dairy Board (KDB) & KALRO Naivasha",
    targetAudience: "Zero-Grazing Dairy Farmers & Cooperatives",
    summary:
      "Overcome dry-season milk production drops. Harvest whole-crop maize at 30-35% dry matter (half milk-line stage), chop at 1.5cm, compact thoroughly in bunker pits with silage inoculant, and seal airtight.",
    keyTakeaways: [
      "Harvest fodder maize when grain is at 2/3 milk line for maximum starch and energy content",
      "Compact in 15cm layers using tractor wheels or heavy rollers to eliminate all trapped oxygen",
      "Seal with 1000-gauge UV-stabilized polythene weighed down with soil or tires for 6 weeks minimum fermentation",
    ],
    readingTimeMinutes: 7,
    sourceUrl: "https://www.kdb.go.ke/",
    verifiedDate: "Verified 2026",
  },
  {
    id: "solar-drip-irrigation",
    title: "Solar-Powered Drip Irrigation Sizing & Rainwater Dam Liners",
    category: "Irrigation & Water",
    authorInstitution: "National Irrigation Authority (NIA) & Water Resources Authority (WRA)",
    targetAudience: "Horticulture, Avocado & Vegetable Irrigators",
    summary:
      "Transition from expensive diesel pumping to zero-emission solar pumping. Sizing solar panels, DC brushless submersible pumps, disc filtration units, and calculating dam liner storage volume.",
    keyTakeaways: [
      "Drip irrigation achieves 90-95% water efficiency compared to 40-50% for furrow/flood irrigation",
      "Size water storage at 25-30 $m^3$ per acre per week of dry-season irrigation buffer",
      "Install 120-mesh disc filters at pump head to prevent button dripper clogging from algae and silt",
    ],
    readingTimeMinutes: 6,
    sourceUrl: "https://irrigation.go.ke/",
    verifiedDate: "Verified 2026",
  },
  {
    id: "women-youth-chamas",
    title: "Village Savings & Loans Associations (VSLA) & Table Banking for Agribusiness",
    category: "Youth & Women in Agriculture",
    authorInstitution: "Farm Africa Kenya & Ministry of Cooperatives",
    targetAudience: "Women Farmer Groups, Youth Cooperatives & SACCOs",
    summary:
      "How registered farmer groups multiply internal savings, establish revolving input funds, and unlock 3x matching credit from commercial banks (Equity, Family, Co-op) without physical land title deeds.",
    keyTakeaways: [
      "Form 15-25 member groups registered with the Department of Social Development",
      "Operate weekly or bi-weekly share purchases with transparent three-lock cash box governance",
      "Leverage group solidarity guarantees to access AFC 8% concessional youth/women credit windows",
    ],
    readingTimeMinutes: 5,
    sourceUrl: "https://www.farmafrica.org/our-work/countries-we-work-in/kenya/",
    verifiedDate: "Verified 2026",
  },
];

// ============================================================
// 2. OFFICIAL POLICY & LEGISLATION DIRECTORY
// ============================================================

export interface OfficialPolicyDoc {
  id: string;
  title: string;
  issuingInstitution: string;
  year: string;
  status: "Current Policy" | "Active Legislation" | "Statutory Regulation";
  summary: string;
  officialUrl: string;
}

export const OFFICIAL_POLICIES: OfficialPolicyDoc[] = [
  {
    id: "agriculture-policy-2021",
    title: "National Agricultural Policy (Sessional Paper No. 1 of 2021)",
    issuingInstitution: "Ministry of Agriculture and Livestock Development",
    year: "2021 - Present",
    status: "Current Policy",
    summary:
      "The overarching national policy framework anchoring agricultural commercialization, county extension devolvement, climate adaptation, food security, and market access in Kenya.",
    officialUrl: "https://kilimo.go.ke/ministry-policies/agriculture/",
  },
  {
    id: "crops-act-2013",
    title: "The Crops Act (Cap 318) & Horticulture Regulations 2020",
    issuingInstitution: "Parliament of Kenya & Agriculture and Food Authority (AFA)",
    year: "Act 2013 / Regs 2020",
    status: "Active Legislation",
    summary:
      "Governs the registration of commercial growers, licensing of food produce dealers, export packhouse certification, and enforcement of fair contract farming terms.",
    officialUrl: "https://kilimo.go.ke/current-policies-laws-and-regulations/",
  },
  {
    id: "fertilizer-subsidy-prog",
    title: "Government Subsidized Fertilizer Distribution Framework",
    issuingInstitution: "Ministry of Agriculture & National Cereals and Produce Board (NCPB)",
    year: "2023 - 2026",
    status: "Statutory Regulation",
    summary:
      "Digital e-voucher system subsidizing planting (DAP/NPK) and top-dressing (CAN/Urea) fertilizer to KES 2,500 per 50kg bag via farmer registration at county offices.",
    officialUrl: "https://www.ncpb.co.ke/",
  },
  {
    id: "seeds-plant-varieties-act",
    title: "Seeds and Plant Varieties Act (Cap 326)",
    issuingInstitution: "Kenya Plant Health Inspectorate Service (KEPHIS)",
    year: "Cap 326 (Amended)",
    status: "Active Legislation",
    summary:
      "Regulates certified seed production, seed testing, variety release, plant breeders' rights, and prohibits the sale of uncertified or counterfeit seed stocks.",
    officialUrl: "https://www.kephis.go.ke/",
  },
  {
    id: "water-resources-act",
    title: "Water Resources Regulations & Agricultural Abstraction Rules",
    issuingInstitution: "Water Resources Authority (WRA)",
    year: "2021 Regulations",
    status: "Statutory Regulation",
    summary:
      "Defines permit procedures for river abstraction, borehole commercial drilling, and riparian buffer conservation (minimum 6-30 meters from riverbanks).",
    officialUrl: "https://wra.go.ke/",
  },
];

// ============================================================
// 3. KNOWLEDGE CENTRE MAIN COMPONENT
// ============================================================

export function KnowledgeCentre() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    "Soil & Fertilizers",
    "Pest & Disease Management",
    "Export & Trade",
    "Dairy & Livestock",
    "Irrigation & Water",
    "Youth & Women in Agriculture",
  ];

  const filteredArticles = KNOWLEDGE_ARTICLES.filter((art) => {
    const matchesCat = selectedCategory === "All" || art.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.authorInstitution.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <div className="knowledge-centre-wrapper">
      {/* Search & Filter Header */}
      <div
        className="liquid-glass-card"
        style={{
          padding: "24px",
          borderRadius: "20px",
          marginBottom: "28px",
        }}
      >
        <div style={{ display: "flex", gap: "12px", alignItems: "center", marginBottom: "16px", flexWrap: "wrap" }}>
          <div style={{ position: "relative", flex: 1, minWidth: "260px" }}>
            <Search size={18} color="#64748B" style={{ position: "absolute", left: "14px", top: "12px" }} />
            <input
              type="text"
              placeholder="Search guides, soil tests, pest control, Hass export rules..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: "100%",
                padding: "10px 14px 10px 42px",
                borderRadius: "12px",
                border: "1.5px solid #CBD5E1",
                fontSize: "13.5px",
                background: "#FFFFFF",
                outline: "none",
              }}
            />
          </div>

          <div style={{ display: "flex", gap: "6px", overflowX: "auto", paddingBottom: "4px" }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                style={{
                  padding: "8px 14px",
                  borderRadius: "9999px",
                  fontSize: "12px",
                  fontWeight: selectedCategory === cat ? 700 : 500,
                  background: selectedCategory === cat ? "#034E32" : "rgba(255, 255, 255, 0.8)",
                  color: selectedCategory === cat ? "#FFFFFF" : "#475569",
                  border: selectedCategory === cat ? "1.5px solid #034E32" : "1px solid #CBD5E1",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "#64748B" }}>
          <span>Showing {filteredArticles.length} peer-reviewed guides &amp; agronomic briefs</span>
          <span>Source: KALRO, KEPHIS, AFA, KDB &amp; Farm Africa Kenya</span>
        </div>
      </div>

      {/* Grid of Knowledge Articles */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "22px",
          marginBottom: "40px",
        }}
      >
        {filteredArticles.map((art) => (
          <div
            key={art.id}
            className="liquid-glass-card"
            style={{
              padding: "24px",
              borderRadius: "20px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase" }}>
                {art.category}
              </span>
              <span style={{ fontSize: "11px", color: "#64748B" }}>
                {art.readingTimeMinutes} min read
              </span>
            </div>

            <h4 style={{ fontSize: "18px", fontWeight: 800, color: "#0F172A", margin: "0 0 8px", lineHeight: 1.3 }}>
              {art.title}
            </h4>

            <div style={{ fontSize: "11.5px", color: "#034E32", fontWeight: 700, marginBottom: "12px" }}>
              {art.authorInstitution} · <span style={{ color: "#64748B", fontWeight: 500 }}>{art.verifiedDate}</span>
            </div>

            <p style={{ fontSize: "13px", color: "#475569", lineHeight: 1.5, margin: "0 0 16px" }}>
              {art.summary}
            </p>

            <div style={{ background: "rgba(248, 250, 252, 0.9)", padding: "14px", borderRadius: "12px", marginBottom: "18px", border: "1px solid #E2E8F0" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#334155", textTransform: "uppercase", display: "block", marginBottom: "6px" }}>
                Key Technical Protocols:
              </span>
              <ul style={{ margin: 0, paddingLeft: "16px", fontSize: "12px", color: "#1E293B" }}>
                {art.keyTakeaways.map((item, idx) => (
                  <li key={idx} style={{ marginBottom: "4px" }}>{item}</li>
                ))}
              </ul>
            </div>

            <div style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "11px", color: "#64748B" }}>
                Target: <strong>{art.targetAudience}</strong>
              </span>
              <a
                href={art.sourceUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "5px",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: "#0284C7",
                  textDecoration: "none",
                }}
              >
                <span>Official Source</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Official Policy and Research Library (Section 6.2) */}
      <div style={{ marginTop: "30px" }}>
        <div style={{ marginBottom: "18px" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, color: "#034E32", textTransform: "uppercase" }}>
            <Building2 size={14} />
            <span>Official Policy &amp; Research Library</span>
          </div>
          <h3 style={{ fontSize: "22px", fontWeight: 800, color: "#034E32", margin: "4px 0" }}>
            Ministry of Agriculture &amp; State Corporations Legislation
          </h3>
          <p style={{ fontSize: "13px", color: "#64748B", margin: 0 }}>
            Discover current national policies, statutory crop acts, subsidy frameworks, and phytosanitary regulations.
          </p>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {OFFICIAL_POLICIES.map((pol) => (
            <div
              key={pol.id}
              className="liquid-glass-card"
              style={{
                padding: "18px 22px",
                borderRadius: "16px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: "14px",
              }}
            >
              <div style={{ maxWidth: "720px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                  <span
                    style={{
                      fontSize: "10.5px",
                      fontWeight: 700,
                      color: "#059669",
                      background: "rgba(5, 150, 105, 0.12)",
                      padding: "2px 8px",
                      borderRadius: "6px",
                    }}
                  >
                    {pol.status}
                  </span>
                  <span style={{ fontSize: "11px", color: "#64748B" }}>
                    {pol.issuingInstitution} · {pol.year}
                  </span>
                </div>
                <h4 style={{ fontSize: "15.5px", fontWeight: 700, color: "#0F172A", margin: "0 0 4px" }}>
                  {pol.title}
                </h4>
                <p style={{ fontSize: "12.5px", color: "#475569", margin: 0, lineHeight: 1.4 }}>
                  {pol.summary}
                </p>
              </div>

              <a
                href={pol.officialUrl}
                target="_blank"
                rel="noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "9px 16px",
                  borderRadius: "10px",
                  background: "#034E32",
                  color: "#FFFFFF",
                  fontSize: "12px",
                  fontWeight: 700,
                  textDecoration: "none",
                  whiteSpace: "nowrap",
                }}
              >
                <span>Open Government Document</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ============================================================
// 4. SUSTAINABLE AGRICULTURE CENTRE (FARM AFRICA INSPIRED)
// ============================================================

export function SustainableAgricultureCentre() {
  const pillars = [
    {
      title: "Regenerative Soil & Agroforestry",
      text: "Restoring degraded arable soils with multipurpose nitrogen-fixing trees (Calliandra, Grevillea, Sesbania), rotational cover crops, minimum tillage, and farm biomass retention.",
      metrics: "Rebuilds soil organic carbon by up to 2.4% over 3 seasons",
      counties: "Embu, Tharaka Nithi, Kitui, Machakos",
    },
    {
      title: "Drought-Tolerant Sorghum & Millet",
      text: "Promoting high-yielding drought-tolerant cereals with commercial off-take agreements from East African Breweries (EABL) and county millers in arid and semi-arid lands (ASALs).",
      metrics: "Thrives on only 350-450mm rainfall where maize fails",
      counties: "Makueni, Kitui, Siaya, Homa Bay, Baringo",
    },
    {
      title: "Village Savings & Loans (VSLAs)",
      text: "Community-owned microfinance models empowering women and youth chamas to accumulate collective savings, purchase bulk inputs, and finance climate-smart drip kits.",
      metrics: "Over 98% loan recovery rate with zero physical collateral",
      counties: "Isiolo, Samburu, Turkana, Kilifi",
    },
    {
      title: "Climate-Smart Smallholder Aquaculture",
      text: "0.8mm HDPE dam-lined fish ponds integrated with vegetable drip irrigation runoff, producing protein and organic effluent for horticultural crops.",
      metrics: "Converts waste water into nutrient-rich vegetable fertigation",
      counties: "Kisumu, Busia, Kakamega, Meru",
    },
  ];

  return (
    <div className="sustainable-agri-card liquid-glass-card" style={{ padding: "32px 28px", borderRadius: "24px" }}>
      <div style={{ maxWidth: "780px", marginBottom: "26px" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: "6px", fontSize: "11px", fontWeight: 700, color: "#059669", textTransform: "uppercase", letterSpacing: "0.08em", marginBottom: "6px" }}>
          <Leaf size={14} />
          <span>Farm Africa Inspired · Sustainable &amp; Inclusive Farming</span>
        </div>
        <h3 style={{ fontSize: "26px", fontWeight: 800, color: "#034E32", margin: 0 }}>
          KenyaOne Sustainable &amp; Regenerative Agriculture Centre
        </h3>
        <p style={{ fontSize: "13.5px", color: "#475569", margin: "6px 0 0", lineHeight: 1.5 }}>
          Combining the community-led development principles demonstrated by Farm Africa with scientific research from KALRO. Climate adaptation, women-led enterprise, and agroforestry in Kenya's arid and high-potential regions.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "18px",
          marginBottom: "26px",
        }}
      >
        {pillars.map((pil) => (
          <div
            key={pil.title}
            style={{
              background: "rgba(255, 255, 255, 0.9)",
              border: "1.5px solid rgba(5, 150, 105, 0.3)",
              borderRadius: "18px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <h4 style={{ fontSize: "16px", fontWeight: 800, color: "#034E32", margin: "0 0 8px" }}>
              {pil.title}
            </h4>
            <p style={{ fontSize: "12.5px", color: "#475569", margin: "0 0 14px", lineHeight: 1.45 }}>
              {pil.text}
            </p>

            <div style={{ marginTop: "auto", borderTop: "1px dashed #CBD5E1", paddingTop: "12px" }}>
              <div style={{ fontSize: "11.5px", fontWeight: 700, color: "#059669" }}>
                {pil.metrics}
              </div>
              <span style={{ fontSize: "11px", color: "#64748B", display: "block", marginTop: "2px" }}>
                Active in: {pil.counties}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Embedded Interactive USDA & Farm Africa Action Suite */}
      <div style={{ marginTop: "32px", borderTop: "1.5px solid #E2E8F0", paddingTop: "28px" }}>
        <UsdaFarmAfricaAccelerator />
      </div>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px", background: "rgba(3, 78, 50, 0.06)", padding: "16px 20px", borderRadius: "14px", marginTop: "24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <ShieldCheck size={18} color="#034E32" />
          <span style={{ fontSize: "12px", color: "#034E32", fontWeight: 600 }}>
            Harmonized with USDA AMS/GAP food safety benchmarks and Farm Africa Kenya community regenerative agriculture.
          </span>
        </div>
        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          <Link
            href="/international-standards"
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
            <span>Full Standards Portal</span>
            <ArrowUpRight size={13} />
          </Link>
          <a
            href="https://www.farmafrica.org/our-work/countries-we-work-in/kenya/"
            target="_blank"
            rel="noreferrer"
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
            <span>Explore Farm Africa Kenya</span>
            <ArrowUpRight size={13} />
          </a>
        </div>
      </div>
    </div>
  );
}
