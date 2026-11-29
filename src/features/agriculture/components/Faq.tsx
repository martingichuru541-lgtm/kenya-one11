import React, { useState, useMemo, useEffect } from "react";
import { Link } from "wouter";
import {
  HelpCircle,
  Search,
  ChevronDown,
  ChevronUp,
  MapPin,
  Landmark,
  ShieldCheck,
  Plane,
  Scale,
  Users,
  Sprout,
  ArrowUpRight,
  Sparkles,
  ExternalLink,
  Check,
  Copy,
  X,
  MessageCircleQuestion,
  BookOpen,
  Link2,
  Filter,
} from "lucide-react";

export interface FaqItem {
  id: string;
  category: "land" | "finance" | "value-chains" | "export" | "tax" | "coop";
  categoryLabel: string;
  question: string;
  answer: string;
  keyPoints?: string[];
  officialSource?: string;
  officialSourceUrl?: string;
  tags?: string[];
}

export const FAQ_DATA: FaqItem[] = [
  // 1. LAND & LEASES
  {
    id: "land-ownership-foreigners",
    category: "land",
    categoryLabel: "Land, Leases & Acquisition",
    question: "Can foreigners or diaspora investors own or lease agricultural land in Kenya?",
    answer:
      "Under the Kenyan Constitution (Article 65) and the Land Control Act (Cap 302), non-citizens cannot own agricultural land under freehold tenure. However, foreign investors and diaspora entities can lease agricultural land for up to 99 years. Leases can be entered directly with private landholders or county governments through a registered Kenyan limited company (or Special Purpose Vehicle). All transactions involving agricultural land require formal clearance from the local Land Control Board (LCB) to ensure title validity and proper land use consent.",
    keyPoints: [
      "Maximum leasehold tenure is 99 years for non-citizens",
      "Requires Land Control Board (LCB) statutory consent",
      "All titles can now be verified digitally via the Ministry of Lands ArdhiSasa portal",
      "County Government PPP leases available for large-scale agro-industrial parks (e.g., Naivasha, Galana Kulalu)",
    ],
    officialSource: "Ministry of Lands & Physical Planning / Land Control Act",
    officialSourceUrl: "https://lands.go.ke/",
    tags: ["Land Tenure", "Leasehold", "ArdhiSasa", "LCB Consent", "Diaspora"],
  },
  {
    id: "land-lease-rates",
    category: "land",
    categoryLabel: "Land, Leases & Acquisition",
    question: "What are the standard agricultural land lease rates across Kenya's counties?",
    answer:
      "Lease rates vary significantly depending on soil fertility, annual rainfall, and proximity to all-weather tarmac roads and aggregation packhouses. In high-potential grain baskets (Uasin Gishu, Trans Nzoia), arable land typically leases for KES 12,000 to KES 25,000 per acre annually. Intensive horticultural zones in Central Kenya (Kiambu, Murang'a, Kirinyaga, Nyeri) range between KES 20,000 and KES 45,000 per acre per year. In semi-arid counties (Machakos, Makueni, Kilifi) or rangelands for livestock ranching, rates drop to KES 3,000 to KES 10,000 per acre annually.",
    keyPoints: [
      "High Potential (Eldoret, Kitale, Nakuru): KES 12,000 – 25,000 / acre / year",
      "Horticulture & Dairy (Kiambu, Murang'a, Naivasha): KES 20,000 – 45,000 / acre / year",
      "ASAL & Pastoral (Makueni, Machakos, Kilifi, Kajiado): KES 3,000 – 10,000 / acre / year",
      "Multi-year leases (5–10 years) commonly receive a 10%–15% upfront discount",
    ],
    officialSource: "Kenya National Bureau of Statistics (KNBS) Agricultural Sector Survey",
    officialSourceUrl: "https://www.knbs.or.ke/",
    tags: ["Lease Rates", "Acreage Cost", "County Geography", "Farm Budgeting"],
  },
  {
    id: "land-due-diligence",
    category: "land",
    categoryLabel: "Land, Leases & Acquisition",
    question: "What due diligence should an investor conduct prior to committing capital to a farm?",
    answer:
      "A complete 4-step verification protocol is essential: 1) Conduct an official title search via the national ArdhiSasa system to confirm registered ownership, encumbrances, or bank charges; 2) Engage a licensed surveyor from the Survey of Kenya to verify beacons and confirm the physical boundaries match Registry Index Maps (RIM); 3) Obtain water availability confirmation from the Water Resources Authority (WARMA) if drilling a borehole or drawing from a permanent river; and 4) Collect representative soil samples for nutrient and pH testing at a KALRO laboratory.",
    keyPoints: [
      "Step 1: Digital ArdhiSasa registry search to check for charges or caveats",
      "Step 2: Ground boundary & beacon verification with a licensed surveyor",
      "Step 3: WARMA water abstraction permit check",
      "Step 4: KALRO soil fertility & nematode testing (KES 1,500 – 2,500 per sample)",
    ],
    officialSource: "Survey of Kenya & WARMA Guidelines",
    officialSourceUrl: "https://warma.or.ke/",
    tags: ["Due Diligence", "Title Search", "WARMA", "Soil Testing", "Surveyor"],
  },

  // 2. AGRI-FINANCE, BANKS & SUBSIDIES
  {
    id: "access-low-interest-loans",
    category: "finance",
    categoryLabel: "Agri-Finance, Loans & Subsidies",
    question: "Where can farmers and agricultural SMEs access low-interest concessional credit in Kenya?",
    answer:
      "Kenya has both state-subsidized and commercial agri-credit windows. The Agricultural Finance Corporation (AFC) provides the lowest rates at 8% to 10% p.a. fixed for food security crops, pedigree dairy herds, and youth/women affirmative action. Commercial banks with dedicated agricultural desks include Equity Bank (Kilimo Biashara with harvest grace periods), KCB Bank (MobiGrow *225# and solar pumping credit), and Co-operative Bank (Wezesha Agri for cooperative societies). Safaricom DigiFarm (*283#) provides zero-paperwork mobile input vouchers for seeds and fertilizers.",
    keyPoints: [
      "Agricultural Finance Corporation (AFC): 8% – 10% fixed p.a. concessional rate",
      "Equity Bank Kilimo Biashara: Working capital loans matching harvest cycles",
      "KCB MobiGrow: Digital mobile input credit & pedigree dairy cow financing",
      "Safaricom DigiFarm: Instant seed and fertilizer credit on *283# with direct M-Pesa off-take",
    ],
    officialSource: "Agricultural Finance Corporation (AFC) / Central Bank of Kenya",
    officialSourceUrl: "https://agrifinance.org/access-to-credit/",
    tags: ["Concessional Loans", "AFC", "Equity Bank", "KCB", "DigiFarm", "Interest Rates"],
  },
  {
    id: "fertilizer-subsidies",
    category: "finance",
    categoryLabel: "Agri-Finance, Loans & Subsidies",
    question: "How does the Government of Kenya fertilizer subsidy program operate?",
    answer:
      "Under the National Fertilizer Subsidy Programme administered by the Ministry of Agriculture & Livestock Development (MoALD) and NCPB, farmers access certified planting (DAP) and top-dressing (CAN/Urea) fertilizer at KES 2,500 per 50kg bag (down from market prices of KES 6,500). To qualify, farmers register their acreage through the national digital Kenya Integrated Agricultural Management Information System (KIAMIS) via their local assistant chief or county agricultural extension officer. Registered farmers receive an SMS e-voucher to collect fertilizer from any NCPB or KNTC depot.",
    keyPoints: [
      "Subsidized price: KES 2,500 per 50kg bag (Planting DAP & Top-dressing CAN/Urea)",
      "Redemption via digital SMS e-voucher system",
      "Available across all NCPB and KNTC regional depots",
      "Registration conducted by County Agricultural Extension Officers",
    ],
    officialSource: "Ministry of Agriculture & Livestock Development (MoALD) / NCPB",
    officialSourceUrl: "https://www.ncpb.co.ke/",
    tags: ["NCPB", "Fertilizer Subsidy", "DAP", "CAN", "KIAMIS", "E-Voucher"],
  },
  {
    id: "loan-collateral-requirements",
    category: "finance",
    categoryLabel: "Agri-Finance, Loans & Subsidies",
    question: "What collateral and documents are required by Kenyan banks for agribusiness lending?",
    answer:
      "Traditional lenders typically require freehold or leasehold land title deeds or logbooks for commercial vehicles. However, modern Kenyan agribusiness banks now accept innovative alternative security: 1) Movable Asset Collateral (chattel mortgages on tractors, solar pumps, or milk chilling tanks registered on the e-Collateral Registry); 2) Warehouse Receipt Financing (WRF) where stored grain at certified NCPB silos serves as security; and 3) Off-take Contract Assignment, where a guaranteed purchase contract with an established exporter (e.g., Kakuzi, Brookside, New KCC) serves as collateral.",
    keyPoints: [
      "Traditional: Title deed (with valuation) or vehicle logbook",
      "Movable Property Security Rights: Registered via Business Registration Service (BRS)",
      "Warehouse Receipt System (WRS): Borrow up to 60% of deposited grain value",
      "Contract Farming Off-take: Processor tripartite agreement with the bank",
    ],
    officialSource: "Central Bank of Kenya & Warehouse Receipt System Council (WRSC)",
    officialSourceUrl: "https://wrsc.go.ke/",
    tags: ["Collateral", "Warehouse Receipts", "BRS e-Collateral", "Off-take Contracts"],
  },

  // 3. HIGH-YIELD VALUE CHAINS & TIMELINES
  {
    id: "highest-roi-crops",
    category: "value-chains",
    categoryLabel: "High-Yield Value Chains & Production",
    question: "Which agricultural value chains offer the highest return on investment (ROI) in Kenya?",
    answer:
      "Kenya's top performing agribusiness sectors by net margins and export demand are: 1) Hass Avocado — 45%–60% net margins once trees mature at year 5, with robust demand from Europe, China, and the Middle East; 2) Commercial Dairy — steady daily cash-flow with high-grade Friesian/Ayrshire cows yielding 25–35 litres/day at farmgate prices of KES 50–58/L; 3) Export French Beans and Snow Peas — fast 60–75 day cash cycles under contracted outgrower packhouses; 4) Macadamia Nuts — high export value per kilogram with minimal maintenance after establishment; and 5) Tilapia Cage Aquaculture in Lake Victoria.",
    keyPoints: [
      "Hass Avocado: Year 5+ yields KES 1.2M – 2.5M per acre gross with 50%+ margins",
      "Commercial Dairy: Zero-grazing with silage yields KES 15 – 22 net profit per litre",
      "Export Vegetables: 4 to 5 harvests annually with locked-in export pricing",
      "Macadamia & Purple Tea: Premium niche export prices on global commodity exchanges",
    ],
    officialSource: "Agriculture and Food Authority (AFA) / Kenya Dairy Board (KDB)",
    officialSourceUrl: "https://afa.go.ke/",
    tags: ["Hass Avocado", "Dairy Farming", "Horticulture", "ROI", "Macadamia"],
  },
  {
    id: "avocado-timeline-break-even",
    category: "value-chains",
    categoryLabel: "High-Yield Value Chains & Production",
    question: "What is the capital requirement and break-even timeline for an acre of Hass avocado?",
    answer:
      "Establishing one acre of Hass avocado (100–120 trees at 6m x 6m spacing) costs approximately KES 180,000 to KES 250,000 including land preparation, certified KEPHIS-inspected grafted seedlings (KES 350–500 each), manure, basal fertilizer, and a solar drip irrigation line. Grafted trees produce their first token fruit at Year 3 (30–50 fruits/tree). Commercial break-even occurs in Year 4 (150–250 fruits/tree). From Year 5 onward, each tree produces 300 to 600 export-grade fruits annually, generating KES 1,200,000 to KES 2,200,000 per acre depending on seasonal farmgate export prices (KES 100–140/kg).",
    keyPoints: [
      "Initial setup: KES 180,000 – 250,000 per acre (inclusive of drip irrigation)",
      "First harvest: Month 36 (token crop)",
      "Full commercial break-even: Year 4 to Year 5",
      "Tree commercial lifespan: 25+ years of productive harvest with proper pruning",
    ],
    officialSource: "Horticultural Crops Directorate (HCD) / KALRO Horticulture Research Institute",
    officialSourceUrl: "https://www.kalro.org/",
    tags: ["Hass Avocado", "Break-Even", "Investment Budget", "Yield Timelines"],
  },
  {
    id: "dairy-economics-feed",
    category: "value-chains",
    categoryLabel: "High-Yield Value Chains & Production",
    question: "What are the core cost drivers in Kenyan commercial dairy farming?",
    answer:
      "Feed accounts for 65% to 75% of total dairy production operating costs in Kenya. Under traditional Napier grass feeding without preservation, production costs average KES 42–48 per litre, eroding margins. High-profit Kenyan dairy producers utilize year-round silage (maize silage preserved at 30%–35% dry matter) combined with Total Mixed Rations (TMR) and protein forages (lucerne/desmodium). This drops the production cost to KES 30–35 per litre. At current processor farmgate payouts of KES 50–58 per litre, an efficient 10-cow zero-grazing unit generating 250 litres daily yields KES 120,000–160,000 in monthly net profit.",
    keyPoints: [
      "Feed cost: 65% – 75% of operational overhead",
      "Silage & hay conservation is mandatory to maintain dry-season milk yields",
      "Milk farmgate price: KES 50 – 58 / litre (New KCC, Brookside, Bio Foods)",
      "Chilling to 4°C within 2 hours is required for premium quality bonus payouts",
    ],
    officialSource: "Kenya Dairy Board (KDB) Farm Economic Survey",
    officialSourceUrl: "https://www.kdb.go.ke/",
    tags: ["Dairy Farming", "Silage", "Feed Costs", "Milk Price", "KDB"],
  },

  // 4. EXPORT PROTOCOLS & LICENSING
  {
    id: "export-permits-kephis-afa",
    category: "export",
    categoryLabel: "Export Licensing & Phytosanitary",
    question: "What regulatory licenses and inspection certificates are needed to export fresh produce from Kenya?",
    answer:
      "Exporters must secure 3 primary compliance clearances: 1) An Export Dealer's License from the Agriculture and Food Authority (AFA) Horticultural Crops Directorate (HCD); 2) Phytosanitary Certificates issued by the Kenya Plant Health Inspectorate Service (KEPHIS) certifying crops are free from quarantine pests (such as False Codling Moth in avocado/capsicums or Fruit Fly); and 3) GlobalG.A.P. Farm Certification along with SMETA/GRASP ethical audit accreditation, which are strictly demanded by EU, UK, and American retail supermarket chains.",
    keyPoints: [
      "AFA HCD Exporter License: Annual registration and packhouse inspection",
      "KEPHIS Phytosanitary Certificate: Issued per consignment prior to customs clearance",
      "GlobalG.A.P. Standard: Ensures food safety, traceability, and worker welfare",
      "EU MRL Testing: Zero chemical residue violations to maintain market access",
    ],
    officialSource: "KEPHIS / Agriculture and Food Authority (AFA)",
    officialSourceUrl: "https://www.kephis.go.ke/",
    tags: ["Export Permits", "KEPHIS", "AFA HCD", "GlobalG.A.P.", "Phytosanitary"],
  },
  {
    id: "export-cold-chain-logistics",
    category: "export",
    categoryLabel: "Export Licensing & Phytosanitary",
    question: "How does cold-chain logistics work between rural farms and JKIA airport?",
    answer:
      "Maintaining an unbroken cold chain (2°C–5°C for vegetables, 5°C–7°C for avocados) is vital for shelf life and export grade retention. Harvested produce must be moved into an on-farm charcoal cooler or refrigerated packhouse within 3 hours. Transit to Jomo Kenyatta International Airport (JKIA) cargo terminals in Nairobi is handled via insulated refrigerated trucks equipped with automated GPS temperature loggers. At JKIA, dedicated cargo handlers (Swissport, Mitchell Cotts, Siginon) provide bonded cold rooms and rapid vacuum cooling prior to airfreight loading.",
    keyPoints: [
      "Maximum 3 hours from picking to farmgate packhouse precooling",
      "Refrigerated transit trucks: Monitored via digital temperature dataloggers",
      "JKIA Cargo Village: Dedicated cold storage with direct tarmac air-side access",
      "Direct airfreight connectivity to Europe, China, Middle East, and USA",
    ],
    officialSource: "Kenya Airports Authority (KAA) / Fresh Produce Exporters Association of Kenya (FPEAK)",
    officialSourceUrl: "https://fpeak.org/",
    tags: ["Cold Chain", "JKIA Cargo", "Refrigerated Transport", "Airfreight"],
  },

  // 5. TAX INCENTIVES & SPECIAL ECONOMIC ZONES
  {
    id: "tax-exemptions-machinery",
    category: "tax",
    categoryLabel: "Tax Incentives & Import Duty",
    question: "Are agricultural machinery, irrigation equipment, and inputs exempt from taxes in Kenya?",
    answer:
      "Yes. The Government of Kenya provides strong fiscal incentives to encourage farm mechanization and climate resilience: 1) Agricultural machinery (tractors, combine harvesters, ploughs, seed drills) are 0% import duty under the East African Community (EAC) Common External Tariff and zero-rated for VAT; 2) Specialized irrigation equipment, including solar water pumps, drip tapes, filters, and greenhouse plastic sheeting, are exempt from VAT and import duties; 3) Unprocessed farm produce sold at farmgate is exempt from VAT; and 4) Capital expenditure on farm works, farmhouses, and fences qualifies for an accelerated 50% first-year investment deduction under the Income Tax Act.",
    keyPoints: [
      "Tractors & Farm Implements: 0% Import Duty & Zero-Rated VAT",
      "Solar Water Pumps & Drip Lines: Full VAT & Duty Exemption",
      "Farm Works Capital Deduction: 50% accelerated write-off in Year 1",
      "Unprocessed farm produce: 0% VAT at farmgate sale",
    ],
    officialSource: "Kenya Revenue Authority (KRA) / East African Community Customs Management Act",
    officialSourceUrl: "https://www.kra.go.ke/",
    tags: ["Tax Exemptions", "KRA", "VAT Zero-Rating", "Import Duty", "Tractor Mechanization"],
  },
  {
    id: "sez-agro-processing",
    category: "tax",
    categoryLabel: "Tax Incentives & Import Duty",
    question: "What incentives exist for agro-processing ventures in Special Economic Zones (SEZs)?",
    answer:
      "Agro-processing ventures located inside gazetted Special Economic Zones (e.g., Naivasha Inland Container Depot SEZ, Dongo Kundu Mombasa, and private agro-industrial parks) enjoy premier fiscal benefits: 1) Reduced Corporate Income Tax of only 10% for the first 10 years and 15% for the subsequent 10 years (compared to the standard 30%); 2) Perpetual exemption from stamp duty on land and property transactions; 3) 100% exemption from VAT on local and imported goods/services; and 4) Simplified work permit quotas for specialized expatriate agronomists and food processing engineers.",
    keyPoints: [
      "10% Corporate Tax for 10 years (15% for next 10 years)",
      "Zero VAT on construction materials, machinery, and utilities",
      "Perpetual exemption from stamp duty on land leases",
      "One-Stop-Shop regulatory approval for licenses and environmental permits",
    ],
    officialSource: "Special Economic Zones Authority (SEZA Kenya)",
    officialSourceUrl: "https://sezauthority.go.ke/",
    tags: ["SEZ", "Agro-Processing", "Corporate Tax", "Dongo Kundu", "Naivasha"],
  },

  // 6. COOPERATIVES & AGGREGATION
  {
    id: "cooperative-aggregation-benefits",
    category: "coop",
    categoryLabel: "Cooperatives & Smallholder Aggregation",
    question: "Why do investors and farmers organize through cooperative societies and chamas in Kenya?",
    answer:
      "Cooperative societies are the backbone of Kenya's agricultural commerce, driving over 85% of coffee, 70% of smallholder tea, and 45% of formal milk collection. Cooperatives solve 3 critical bottlenecks: 1) Collective Bargaining: Eliminates exploitative middleman brokers by negotiating direct bulk off-take contracts with industrial millers and exporters; 2) Input Bulk Purchasing: Societies purchase certified fertilizer, seeds, and animal feeds in multi-tonne volumes directly from manufacturers, passing on 15%–25% savings to members; and 3) Financial Intermediation: Cooperatives provide members with harvest advance loans, digital weighing receipts, and instant M-Pesa bulk aggregation payouts.",
    keyPoints: [
      "Bulk produce aggregation with digital weighbill records",
      "Direct off-take supply contracts with major processors",
      "Lower input costs through society bulk wholesale orders",
      "Member table banking and revolving crop advances via Co-op Bank",
    ],
    officialSource: "State Department for Cooperatives / Ministry of Cooperatives & MSMEs",
    officialSourceUrl: "https://ushirika.go.ke/",
    tags: ["Cooperatives", "Chama", "Aggregation", "Direct Off-Take", "Smallholders"],
  },
  {
    id: "drought-risk-mitigation",
    category: "coop",
    categoryLabel: "Cooperatives & Smallholder Aggregation",
    question: "How do Kenyan farmers protect their agricultural investments against drought and climate risks?",
    answer:
      "Modern Kenyan farming utilizes a 3-pillar climate risk strategy: 1) Satellite Index-Based Weather Micro-Insurance (developed by ACRE Africa and bundled directly into Safaricom DigiFarm input loans and Equity credit), which automatically pays out claims into the farmer's M-Pesa account when satellite imagery detects insufficient rainfall during critical vegetative stages; 2) Certified Climate-Smart Seeds developed by KALRO (e.g., KDV4 drought-tolerant hybrid maize, sorghum, and green grams); and 3) On-farm Water Harvesting combined with solarized drip irrigation kits to ensure crops never rely entirely on erratic rain-fed seasons.",
    keyPoints: [
      "ACRE Africa satellite indexed insurance triggers automatic M-Pesa payouts",
      "KALRO drought-resilient seed varieties (KDV maize, cowpeas, cassava)",
      "Solar-powered borehole drip irrigation kits (zero diesel/electric utility costs)",
      "Water pans lined with heavy gauge geomembrane (500–1000 micron) for rainwater storage",
    ],
    officialSource: "KALRO Climate-Smart Agriculture / ACRE Africa",
    officialSourceUrl: "https://acreafrica.com/",
    tags: ["Climate Risk", "Crop Insurance", "ACRE Africa", "Solar Irrigation", "KALRO"],
  },
];

// ============================================================
// ACCORDION COMPONENT
// ============================================================

export function FaqAccordion({
  items = FAQ_DATA,
  allowMultiple = false,
  targetId,
  highlightId,
}: {
  items?: FaqItem[];
  allowMultiple?: boolean;
  targetId?: string;
  highlightId?: string;
}) {
  const [openIds, setOpenIds] = useState<string[]>(() => {
    if (targetId) return [targetId];
    return [items[0]?.id || ""];
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // If targetId changes or is set, expand it and scroll into view
  useEffect(() => {
    if (targetId) {
      setOpenIds((prev) => (prev.includes(targetId) ? prev : [...prev, targetId]));
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [targetId]);

  const toggle = (id: string) => {
    if (allowMultiple) {
      setOpenIds((prev) =>
        prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
      );
    } else {
      setOpenIds((prev) => (prev.includes(id) ? [] : [id]));
    }
  };

  const copyAnswer = (item: FaqItem, e: React.MouseEvent) => {
    e.stopPropagation();
    const text = `${item.question}\n\n${item.answer}\n\nSource: Kenya Agriculture Gateway (${item.officialSource || "Official Kenyan Regulations"})`;
    navigator.clipboard.writeText(text);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const copyDirectLink = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const url = `${window.location.origin}/faq?id=${id}#${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(`link-${id}`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  if (!items.length) {
    return (
      <div style={{ textAlign: "center", padding: "40px 20px", color: "var(--sub)" }}>
        <HelpCircle size={32} style={{ margin: "0 auto 10px", color: "#A3E635" }} />
        <p style={{ margin: 0, fontSize: "14px", fontWeight: 600 }}>No questions matched your search.</p>
        <p style={{ margin: "4px 0 0", fontSize: "12px" }}>Try searching for &quot;Avocado&quot;, &quot;Land lease&quot;, &quot;AFC loan&quot;, or &quot;Subsidies&quot;.</p>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        const isTargeted = targetId === item.id || highlightId === item.id;
        return (
          <div
            id={item.id}
            key={item.id}
            style={{
              background: isTargeted ? "#F0FDF4" : isOpen ? "#FFFFFF" : "#F8FAFC",
              border: isTargeted
                ? "2px solid #059669"
                : isOpen
                ? "1.5px solid #059669"
                : "1px solid #E2E8F0",
              borderRadius: "12px",
              boxShadow: isTargeted
                ? "0 0 0 3px rgba(163, 230, 53, 0.4), 0 8px 20px rgba(5, 150, 105, 0.12)"
                : isOpen
                ? "0 4px 14px rgba(5, 150, 105, 0.08)"
                : "none",
              transition: "all 0.25s ease",
              overflow: "hidden",
            }}
          >
            {/* Targeted Banner Badge */}
            {isTargeted && (
              <div
                style={{
                  background: "#065F38",
                  color: "#A3E635",
                  fontSize: "10px",
                  fontWeight: 800,
                  letterSpacing: "0.8px",
                  textTransform: "uppercase",
                  padding: "4px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <Sparkles size={11} /> Quick Action Linked Question
              </div>
            )}
            {/* Accordion Question Header */}
            <button
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              style={{
                width: "100%",
                padding: "16px 20px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "14px",
                textAlign: "left",
                background: "none",
                border: "none",
                cursor: "pointer",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "0.8px",
                    color: isOpen ? "#059669" : "#64748B",
                    textTransform: "uppercase",
                  }}
                >
                  {item.categoryLabel}
                </span>
                <span
                  style={{
                    fontSize: "15px",
                    fontWeight: 700,
                    color: isOpen ? "#064E3B" : "#0F172A",
                    lineHeight: 1.4,
                  }}
                >
                  {item.question}
                </span>
              </div>

              <div style={{ display: "flex", alignItems: "center", gap: "8px", flexShrink: 0 }}>
                {isOpen ? (
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "#ECFDF5",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#059669",
                    }}
                  >
                    <ChevronUp size={18} />
                  </div>
                ) : (
                  <div
                    style={{
                      width: "28px",
                      height: "28px",
                      borderRadius: "50%",
                      background: "#F1F5F9",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#64748B",
                    }}
                  >
                    <ChevronDown size={18} />
                  </div>
                )}
              </div>
            </button>

            {/* Accordion Body */}
            {isOpen && (
              <div
                style={{
                  padding: "0 20px 20px",
                  borderTop: "1px solid #F1F5F9",
                  animation: "enter 0.25s ease-out",
                }}
              >
                <p
                  style={{
                    fontSize: "13.5px",
                    color: "#334155",
                    lineHeight: 1.75,
                    margin: "14px 0 16px",
                  }}
                >
                  {item.answer}
                </p>

                {/* Key Points Bulleted List */}
                {item.keyPoints && item.keyPoints.length > 0 && (
                  <div
                    style={{
                      background: "#F0FDF4",
                      border: "1px solid #DCFCE7",
                      borderRadius: "8px",
                      padding: "14px 16px",
                      marginBottom: "16px",
                    }}
                  >
                    <strong style={{ fontSize: "11px", color: "#166534", textTransform: "uppercase", letterSpacing: "0.5px", display: "block", marginBottom: "8px" }}>
                      Key Investor Takeaways:
                    </strong>
                    <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12.5px", color: "#14532D", lineHeight: 1.6 }}>
                      {item.keyPoints.map((pt, idx) => (
                        <li key={idx} style={{ marginBottom: "4px" }}>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tags & Action Row */}
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "10px",
                    paddingTop: "10px",
                    borderTop: "1px dashed #E2E8F0",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    {item.tags?.map((t) => (
                      <span
                        key={t}
                        style={{
                          fontSize: "10px",
                          fontWeight: 600,
                          padding: "2px 8px",
                          borderRadius: "4px",
                          background: "#F1F5F9",
                          color: "#475569",
                        }}
                      >
                        #{t}
                      </span>
                    ))}
                  </div>

                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    {item.officialSourceUrl && (
                      <a
                        href={item.officialSourceUrl}
                        target="_blank"
                        rel="noreferrer"
                        style={{
                          fontSize: "11px",
                          color: "#059669",
                          fontWeight: 600,
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "4px",
                        }}
                      >
                        {item.officialSource || "Official Source"} <ExternalLink size={12} />
                      </a>
                    )}

                    <button
                      onClick={(e) => copyDirectLink(item.id, e)}
                      title="Copy direct link to this FAQ"
                      style={{
                        fontSize: "11px",
                        color: copiedId === `link-${item.id}` ? "#059669" : "#64748B",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        background: copiedId === `link-${item.id}` ? "#ECFDF5" : "#F8FAFC",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      {copiedId === `link-${item.id}` ? (
                        <>
                          <Check size={12} /> Link Copied!
                        </>
                      ) : (
                        <>
                          <Link2 size={12} /> Direct Link
                        </>
                      )}
                    </button>

                    <button
                      onClick={(e) => copyAnswer(item, e)}
                      title="Copy Q&A to clipboard"
                      style={{
                        fontSize: "11px",
                        color: copiedId === item.id ? "#059669" : "#64748B",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "4px",
                        padding: "4px 8px",
                        borderRadius: "4px",
                        background: copiedId === item.id ? "#ECFDF5" : "#F8FAFC",
                        border: "1px solid #E2E8F0",
                      }}
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check size={12} /> Copied!
                        </>
                      ) : (
                        <>
                          <Copy size={12} /> Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ============================================================
// STANDALONE / REUSABLE FAQ SECTION BLOCK
// ============================================================

export function FaqSection({
  title = "Frequently Asked Questions on Kenyan Agriculture",
  eyebrow = "INVESTOR & FARMER ADVISORY DIRECTORY",
  description = "Authoritative answers to common questions on land leases, agricultural loans, subsidized fertilizer, Hass avocado ROI, and export phytosanitary compliance.",
  initialCategory = "all",
  limit,
}: {
  title?: string;
  eyebrow?: string;
  description?: string;
  initialCategory?: string;
  limit?: number;
}) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState(initialCategory);

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "land", label: "Land & Leases" },
    { id: "finance", label: "Loans & Subsidies" },
    { id: "value-chains", label: "High-ROI Crops & Dairy" },
    { id: "export", label: "Exports & KEPHIS" },
    { id: "tax", label: "Taxes & Machinery" },
    { id: "coop", label: "Co-ops & Climate Risk" },
  ];

  const filteredItems = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory = activeCategory === "all" || item.category === activeCategory;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q)) ||
        item.categoryLabel.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    }).slice(0, limit || FAQ_DATA.length);
  }, [activeCategory, search, limit]);

  return (
    <div style={{ width: "100%" }}>
      {/* Section Header */}
      <div style={{ marginBottom: "24px" }}>
        {eyebrow && (
          <p className="eyebrow" style={{ color: "var(--emerald, #059669)", marginBottom: "8px" }}>
            <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "currentColor", display: "inline-block" }} />
            {eyebrow}
          </p>
        )}
        <h2 style={{ fontSize: "28px", fontWeight: 800, color: "var(--forest, #073D2B)", margin: "0 0 8px" }}>
          {title}
        </h2>
        {description && (
          <p style={{ fontSize: "13px", color: "var(--sub, #64748B)", margin: 0, lineHeight: 1.6, maxWidth: "780px" }}>
            {description}
          </p>
        )}
      </div>

      {/* Filter and Search Bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: "20px",
        }}
      >
        {/* Search input */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "#FFFFFF",
            border: "1px solid #CBD5E1",
            borderRadius: "8px",
            padding: "8px 14px",
            minWidth: "260px",
            flex: "1 1 300px",
          }}
        >
          <Search size={16} color="#64748B" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search keywords (e.g. lease, avocado, loans, export)…"
            aria-label="Search FAQs"
            style={{
              border: "none",
              outline: "none",
              fontSize: "12.5px",
              width: "100%",
              background: "transparent",
            }}
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              style={{ background: "none", border: "none", color: "#94A3B8", cursor: "pointer", padding: "2px" }}
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveCategory(c.id)}
              style={{
                fontSize: "11px",
                fontWeight: activeCategory === c.id ? 700 : 500,
                padding: "6px 12px",
                borderRadius: "20px",
                border: activeCategory === c.id ? "1px solid #059669" : "1px solid #E2E8F0",
                background: activeCategory === c.id ? "#065F38" : "#FFFFFF",
                color: activeCategory === c.id ? "#FFFFFF" : "#475569",
                cursor: "pointer",
                transition: "all 0.15s ease",
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accordion Component */}
      <FaqAccordion items={filteredItems} />

      {/* Quick Bottom Advisory Callout */}
      <div
        style={{
          marginTop: "24px",
          background: "#F8FAFC",
          border: "1px solid #E2E8F0",
          borderRadius: "10px",
          padding: "16px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <ShieldCheck size={20} color="#059669" />
          <span style={{ fontSize: "12px", color: "#334155" }}>
            Have a specific investment inquiry or need county-level extension contacts?
          </span>
        </div>
        <div style={{ display: "flex", gap: "10px" }}>
          <Link href="/counties" className="button secondary" style={{ fontSize: "11px", minHeight: "34px", padding: "6px 14px" }}>
            County Map Directory <ArrowUpRight size={13} />
          </Link>
          <Link href="/finance" className="button" style={{ fontSize: "11px", minHeight: "34px", padding: "6px 14px" }}>
            Agri-Finance Hub <ArrowUpRight size={13} />
          </Link>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// GLOBAL QUICK-ACCESS FAQ DRAWER / FLOATING TRIGGER (FOR LAYOUT)
// ============================================================

export function GlobalFaqDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedCat, setSelectedCat] = useState("all");

  const categories = [
    { id: "all", label: "All" },
    { id: "land", label: "Land & Leases" },
    { id: "finance", label: "Finance & Loans" },
    { id: "value-chains", label: "High-ROI Crops" },
    { id: "export", label: "Export & KEPHIS" },
    { id: "tax", label: "Taxes" },
    { id: "coop", label: "Co-ops" },
  ];

  const filtered = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchCat = selectedCat === "all" || item.category === selectedCat;
      const q = search.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.tags?.some((t) => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [selectedCat, search]);

  return (
    <>
      {/* Floating Bottom Quick-Help Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Open Frequently Asked Questions"
        style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 40,
          background: "linear-gradient(135deg, #073D2B 0%, #065F38 100%)",
          color: "#FFFFFF",
          border: "2px solid #A3E635",
          borderRadius: "30px",
          padding: "10px 18px",
          boxShadow: "0 8px 24px rgba(7, 61, 43, 0.35)",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          fontSize: "12px",
          fontWeight: 700,
          cursor: "pointer",
          transition: "transform 0.2s ease, box-shadow 0.2s ease",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-2px)")}
        onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      >
        <HelpCircle size={17} color="#A3E635" />
        <span>Agri-Investment FAQs</span>
      </button>

      {/* Slide-over Drawer / Modal */}
      {isOpen && (
        <div
          className="modal-backdrop"
          onClick={() => setIsOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(3, 26, 17, 0.7)",
            backdropFilter: "blur(4px)",
            zIndex: 100,
            display: "flex",
            justifyContent: "flex-end",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: "100%",
              maxWidth: "640px",
              height: "100vh",
              background: "#FFFFFF",
              display: "flex",
              flexDirection: "column",
              boxShadow: "-8px 0 32px rgba(0,0,0,0.25)",
              animation: "enter 0.25s ease-out",
            }}
          >
            {/* Drawer Header */}
            <div
              style={{
                background: "#073D2B",
                color: "#FFFFFF",
                padding: "20px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                borderBottom: "1px solid #14593E",
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: "10px",
                    fontWeight: 700,
                    letterSpacing: "1px",
                    color: "var(--lime, #A3E635)",
                  }}
                >
                  KENYA AGRI-INVESTMENT ADVISORY
                </span>
                <h3 style={{ fontSize: "20px", fontWeight: 800, margin: "4px 0 0", color: "#FFFFFF" }}>
                  Frequently Asked Questions
                </h3>
                <p style={{ fontSize: "11.5px", color: "#D1FAE5", margin: "4px 0 0" }}>
                  Verified regulatory guidance on land leases, loans, crops, and export protocols.
                </p>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                aria-label="Close FAQ drawer"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  border: "none",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#FFFFFF",
                  cursor: "pointer",
                }}
              >
                <X size={18} />
              </button>
            </div>

            {/* Search and Filters Bar */}
            <div
              style={{
                padding: "16px 24px",
                background: "#F8FAFC",
                borderBottom: "1px solid #E2E8F0",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  background: "#FFFFFF",
                  border: "1px solid #CBD5E1",
                  borderRadius: "8px",
                  padding: "8px 12px",
                }}
              >
                <Search size={16} color="#64748B" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Filter questions by keyword…"
                  style={{
                    border: "none",
                    outline: "none",
                    fontSize: "12px",
                    width: "100%",
                    background: "transparent",
                  }}
                />
                {search && (
                  <button
                    onClick={() => setSearch("")}
                    style={{ background: "none", border: "none", color: "#94A3B8", cursor: "pointer" }}
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Category Chips */}
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  overflowX: "auto",
                  paddingBottom: "4px",
                  scrollbarWidth: "none",
                }}
              >
                {categories.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setSelectedCat(c.id)}
                    style={{
                      fontSize: "10px",
                      fontWeight: selectedCat === c.id ? 700 : 500,
                      padding: "4px 10px",
                      borderRadius: "14px",
                      border: selectedCat === c.id ? "1px solid #059669" : "1px solid #E2E8F0",
                      background: selectedCat === c.id ? "#065F38" : "#FFFFFF",
                      color: selectedCat === c.id ? "#FFFFFF" : "#475569",
                      whiteSpace: "nowrap",
                      cursor: "pointer",
                    }}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Scrollable Questions Body */}
            <div
              style={{
                padding: "20px 24px",
                overflowY: "auto",
                flex: 1,
              }}
            >
              <FaqAccordion items={filtered} />
            </div>

            {/* Drawer Footer */}
            <div
              style={{
                padding: "14px 24px",
                background: "#F8FAFC",
                borderTop: "1px solid #E2E8F0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: "11px", color: "#64748B" }}>
                Showing {filtered.length} of {FAQ_DATA.length} verified answers
              </span>
              <Link
                href="/faq"
                onClick={() => setIsOpen(false)}
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  color: "#059669",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "4px",
                }}
              >
                Full FAQ Directory Page <ArrowUpRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

// ============================================================
// DEDICATED FULL-PAGE FAQ VIEW (FOR /faq ROUTE)
// ============================================================

export function FaqPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [targetQuestionId, setTargetQuestionId] = useState<string>("");

  const categories = [
    { id: "all", label: "All Questions" },
    { id: "land", label: "Land & Leases" },
    { id: "finance", label: "Loans & Subsidies" },
    { id: "value-chains", label: "High-ROI Crops & Dairy" },
    { id: "export", label: "Exports & KEPHIS" },
    { id: "tax", label: "Taxes & Machinery" },
    { id: "coop", label: "Co-ops & Climate Risk" },
  ];

  const keywordSuggestions = [
    { label: "Foreigner Land Leases", query: "foreigner" },
    { label: "8% AFC Loans", query: "AFC" },
    { label: "Hass Avocado ROI", query: "avocado" },
    { label: "Subsidized Fertilizer", query: "fertilizer" },
    { label: "KEPHIS Permits", query: "KEPHIS" },
    { label: "Solar VAT Exemption", query: "VAT" },
    { label: "Dairy Breeds & Milk", query: "dairy" },
    { label: "DigiFarm *283#", query: "DigiFarm" },
  ];

  // Deep-link handling: Read ?id=..., ?q=..., and #hash on mount & popstate
  useEffect(() => {
    const handleUrlState = () => {
      const params = new URLSearchParams(window.location.search);
      const queryParamId = params.get("id");
      const querySearch = params.get("q");
      const hashId = window.location.hash.replace("#", "");

      const activeId = queryParamId || hashId;
      if (activeId) {
        setTargetQuestionId(activeId);
        // Find if this item belongs to a specific category
        const item = FAQ_DATA.find((x) => x.id === activeId);
        if (item) {
          // Keep activeCategory as "all" or matching so the question is visible
          setActiveCategory("all");
        }
      }
      if (querySearch) {
        setSearch(querySearch);
      }
    };

    handleUrlState();
    window.addEventListener("hashchange", handleUrlState);
    window.addEventListener("popstate", handleUrlState);
    return () => {
      window.removeEventListener("hashchange", handleUrlState);
      window.removeEventListener("popstate", handleUrlState);
    };
  }, []);

  // Filter items in real time
  const filteredItems = useMemo(() => {
    return FAQ_DATA.filter((item) => {
      const matchesCategory =
        activeCategory === "all" || item.category === activeCategory;
      const q = search.toLowerCase().trim();
      const matchesSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.answer.toLowerCase().includes(q) ||
        item.keyPoints?.some((pt) => pt.toLowerCase().includes(q)) ||
        item.tags?.some((t) => t.toLowerCase().includes(q)) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.officialSource?.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const selectQuickQuestion = (id: string) => {
    setTargetQuestionId(id);
    setActiveCategory("all");
    setSearch("");
    window.location.hash = id;
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  return (
    <>
      {/* Hero Section with Dedicated Search Bar */}
      <section
        className="page-hero"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(4,38,26,0.96), rgba(4,38,26,0.8)), url(/images/hero.jpg)",
          paddingBottom: "48px",
        }}
      >
        <div className="container">
          <p className="eyebrow" style={{ color: "var(--lime, #A3E635)" }}>
            <span
              style={{
                width: "5px",
                height: "5px",
                borderRadius: "50%",
                background: "currentColor",
                display: "inline-block",
              }}
            />
            AGRICULTURAL KNOWLEDGE &amp; INVESTOR ADVISORY DIRECTORY
          </p>
          <h1 style={{ fontSize: "38px", fontWeight: 900, marginBottom: "12px", color: "#FFFFFF" }}>
            Frequently Asked Questions
          </h1>
          <p style={{ maxWidth: "780px", color: "#E2E8F0", fontSize: "15px", lineHeight: 1.6, marginBottom: "28px" }}>
            Official regulatory answers for Kenyan farmers and investors on land tenure, 99-year leases, 8% AFC concessional loans, high-margin crops (Hass avocado, macadamia, dairy), subsidized fertilizer, and KEPHIS export certifications.
          </p>

          {/* Prominent FAQ Search Input */}
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: "14px",
              padding: "6px 8px 6px 18px",
              display: "flex",
              alignItems: "center",
              gap: "12px",
              boxShadow: "0 12px 36px rgba(0,0,0,0.35)",
              maxWidth: "760px",
              border: "2px solid rgba(163, 230, 53, 0.6)",
            }}
          >
            <Search size={22} color="#059669" style={{ flexShrink: 0 }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Filter FAQs by keyword e.g. foreigner lease, 8% loans, avocado ROI, CAN fertilizer..."
              style={{
                border: "none",
                outline: "none",
                fontSize: "14px",
                fontWeight: 500,
                color: "#0F172A",
                width: "100%",
                background: "transparent",
                padding: "8px 0",
              }}
              aria-label="Filter frequently asked questions by keyword"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                aria-label="Clear search input"
                style={{
                  background: "#F1F5F9",
                  border: "none",
                  borderRadius: "50%",
                  width: "28px",
                  height: "28px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#64748B",
                  cursor: "pointer",
                  flexShrink: 0,
                }}
              >
                <X size={15} />
              </button>
            )}
            <div
              style={{
                background: "#065F38",
                color: "#A3E635",
                fontSize: "11px",
                fontWeight: 700,
                padding: "8px 14px",
                borderRadius: "10px",
                whiteSpace: "nowrap",
                flexShrink: 0,
              }}
            >
              {filteredItems.length} {filteredItems.length === 1 ? "Result" : "Results"}
            </div>
          </div>

          {/* Keyword Tag Quick Filters */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: "8px",
              marginTop: "16px",
              maxWidth: "800px",
            }}
          >
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                letterSpacing: "0.5px",
                color: "var(--lime, #A3E635)",
                textTransform: "uppercase",
              }}
            >
              Suggested Keywords:
            </span>
            {keywordSuggestions.map((k) => {
              const isActive = search.toLowerCase() === k.query.toLowerCase();
              return (
                <button
                  key={k.label}
                  onClick={() => setSearch(isActive ? "" : k.query)}
                  style={{
                    fontSize: "11px",
                    fontWeight: 600,
                    padding: "4px 10px",
                    borderRadius: "20px",
                    border: isActive
                      ? "1px solid #A3E635"
                      : "1px solid rgba(255, 255, 255, 0.25)",
                    background: isActive
                      ? "rgba(163, 230, 53, 0.2)"
                      : "rgba(255, 255, 255, 0.08)",
                    color: isActive ? "#A3E635" : "#FFFFFF",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {k.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main FAQ Content Section */}
      <section className="section" style={{ background: "#F8FAFC", paddingTop: "32px", paddingBottom: "64px" }}>
        <div className="container">
          {/* Quick Actions Bar: Top 3 Investment FAQs */}
          <div
            style={{
              background: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "14px",
              padding: "20px 24px",
              marginBottom: "32px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "8px",
                marginBottom: "14px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Sparkles size={17} color="#059669" />
                <strong style={{ fontSize: "14px", fontWeight: 800, color: "#064E3B" }}>
                  Quick Actions · Top 3 Investor Questions
                </strong>
              </div>
              <span style={{ fontSize: "11.5px", color: "#64748B" }}>
                Click any prompt to instantly expand the verified policy
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
                gap: "12px",
              }}
            >
              {/* Question 1: Land Leases */}
              <button
                onClick={() => selectQuickQuestion("land-ownership-foreigners")}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  background:
                    targetQuestionId === "land-ownership-foreigners"
                      ? "#ECFDF5"
                      : "#F8FAFC",
                  border:
                    targetQuestionId === "land-ownership-foreigners"
                      ? "1.5px solid #059669"
                      : "1px solid #E2E8F0",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, color: "#059669", textTransform: "uppercase" }}>
                    1. Land &amp; Leases
                  </span>
                  <ArrowUpRight size={13} color="#059669" />
                </div>
                <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#0F172A", lineHeight: 1.35 }}>
                  Can foreigners or diaspora own/lease farmland in Kenya?
                </span>
                <span style={{ fontSize: "11px", color: "#64748B" }}>
                  Constitution Article 65 &bull; 99-Year Leasehold &bull; ArdhiSasa
                </span>
              </button>

              {/* Question 2: Loans */}
              <button
                onClick={() => selectQuickQuestion("access-low-interest-loans")}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  background:
                    targetQuestionId === "access-low-interest-loans"
                      ? "#ECFDF5"
                      : "#F8FAFC",
                  border:
                    targetQuestionId === "access-low-interest-loans"
                      ? "1.5px solid #059669"
                      : "1px solid #E2E8F0",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, color: "#059669", textTransform: "uppercase" }}>
                    2. Agri-Credit
                  </span>
                  <ArrowUpRight size={13} color="#059669" />
                </div>
                <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#0F172A", lineHeight: 1.35 }}>
                  How to access 8% AFC &amp; commercial bank agri-credit?
                </span>
                <span style={{ fontSize: "11px", color: "#64748B" }}>
                  AFC 8% fixed rate &bull; Equity Kilimo &bull; KCB &bull; DigiFarm
                </span>
              </button>

              {/* Question 3: High ROI Chains */}
              <button
                onClick={() => selectQuickQuestion("highest-roi-crops")}
                style={{
                  textAlign: "left",
                  padding: "12px 14px",
                  borderRadius: "10px",
                  background:
                    targetQuestionId === "highest-roi-crops"
                      ? "#ECFDF5"
                      : "#F8FAFC",
                  border:
                    targetQuestionId === "highest-roi-crops"
                      ? "1.5px solid #059669"
                      : "1px solid #E2E8F0",
                  cursor: "pointer",
                  display: "flex",
                  flexDirection: "column",
                  gap: "4px",
                  transition: "all 0.15s ease",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "10px", fontWeight: 700, color: "#059669", textTransform: "uppercase" }}>
                    3. High-ROI Crops &amp; Dairy
                  </span>
                  <ArrowUpRight size={13} color="#059669" />
                </div>
                <span style={{ fontSize: "12.5px", fontWeight: 700, color: "#0F172A", lineHeight: 1.35 }}>
                  Which agricultural value chains offer the highest ROI?
                </span>
                <span style={{ fontSize: "11px", color: "#64748B" }}>
                  Hass Avocado 50%+ margins &bull; Silage Dairy &bull; Macadamia
                </span>
              </button>
            </div>
          </div>

          {/* Category Tabs & Active Search Reset */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "12px",
              marginBottom: "20px",
            }}
          >
            <div
              style={{
                display: "flex",
                gap: "6px",
                flexWrap: "wrap",
              }}
            >
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setActiveCategory(c.id)}
                  style={{
                    fontSize: "12px",
                    fontWeight: activeCategory === c.id ? 700 : 500,
                    padding: "6px 14px",
                    borderRadius: "20px",
                    border:
                      activeCategory === c.id
                        ? "1px solid #059669"
                        : "1px solid #CBD5E1",
                    background: activeCategory === c.id ? "#065F38" : "#FFFFFF",
                    color: activeCategory === c.id ? "#FFFFFF" : "#334155",
                    cursor: "pointer",
                    transition: "all 0.15s ease",
                  }}
                >
                  {c.label}
                </button>
              ))}
            </div>

            {/* Clear Filters / Result Status */}
            {(search || activeCategory !== "all") && (
              <button
                onClick={() => {
                  setSearch("");
                  setActiveCategory("all");
                }}
                style={{
                  fontSize: "11.5px",
                  fontWeight: 600,
                  color: "#059669",
                  background: "#ECFDF5",
                  border: "1px solid #A7F3D0",
                  padding: "5px 12px",
                  borderRadius: "8px",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                }}
              >
                <X size={13} /> Reset Filters ({filteredItems.length} showing)
              </button>
            )}
          </div>

          {/* Accordion Questions List */}
          <FaqAccordion
            items={filteredItems}
            targetId={targetQuestionId}
            highlightId={targetQuestionId}
            allowMultiple={true}
          />

          {/* Helpful Advisory Contact Card */}
          <div
            style={{
              marginTop: "48px",
              background: "#073D2B",
              borderRadius: "16px",
              padding: "28px 32px",
              color: "#FFFFFF",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "20px",
            }}
          >
            <div style={{ maxWidth: "600px" }}>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 700,
                  letterSpacing: "0.8px",
                  color: "var(--lime, #A3E635)",
                  textTransform: "uppercase",
                }}
              >
                UNANSWERED QUESTION OR BESPOKE ADVISORY?
              </span>
              <h3 style={{ fontSize: "20px", fontWeight: 800, margin: "6px 0 8px", color: "#FFFFFF" }}>
                Connect with County Extension &amp; Agribusiness Officers
              </h3>
              <p style={{ fontSize: "13px", color: "#D1FAE5", margin: 0, lineHeight: 1.5 }}>
                Get tailored guidance on land title searches, soil lab sampling, warehouse receipt financing, or export certification for your specific farm location across all 47 counties.
              </p>
            </div>

            <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
              <Link
                href="/counties"
                style={{
                  background: "#A3E635",
                  color: "#04261A",
                  fontWeight: 800,
                  fontSize: "13px",
                  padding: "10px 18px",
                  borderRadius: "10px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  textDecoration: "none",
                }}
              >
                Explore 47 Counties <ArrowUpRight size={15} />
              </Link>
              <Link
                href="/roadmap"
                style={{
                  background: "rgba(255,255,255,0.15)",
                  color: "#FFFFFF",
                  fontWeight: 700,
                  fontSize: "13px",
                  padding: "10px 18px",
                  borderRadius: "10px",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "6px",
                  textDecoration: "none",
                }}
              >
                Agri-Roadmap Generator <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

