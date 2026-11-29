import { useState } from "react";
import { Link, useParams, useLocation } from "wouter";
import {
  ArrowUpRight,
  Search,
  Sprout,
  MapPin,
  BookOpen,
  Check,
  Truck,
  ShieldCheck,
  Bookmark,
  PackageCheck,
  Plane,
  Globe2,
  FileCheck2,
} from "lucide-react";
import { sectors, institutions, funding, navigation, telecomPartnerships, bankPartnerships } from "../lib/data";
import { PageHero, ButtonLink, Notice, SectionHeading } from "../components/layout";
import { useGatewayActions } from "../queries/gateway";
import { authClient } from "../lib/auth";
import { Field } from "./account";
import { PARTNER_LOGOS } from "../components/partner-logos";
import { FaqSection } from "../components/Faq";
import {
  KnowledgeCentre,
  SustainableAgricultureCentre,
} from "../components/KenyaOneKnowledge";
import {
  OrganizationsDirectory,
  WeatherClimateCenter,
} from "../components/KenyaOneServices";
import {
  InteractiveCropCalendar,
  InteractiveFarmBudgetCalculator,
  LivestockManagementPlanner,
} from "../components/KenyaOneTools";
export function Sectors() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const filtered = sectors.filter(
    (s) =>
      (category === "All" || s.category === category) &&
      `${s.name} ${s.topics.join(" ")}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageHero
        eyebrow="EXPLORE KENYA’S AGRICULTURAL ECONOMY"
        title="Many sectors. Limitless potential."
        description="Find production guidance, business planning and official resources across all 24 agricultural hubs."
      />
      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <div className="filter-search">
              <Search size={18} />
              <input
                aria-label="Search farming sectors"
                placeholder="Find a farming sector…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              aria-label="Sector category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All</option>
              {[...new Set(sectors.map((s) => s.category))].map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </div>
          <div className="sector-directory">
            {filtered.map((s) => (
              <Link href={`/sectors/${s.slug}`} key={s.slug} className="sector-directory-card">
                <img src={s.image} alt={s.name} loading="lazy" />
                <div>
                  <span className="mini-label">{s.category}</span>
                  <h3>{s.name}</h3>
                  <p>{s.description}</p>
                  <span className="text-link">
                    Explore sector <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          {!filtered.length && (
            <p className="empty-state">No matching sectors. Try a broader search.</p>
          )}
        </div>
      </section>
    </>
  );
}
export function SectorDetail() {
  const { slug } = useParams<{ slug: string }>();
  const s = sectors.find((s) => s.slug === slug);
  const [tab, setTab] = useState("Overview");
  if (!s) return <NotFound />;
  return (
    <>
      <PageHero
        eyebrow={`${s.category} · KENYA AGRICULTURE GATEWAY`}
        title={s.name}
        description={s.description}
        image={s.image}
      >
        <ButtonLink href="/start">Plan your business</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container">
          <div className="tabs sector-tabs">
            {["Overview", "Varieties & Husbandry", "Future Agri-Tech & Off-Takers", "Finance & Partners", "Learning & resources"].map(
              (t) => (
                <button key={t} className={tab === t ? "active" : ""} onClick={() => setTab(t)}>
                  {t}
                </button>
              ),
            )}
          </div>
          {tab === "Overview" ? (
            <>
              <div className="sector-detail-layout">
                <div>
                  <p className="eyebrow">
                    <MapPin size={14} />
                    REGIONAL CONTEXT & AGRO-ECOLOGICAL BELT
                  </p>
                  <h2>{s.regions}</h2>
                  <p>
                    Build the right foundation before you invest. Local climate, soil type, water availability,
                    regulations and commercial off-taker access dictate viability.
                  </p>
                  {s.spacingAndDensity && (
                    <div style={{ background: "#F0FDF4", border: "1px solid #BBF7D0", padding: "12px 16px", borderRadius: "10px", marginTop: "14px" }}>
                      <strong style={{ color: "#166534", fontSize: "12px" }}>Planting Architecture: </strong>
                      <span style={{ fontSize: "12.5px", color: "#1E293B" }}>{s.spacingAndDensity}</span>
                    </div>
                  )}
                </div>
                <img src={s.image} alt={`Explore ${s.name}`} loading="lazy" style={{ borderRadius: "16px", objectFit: "cover", maxHeight: "320px", width: "100%" }} />
              </div>
              <SectionHeading
                eyebrow="VALUE CHAIN PILLARS"
                title="A complete commercial perspective."
              />
              <div className="topic-grid">
                {s.topics.map((t, i) => (
                  <Link href="/training" className="topic-card" key={t}>
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <h3>{t}</h3>
                    <ArrowUpRight size={16} />
                  </Link>
                ))}
              </div>
            </>
          ) : tab === "Varieties & Husbandry" ? (
            <>
              <SectionHeading
                eyebrow="COMMERCIAL GERMPLASM & CULTIVARS"
                title={`High-Yield Varieties & Husbandry for ${s.name}`}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "18px", marginBottom: "28px" }}>
                <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "16px", border: "1.5px solid #E2E8F0" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#034E32", marginBottom: "12px" }}>
                    🌱 Proven Commercial Varieties in Kenya
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: "18px", display: "flex", flexDirection: "column", gap: "8px", fontSize: "13px", color: "#1E293B" }}>
                    {(s.varieties || ["Highland Certified Commercial Hybrid", "Drought Resilient Sub-County Cultivar", "KALRO Tested Clonal Stock"]).map((v, idx) => (
                      <li key={idx}><strong>{v}</strong></li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "16px", border: "1.5px solid #E2E8F0" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#034E32", marginBottom: "12px" }}>
                    📐 Spacing &amp; Plant Density per Acre
                  </h3>
                  <p style={{ fontSize: "13px", color: "#334155", lineHeight: "1.6" }}>
                    {s.spacingAndDensity || "Calibrated according to rainfall belt and mechanization turning radius. Consult ward extension officer for contour terracing."}
                  </p>
                </div>

                <div style={{ background: "#FFFFFF", padding: "20px", borderRadius: "16px", border: "1.5px solid #E2E8F0" }}>
                  <h3 style={{ fontSize: "16px", fontWeight: 800, color: "#034E32", marginBottom: "12px" }}>
                    🛡️ IPM Crop Protection &amp; Spray Program
                  </h3>
                  <p style={{ fontSize: "13px", color: "#334155", lineHeight: "1.6" }}>
                    {s.sprayProgram || "Integrated Pest Management (IPM) focusing on biological bio-pesticides, pheromone delta traps, and strict adherence to KEPHIS / GlobalGAP MRL limits."}
                  </p>
                </div>
              </div>
            </>
          ) : tab === "Future Agri-Tech & Off-Takers" ? (
            <>
              <SectionHeading
                eyebrow="NEXT-GEN KENYAN AGRICULTURE"
                title={`Future Agriculture Technologies & Off-Takers for ${s.name}`}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "20px", marginBottom: "28px" }}>
                <div style={{ background: "linear-gradient(135deg, #042E1F, #064E3B)", color: "#FFFFFF", padding: "22px", borderRadius: "18px" }}>
                  <div style={{ fontSize: "12px", fontWeight: 800, color: "#D6F17A", textTransform: "uppercase", marginBottom: "8px" }}>
                    🚀 Precision Agriculture Tech
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#FFFFFF", marginBottom: "14px" }}>
                    Next-Gen Innovations Active in Kenya
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {(s.futureAgriTech || [
                      "Autonomous drone spraying corridors (KCAA Part 102 certified)",
                      "LoRaWAN multi-depth soil moisture and EC probes",
                      "Solar cold-rooms with Phase Change Material (PCM) thermal batteries",
                      "Circular Black Soldier Fly (BSF) bio-waste upcycling",
                      "Satellite multispectral NDVI crop health monitoring"
                    ]).map((tech, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "12.5px", background: "rgba(255,255,255,0.08)", padding: "8px 12px", borderRadius: "8px" }}>
                        <span style={{ color: "#D6F17A" }}>&bull;</span>
                        <span>{tech}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div style={{ background: "#FFFFFF", padding: "22px", borderRadius: "18px", border: "1.5px solid #E2E8F0" }}>
                  <div style={{ fontSize: "12px", fontWeight: 800, color: "#059669", textTransform: "uppercase", marginBottom: "8px" }}>
                    🤝 Contracted Market Demand
                  </div>
                  <h3 style={{ fontSize: "18px", fontWeight: 800, color: "#0F172A", marginBottom: "14px" }}>
                    Verified Institutional Off-Takers
                  </h3>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                    {(s.offTakers || [
                      "Kakuzi Plc & AFA Licensed Export Consolidators",
                      "Brookside Dairy & New KCC Aggregation Chilling Hubs",
                      "Unga Farm Care Kenya & National Silos",
                      "Nairobi & Mombasa High-Volume Wholesale Terminals"
                    ]).map((ot, idx) => (
                      <div key={idx} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "12.5px", background: "#F8FAFC", padding: "10px 14px", borderRadius: "10px", border: "1px solid #E2E8F0" }}>
                        <strong>{ot}</strong>
                        <span style={{ fontSize: "10px", fontWeight: 800, color: "#0284C7", background: "rgba(14, 165, 233, 0.12)", padding: "2px 6px", borderRadius: "4px" }}>
                          VERIFIED OFF-TAKE
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          ) : tab === "Finance & Partners" ? (
            <>
              <SectionHeading
                eyebrow="ACCREDITED COMMERCIAL LENDERS"
                title={`Financing & Banking Partners for ${s.name}`}
              />
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px", marginBottom: "28px" }}>
                {[
                  { key: "equity", name: "Equity Bank", program: "Kilimo Biashara Facility", logo: PARTNER_LOGOS.equity },
                  { key: "kcb", name: "KCB Bank", program: "MobiGrow Agricultural Credit", logo: PARTNER_LOGOS.kcb },
                  { key: "coop", name: "Co-op Bank", program: "Wezesha Agri & SACCO Support", logo: PARTNER_LOGOS.coop },
                  { key: "afc", name: "AFC Kenya", program: "Government Concession Loans (8% p.a.)", logo: PARTNER_LOGOS.afc },
                  { key: "stanbic", name: "Stanbic Bank", program: "Structured Agri-Export Finance", logo: PARTNER_LOGOS.stanbic },
                  { key: "digifarm", name: "DigiFarm Safaricom", program: "USSD *283# Inputs & Micro-Credit", logo: PARTNER_LOGOS.digifarm },
                ].map((partner) => {
                  const LogoComponent = partner.logo;
                  return (
                    <div
                      key={partner.key}
                      style={{
                        background: "#FFFFFF",
                        border: "1.5px solid #E2E8F0",
                        borderRadius: "14px",
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "10px",
                        alignItems: "center",
                        textAlign: "center",
                      }}
                    >
                      <div style={{ height: "45px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        {LogoComponent && <LogoComponent size={32} />}
                      </div>
                      <div>
                        <div style={{ fontSize: "14px", fontWeight: 800, color: "#0F172A" }}>{partner.name}</div>
                        <div style={{ fontSize: "11px", color: "#059669", fontWeight: 700 }}>{partner.program}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <h2>Learn from the right sources.</h2>
              <div className="resource-grid">
                <Link className="resource-card" href="/training">
                  <BookOpen size={25} />
                  <h3>Practical learning guides</h3>
                  <p>Explore business, production and export planning guides.</p>
                </Link>
                <a className="resource-card" href={s.source} target="_blank" rel="noreferrer">
                  <ShieldCheck size={25} />
                  <h3>Official technical resources</h3>
                  <p>
                    Visit the relevant institution for current publications and specialist guidance.
                  </p>
                </a>
                <Link className="resource-card" href="/smart-farming">
                  <Sprout size={25} />
                  <h3>Ask Shamba AI</h3>
                  <p>Get general guidance, not diagnoses or regulated professional advice.</p>
                </Link>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
export function Government() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All services");
  const filtered = institutions.filter(
    (s) =>
      (category === "All services" || s.category === category) &&
      `${s.name} ${s.short} ${s.description}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageHero
        eyebrow="OFFICIAL GOVERNMENT AGRICULTURAL SERVICES"
        title="Official institutions. Real farmer support."
        description="Connect directly with verified Kenyan public agencies, regulatory boards, certified seed registries, and plant health inspectorates."
      />
      <section className="section">
        <div className="container">
          <Notice>
            Kenya Agriculture Gateway connects farmers directly with official state institutions. Verified regulatory links, certified seed catalogs, and official applications are accessed via the respective institutional portal.
          </Notice>
          <div className="filter-bar">
            <div className="filter-search">
              <Search size={18} />
              <input
                aria-label="Search government institutions"
                placeholder="Search KALRO, KEPHIS, KDB, AFA, NCPB, TBK, CBK…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              aria-label="Service category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All services</option>
              {[...new Set(institutions.map((s) => s.category))].map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>
          <div className="institution-directory">
            {filtered.map((s) => {
              const LogoComp = s.logoKey ? PARTNER_LOGOS[s.logoKey] : null;
              return (
                <article className="resource-card" key={s.short} style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ marginBottom: "14px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    {LogoComp ? (
                      <LogoComp size={36} />
                    ) : (
                      <span className="institution-monogram">{s.short}</span>
                    )}
                    <span className="mini-label">{s.category}</span>
                  </div>
                  <h3 style={{ fontSize: "17px", fontWeight: 700, margin: "4px 0 8px" }}>{s.name}</h3>
                  <p style={{ fontSize: "13px", color: "var(--sub)", lineHeight: 1.5, flex: 1 }}>{s.description}</p>
                  <p className="source-line" style={{ marginTop: "12px" }}>
                    Official state corporation · Republic of Kenya
                    <br />
                    Portal verified &amp; active
                  </p>
                  <a className="button secondary" href={s.url} target="_blank" rel="noreferrer" style={{ marginTop: "8px" }}>
                    Access official portal <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
          {!filtered.length && <p className="empty-state">No institutions match this search.</p>}
        </div>
      </section>
    </>
  );
}

export function Finance() {
  const a = useGatewayActions();
  const { data: session } = authClient.useSession();
  const [, navigate] = useLocation();
  const [saved, setSaved] = useState<string[]>([]);
  const [financeTab, setFinanceTab] = useState<"banks" | "telcos" | "funding">("banks");

  return (
    <>
      <PageHero
        eyebrow="KENYA AGRI-FINANCE &amp; TELECOMMUNICATIONS PARTNERSHIPS"
        title="Capital, mobile tools &amp; banking for Kenyan farmers."
        description="Official partnerships between commercial banks, telecommunications operators, and farmers — featuring concessional credit, DigiFarm input loans, tractor financing, and cooperative bulk aggregation."
      />
      <section className="section">
        <div className="container">
          {/* Partnership Tabs */}
          <div className="tabs" style={{ marginBottom: "24px" }}>
            <button
              className={financeTab === "banks" ? "active" : ""}
              onClick={() => setFinanceTab("banks")}
            >
              Commercial Banks &amp; Agri-Lending ({bankPartnerships.length})
            </button>
            <button
              className={financeTab === "telcos" ? "active" : ""}
              onClick={() => setFinanceTab("telcos")}
            >
              Telecommunication Partnerships ({telecomPartnerships.length})
            </button>
            <button
              className={financeTab === "funding" ? "active" : ""}
              onClick={() => setFinanceTab("funding")}
            >
              Concessional Government &amp; Seed Programs ({funding.length})
            </button>
          </div>

          {/* TAB 1: COMMERCIAL BANKS & FINANCIAL INSTITUTIONS */}
          {financeTab === "banks" && (
            <div>
              <div style={{ marginBottom: "20px" }}>
                <SectionHeading
                  eyebrow="COMMERCIAL &amp; CONCESSIONAL LENDING"
                  title="Official Kenyan Banks Partnering with Farmers"
                />
                <p style={{ color: "var(--sub)", fontSize: "14px", marginTop: "4px" }}>
                  Direct agri-finance facilities for seasonal working capital, tractor mechanization, pedigree dairy cattle, and cooperative bulk clearing.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "20px",
                }}
              >
                {bankPartnerships.map((b) => {
                  const LogoComp = PARTNER_LOGOS[b.logoKey];
                  return (
                    <article
                      key={b.name}
                      className="resource-card"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        background: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid var(--border)",
                        padding: "20px",
                      }}
                    >
                      {/* Bank Logo Header */}
                      <div
                        style={{
                          marginBottom: "16px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        {LogoComp ? <LogoComp size={38} /> : <strong>{b.name}</strong>}
                        <span className="mini-label" style={{ fontSize: "10px" }}>{b.tag}</span>
                      </div>

                      <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 6px" }}>
                        {b.program}
                      </h3>
                      <div
                        style={{
                          display: "inline-block",
                          padding: "4px 8px",
                          borderRadius: "4px",
                          background: "#ECFDF5",
                          color: "#065F38",
                          fontSize: "11px",
                          fontWeight: 700,
                          marginBottom: "12px",
                          alignSelf: "flex-start",
                        }}
                      >
                        Rate: {b.interestRate}
                      </div>

                      <p style={{ fontSize: "13px", color: "var(--sub)", lineHeight: 1.5, marginBottom: "14px" }}>
                        {b.description}
                      </p>

                      <div style={{ marginBottom: "16px", flex: 1 }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text)", textTransform: "uppercase" }}>
                          Target Farmers &amp; Value Chains:
                        </span>
                        <p style={{ fontSize: "12px", color: "#475569", margin: "4px 0 10px" }}>
                          {b.targetFarmers}
                        </p>

                        <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text)", textTransform: "uppercase" }}>
                          Key Products:
                        </span>
                        <ul style={{ margin: "6px 0 0 16px", padding: 0, fontSize: "12px", color: "#334155" }}>
                          {b.products.map((p, idx) => (
                            <li key={idx} style={{ marginBottom: "4px" }}>{p}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="resource-actions" style={{ marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #F1F5F9" }}>
                        <a className="button" href={b.url} target="_blank" rel="noreferrer">
                          Apply with {b.name.split(" ")[0]} <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 2: TELECOMMUNICATION PARTNERSHIPS */}
          {financeTab === "telcos" && (
            <div>
              <div style={{ marginBottom: "20px" }}>
                <SectionHeading
                  eyebrow="DIGITAL AGRI-PLATFORMS &amp; USSD"
                  title="Telecommunication Partnerships for Smallholder Farmers"
                />
                <p style={{ color: "var(--sub)", fontSize: "14px", marginTop: "4px" }}>
                  Empowering rural farmers with mobile input loans, instant off-take payments, weather SMS alerts, and smart farm IoT telemetry.
                </p>
              </div>

              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                  gap: "20px",
                }}
              >
                {telecomPartnerships.map((t) => {
                  const LogoComp = PARTNER_LOGOS[t.logoKey];
                  return (
                    <article
                      key={t.name}
                      className="resource-card"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        background: "#ffffff",
                        borderRadius: "12px",
                        border: "1px solid var(--border)",
                        padding: "20px",
                      }}
                    >
                      <div
                        style={{
                          marginBottom: "16px",
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          flexWrap: "wrap",
                          gap: "8px",
                        }}
                      >
                        {LogoComp ? <LogoComp size={38} /> : <strong>{t.name}</strong>}
                        <span
                          style={{
                            background: "#084E2C",
                            color: "#FEF08A",
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontFamily: "monospace",
                            fontWeight: 800,
                            fontSize: "13px",
                          }}
                        >
                          Dial {t.ussd}
                        </span>
                      </div>

                      <h3 style={{ fontSize: "18px", fontWeight: 700, margin: "0 0 4px" }}>
                        {t.brand}
                      </h3>
                      <p style={{ fontSize: "12px", color: "var(--primary)", fontWeight: 600, margin: "0 0 12px" }}>
                        {t.tagline}
                      </p>

                      <p style={{ fontSize: "13px", color: "var(--sub)", lineHeight: 1.5, marginBottom: "14px" }}>
                        {t.description}
                      </p>

                      <div style={{ marginBottom: "16px", flex: 1 }}>
                        <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text)", textTransform: "uppercase" }}>
                          Farmer &amp; Cooperative Benefits:
                        </span>
                        <ul style={{ margin: "6px 0 0 16px", padding: 0, fontSize: "12px", color: "#334155" }}>
                          {t.farmerBenefits.map((fb, idx) => (
                            <li key={idx} style={{ marginBottom: "5px" }}>{fb}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="resource-actions" style={{ marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #F1F5F9" }}>
                        <a className="button" href={t.url} target="_blank" rel="noreferrer">
                          Explore {t.brand} <ArrowUpRight size={16} />
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          {/* TAB 3: CONCESSIONAL FUNDING DIRECTORY */}
          {financeTab === "funding" && (
            <div>
              <div style={{ marginBottom: "20px" }}>
                <SectionHeading
                  eyebrow="VERIFIED FUNDING ROUNDS"
                  title="Official Agricultural Credit &amp; Input Windows"
                />
              </div>

              <div className="finance-directory">
                {funding.map((f) => {
                  const LogoComp = f.logoKey ? PARTNER_LOGOS[f.logoKey] : null;
                  return (
                    <article className="resource-card" key={f.title}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
                        {LogoComp ? <LogoComp size={34} /> : null}
                        <span className="mini-label">{f.tag}</span>
                      </div>
                      <h2>{f.title}</h2>
                      <p>{f.description}</p>
                      <dl>
                        <dt>Eligibility</dt>
                        <dd>{f.eligibility}</dd>
                        <dt>Documents to prepare</dt>
                        <dd>{f.documents}</dd>
                        <dt>Deadline &amp; terms</dt>
                        <dd>{f.deadline}</dd>
                      </dl>
                      <div className="resource-actions">
                        <a className="button" href={f.url} target="_blank" rel="noreferrer">
                          Open official application <ArrowUpRight size={17} />
                        </a>
                        <button
                          className="button secondary"
                          disabled={a.save.isPending || saved.includes(f.title)}
                          onClick={async () => {
                            if (!session) {
                              navigate("/sign-in");
                              return;
                            }
                            try {
                              await a.save.mutateAsync({ title: f.title, url: f.url });
                              setSaved([...saved, f.title]);
                            } catch {}
                          }}
                        >
                          <Bookmark size={16} />
                          {saved.includes(f.title)
                            ? "Saved to dashboard"
                            : a.save.isPending
                              ? "Saving…"
                              : "Save resource"}
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          )}

          <div style={{ marginTop: "24px" }}>
            <Notice>
              All agricultural loans and input credits are subject to provider terms, credit appraisal, and KYC requirements. Always verify loan amortization schedules and avoid unregulated mobile lenders.
            </Notice>
          </div>

          <div style={{ marginTop: "48px", paddingTop: "32px", borderTop: "1px solid var(--border)" }}>
            <FaqSection
              eyebrow="AGRI-FINANCE COMMON QUERIES"
              title="Agricultural Investment &amp; Credit FAQs"
              description="Authoritative regulatory answers on collateral, loan eligibility, subsidized fertilizer e-vouchers, and agricultural insurance."
              initialCategory="finance"
              limit={4}
            />
          </div>
        </div>
      </section>
    </>
  );
}
export function Logistics() {
  const a = useGatewayActions();
  const { data: session } = authClient.useSession();
  const [, navigate] = useLocation();
  const [saved, setSaved] = useState(false);
  return (
    <>
      <PageHero
        eyebrow="AGRICULTURAL LOGISTICS & SUPPLY CHAIN"
        title="From your farm. To their doorstep."
        description="Plan safe handling, transport and market access. Start with a clear delivery brief."
      />
      <section className="section">
        <div className="container logistics-detail">
          <div>
            <SectionHeading
              eyebrow="CONNECTING EVERY STEP"
              title="Make the journey part of your plan."
            />
            <div className="logistics-checklist">
              {[
                {
                  title: "Farm-to-market transport",
                  text: "Confirm collection dates, vehicle capacity, loading and safe handling.",
                  icon: Truck,
                },
                {
                  title: "Cold chain & milk collection",
                  text: "Define product-specific temperature requirements with a qualified provider.",
                  icon: PackageCheck,
                },
                {
                  title: "Storage & aggregation",
                  text: "Check hygiene, quality control, storage terms and product segregation.",
                  icon: ShieldCheck,
                },
                {
                  title: "Export & cargo operations",
                  text: "Confirm phytosanitary, customs, destination and packing requirements.",
                  icon: Plane,
                },
              ].map(({ title, text, icon: Icon }) => (
                <div key={title}>
                  <Icon size={27} />
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <Notice>
              Provider directories, quotes, route estimates and shipment tracking are not connected.
              No illustrative facility is presented as verified.
            </Notice>
            <ButtonLink href="/counties" secondary>
              Explore county geography
            </ButtonLink>
          </div>
          <div className="resource-card">
            <h2>Plan a delivery request</h2>
            <p>
              This saves a private planning record. It is not sent to a transporter and does not
              create a booking.
            </p>
            {saved ? (
              <output className="form-success">
                <Check size={18} />
                Request saved as unassigned. View it in your dashboard.
              </output>
            ) : (
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (!session) {
                    navigate("/sign-in");
                    return;
                  }
                  const f = new FormData(e.currentTarget);
                  try {
                    await a.delivery.mutateAsync({
                      origin: String(f.get("origin")),
                      destination: String(f.get("destination")),
                      cargo: String(f.get("cargo")),
                      quantity: String(f.get("quantity")),
                      date: String(f.get("date")),
                    });
                    setSaved(true);
                  } catch {}
                }}
              >
                <Field name="origin" label="Collection location" placeholder="Farm or county" />
                <Field
                  name="destination"
                  label="Destination"
                  placeholder="Market or buyer location"
                />
                <Field
                  name="cargo"
                  label="Cargo & handling needs"
                  placeholder="e.g. chilled milk"
                />
                <Field name="quantity" label="Quantity or weight" placeholder="e.g. 500 litres" />
                <Field
                  name="date"
                  label="Planned collection date"
                  type="date"
                  min={new Date().toISOString().slice(0, 10)}
                />
                {a.delivery.error && (
                  <p className="form-error" role="alert">
                    {a.delivery.error.message}
                  </p>
                )}
                <button className="button" disabled={a.delivery.isPending}>
                  {a.delivery.isPending
                    ? "Saving…"
                    : session
                      ? "Save delivery request"
                      : "Sign in to save request"}
                  <ArrowUpRight size={16} />
                </button>
              </form>
            )}
            <Link href="/dashboard" className="text-link">
              View my requests <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
export function ExportKenya() {
  return (
    <>
      <PageHero
        eyebrow="EXPORT KENYA TO THE WORLD"
        title="Local roots. Global reach."
        description="Prepare Kenyan coffee, tea, flowers and fresh produce for international markets."
        image="/images/flowers.png"
      >
        <ButtonLink href="/marketplace">Explore producer connections</ButtonLink>
      </PageHero>
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="BEFORE YOUR FIRST SHIPMENT"
            title="Build your export readiness."
          />
          <div className="export-readiness">
            {[
              {
                title: "Know your destination",
                text: "Check product rules, buyer requirements and the specific destination market.",
                icon: Globe2,
              },
              {
                title: "Document quality & origin",
                text: "Maintain traceability, testing, certifications and accurate product specifications.",
                icon: FileCheck2,
              },
              {
                title: "Verify plant health requirements",
                text: "Consult KEPHIS directly for phytosanitary rules and applicable certification.",
                icon: ShieldCheck,
              },
              {
                title: "Protect the journey",
                text: "Agree packaging, temperature control, cargo handling and shipping responsibilities.",
                icon: Plane,
              },
            ].map(({ title, text, icon: Icon }, i) => (
              <div className="resource-card" key={title}>
                <Icon size={27} />
                <span className="mini-label">STEP 0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            ))}
          </div>
          <div className="resource-actions">
            <a href="https://www.kephis.go.ke/" className="button" target="_blank" rel="noreferrer">
              Plant health & export guidance <ArrowUpRight size={16} />
            </a>
            <ButtonLink href="/training?course=2" secondary>
              Export readiness learning guide
            </ButtonLink>
          </div>
          <Notice>
            Exporter verification, certifications, real buyer demand and export-destination datasets
            are not connected. Do not treat this guide as approval to export or proof of compliance.
          </Notice>
        </div>
      </section>
    </>
  );
}
export function News() {
  const [search, setSearch] = useState("");
  const filtered = institutions.filter((i) =>
    `${i.name} ${i.category}`.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageHero
        eyebrow="AGRICULTURAL NEWS & ANNOUNCEMENTS"
        title="Go straight to the source."
        description="Follow official institutions for current announcements, policy and sector resources."
      />
      <section className="section">
        <div className="container">
          <Notice>
            No licensed news API or authorized RSS integration is connected. This page lists source
            websites, not current news articles. We do not fabricate stories or repackage old
            announcements as new.
          </Notice>
          <div className="filter-bar">
            <div className="filter-search">
              <Search size={18} />
              <input
                aria-label="Filter announcement sources"
                placeholder="Filter source or sector…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
          <div className="news-links">
            {filtered.map((s, i) => (
              <a href={s.url} target="_blank" rel="noreferrer" key={s.short}>
                <span className="news-index">0{i + 1}</span>
                <div>
                  <span className="mini-label">OFFICIAL SOURCE · {s.category}</span>
                  <h3>{s.name}</h3>
                  <p>Open the original website for dated announcements and publications.</p>
                </div>
                <ArrowUpRight size={22} />
              </a>
            ))}
          </div>
          {!filtered.length && <p className="empty-state">No source matches your search.</p>}
        </div>
      </section>
    </>
  );
}
export function SearchPage() {
  const initial = new URLSearchParams(window.location.search).get("q") || "";
  const [q, setQ] = useState(initial);
  const list = [
    ...sectors.map((s) => ({ title: s.name, text: s.description, url: `/sectors/${s.slug}` })),
    ...institutions.map((s) => ({ title: s.name, text: s.description, url: "/government" })),
    ...navigation.map(([title, url]) => ({
      title,
      text: "Explore Kenya Agriculture Gateway",
      url,
    })),
  ].filter((i) => `${i.title} ${i.text}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHero
        eyebrow="FIND YOUR NEXT OPPORTUNITY"
        title="What would you like to explore?"
        description="Search sector guides, services and gateway resources."
      />
      <div className="container section">
        <div className="filter-bar">
          <div className="filter-search">
            <Search size={18} />
            <input
              aria-label="Search all resources"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search agriculture…"
            />
          </div>
        </div>
        <p className="muted">
          {list.length} resource results · marketplace listings have their own live search
        </p>
        <div className="search-results">
          {list.map((r, i) => (
            <Link key={i} href={r.url}>
              <div>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </div>
              <ArrowUpRight size={20} />
            </Link>
          ))}
        </div>
        {!list.length && (
          <p className="empty-state">No matches. Try a sector such as dairy, tea or coffee.</p>
        )}
      </div>
    </>
  );
}
export function Legal() {
  const [path] = useLocation();
  const privacy = path === "/privacy";
  const terms = path === "/terms";
  return (
    <>
      <PageHero
        eyebrow="CREDIBILITY & TRANSPARENCY"
        title={
          privacy
            ? "Your data. Your choices."
            : terms
              ? "Use the gateway responsibly."
              : "An independent gateway to Kenya’s agricultural future."
        }
        description="Clear about what we offer, where our information comes from and what still needs to be connected."
      />
      <article className="container section prose">
        {privacy ? (
          <>
            <h2>Privacy notice — preview platform</h2>
            <p>
              We store account details, farm profiles, listings, enquiries, saved resources and
              delivery planning records in the managed application database. Passwords are processed
              by the authentication system and are not displayed to operators. Public listings
              expose product information only after moderation; profiles and delivery requests are
              private to the signed-in account.
            </p>
            <h3>AI and analytics</h3>
            <p>
              Questions submitted to Shamba AI are processed by the provisioned AI gateway. Do not
              submit sensitive personal, financial or government authentication information. The
              platform includes its standard analytics integration. Learning progress is stored
              locally in your browser; authentication uses session cookies or bearer tokens.
            </p>
            <h3>Before public operation</h3>
            <p>
              The operator must supply its legal identity, contact information, retention periods,
              data-subject request process and applicable Kenyan data-protection compliance notices.
              No operator contact has been provided. Do not use this preview for sensitive or
              regulated data.
            </p>
          </>
        ) : terms ? (
          <>
            <h2>Independent platform, not official government</h2>
            <p>
              This gateway does not represent any government agency, issue permits or guarantee
              support. Official authentication and applications take place on authentic
              institutional websites.
            </p>
            <h3>Responsible trading</h3>
            <p>
              Marketplace moderation is not seller identity verification. Verify counterparties,
              product quality, regulatory requirements and payment terms independently. Payments,
              escrow and shipping bookings are not integrated. Illustrative listings cannot be
              ordered or enquired upon.
            </p>
            <h3>Information and estimates</h3>
            <p>
              Learning guides, planning allocations and AI output are general information, not
              professional advice or guaranteed outcomes. Obtain local supplier quotations and
              qualified technical, financial and legal guidance. Financing providers determine
              eligibility and approval.
            </p>
            <h3>Operator readiness</h3>
            <p>
              Production terms require an identified operator, contact, dispute process, moderation
              and fraud-reporting procedures. These have not been configured.
            </p>
          </>
        ) : (
          <>
            <h2>Growing Kenya. Feeding the World.</h2>
            <p>
              Kenya Agriculture Gateway connects people to agricultural knowledge, business
              planning, producer relationships and authentic public services. It is an independent
              platform, not an official government portal and not affiliated with the institutions
              listed.
            </p>
            <h3>Source transparency</h3>
            <p>
              Official website references were identified through research on 25 October 2026:
              Ministry of Agriculture (kilimo.go.ke), AFA (afa.go.ke), KALRO (kalro.org), KEPHIS
              (kephis.go.ke), Tea Board (teaboard.or.ke), Kenya Dairy Board (kdb.go.ke), and
              Agricultural Finance Corporation (agrifinance.org). Listing a website does not imply
              endorsement or continuous verification of its content.
            </p>
            <h3>Photography & maps</h3>
            <p>
              Real Kenyan photographs were located through web search: Kericho aerial landscape
              (Bing / Peapix), tea estate (Tea Journey), coffee (CABI), dairy (Solidaridad), flowers
              (TrueScent Flowers), young farmers (One Acre Fund). These are preview assets;
              publication rights and any attribution requirements must be obtained or confirmed
              before public commercial use. No image licence is claimed.
            </p>
            <p>
              County geometry:{" "}
              <a
                href="https://github.com/Mondieki/kenya-counties-subcounties"
                target="_blank"
                rel="noreferrer"
              >
                Mondieki community repository
              </a>
              , OSM-derived, simplified for interface rendering. Regional highlights are
              introductory, not complete sector datasets. No facilities are presented as verified.
            </p>
            <h3>What is connected</h3>
            <p>
              Account authentication, private profiles, listing submissions, moderated listing
              queries, buyer enquiries, saved resource links, private delivery records and Shamba AI
              use the managed backend. Training progress is browser-local. Public statistics,
              weather, licensed news, seller identity verification, online payments, escrow and
              logistics-provider tracking are not integrated.
            </p>
            <h3>Operator details</h3>
            <p>
              No operator name or public contact has been provided. Administrator access is
              server-allowlisted, never self-assigned by user role. Legal, privacy, moderation,
              backup and operational processes must be completed before a public launch.
            </p>
          </>
        )}
      </article>
    </>
  );
}
export function NotFound() {
  return (
    <div className="container section empty-state">
      <h1>Let’s get you back on track.</h1>
      <p>This resource wasn’t found.</p>
      <ButtonLink href="/">Return to the gateway</ButtonLink>
    </div>
  );
}

// ============================================================
// DEDICATED KENYAONE PLATFORM DESTINATIONS
// ============================================================

export function KnowledgePage() {
  return (
    <>
      <PageHero
        eyebrow="KENYA AGRICULTURAL KNOWLEDGE CENTRE"
        title="Practical Guides & Scientific Research"
        description="Search peer-reviewed agronomy, pest management, soil rehabilitation and post-harvest handling from KALRO, KEPHIS, AFA and Farm Africa Kenya."
      />
      <section className="section">
        <div className="container">
          <KnowledgeCentre />
        </div>
      </section>
    </>
  );
}

export function SustainablePage() {
  return (
    <>
      <PageHero
        eyebrow="SUSTAINABLE & INCLUSIVE DEVELOPMENT"
        title="Community Resilience & Regenerative Farming"
        description="Farm Africa inspired approaches to agroforestry, drought-tolerant value chains, village savings & loans (VSLAs), and women-led agribusiness."
      />
      <section className="section">
        <div className="container">
          <SustainableAgricultureCentre />
        </div>
      </section>
    </>
  );
}

export function DirectoryPage() {
  return (
    <>
      <PageHero
        eyebrow="AGRICULTURAL ORGANIZATIONS & SERVICES DIRECTORY"
        title="Verified Providers Across 47 Counties"
        description="Connect with national agricultural institutions, extension service desks, soil testing laboratories, certified seed distributors and cooperatives."
      />
      <section className="section">
        <div className="container">
          <OrganizationsDirectory />
        </div>
      </section>
    </>
  );
}

export function WeatherPage() {
  return (
    <>
      <PageHero
        eyebrow="WEATHER, CLIMATE & AGROMET OUTLOOK"
        title="County Weather Forecasts & Climate Advisories"
        description="Localized rainfall outlooks, heat stress monitoring, drought advisories and irrigation scheduling for Kenya's agricultural counties."
      />
      <section className="section">
        <div className="container">
          <WeatherClimateCenter />
        </div>
      </section>
    </>
  );
}

export function CropCalendarPage() {
  return (
    <>
      <PageHero
        eyebrow="FARM PLANNING TOOLS"
        title="Interactive Agronomic Crop Calendar"
        description="Select your county, crop variety, and planting window to generate a customized week-by-week field operations and input schedule."
      />
      <section className="section">
        <div className="container">
          <InteractiveCropCalendar />
        </div>
      </section>
    </>
  );
}

export function FarmBudgetPage() {
  return (
    <>
      <PageHero
        eyebrow="FARM PLANNING TOOLS"
        title="Agribusiness Enterprise Farm Budget Calculator"
        description="Calculate itemized production outlay, cash flow requirements, projected harvest revenue, and break-even sales prices."
      />
      <section className="section">
        <div className="container">
          <InteractiveFarmBudgetCalculator />
        </div>
      </section>
    </>
  );
}

export function LivestockPlannerPage() {
  return (
    <>
      <PageHero
        eyebrow="FARM PLANNING TOOLS"
        title="Livestock Herd & Feed Management Planner"
        description="Calculate daily herd water and dry-matter forage demand, benchmark production targets, and track mandatory veterinary vaccination schedules."
      />
      <section className="section">
        <div className="container">
          <LivestockManagementPlanner />
        </div>
      </section>
    </>
  );
}

