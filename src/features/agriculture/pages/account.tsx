import { useState } from "react";
import { Link, Redirect, useLocation } from "wouter";
import {
  Sprout,
  ArrowRight,
  ShieldCheck,
  Plus,
  Trash2,
  LogOut,
  CheckCircle2,
  UserRound,
  Package,
  Mail,
  Bookmark,
  Truck,
  ClipboardCheck,
  Boxes,
  Warehouse,
  TrendingUp,
  BarChart3,
  Users,
  Layers,
  Scale,
  AlertTriangle,
  FileText,
  Check,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles,
  Clock,
  Calendar,
  Filter,
  Wheat,
  Award,
  Calculator,
  CloudRain,
  Landmark,
  Smartphone,
  Phone,
  Download,
} from "lucide-react";
import { authClient } from "../lib/auth";
import { counties } from "../lib/counties";
import {
  sectors,
  kenyaMacroInsights,
  initialInventoryItems,
  initialInventoryMovements,
  initialMemberDeliveries,
  sampleChamaStats,
  telecomPartnerships,
  bankPartnerships,
  FarmInventoryItem,
  InventoryMovement,
  MemberDelivery,
  InventoryCategory,
  MacroMetric,
} from "../lib/data";
import { PageHero, Notice } from "../components/layout";
import { useDashboard, useGatewayActions, useReviewQueue } from "../queries/gateway";
import { uploadProduct } from "../lib/product-upload";
import { WeatherWidget } from "../components/weather-widget";
import { PARTNER_LOGOS } from "../components/partner-logos";
import { DashboardLiveInsightsGraphs } from "../components/DashboardLiveInsightsGraphs";
import { generateUserDashboardReportPdf } from "../lib/userDashboardReportPdfGenerator";
import { getFarmerHarvests } from "../lib/firebaseClient";

export function Field({
  label,
  name,
  type = "text",
  required = true,
  defaultValue,
  children,
  min,
  max,
  step,
  minLength,
  placeholder,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  defaultValue?: string | number;
  children?: React.ReactNode;
  min?: number | string;
  max?: number | string;
  step?: number | string;
  minLength?: number;
  placeholder?: string;
}) {
  return (
    <label className="field">
      <span>{label}</span>
      {children ? (
        <select aria-label={label} name={name} defaultValue={defaultValue} required={required}>
          {children}
        </select>
      ) : type === "textarea" ? (
        <textarea
          aria-label={label}
          name={name}
          required={required}
          defaultValue={defaultValue}
          minLength={minLength}
          maxLength={3000}
          placeholder={placeholder}
        />
      ) : (
        <input
          aria-label={label}
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue}
          min={min}
          max={max}
          step={step}
          minLength={minLength}
          maxLength={type === "password" ? 128 : 500}
          placeholder={placeholder}
        />
      )}
    </label>
  );
}

export const CountyOptions = () => (
  <>
    {counties.map((c) => (
      <option key={c.code}>{c.name}</option>
    ))}
  </>
);

export const SectorOptions = () => (
  <>
    {sectors.map((s) => (
      <option key={s.slug}>{s.name}</option>
    ))}
  </>
);

export function SignIn() {
  const [register, setRegister] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [, navigate] = useLocation();
  const { data: session, isPending } = authClient.useSession();

  if (session) return <Redirect to="/dashboard" />;

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    try {
      const values = { email: String(f.get("email")), password: String(f.get("password")) };
      const result = register
        ? await authClient.signUp.email({ ...values, name: String(f.get("name")) })
        : await authClient.signIn.email(values);
      if (result.error) setError(result.error.message || "Sign-in failed. Please try again.");
      else navigate("/dashboard");
    } catch {
      setError("Unable to connect. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function google() {
    setBusy(true);
    setError("");
    try {
      const r = await authClient.managedAuth.signIn({ provider: "google" });
      if (r.error && r.error.code !== "POPUP_CLOSED")
        setError(r.error.message || "Google sign-in is unavailable.");
    } catch {
      setError("Google sign-in could not be completed. Try email sign-in.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <section className="auth-section">
      <div className="container auth-layout">
        <div className="auth-story">
          <img src="/images/youth.jpg" alt="Kenyan farmers growing together" />
          <div>
            <Sprout size={38} />
            <h1>
              Your agricultural
              <br />
              enterprise portal.
            </h1>
            <p>One unified account for farmers, cooperatives, chamas, and agribusinesses.</p>
          </div>
        </div>
        <div className="auth-panel">
          <span className="eyebrow">
            <span />
            GROW WITH KENYA AGRICULTURE GATEWAY
          </span>
          <h2>{register ? "Create your account." : "Welcome back."}</h2>
          <p>
            {register
              ? "Access farm inventory ERP, cooperative aggregation, live economic data, and marketplace services."
              : "Sign in to manage your agribusiness records and operations."}
          </p>
          <div className="tabs">
            <button
              type="button"
              className={!register ? "active" : ""}
              onClick={() => setRegister(false)}
            >
              Sign in
            </button>
            <button
              type="button"
              className={register ? "active" : ""}
              onClick={() => setRegister(true)}
            >
              Create account
            </button>
          </div>
          <button className="google-button" type="button" onClick={google} disabled={busy}>
            <span className="google-g">G</span> Continue with Google
          </button>
          <div className="form-divider">
            <span />
            or continue with email
            <span />
          </div>
          <form className="form-grid" onSubmit={submit}>
            {register && (
              <div className="full">
                <Field name="name" label="Full name or Organization name" />
              </div>
            )}
            <div className="full">
              <Field name="email" label="Email address" type="email" />
            </div>
            <div className="full">
              <Field
                name="password"
                label="Password"
                type="password"
                minLength={8}
                placeholder="Minimum 8 characters"
              />
            </div>
            {error && (
              <p className="form-error full" role="alert">
                {error}
              </p>
            )}
            <button className="button full" disabled={busy}>
              {busy ? "Connecting…" : register ? "Create account" : "Sign in"}
              <ArrowRight size={16} />
            </button>
          </form>
          <p className="auth-security">
            <ShieldCheck size={14} />
            Secure authenticated gateway for Kenya's agricultural community.
          </p>
        </div>
      </div>
    </section>
  );
}

// -------------------------------------------------------------
// MAIN COMPREHENSIVE FARMER & GROUP DASHBOARD
// Odoo-style Inventory ERP, Dynamic Product KPIs & Live Macro Data
// -------------------------------------------------------------
export function Dashboard() {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const { data: session, isPending } = authClient.useSession();
  const query = useDashboard(!!session);
  const acts = useGatewayActions();

  // Tab State
  const [tab, setTab] = useState<
    | "operations"
    | "weather"
    | "finance"
    | "inventory"
    | "coop"
    | "insights"
    | "listings"
    | "enquiries"
    | "saved"
    | "deliveries"
    | "profile"
  >(
    (new URLSearchParams(window.location.search).get("tab") as any) || "operations",
  );
  const [success, setSuccess] = useState("");

  // Dynamic Product / Enterprise Selection State
  const [activeEnterprise, setActiveEnterprise] = useState<string>("Dairy farming");
  const [operatingRole, setOperatingRole] = useState<string>("Farmer");

  // Agricultural Inventory ERP State (Odoo for Agriculture)
  const [inventoryItems, setInventoryItems] = useState<FarmInventoryItem[]>(initialInventoryItems);
  const [inventoryMovements, setInventoryMovements] = useState<InventoryMovement[]>(
    initialInventoryMovements,
  );
  const [inventoryCategoryFilter, setInventoryCategoryFilter] = useState<string>("ALL");
  const [showAddStockModal, setShowAddStockModal] = useState<boolean>(false);
  const [showMoveStockModal, setShowMoveStockModal] = useState<boolean>(false);

  // Cooperative & Chama Aggregation State
  const [deliveries, setDeliveries] = useState<MemberDelivery[]>(initialMemberDeliveries);
  const [chamaStats, setChamaStats] = useState(sampleChamaStats);
  const [showNewDeliveryModal, setShowNewDeliveryModal] = useState<boolean>(false);

  // Live Macroeconomic Insights Filter
  const [macroCategoryFilter, setMacroCategoryFilter] = useState<string>("ALL");

  if (isPending) return <div className="container loading-state">Loading your account…</div>;
  if (!session) return <Redirect to="/sign-in" />;
  if (query.isLoading)
    return <div className="container loading-state">Loading your dashboard…</div>;
  if (query.isError)
    return (
      <div className="container section">
        <Notice>Could not load your dashboard: {query.error?.message}</Notice>
        <button className="button" onClick={() => query.refetch()}>
          Retry
        </button>
      </div>
    );

  const data = query.data;
  if (!data) return null;

  const roles = [
    "Farmer",
    "Cooperative Society",
    "Savings Group / Chama (VSLA)",
    "Community Group (CBO)",
    "Youth Agribusiness Group",
    "Women in Agriculture Group",
    "Buyer",
    "Supplier",
    "Transporter",
    "Exporter",
  ] as const;

  const enterprisesList = [
    "Dairy farming",
    "Avocado (Hass & Fuerte)",
    "Coffee",
    "Tea",
    "Maize & cereals",
    "Horticulture & Vegetables",
    "Poultry (Broilers & Layers)",
    "Aquaculture & Fisheries",
  ];

  // Inventory Totals Calculations
  const totalInventoryValuationKes = inventoryItems.reduce(
    (acc, it) => acc + it.quantity * it.unitCostKes,
    0,
  );
  const lowStockCount = inventoryItems.filter((it) => it.quantity <= it.minReorderLevel).length;

  // Filtered inventory items
  const filteredInventoryItems =
    inventoryCategoryFilter === "ALL"
      ? inventoryItems
      : inventoryItems.filter((it) => it.category === inventoryCategoryFilter);

  // Filtered macro insights
  const filteredMacro =
    macroCategoryFilter === "ALL"
      ? kenyaMacroInsights
      : kenyaMacroInsights.filter((m) => m.category === macroCategoryFilter);

  const [downloadingReport, setDownloadingReport] = useState(false);

  const handleDownloadReport = async () => {
    setDownloadingReport(true);
    try {
      const userId = (data?.profile as any)?.uid || session?.user?.id || session?.user?.email || "farmer-martin-live";
      let userHarvests: any[] = [];
      try {
        userHarvests = await getFarmerHarvests(userId);
      } catch (err) {
        console.warn("Could not fetch harvests from Firestore for PDF:", err);
      }

      generateUserDashboardReportPdf({
        userName: data.profile?.name || session.user.name || "Martin Gichuru",
        userEmail: session.user.email || "martingichuru541@gmail.com",
        userRole: data.profile?.role || operatingRole || "Commercial Farmer",
        county: data.profile?.county || "Kiambu",
        activeEnterprise: activeEnterprise,
        timeHorizon: "30D",
        harvests: userHarvests,
        yieldSeries: [
          { label: "Wk 1", yieldVal: 850, histAvg: 720, revenue: 76500 },
          { label: "Wk 2", yieldVal: 1120, histAvg: 800, revenue: 106400 },
          { label: "Wk 3", yieldVal: 1480, histAvg: 880, revenue: 140600 },
          { label: "Wk 4", yieldVal: 1890, histAvg: 950, revenue: 179550 },
        ],
        soilSeries: [
          { time: "06:00", topsoil10cm: 42, rootzone30cm: 46, rainMm: 0 },
          { time: "09:00", topsoil10cm: 39, rootzone30cm: 45, rainMm: 0 },
          { time: "12:00", topsoil10cm: 35, rootzone30cm: 44, rainMm: 0 },
          { time: "15:00", topsoil10cm: 33, rootzone30cm: 43, rainMm: 8.5 },
          { time: "18:00", topsoil10cm: 45, rootzone30cm: 48, rainMm: 3.2 },
          { time: "21:00", topsoil10cm: 44, rootzone30cm: 47, rainMm: 0 },
        ],
        arbitrageSeries: [
          { crop: "Hass Avocado (1kg)", farmGate: 85, wakulima: 145, eldoret: 125, mombasa: 170 },
          { crop: "Shangi Potatoes (50kg)", farmGate: 2200, wakulima: 3100, eldoret: 2600, mombasa: 3400 },
          { crop: "Dry Maize (90kg bag)", farmGate: 3600, wakulima: 4300, eldoret: 3850, mombasa: 4500 },
          { crop: "Fresh Cow Milk (1L)", farmGate: 54, wakulima: 80, eldoret: 65, mombasa: 90 },
        ],
        inventoryCount: inventoryItems.length,
        inventoryTotalValueKes: totalInventoryValuationKes,
        coopDeliveriesCount: deliveries.length,
        totalAggregatedVolumeKg: deliveries.reduce((acc, d) => acc + d.quantity, 0),
        aiInsights: {
          cropHealthScore: 94,
          soilMoistureStatus: "Optimal (38.5% at 30cm root depth)",
          topPestAdvisory: "Low Risk · Preventative Pheromone Trapping Active",
          marketArbitrageSummary: "Nairobi Wakulima commanding +58% over local farmgate",
          usdaGapScore: 88,
          carbonSequestrationEst: "14.2 Metric Tonnes CO₂e / Year Accredited via Acorn",
        },
      });
    } catch (err) {
      console.error("Failed to generate PDF report:", err);
    } finally {
      setDownloadingReport(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="KENYA AGRICULTURE GATEWAY • OPERATING HUB"
        title={`Karibu, ${data.profile?.name || session.user.name.split(" ")[0]}.`}
        description="Your unified agricultural ERP, cooperative aggregation, live Kenya economic insights, and farm inventory platform."
      >
        <button
          type="button"
          onClick={handleDownloadReport}
          disabled={downloadingReport}
          className="button"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            background: "#0284C7",
            color: "#FFFFFF",
            border: "none",
            fontWeight: 700,
            cursor: downloadingReport ? "not-allowed" : "pointer",
            boxShadow: "0 8px 20px -4px rgba(2, 132, 199, 0.4)",
          }}
        >
          <Download size={17} />
          <span>{downloadingReport ? "Generating PDF..." : "Download Report"}</span>
        </button>
      </PageHero>

      {/* Top Live Kenya Economic & Dairy Outputs Ticker */}
      <section
        style={{
          background: "#083e2a",
          color: "white",
          padding: "12px 0",
          borderBottom: "1px solid #14593e",
        }}
      >
        <div className="container" style={{ display: "flex", alignItems: "center", gap: "20px" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--lime)",
              whiteSpace: "nowrap",
            }}
          >
            <Activity size={16} />
            LIVE KENYA INSIGHTS:
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "24px",
              overflowX: "auto",
              scrollbarWidth: "none",
              fontSize: "11px",
              whiteSpace: "nowrap",
            }}
          >
            <span>
              <strong>KDB Milk Intake:</strong> 78.4M L/mo{" "}
              <span style={{ color: "var(--lime)" }}>↑ +6.8%</span>
            </span>
            <span>
              <strong>Raw Milk Farmgate:</strong> KES 54.50 / L (KES 50–58)
            </span>
            <span>
              <strong>Retail Milk (500ml):</strong> KES 65.00
            </span>
            <span>
              <strong>Hass Avocado Export:</strong> 115.4K MT (Farmgate KES 125/kg)
            </span>
            <span>
              <strong>NCE Coffee Auction:</strong> USD 248.50 / 50kg bag
            </span>
            <span>
              <strong>Mombasa Tea Auction:</strong> USD 2.24 / kg
            </span>
            <span>
              <strong>NCPB Subsidized Fertilizer:</strong> KES 2,500 / 50kg DAP
            </span>
            <span>
              <strong>CBK KES/USD:</strong> 129.20
            </span>
            <span>
              <strong>KNBS Inflation:</strong> 4.60%
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container dashboard-layout">
          {/* Sidebar Navigation */}
          <aside className="dashboard-nav">
            <span className="account-avatar">
              <UserRound size={30} />
            </span>
            <strong>{data.profile?.name || session.user.name}</strong>
            <small>{data.profile?.role || operatingRole}</small>

            {/* Quick Operating Role Switcher for Group / Co-op view */}
            <div
              style={{
                marginBottom: "16px",
                padding: "8px 0",
                borderBottom: "1px solid var(--border)",
              }}
            >
              <label style={{ fontSize: "10px", color: "var(--sub)", display: "block" }}>
                Account Operating Mode:
              </label>
              <select
                value={operatingRole}
                onChange={(e) => setOperatingRole(e.target.value)}
                style={{
                  width: "100%",
                  fontSize: "11px",
                  padding: "5px 8px",
                  borderRadius: "5px",
                  border: "1px solid var(--border)",
                  marginTop: "4px",
                  background: "#fff",
                }}
              >
                {roles.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>

            {/* Prominent Sidebar Download Report Button */}
            <button
              type="button"
              onClick={handleDownloadReport}
              disabled={downloadingReport}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "10px 14px",
                borderRadius: "10px",
                background: "linear-gradient(135deg, #0284C7 0%, #0369A1 100%)",
                color: "#FFFFFF",
                fontSize: "12px",
                fontWeight: 800,
                border: "none",
                cursor: downloadingReport ? "not-allowed" : "pointer",
                marginBottom: "16px",
                boxShadow: "0 4px 12px rgba(2, 132, 199, 0.25)",
                transition: "all 0.2s ease",
              }}
            >
              <Download size={15} />
              <span>{downloadingReport ? "Generating PDF..." : "Download Report"}</span>
            </button>

            {[
              { name: "Commodity Operations", id: "operations", icon: Sprout },
              { name: "Weather & Climate Hub", id: "weather", icon: CloudRain },
              { name: "Agri-Finance & Telcos", id: "finance", icon: Landmark },
              { name: "Inventory ERP (Odoo)", id: "inventory", icon: Boxes },
              { name: "Co-op & Chama Hub", id: "coop", icon: Users },
              { name: "Live Kenya Insights", id: "insights", icon: TrendingUp },
              { name: "My Listings", id: "listings", icon: Package },
              { name: "Buyer Enquiries", id: "enquiries", icon: Mail },
              { name: "Delivery Requests", id: "deliveries", icon: Truck },
              { name: "Saved Resources", id: "saved", icon: Bookmark },
              { name: "Farm Profile", id: "profile", icon: UserRound },
            ].map(({ name, id, icon: Icon }) => (
              <button
                key={id}
                className={tab === id ? "active" : ""}
                onClick={() => {
                  setTab(id as typeof tab);
                  setSuccess("");
                }}
              >
                <Icon size={17} />
                {name}
              </button>
            ))}

            {data.admin && (
              <Link href="/admin">
                <ClipboardCheck size={17} />
                Admin reviews
              </Link>
            )}

            <button
              onClick={async () => {
                await authClient.signOut();
                window.location.href = "/sign-in";
              }}
            >
              <LogOut size={17} />
              Sign out
            </button>
          </aside>

          {/* Main Content Panels */}
          <div className="dashboard-panel">
            {success && (
              <output className="form-success">
                <CheckCircle2 size={17} />
                {success}
              </output>
            )}

            {/* TAB 1: COMMODITY OPERATIONS (DYNAMICALLY ADAPTS TO FARMER'S ENTERPRISE) */}
            {tab === "operations" && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "16px",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <p className="eyebrow">
                      <span />
                      ENTERPRISE TELEMETRY & OPERATIONS
                    </p>
                    <h2>Farm Operations Dashboard</h2>
                    <p className="muted" style={{ margin: "2px 0 0" }}>
                      Real-time metrics tailored to the products you are farming.
                    </p>
                  </div>

                  {/* Actions & Enterprise Switcher */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      onClick={handleDownloadReport}
                      disabled={downloadingReport}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "6px",
                        padding: "8px 14px",
                        borderRadius: "8px",
                        background: "#034E32",
                        color: "#FFFFFF",
                        fontSize: "12px",
                        fontWeight: 700,
                        border: "none",
                        cursor: downloadingReport ? "not-allowed" : "pointer",
                        boxShadow: "0 2px 8px rgba(3, 78, 50, 0.2)",
                      }}
                    >
                      <Download size={14} color="#D6F17A" />
                      <span>{downloadingReport ? "Generating PDF..." : "Download Report"}</span>
                    </button>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                      <span style={{ fontSize: "11px", fontWeight: 600, color: "var(--forest)" }}>
                        Active Enterprise:
                      </span>
                      <select
                        value={activeEnterprise}
                        onChange={(e) => setActiveEnterprise(e.target.value)}
                        style={{
                          padding: "8px 12px",
                          fontSize: "12px",
                          fontWeight: 600,
                          borderRadius: "7px",
                          border: "1px solid var(--forest)",
                          background: "#f0f7ee",
                          color: "var(--forest)",
                        }}
                      >
                        {enterprisesList.map((ent) => (
                          <option key={ent} value={ent}>
                            {ent}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Localized Real-Time Weather Monitoring & Agronomic Advisory Widget */}
                <WeatherWidget initialCounty={data.profile?.county || "Kiambu"} />

                {/* DAIRY SPECIFIC METRICS */}
                {activeEnterprise === "Dairy farming" && (
                  <div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "16px",
                        marginBottom: "24px",
                      }}
                    >
                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          DAILY MILK INTAKE
                        </span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          480 L
                        </div>
                        <small style={{ color: "var(--emerald)", fontSize: "10px" }}>
                          ↑ +25 L from last week
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>MILKING HERD</span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          24 Cows
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--sub)" }}>
                          6 Dry | 8 In-Calf Heifers
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          MILK HYGIENE & QUALITY
                        </span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          1.030
                        </div>
                        <small style={{ color: "var(--emerald)", fontSize: "10px" }}>
                          Optimal density | 3.8% Butterfat
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          SILAGE PIT RESERVE
                        </span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          42 Days
                        </div>
                        <small style={{ color: "var(--forest)", fontSize: "10px" }}>
                          18.5 Tonnes on hand
                        </small>
                      </div>
                    </div>

                    <div
                      style={{
                        background: "#fff",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                        padding: "20px",
                        marginBottom: "24px",
                      }}
                    >
                      <h3 style={{ fontSize: "15px", marginBottom: "12px" }}>
                        Quick Operational Actions for Dairy
                      </h3>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        <button
                          className="button"
                          style={{ fontSize: "11px", minHeight: "38px" }}
                          onClick={() => {
                            setSuccess("Morning milking intake logged (480 L at 1.030 density).");
                          }}
                        >
                          <Plus size={14} /> Log Milking Yield
                        </button>
                        <button
                          className="button secondary"
                          style={{ fontSize: "11px", minHeight: "38px" }}
                          onClick={() => {
                            setSuccess(
                              "Silage ration distribution recorded (450 kg to lactating herd).",
                            );
                          }}
                        >
                          <Boxes size={14} /> Issue Silage Ration
                        </button>
                        <Link href="/smart-farming" className="button secondary" style={{ fontSize: "11px", minHeight: "38px" }}>
                          <Calculator size={14} /> Recalculate Feed Margin
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* AVOCADO SPECIFIC METRICS */}
                {activeEnterprise.includes("Avocado") && (
                  <div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(4, 1fr)",
                        gap: "16px",
                        marginBottom: "24px",
                      }}
                    >
                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>ORCHARD TREES</span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          380
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--sub)" }}>
                          340 Hass | 40 Fuerte Pollinizers
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          DRY MATTER MATURITY
                        </span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--emerald)",
                          }}
                        >
                          23.1%
                        </div>
                        <small style={{ color: "var(--emerald)", fontSize: "10px" }}>
                          ✓ Certified for Export (&gt;21% standard)
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          ESTIMATED SEASON HARVEST
                        </span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          18.5 MT
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--sub)" }}>
                          1,450 kg currently in packhouse
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          FARMGATE EXPORT PRICE
                        </span>
                        <div
                          style={{
                            fontSize: "26px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          KES 125
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--emerald)" }}>
                          Per Kg (Grade 1 Hass)
                        </small>
                      </div>
                    </div>

                    <div
                      style={{
                        background: "#fff",
                        border: "1px solid var(--border)",
                        borderRadius: "10px",
                        padding: "20px",
                        marginBottom: "24px",
                      }}
                    >
                      <h3 style={{ fontSize: "15px", marginBottom: "12px" }}>
                        Quick Operational Actions for Avocado
                      </h3>
                      <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                        <button
                          className="button"
                          style={{ fontSize: "11px", minHeight: "38px" }}
                          onClick={() => {
                            setSuccess(
                              "Dry matter lab sample logged: 23.4% (Passes KEPHIS export standard).",
                            );
                          }}
                        >
                          <Check size={14} /> Record Dry Matter Test
                        </button>
                        <button
                          className="button secondary"
                          style={{ fontSize: "11px", minHeight: "38px" }}
                          onClick={() => {
                            setSuccess(
                              "FCM pheromone delta trap counts recorded: 0 moths detected.",
                            );
                          }}
                        >
                          <ShieldCheck size={14} /> Log Biosecurity Trap Inspection
                        </button>
                        <Link href="/smart-farming" className="button secondary" style={{ fontSize: "11px", minHeight: "38px" }}>
                          <Calculator size={14} /> Open Avocado ROI Forecaster
                        </Link>
                      </div>
                    </div>
                  </div>
                )}

                {/* OTHER CROPS / GENERAL COMMODITY VIEW */}
                {!activeEnterprise.includes("Avocado") && activeEnterprise !== "Dairy farming" && (
                  <div>
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "16px",
                        marginBottom: "24px",
                      }}
                    >
                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          CURRENT ENTERPRISE
                        </span>
                        <div
                          style={{
                            fontSize: "22px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          {activeEnterprise}
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--sub)" }}>
                          Grounded in national commodity standards
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          HARVEST BATCH TRACEABILITY
                        </span>
                        <div
                          style={{
                            fontSize: "22px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          Active Lot Verified
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--emerald)" }}>
                          ✓ Unbroken batch history
                        </small>
                      </div>

                      <div
                        style={{
                          background: "#f7faf4",
                          border: "1px solid var(--border)",
                          borderRadius: "10px",
                          padding: "18px",
                        }}
                      >
                        <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                          INVENTORY ASSETS LINKED
                        </span>
                        <div
                          style={{
                            fontSize: "22px",
                            fontFamily: "Manrope",
                            fontWeight: 800,
                            color: "var(--forest)",
                          }}
                        >
                          {inventoryItems.length} SKUs Tracked
                        </div>
                        <small style={{ fontSize: "10px", color: "var(--sub)" }}>
                          Managed in farm ERP
                        </small>
                      </div>
                    </div>
                  </div>
                )}

                {/* Shamba Activity Timeline */}
                <div
                  style={{
                    background: "#fcfdfb",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    padding: "24px",
                  }}
                >
                  <h3 style={{ fontSize: "16px", marginBottom: "16px" }}>
                    Recent Shamba Activity & Movements
                  </h3>
                  <div style={{ display: "grid", gap: "10px" }}>
                    {inventoryMovements.slice(0, 4).map((m) => (
                      <div
                        key={m.id}
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          padding: "12px 14px",
                          borderRadius: "8px",
                          background: "#fff",
                          border: "1px solid var(--border)",
                          fontSize: "11px",
                        }}
                      >
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                          <span
                            style={{
                              padding: "4px 8px",
                              borderRadius: "4px",
                              fontSize: "9px",
                              fontWeight: 700,
                              background:
                                m.type === "IN"
                                  ? "#e6f5e6"
                                  : m.type === "OUT"
                                    ? "#fef2ea"
                                    : "#edf4fe",
                              color:
                                m.type === "IN"
                                  ? "#2d662d"
                                  : m.type === "OUT"
                                    ? "#9e4325"
                                    : "#25539e",
                            }}
                          >
                            {m.type}
                          </span>
                          <div>
                            <strong>{m.itemName}</strong>
                            <p style={{ margin: "2px 0 0", color: "var(--sub)", fontSize: "10px" }}>
                              {m.sourceDestination} · Ref: {m.referenceDoc}
                            </p>
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <span style={{ fontWeight: 700 }}>
                            {m.quantity.toLocaleString()} {m.unit}
                          </span>
                          <small
                            style={{ display: "block", color: "var(--sub)", fontSize: "9px" }}
                          >
                            {m.date}
                          </small>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* TAB: LOCALIZED REAL-TIME WEATHER & CLIMATE HUB */}
            {tab === "weather" && (
              <>
                <div style={{ marginBottom: "20px" }}>
                  <p className="eyebrow">
                    <span />
                    OPEN-METEO REAL-TIME SATELLITE CLIMATE INTELLIGENCE
                  </p>
                  <h2>County Weather &amp; Agro-Meteorology Hub</h2>
                  <p className="muted" style={{ margin: "2px 0 0" }}>
                    Localized live meteorological telemetry for Kenya's agricultural counties with scientific spraying windows, fertilizer timing, and dairy heat-stress advisories.
                  </p>
                </div>

                <WeatherWidget initialCounty={data.profile?.county || "Kiambu"} />

                {/* Practical Kenyan Agronomic Guidance Matrix */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
                    gap: "16px",
                    marginTop: "24px",
                  }}
                >
                  <div
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      padding: "18px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <span
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "6px",
                          background: "#ECFDF5",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#059669",
                        }}
                      >
                        ✓
                      </span>
                      <strong style={{ fontSize: "14px", color: "#0F172A" }}>Safe Spraying Parameters</strong>
                    </div>
                    <p style={{ fontSize: "12px", color: "#475569", lineHeight: 1.6, margin: 0 }}>
                      Wind speeds below <strong>14 km/h</strong> minimize off-target chemical drift into adjacent water bodies or apiaries. Always spray in the early morning (6:30 AM – 9:30 AM) or late afternoon (4:30 PM – 6:30 PM) when beneficial pollinators are inactive.
                    </p>
                  </div>

                  <div
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      padding: "18px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <span
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "6px",
                          background: "#EFF6FF",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#2563EB",
                        }}
                      >
                        💧
                      </span>
                      <strong style={{ fontSize: "14px", color: "#0F172A" }}>Top-Dressing Fertilizer Rules</strong>
                    </div>
                    <p style={{ fontSize: "12px", color: "#475569", lineHeight: 1.6, margin: 0 }}>
                      Apply <strong>CAN or Urea</strong> when soil moisture is moderate (3–10mm expected). Never apply granular nitrogen on bone-dry soil in intense sunlight (causes up to 40% ammonia gas volatilization) or during torrential thunderstorms (&gt;25mm) which flush nutrients into rivers.
                    </p>
                  </div>

                  <div
                    style={{
                      background: "#FFFFFF",
                      border: "1px solid #E2E8F0",
                      borderRadius: "12px",
                      padding: "18px",
                    }}
                  >
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                      <span
                        style={{
                          width: "28px",
                          height: "28px",
                          borderRadius: "6px",
                          background: "#FFFBEB",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#D97706",
                        }}
                      >
                        🐄
                      </span>
                      <strong style={{ fontSize: "14px", color: "#0F172A" }}>Dairy Cow Comfort &amp; THI</strong>
                    </div>
                    <p style={{ fontSize: "12px", color: "#475569", lineHeight: 1.6, margin: 0 }}>
                      High-yielding Friesian and Ayrshire cows begin experiencing heat stress when ambient temperatures exceed <strong>24°C</strong> with relative humidity above <strong>65%</strong>. Ensure shaded loafing paddocks, clean drinking water, and evening concentrate feeding.
                    </p>
                  </div>
                </div>
              </>
            )}

            {/* TAB: AGRI-FINANCE & TELECOMMUNICATIONS PARTNERSHIPS */}
            {tab === "finance" && (
              <>
                <div style={{ marginBottom: "20px" }}>
                  <p className="eyebrow">
                    <span />
                    COMMERCIAL BANKS, TELCOS &amp; CONCESSIONAL CREDIT
                  </p>
                  <h2>Kenyan Farmer Financial &amp; Telecom Partnerships</h2>
                  <p className="muted" style={{ margin: "2px 0 0" }}>
                    Verified agricultural banking programs, USSD instant mobile credit, and equipment asset leasing for smallholders, cooperatives, and agribusinesses across Kenya.
                  </p>
                </div>

                {/* Telecom Section */}
                <div style={{ marginBottom: "32px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                    <Smartphone size={20} color="#059669" />
                    <h3 style={{ fontSize: "18px", margin: 0 }}>Telecommunication Digital Agri-Platforms</h3>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                      gap: "18px",
                    }}
                  >
                    {telecomPartnerships.map((t) => {
                      const LogoComp = PARTNER_LOGOS[t.logoKey];
                      return (
                        <div
                          key={t.name}
                          style={{
                            background: "#FFFFFF",
                            border: "1px solid #E2E8F0",
                            borderRadius: "12px",
                            padding: "20px",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              marginBottom: "14px",
                              flexWrap: "wrap",
                              gap: "8px",
                            }}
                          >
                            {LogoComp ? <LogoComp size={36} /> : <strong>{t.name}</strong>}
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

                          <h4 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 4px" }}>{t.brand}</h4>
                          <p style={{ fontSize: "11.5px", color: "#059669", fontWeight: 600, margin: "0 0 10px" }}>
                            {t.tagline}
                          </p>
                          <p style={{ fontSize: "12px", color: "#475569", lineHeight: 1.5, margin: "0 0 12px" }}>
                            {t.description}
                          </p>

                          <div style={{ marginBottom: "14px", flex: 1 }}>
                            <strong style={{ fontSize: "11px", color: "#0F172A", textTransform: "uppercase" }}>
                              Smallholder &amp; Co-op Features:
                            </strong>
                            <ul style={{ margin: "6px 0 0 16px", padding: 0, fontSize: "11.5px", color: "#334155" }}>
                              {t.farmerBenefits.map((fb, idx) => (
                                <li key={idx} style={{ marginBottom: "4px" }}>{fb}</li>
                              ))}
                            </ul>
                          </div>

                          <div style={{ marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #F1F5F9" }}>
                            <a
                              href={t.url}
                              target="_blank"
                              rel="noreferrer"
                              className="button secondary"
                              style={{ width: "100%", justifyContent: "center", fontSize: "12px", minHeight: "36px" }}
                            >
                              Open {t.name.split(" ")[0]} Gateway <ArrowUpRight size={14} />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Commercial Banks Section */}
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "14px" }}>
                    <Landmark size={20} color="#059669" />
                    <h3 style={{ fontSize: "18px", margin: 0 }}>Kenyan Commercial Banks &amp; Concessional Lending</h3>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
                      gap: "18px",
                    }}
                  >
                    {bankPartnerships.map((b) => {
                      const LogoComp = PARTNER_LOGOS[b.logoKey];
                      return (
                        <div
                          key={b.name}
                          style={{
                            background: "#FFFFFF",
                            border: "1px solid #E2E8F0",
                            borderRadius: "12px",
                            padding: "20px",
                            display: "flex",
                            flexDirection: "column",
                            boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              justifyContent: "space-between",
                              alignItems: "center",
                              marginBottom: "14px",
                              flexWrap: "wrap",
                              gap: "8px",
                            }}
                          >
                            {LogoComp ? <LogoComp size={36} /> : <strong>{b.name}</strong>}
                            <span
                              style={{
                                background: "#ECFDF5",
                                color: "#065F38",
                                padding: "3px 8px",
                                borderRadius: "4px",
                                fontSize: "10.5px",
                                fontWeight: 700,
                              }}
                            >
                              {b.interestRate}
                            </span>
                          </div>

                          <h4 style={{ fontSize: "16px", fontWeight: 700, margin: "0 0 6px" }}>{b.program}</h4>
                          <p style={{ fontSize: "12px", color: "#475569", lineHeight: 1.5, margin: "0 0 10px" }}>
                            {b.description}
                          </p>

                          <div style={{ marginBottom: "14px", flex: 1 }}>
                            <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
                              Target Farmers:
                            </span>
                            <p style={{ fontSize: "11.5px", color: "#1E293B", margin: "2px 0 8px" }}>
                              {b.targetFarmers}
                            </p>

                            <span style={{ fontSize: "10.5px", fontWeight: 700, color: "#64748B", textTransform: "uppercase" }}>
                              Financing Products:
                            </span>
                            <ul style={{ margin: "4px 0 0 16px", padding: 0, fontSize: "11px", color: "#334155" }}>
                              {b.products.slice(0, 3).map((p, idx) => (
                                <li key={idx} style={{ marginBottom: "3px" }}>{p}</li>
                              ))}
                            </ul>
                          </div>

                          <div style={{ marginTop: "auto", paddingTop: "12px", borderTop: "1px solid #F1F5F9" }}>
                            <a
                              href={b.url}
                              target="_blank"
                              rel="noreferrer"
                              className="button"
                              style={{ width: "100%", justifyContent: "center", fontSize: "12px", minHeight: "36px" }}
                            >
                              Apply with {b.name.split(" ")[0]} <ArrowUpRight size={14} />
                            </a>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            {/* TAB 2: AGRICULTURAL INVENTORY ERP (ODOO FOR AGRICULTURE STYLE) */}
            {tab === "inventory" && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "14px",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <p className="eyebrow">
                      <span />
                      ODOO-STYLE AGRICULTURAL ERP
                    </p>
                    <h2>Farm Stock & Inventory Management</h2>
                    <p className="muted" style={{ margin: "2px 0 0" }}>
                      Track seed, fertilizer, animal feeds, vet supplies, and harvested produce with
                      full lot tracking and valuation.
                    </p>
                  </div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    <button
                      className="button"
                      style={{ fontSize: "11px", minHeight: "38px" }}
                      onClick={() => setShowMoveStockModal(true)}
                    >
                      <Plus size={14} /> Record Stock Move
                    </button>
                    <button
                      className="button secondary"
                      style={{ fontSize: "11px", minHeight: "38px" }}
                      onClick={() => setShowAddStockModal(true)}
                    >
                      <Plus size={14} /> Add New Farm SKU
                    </button>
                  </div>
                </div>

                {/* Valuation Summary KPI Cards */}
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "16px",
                    marginBottom: "24px",
                  }}
                >
                  <div
                    style={{
                      background: "var(--forest)",
                      color: "white",
                      borderRadius: "10px",
                      padding: "18px",
                    }}
                  >
                    <span style={{ fontSize: "10px", color: "var(--lime)" }}>
                      TOTAL INVENTORY VALUATION
                    </span>
                    <div
                      style={{
                        fontSize: "24px",
                        fontFamily: "Manrope",
                        fontWeight: 800,
                        margin: "4px 0",
                      }}
                    >
                      KES {totalInventoryValuationKes.toLocaleString()}
                    </div>
                    <small style={{ fontSize: "9px", color: "#bedab7" }}>
                      Across {inventoryItems.length} active farm SKUs
                    </small>
                  </div>

                  <div
                    style={{
                      background: "#f7faf4",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      padding: "18px",
                    }}
                  >
                    <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                      LOW STOCK / REORDER ALERTS
                    </span>
                    <div
                      style={{
                        fontSize: "24px",
                        fontFamily: "Manrope",
                        fontWeight: 800,
                        color: lowStockCount > 0 ? "#ba4027" : "var(--forest)",
                        margin: "4px 0",
                      }}
                    >
                      {lowStockCount} Items
                    </div>
                    <small style={{ fontSize: "9px", color: "var(--sub)" }}>
                      {lowStockCount > 0 ? "Replenish before season" : "Stock levels optimal"}
                    </small>
                  </div>

                  <div
                    style={{
                      background: "#f7faf4",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      padding: "18px",
                    }}
                  >
                    <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                      HARVEST PRODUCE IN CHILLER/STORE
                    </span>
                    <div
                      style={{
                        fontSize: "24px",
                        fontFamily: "Manrope",
                        fontWeight: 800,
                        color: "var(--forest)",
                        margin: "4px 0",
                      }}
                    >
                      KES{" "}
                      {inventoryItems
                        .filter((it) => it.category === "Harvest & Produce")
                        .reduce((sum, it) => sum + it.quantity * it.unitCostKes, 0)
                        .toLocaleString()}
                    </div>
                    <small style={{ fontSize: "9px", color: "var(--sub)" }}>
                      Milk, Avocados, Parchment
                    </small>
                  </div>

                  <div
                    style={{
                      background: "#f7faf4",
                      border: "1px solid var(--border)",
                      borderRadius: "10px",
                      padding: "18px",
                    }}
                  >
                    <span style={{ fontSize: "10px", color: "var(--sub)" }}>
                      STORAGE / WAREHOUSE HUBS
                    </span>
                    <div
                      style={{
                        fontSize: "24px",
                        fontFamily: "Manrope",
                        fontWeight: 800,
                        color: "var(--forest)",
                        margin: "4px 0",
                      }}
                    >
                      4 Locations
                    </div>
                    <small style={{ fontSize: "9px", color: "var(--sub)" }}>
                      Barn, Chiller, Silo, Shed
                    </small>
                  </div>
                </div>

                {/* Category Filter Pills */}
                <div
                  style={{
                    display: "flex",
                    gap: "8px",
                    flexWrap: "wrap",
                    marginBottom: "18px",
                    alignItems: "center",
                  }}
                >
                  <Filter size={14} color="var(--sub)" />
                  <span style={{ fontSize: "11px", color: "var(--sub)", marginRight: "4px" }}>
                    Category:
                  </span>
                  {[
                    "ALL",
                    "Feeds & Nutrition",
                    "Fertilizer & Soil",
                    "Seeds & Seedlings",
                    "Crop & Vet Protection",
                    "Harvest & Produce",
                  ].map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setInventoryCategoryFilter(cat)}
                      style={{
                        fontSize: "10px",
                        padding: "5px 12px",
                        borderRadius: "20px",
                        background:
                          inventoryCategoryFilter === cat ? "var(--forest)" : "#f0f4ec",
                        color: inventoryCategoryFilter === cat ? "#fff" : "var(--forest)",
                        fontWeight: inventoryCategoryFilter === cat ? 700 : 500,
                        border: "1px solid #dce8d5",
                      }}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Inventory Table (Odoo Style) */}
                <div
                  style={{
                    overflowX: "auto",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    background: "#fff",
                    marginBottom: "32px",
                  }}
                >
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "11px",
                      textAlign: "left",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: "#f4f7f0",
                          borderBottom: "1px solid var(--border)",
                          color: "var(--forest)",
                        }}
                      >
                        <th style={{ padding: "12px 14px" }}>SKU</th>
                        <th style={{ padding: "12px 14px" }}>Item Name</th>
                        <th style={{ padding: "12px 14px" }}>Category</th>
                        <th style={{ padding: "12px 14px" }}>Location</th>
                        <th style={{ padding: "12px 14px" }}>Stock On Hand</th>
                        <th style={{ padding: "12px 14px" }}>Unit Cost</th>
                        <th style={{ padding: "12px 14px" }}>Total Valuation</th>
                        <th style={{ padding: "12px 14px" }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredInventoryItems.map((item) => {
                        const isLow = item.quantity <= item.minReorderLevel;
                        const valuation = item.quantity * item.unitCostKes;
                        return (
                          <tr
                            key={item.id}
                            style={{
                              borderBottom: "1px solid #eef2ec",
                              background: isLow ? "#fffbfa" : "transparent",
                            }}
                          >
                            <td
                              style={{
                                padding: "12px 14px",
                                fontFamily: "monospace",
                                color: "var(--sub)",
                              }}
                            >
                              {item.sku}
                            </td>
                            <td style={{ padding: "12px 14px", fontWeight: 600 }}>
                              {item.name}
                              <small
                                style={{
                                  display: "block",
                                  color: "var(--sub)",
                                  fontWeight: 400,
                                  fontSize: "9px",
                                }}
                              >
                                Lot: {item.lotNumber}
                              </small>
                            </td>
                            <td style={{ padding: "12px 14px", color: "var(--sub)" }}>
                              {item.category}
                            </td>
                            <td style={{ padding: "12px 14px" }}>{item.location}</td>
                            <td style={{ padding: "12px 14px", fontWeight: 700 }}>
                              {item.quantity.toLocaleString()} {item.unit}
                            </td>
                            <td style={{ padding: "12px 14px" }}>
                              KES {item.unitCostKes.toLocaleString()}
                            </td>
                            <td
                              style={{
                                padding: "12px 14px",
                                fontWeight: 700,
                                color: "var(--forest)",
                              }}
                            >
                              KES {valuation.toLocaleString()}
                            </td>
                            <td style={{ padding: "12px 14px" }}>
                              <span
                                style={{
                                  padding: "3px 9px",
                                  borderRadius: "12px",
                                  fontSize: "9px",
                                  fontWeight: 600,
                                  background: isLow ? "#ffede8" : "#edf7e7",
                                  color: isLow ? "#ad3921" : "#3b7a37",
                                }}
                              >
                                {isLow ? "Low Stock (Reorder)" : "Optimal"}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Stock Movement Modal */}
                {showMoveStockModal && (
                  <div className="modal-backdrop">
                    <div className="modal" style={{ maxWidth: "520px" }}>
                      <button className="modal-close" onClick={() => setShowMoveStockModal(false)}>
                        ✕
                      </button>
                      <span className="eyebrow">ODOO ERP STOCK OPERATION</span>
                      <h2>Record Stock Movement</h2>
                      <p className="muted">
                        Log stock receipts (IN), usage/feeding (OUT), or transfers between stores.
                      </p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const f = new FormData(e.currentTarget);
                          const itId = String(f.get("itemId"));
                          const moveType = String(f.get("type")) as "IN" | "OUT" | "TRANSFER";
                          const qty = Number(f.get("qty"));
                          const targetItem = inventoryItems.find((x) => x.id === itId);

                          if (targetItem) {
                            const newQty =
                              moveType === "IN"
                                ? targetItem.quantity + qty
                                : Math.max(0, targetItem.quantity - qty);
                            setInventoryItems(
                              inventoryItems.map((x) =>
                                x.id === itId ? { ...x, quantity: newQty } : x,
                              ),
                            );

                            const newMov: InventoryMovement = {
                              id: `mov-${Date.now()}`,
                              itemId: itId,
                              itemName: targetItem.name,
                              type: moveType,
                              quantity: qty,
                              unit: targetItem.unit,
                              date: "Just now",
                              sourceDestination: String(f.get("destination")),
                              referenceDoc: String(f.get("refDoc")),
                              handler: session.user.name,
                            };
                            setInventoryMovements([newMov, ...inventoryMovements]);
                            setSuccess(`Stock movement logged: ${qty} ${targetItem.unit} updated.`);
                            setShowMoveStockModal(false);
                          }
                        }}
                      >
                        <label className="field">
                          <span>Select Inventory Item</span>
                          <select name="itemId" required>
                            {inventoryItems.map((it) => (
                              <option key={it.id} value={it.id}>
                                {it.name} ({it.quantity} {it.unit} on hand)
                              </option>
                            ))}
                          </select>
                        </label>
                        <label className="field">
                          <span>Movement Type</span>
                          <select name="type" required>
                            <option value="IN">Receipt / Harvest In (IN)</option>
                            <option value="OUT">Usage / Feeding / Sale Out (OUT)</option>
                            <option value="TRANSFER">Internal Store Transfer (TRANSFER)</option>
                          </select>
                        </label>
                        <Field name="qty" label="Quantity to move" type="number" min={1} required />
                        <Field
                          name="destination"
                          label="Source & Destination"
                          placeholder="e.g. Silo A -> Feeder trough or Field B -> Chiller"
                          required
                        />
                        <Field
                          name="refDoc"
                          label="Reference Doc / Batch Number"
                          placeholder="e.g. HARV-LOG-029 or RCPT-NCPB-99"
                          required
                        />
                        <button className="button" style={{ marginTop: "14px", width: "100%" }}>
                          Confirm Stock Movement
                        </button>
                      </form>
                    </div>
                  </div>
                )}

                {/* Add New SKU Modal */}
                {showAddStockModal && (
                  <div className="modal-backdrop">
                    <div className="modal" style={{ maxWidth: "520px" }}>
                      <button className="modal-close" onClick={() => setShowAddStockModal(false)}>
                        ✕
                      </button>
                      <span className="eyebrow">NEW FARM ITEM ENTRY</span>
                      <h2>Add New Farm Product SKU</h2>
                      <p className="muted">
                        Define new seed, fertilizer, chemical, feed, or harvested commodity.
                      </p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const f = new FormData(e.currentTarget);
                          const newItem: FarmInventoryItem = {
                            id: `inv-${Date.now()}`,
                            sku: String(f.get("sku")),
                            name: String(f.get("name")),
                            category: String(f.get("category")) as InventoryCategory,
                            location: String(f.get("location")),
                            lotNumber: String(f.get("lot")),
                            quantity: Number(f.get("quantity")),
                            unit: String(f.get("unit")),
                            minReorderLevel: Number(f.get("minReorder")),
                            unitCostKes: Number(f.get("unitCost")),
                          };
                          setInventoryItems([...inventoryItems, newItem]);
                          setSuccess(`Added new item ${newItem.name} to inventory.`);
                          setShowAddStockModal(false);
                        }}
                      >
                        <Field name="name" label="Item / Product Name" required />
                        <Field name="sku" label="SKU Code" placeholder="e.g. FERT-CAN-005" required />
                        <label className="field">
                          <span>Category</span>
                          <select name="category" required>
                            <option>Feeds & Nutrition</option>
                            <option>Fertilizer & Soil</option>
                            <option>Seeds & Seedlings</option>
                            <option>Crop & Vet Protection</option>
                            <option>Harvest & Produce</option>
                            <option>Packaging & Tools</option>
                          </select>
                        </label>
                        <Field
                          name="location"
                          label="Storage Location"
                          placeholder="e.g. Cold Chiller 1, Barn Bay 2"
                          required
                        />
                        <Field
                          name="lot"
                          label="Batch / Lot Number"
                          placeholder="e.g. LOT-2025-01"
                          required
                        />
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "10px",
                          }}
                        >
                          <Field
                            name="quantity"
                            label="Initial Quantity"
                            type="number"
                            min={0}
                            required
                          />
                          <Field
                            name="unit"
                            label="Unit of Measure"
                            placeholder="e.g. Bags, Litres, Kg"
                            required
                          />
                        </div>
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "10px",
                          }}
                        >
                          <Field
                            name="minReorder"
                            label="Reorder Alert Threshold"
                            type="number"
                            min={0}
                            required
                          />
                          <Field
                            name="unitCost"
                            label="Unit Cost (KES)"
                            type="number"
                            min={1}
                            required
                          />
                        </div>
                        <button className="button" style={{ marginTop: "14px", width: "100%" }}>
                          Save Farm Product to ERP
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 3: CO-OP, CHAMA & GROUP AGGREGATION HUB */}
            {tab === "coop" && (
              <>
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "14px",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <p className="eyebrow">
                      <span />
                      COOPERATIVE SOCIETIES & CHAMA HUB
                    </p>
                    <h2>Produce Aggregation & Table Banking</h2>
                    <p className="muted" style={{ margin: "2px 0 0" }}>
                      Manage member produce intake, milk lactometer/quality tests, M-Pesa payouts,
                      and seasonal revolving input credit.
                    </p>
                  </div>
                  <button
                    className="button"
                    style={{ fontSize: "11px", minHeight: "38px" }}
                    onClick={() => setShowNewDeliveryModal(true)}
                  >
                    <Plus size={14} /> Record Member Intake
                  </button>
                </div>

                {/* Chama / Cooperative Table Banking Overview */}
                <div
                  style={{
                    background: "#083e2a",
                    color: "white",
                    borderRadius: "12px",
                    padding: "24px",
                    marginBottom: "28px",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "16px",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div>
                      <span
                        style={{
                          fontSize: "9px",
                          letterSpacing: "1.5px",
                          color: "var(--lime)",
                          fontWeight: 700,
                        }}
                      >
                        COMMUNITY TABLE BANKING & INPUT FACILITY
                      </span>
                      <h3 style={{ fontSize: "20px", margin: "4px 0 0" }}>{chamaStats.groupName}</h3>
                    </div>
                    <span
                      style={{
                        padding: "5px 12px",
                        borderRadius: "20px",
                        background: "rgba(255,255,255,0.12)",
                        fontSize: "10px",
                        color: "var(--lime)",
                      }}
                    >
                      Cycle: {chamaStats.meetingCycle}
                    </span>
                  </div>

                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "repeat(4, 1fr)",
                      gap: "16px",
                      borderTop: "1px solid rgba(255,255,255,0.15)",
                      paddingTop: "18px",
                    }}
                  >
                    <div>
                      <span style={{ fontSize: "10px", color: "#bedab7" }}>TOTAL SAVINGS POOL</span>
                      <div
                        style={{
                          fontSize: "22px",
                          fontFamily: "Manrope",
                          fontWeight: 800,
                          color: "var(--lime)",
                        }}
                      >
                        KES {chamaStats.totalSavingsPoolKes.toLocaleString()}
                      </div>
                      <small style={{ fontSize: "9px", color: "#bedab7" }}>
                        {chamaStats.memberCount} Registered Members
                      </small>
                    </div>

                    <div>
                      <span style={{ fontSize: "10px", color: "#bedab7" }}>ACTIVE INPUT LOANS</span>
                      <div style={{ fontSize: "22px", fontFamily: "Manrope", fontWeight: 800 }}>
                        KES {chamaStats.activeInputLoansKes.toLocaleString()}
                      </div>
                      <small style={{ fontSize: "9px", color: "#bedab7" }}>
                        Subsidized seed & fertilizer credit
                      </small>
                    </div>

                    <div>
                      <span style={{ fontSize: "10px", color: "#bedab7" }}>REPAYMENT RATE</span>
                      <div
                        style={{
                          fontSize: "22px",
                          fontFamily: "Manrope",
                          fontWeight: 800,
                          color: "var(--lime)",
                        }}
                      >
                        {chamaStats.repaymentRatePercent}%
                      </div>
                      <small style={{ fontSize: "9px", color: "#bedab7" }}>
                        Zero default across seasons
                      </small>
                    </div>

                    <div>
                      <span style={{ fontSize: "10px", color: "#bedab7" }}>
                        BULK FERTILIZER PROCURED
                      </span>
                      <div style={{ fontSize: "22px", fontFamily: "Manrope", fontWeight: 800 }}>
                        {chamaStats.fertilizerBagsProcured} Bags
                      </div>
                      <small style={{ fontSize: "9px", color: "#bedab7" }}>
                        Procured via NCPB e-Vouchers
                      </small>
                    </div>
                  </div>
                </div>

                {/* Member Deliveries Ledger */}
                <h3 style={{ fontSize: "16px", marginBottom: "12px" }}>
                  Member Produce Deliveries & Payout Ledger
                </h3>
                <div
                  style={{
                    overflowX: "auto",
                    border: "1px solid var(--border)",
                    borderRadius: "10px",
                    background: "#fff",
                  }}
                >
                  <table
                    style={{
                      width: "100%",
                      borderCollapse: "collapse",
                      fontSize: "11px",
                      textAlign: "left",
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: "#f4f7f0",
                          borderBottom: "1px solid var(--border)",
                          color: "var(--forest)",
                        }}
                      >
                        <th style={{ padding: "12px 14px" }}>Delivery ID</th>
                        <th style={{ padding: "12px 14px" }}>Member Name</th>
                        <th style={{ padding: "12px 14px" }}>Commodity</th>
                        <th style={{ padding: "12px 14px" }}>Quantity</th>
                        <th style={{ padding: "12px 14px" }}>Quality Assessment</th>
                        <th style={{ padding: "12px 14px" }}>Rate / Unit</th>
                        <th style={{ padding: "12px 14px" }}>Total Payout</th>
                        <th style={{ padding: "12px 14px" }}>Status</th>
                        <th style={{ padding: "12px 14px" }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {deliveries.map((del) => (
                        <tr key={del.id} style={{ borderBottom: "1px solid #eef2ec" }}>
                          <td
                            style={{
                              padding: "12px 14px",
                              fontFamily: "monospace",
                              color: "var(--sub)",
                            }}
                          >
                            {del.id}
                          </td>
                          <td style={{ padding: "12px 14px", fontWeight: 600 }}>
                            {del.memberName}
                            <small
                              style={{
                                display: "block",
                                color: "var(--sub)",
                                fontWeight: 400,
                                fontSize: "9px",
                              }}
                            >
                              {del.memberId} · {del.groupName}
                            </small>
                          </td>
                          <td style={{ padding: "12px 14px" }}>{del.commodity}</td>
                          <td style={{ padding: "12px 14px", fontWeight: 700 }}>
                            {del.quantity} {del.unit}
                          </td>
                          <td style={{ padding: "12px 14px" }}>
                            <span
                              style={{
                                display: "inline-block",
                                padding: "2px 8px",
                                borderRadius: "4px",
                                background: "#f0f6eb",
                                color: "var(--emerald)",
                                fontSize: "10px",
                              }}
                            >
                              {del.qualityMetric}
                            </span>
                          </td>
                          <td style={{ padding: "12px 14px" }}>KES {del.ratePerUnitKes}</td>
                          <td
                            style={{
                              padding: "12px 14px",
                              fontWeight: 700,
                              color: "var(--forest)",
                            }}
                          >
                            KES {del.totalPayoutKes.toLocaleString()}
                          </td>
                          <td style={{ padding: "12px 14px" }}>
                            <span
                              style={{
                                padding: "3px 9px",
                                borderRadius: "12px",
                                fontSize: "9px",
                                fontWeight: 600,
                                background:
                                  del.payoutStatus === "Paid (M-Pesa)"
                                    ? "#edf7e7"
                                    : del.payoutStatus === "Approved"
                                      ? "#f0f4fe"
                                      : "#fff8e8",
                                color:
                                  del.payoutStatus === "Paid (M-Pesa)"
                                    ? "#367533"
                                    : del.payoutStatus === "Approved"
                                      ? "#2a54a0"
                                      : "#9a7019",
                              }}
                            >
                              {del.payoutStatus}
                            </span>
                          </td>
                          <td style={{ padding: "12px 14px" }}>
                            {del.payoutStatus !== "Paid (M-Pesa)" ? (
                              <button
                                style={{
                                  fontSize: "9px",
                                  padding: "4px 8px",
                                  borderRadius: "4px",
                                  background: "var(--forest)",
                                  color: "var(--lime)",
                                  border: "none",
                                  cursor: "pointer",
                                }}
                                onClick={() => {
                                  setDeliveries(
                                    deliveries.map((x) =>
                                      x.id === del.id ? { ...x, payoutStatus: "Paid (M-Pesa)" } : x,
                                    ),
                                  );
                                  setSuccess(
                                    `M-Pesa B2C payout of KES ${del.totalPayoutKes.toLocaleString()} initiated to ${del.memberName}.`,
                                  );
                                }}
                              >
                                Pay M-Pesa
                              </button>
                            ) : (
                              <span style={{ fontSize: "9px", color: "var(--emerald)" }}>
                                ✓ Settled
                              </span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Record Member Intake Modal */}
                {showNewDeliveryModal && (
                  <div className="modal-backdrop">
                    <div className="modal" style={{ maxWidth: "520px" }}>
                      <button
                        className="modal-close"
                        onClick={() => setShowNewDeliveryModal(false)}
                      >
                        ✕
                      </button>
                      <span className="eyebrow">COLLECTION POINT INTAKE</span>
                      <h2>Record Member Produce Delivery</h2>
                      <p className="muted">
                        Log incoming produce from farmers, cooperatives, or Village Aggregation
                        Centers.
                      </p>
                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          const f = new FormData(e.currentTarget);
                          const qty = Number(f.get("quantity"));
                          const rate = Number(f.get("rate"));
                          const newDel: MemberDelivery = {
                            id: `DEL-${Date.now().toString().slice(-4)}`,
                            memberId: String(f.get("memberId")),
                            memberName: String(f.get("memberName")),
                            groupName: chamaStats.groupName,
                            commodity: String(f.get("commodity")),
                            quantity: qty,
                            unit: String(f.get("unit")),
                            qualityMetric: String(f.get("quality")),
                            qualityPassed: true,
                            ratePerUnitKes: rate,
                            totalPayoutKes: qty * rate,
                            payoutStatus: "Approved",
                            timestamp: "Just now",
                          };
                          setDeliveries([newDel, ...deliveries]);
                          setSuccess(`Recorded delivery from ${newDel.memberName} successfully.`);
                          setShowNewDeliveryModal(false);
                        }}
                      >
                        <Field name="memberName" label="Member Name" required />
                        <Field
                          name="memberId"
                          label="Member ID"
                          placeholder="e.g. MEM-099"
                          required
                        />
                        <Field
                          name="commodity"
                          label="Commodity"
                          placeholder="e.g. Morning Raw Milk, Hass Avocado Grade 1"
                          required
                        />
                        <div
                          style={{
                            display: "grid",
                            gridTemplateColumns: "1fr 1fr",
                            gap: "10px",
                          }}
                        >
                          <Field
                            name="quantity"
                            label="Quantity"
                            type="number"
                            min={0.1}
                            step={0.1}
                            required
                          />
                          <Field
                            name="unit"
                            label="Unit"
                            placeholder="e.g. Litres, Kg"
                            required
                          />
                        </div>
                        <Field
                          name="quality"
                          label="Quality Assessment Metric"
                          placeholder="e.g. Lactometer: 1.030 or Dry Matter: 23% (Passed)"
                          required
                        />
                        <Field
                          name="rate"
                          label="Agreed Rate per Unit (KES)"
                          type="number"
                          min={1}
                          required
                        />
                        <button className="button" style={{ marginTop: "14px", width: "100%" }}>
                          Confirm Intake & Authorize Payout
                        </button>
                      </form>
                    </div>
                  </div>
                )}
              </>
            )}

            {/* TAB 4: LIVE KENYA ECONOMY & DAIRY INTELLIGENCE */}
            {tab === "insights" && (
              <>
                <DashboardLiveInsightsGraphs
                  userId={(data.profile as any)?.uid || session?.user?.id || session?.user?.email || "farmer-martin-live"}
                  userName={data.profile?.name || session.user.name}
                  userEmail={session.user.email}
                  userRole={data.profile?.role || operatingRole}
                  county={data.profile?.county || "Kiambu"}
                  enterprise={activeEnterprise}
                />

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: "14px",
                    marginBottom: "20px",
                  }}
                >
                  <div>
                    <p className="eyebrow">
                      <span />
                      OFFICIAL AGRO-MACROECONOMIC DATA
                    </p>
                    <h2>Live Kenya Economy & Dairy Intelligence</h2>
                    <p className="muted" style={{ margin: "2px 0 0" }}>
                      Sourced directly from KNBS, Central Bank of Kenya (CBK), Kenya Dairy Board
                      (KDB), and Nairobi Coffee Exchange (NCE).
                    </p>
                  </div>

                  {/* Filter by Category */}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    {["ALL", "Dairy", "Macro", "Cash Crops", "Horticulture", "Inputs"].map((c) => (
                      <button
                        key={c}
                        onClick={() => setMacroCategoryFilter(c)}
                        style={{
                          fontSize: "10px",
                          padding: "5px 12px",
                          borderRadius: "20px",
                          background: macroCategoryFilter === c ? "var(--forest)" : "#f0f4ec",
                          color: macroCategoryFilter === c ? "#fff" : "var(--forest)",
                          fontWeight: macroCategoryFilter === c ? 700 : 500,
                          border: "1px solid #dce8d5",
                        }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(2, 1fr)",
                    gap: "18px",
                    marginBottom: "28px",
                  }}
                >
                  {filteredMacro.map((m) => (
                    <div
                      key={m.id}
                      style={{
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        padding: "20px",
                        background: "#fff",
                        display: "flex",
                        flexDirection: "column",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          marginBottom: "10px",
                        }}
                      >
                        <span
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            letterSpacing: "1px",
                            color: "var(--emerald)",
                          }}
                        >
                          {m.category.toUpperCase()}
                        </span>
                        <span
                          style={{
                            fontSize: "10px",
                            padding: "2px 8px",
                            borderRadius: "12px",
                            background: m.trend === "up" ? "#edf7e7" : "#f4f6f2",
                            color: m.trend === "up" ? "#31702d" : "var(--sub)",
                            fontWeight: 600,
                          }}
                        >
                          {m.change}
                        </span>
                      </div>
                      <h3 style={{ fontSize: "16px", margin: "0 0 6px" }}>{m.label}</h3>
                      <div
                        style={{
                          fontSize: "28px",
                          fontFamily: "Manrope",
                          fontWeight: 800,
                          color: "var(--forest)",
                          marginBottom: "8px",
                        }}
                      >
                        {m.value}
                      </div>
                      <p
                        style={{
                          fontSize: "11px",
                          color: "var(--sub)",
                          lineHeight: "1.7",
                          margin: "0 0 14px",
                          flex: 1,
                        }}
                      >
                        {m.notes}
                      </p>
                      <div
                        style={{
                          borderTop: "1px solid #edf2ea",
                          paddingTop: "10px",
                          fontSize: "9px",
                          color: "var(--sub)",
                          display: "flex",
                          justifyContent: "space-between",
                        }}
                      >
                        <span>Source: {m.source}</span>
                        <span style={{ color: "var(--emerald)", fontWeight: 600 }}>Verified</span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}

            {/* TAB 5: MY LISTINGS (EXISTING) */}
            {tab === "listings" && (
              <>
                <h2>Your Marketplace Listings</h2>
                <Notice>
                  Listings are reviewed before publication to protect buyers and sellers against
                  fraud. Payments and escrow operate via verified off-take contracts.
                </Notice>
                <div className="record-list">
                  {data.listings.map((l) => (
                    <div key={l.id}>
                      <div>
                        <strong>{l.title}</strong>
                        <p>
                          {l.quantity} · {l.county} · KES {l.price}/{l.unit}
                        </p>
                      </div>
                      <span className={`status-pill ${l.status}`}>{l.status}</span>
                    </div>
                  ))}
                  {!data.listings.length && (
                    <p className="empty-state">
                      No products listed yet. Create your first agricultural listing below.
                    </p>
                  )}
                </div>
                <h3 className="form-heading">
                  <Plus size={19} />
                  Create a New Listing
                </h3>
                <form
                  className="form-grid"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const form = e.currentTarget;
                    const f = new FormData(form);
                    setUploadError("");
                    try {
                      const photo = f.get("photo");
                      let image = "";
                      if (photo instanceof File && photo.size > 0) {
                        setUploading(true);
                        image = await uploadProduct(photo);
                        setUploading(false);
                      }
                      await acts.listing.mutateAsync({
                        title: String(f.get("title")),
                        sector: String(f.get("sector")),
                        county: String(f.get("county")),
                        quantity: String(f.get("quantity")),
                        price: Number(f.get("price")),
                        unit: String(f.get("unit")),
                        description: String(f.get("description")),
                        image,
                      });
                      setSuccess("Listing saved and awaiting administrator review.");
                      form.reset();
                    } catch (error) {
                      setUploadError(
                        error instanceof Error ? error.message : "Listing could not be submitted.",
                      );
                    } finally {
                      setUploading(false);
                    }
                  }}
                >
                  <Field name="title" label="Product Name" placeholder="e.g. Export Hass Avocados Grade 1" />
                  <Field name="sector" label="Sector">
                    <SectorOptions />
                  </Field>
                  <Field name="county" label="County">
                    <CountyOptions />
                  </Field>
                  <Field name="quantity" label="Available Quantity" placeholder="e.g. 1,500 kg" />
                  <Field name="price" label="Price in KES" type="number" min={1} max={100000000} />
                  <Field name="unit" label="Price Unit" placeholder="e.g. kg, litre, stem, bag" />
                  <div className="full">
                    <label className="field">
                      <span>Product photo (optional)</span>
                      <input
                        aria-label="Product photo"
                        name="photo"
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                      />
                      <small className="muted">JPEG, PNG or WebP under 5 MB.</small>
                    </label>
                  </div>
                  <div className="full">
                    <Field
                      name="description"
                      type="textarea"
                      label="Description, quality standards & collection details"
                      minLength={20}
                    />
                  </div>
                  {uploadError && (
                    <p className="form-error full" role="alert">
                      {uploadError}
                    </p>
                  )}
                  <button className="button" disabled={acts.listing.isPending || uploading}>
                    {uploading
                      ? "Uploading photo…"
                      : acts.listing.isPending
                        ? "Submitting…"
                        : "Submit for review"}
                    <ArrowRight size={16} />
                  </button>
                </form>
              </>
            )}

            {/* TAB 6: BUYER ENQUIRIES (EXISTING) */}
            {tab === "enquiries" && (
              <>
                <h2>Buyer & Partner Enquiries</h2>
                <p className="muted">Direct messages from verified wholesale buyers and exporters.</p>
                <div className="record-list">
                  {data.enquiries.map((q) => (
                    <div key={q.id}>
                      <div>
                        <span className="mini-label">
                          {q.senderId === session.user.id ? "SENT" : "RECEIVED"} ·{" "}
                          {new Date(q.createdAt).toLocaleDateString()}
                        </span>
                        <p>{q.message}</p>
                        <small>Listing reference: {q.listingId}</small>
                      </div>
                    </div>
                  ))}
                  {!data.enquiries.length && (
                    <div className="empty-state">
                      <Mail size={30} />
                      <h3>No enquiries yet</h3>
                      <p>Active listings receive buyer messages here.</p>
                      <Link className="text-link" href="/marketplace">
                        Explore the marketplace <ArrowRight size={15} />
                      </Link>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* TAB 7: DELIVERIES (EXISTING) */}
            {tab === "deliveries" && (
              <>
                <h2>Your Logistics & Cold-Chain Requests</h2>
                <Notice>
                  Logistics booking coordinates first-mile transport, refrigerated trucks, and
                  collection point delivery.
                </Notice>
                <div className="record-list">
                  {data.deliveries.map((d) => (
                    <div key={d.id}>
                      <div>
                        <strong>
                          {d.origin} → {d.destination}
                        </strong>
                        <p>
                          {d.cargo} · {d.quantity} · {d.date}
                        </p>
                      </div>
                      <span className="status-pill">{d.status}</span>
                    </div>
                  ))}
                  {!data.deliveries.length && (
                    <p className="empty-state">
                      No delivery requests active. <Link href="/logistics">Plan a delivery.</Link>
                    </p>
                  )}
                </div>
              </>
            )}

            {/* TAB 8: SAVED (EXISTING) */}
            {tab === "saved" && (
              <>
                <h2>Saved Official Resources</h2>
                <p className="muted">
                  Your curated bookmarks for agricultural financing, training, and export guidelines.
                </p>
                <div className="record-list">
                  {data.saved.map((s) => (
                    <div key={s.id}>
                      <div>
                        <strong>{s.title}</strong>
                        <a href={s.url} target="_blank" rel="noreferrer">
                          Open official resource ↗
                        </a>
                      </div>
                      <button
                        className="icon-button"
                        aria-label={`Remove ${s.title}`}
                        disabled={acts.unsave.isPending}
                        onClick={() => acts.unsave.mutate({ id: s.id })}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  ))}
                  {!data.saved.length && (
                    <p className="empty-state">
                      No resources saved yet. <Link href="/finance">Explore finance resources.</Link>
                    </p>
                  )}
                </div>
              </>
            )}

            {/* TAB 9: PROFILE (EXISTING & ENHANCED FOR GROUPS) */}
            {tab === "profile" && (
              <>
                <p className="eyebrow">
                  <span />
                  YOUR BUSINESS, YOUR STORY
                </p>
                <h2>Your Farm & Organization Profile</h2>
                <p className="muted">
                  Profiles configure your dashboard experience for individual smallholders,
                  cooperatives, chamas, and agribusinesses.
                </p>
                <form
                  className="form-grid"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    const f = new FormData(e.currentTarget);
                    try {
                      await acts.profile.mutateAsync({
                        name: String(f.get("name")),
                        county: String(f.get("county")),
                        sector: String(f.get("sector")),
                        role: String(f.get("role")) as (typeof roles)[number],
                        bio: String(f.get("bio")),
                      });
                      setSuccess("Profile saved.");
                    } catch {}
                  }}
                >
                  <Field
                    name="name"
                    label="Farm or Organization name"
                    defaultValue={data.profile?.name || session.user.name}
                  />
                  <Field
                    name="role"
                    label="Organization / Account Type"
                    defaultValue={data.profile?.role || "Farmer"}
                  >
                    {roles.map((r) => (
                      <option key={r}>{r}</option>
                    ))}
                  </Field>
                  <Field
                    name="county"
                    label="County of Operation"
                    defaultValue={data.profile?.county || "Murang'a"}
                  >
                    <CountyOptions />
                  </Field>
                  <Field
                    name="sector"
                    label="Primary Commodity Value Chain"
                    defaultValue={data.profile?.sector || "Avocado (Hass & Fuerte)"}
                  >
                    <SectorOptions />
                  </Field>
                  <div className="full">
                    <Field
                      name="bio"
                      label="About your farm or community group"
                      type="textarea"
                      required={false}
                      defaultValue={data.profile?.bio || ""}
                      placeholder="Describe your acreage, herd size, member count, or value addition activities…"
                    />
                  </div>
                  <button className="button" disabled={acts.profile.isPending}>
                    {acts.profile.isPending ? "Saving profile…" : "Save Profile"}
                    <ArrowRight size={16} />
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </>
  );
}

// -------------------------------------------------------------
// ADMIN REVIEWS
// -------------------------------------------------------------
export function Admin() {
  const q = useReviewQueue();
  const actions = useGatewayActions();
  return (
    <>
      <PageHero
        eyebrow="AUTHORIZED ADMINISTRATION"
        title="Review before publishing."
        description="Approve marketplace submissions and keep an auditable moderation record."
      />
      <div className="container section">
        {q.isLoading ? (
          <p>Loading review queue…</p>
        ) : q.isError ? (
          <Notice>
            {q.error?.message} Access is restricted by the server-side administrator allowlist.
          </Notice>
        ) : (
          <>
            <h2>Pending marketplace listings</h2>
            <div className="record-list">
              {q.data?.listings.map((l) => (
                <div key={l.id}>
                  <div>
                    <h3>{l.title}</h3>
                    <p>{l.description}</p>
                    <small>
                      {l.county} · {l.quantity} · KES {l.price}/{l.unit}
                    </small>
                  </div>
                  <div className="review-buttons">
                    <button
                      className="button"
                      disabled={actions.review.isPending}
                      onClick={() => actions.review.mutate({ id: l.id, status: "approved" })}
                    >
                      Approve
                    </button>
                    <button
                      className="button secondary"
                      disabled={actions.review.isPending}
                      onClick={() => actions.review.mutate({ id: l.id, status: "rejected" })}
                    >
                      Reject
                    </button>
                  </div>
                </div>
              ))}
              {!q.data?.listings.length && (
                <p className="empty-state">No submissions awaiting review.</p>
              )}
            </div>
            <h3>Audit trail</h3>
            {q.data?.audit.map((a) => (
              <p key={a.id} className="audit-line">
                {a.createdAt} · {a.action} · {a.target}
              </p>
            ))}
          </>
        )}
        {actions.review.error && (
          <p role="alert" className="form-error">
            {actions.review.error.message}
          </p>
        )}
        <Notice>
          User identity verification, institutional publishing and funding approval workflows are
          not enabled. Administrator access must be configured by the operator.
        </Notice>
      </div>
    </>
  );
}
