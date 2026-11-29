import React, { useState, useEffect } from "react";
import {
  TrendingUp,
  Activity,
  Droplets,
  Camera,
  CheckCircle2,
  Calendar,
  Sparkles,
  ArrowUpRight,
  ArrowDownRight,
  RefreshCw,
  Zap,
  Layers,
  Wheat,
  Scale,
  Download,
  FileText,
} from "lucide-react";
import { getFarmerHarvests, HarvestRecord } from "../lib/firebaseClient";
import { AgriAiAssistantModal } from "./KenyaOneServices";
import { generateUserDashboardReportPdf } from "../lib/userDashboardReportPdfGenerator";

export function DashboardLiveInsightsGraphs({
  userId = "farmer-martin-live",
  userName = "Farmer Martin",
  userEmail = "martingichuru541@gmail.com",
  userRole = "Commercial Farmer",
  county = "Kiambu",
  enterprise = "Dairy farming",
}: {
  userId?: string;
  userName?: string;
  userEmail?: string;
  userRole?: string;
  county?: string;
  enterprise?: string;
}) {
  const [timeHorizon, setTimeHorizon] = useState<"7D" | "30D" | "90D" | "1Y">("30D");
  const [activeMetricTab, setActiveMetricTab] = useState<"yield" | "soil" | "arbitrage" | "dairy">("yield");
  const [hoveredPoint, setHoveredPoint] = useState<any | null>(null);
  const [harvests, setHarvests] = useState<HarvestRecord[]>([]);
  const [loadingHarvests, setLoadingHarvests] = useState(false);
  const [showAiModal, setShowAiModal] = useState(false);
  const [downloadingReport, setDownloadingReport] = useState(false);

  // Dynamic graph data based on timeHorizon
  const yieldData = {
    "7D": [
      { label: "Mon", yieldVal: 180, histAvg: 160, revenue: 16200 },
      { label: "Tue", yieldVal: 210, histAvg: 165, revenue: 18900 },
      { label: "Wed", yieldVal: 195, histAvg: 170, revenue: 17550 },
      { label: "Thu", yieldVal: 260, histAvg: 175, revenue: 24700 },
      { label: "Fri", yieldVal: 320, histAvg: 180, revenue: 30400 },
      { label: "Sat", yieldVal: 380, histAvg: 185, revenue: 36100 },
      { label: "Sun", yieldVal: 410, histAvg: 190, revenue: 38950 },
    ],
    "30D": [
      { label: "Wk 1", yieldVal: 850, histAvg: 720, revenue: 76500 },
      { label: "Wk 2", yieldVal: 1120, histAvg: 800, revenue: 106400 },
      { label: "Wk 3", yieldVal: 1480, histAvg: 880, revenue: 140600 },
      { label: "Wk 4", yieldVal: 1890, histAvg: 950, revenue: 179550 },
    ],
    "90D": [
      { label: "Month 1", yieldVal: 3400, histAvg: 2900, revenue: 323000 },
      { label: "Month 2", yieldVal: 4900, histAvg: 3400, revenue: 465500 },
      { label: "Month 3", yieldVal: 6200, histAvg: 3800, revenue: 589000 },
    ],
    "1Y": [
      { label: "Q1", yieldVal: 9200, histAvg: 8100, revenue: 874000 },
      { label: "Q2", yieldVal: 14500, histAvg: 11000, revenue: 1377500 },
      { label: "Q3", yieldVal: 12800, histAvg: 10200, revenue: 1216000 },
      { label: "Q4", yieldVal: 18400, histAvg: 12500, revenue: 1748000 },
    ],
  }[timeHorizon];

  // Soil Telemetry series
  const soilData = [
    { time: "06:00", topsoil10cm: 42, rootzone30cm: 46, rainMm: 0 },
    { time: "09:00", topsoil10cm: 39, rootzone30cm: 45, rainMm: 0 },
    { time: "12:00", topsoil10cm: 35, rootzone30cm: 44, rainMm: 0 },
    { time: "15:00", topsoil10cm: 33, rootzone30cm: 43, rainMm: 8.5 },
    { time: "18:00", topsoil10cm: 45, rootzone30cm: 48, rainMm: 3.2 },
    { time: "21:00", topsoil10cm: 44, rootzone30cm: 47, rainMm: 0 },
  ];

  // Market Arbitrage series
  const arbitrageData = [
    { crop: "Hass Avocado (1kg)", farmGate: 85, wakulima: 145, eldoret: 125, mombasa: 170 },
    { crop: "Shangi Potatoes (50kg)", farmGate: 2200, wakulima: 3100, eldoret: 2600, mombasa: 3400 },
    { crop: "Dry Maize (90kg bag)", farmGate: 3600, wakulima: 4300, eldoret: 3850, mombasa: 4500 },
    { crop: "Fresh Cow Milk (1L)", farmGate: 54, wakulima: 80, eldoret: 65, mombasa: 90 },
  ];

  const handleDownloadReport = () => {
    setDownloadingReport(true);
    try {
      generateUserDashboardReportPdf({
        userName,
        userEmail,
        userRole,
        county,
        activeEnterprise: enterprise,
        timeHorizon,
        harvests,
        yieldSeries: yieldData,
        soilSeries: soilData,
        arbitrageSeries: arbitrageData,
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

  // Load farmer harvests from Firestore and listen to real-time events
  const loadHarvests = async () => {
    setLoadingHarvests(true);
    try {
      const records = await getFarmerHarvests(userId);
      setHarvests(records);
    } catch (err) {
      console.warn("Could not load harvests:", err);
    } finally {
      setLoadingHarvests(false);
    }
  };

  useEffect(() => {
    loadHarvests();

    const handleHarvestRecorded = (e: any) => {
      // Re-fetch when photo is scanned anywhere
      loadHarvests();
    };

    window.addEventListener("harvest-recorded", handleHarvestRecorded);
    window.addEventListener("harvest-updated", handleHarvestRecorded);
    return () => {
      window.removeEventListener("harvest-recorded", handleHarvestRecorded);
      window.removeEventListener("harvest-updated", handleHarvestRecorded);
    };
  }, [userId]);

  return (
    <div style={{ marginBottom: "32px", display: "flex", flexDirection: "column", gap: "20px" }}>
      {/* Real-Time Telemetry Header Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #073D2B, #0F5132)",
          color: "#FFFFFF",
          borderRadius: "18px",
          padding: "20px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
          boxShadow: "0 10px 25px -5px rgba(7, 61, 43, 0.25)",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#D6F17A",
                display: "inline-block",
                boxShadow: "0 0 8px #D6F17A",
              }}
            />
            <span style={{ fontSize: "11px", fontWeight: 800, color: "#D6F17A", letterSpacing: "0.8px" }}>
              LIVE TELEMETRY STREAM &bull; AUTONOMOUS PRECISION HUD
            </span>
          </div>
          <h2 style={{ fontSize: "22px", fontWeight: 800, margin: "0 0 4px", color: "#FFFFFF" }}>
            Real-Time Farm Insights &amp; Automated Visual ERP
          </h2>
          <p style={{ fontSize: "12.5px", color: "#D1FAE5", margin: 0 }}>
            Live correlation of crop yield trajectories, LoRaWAN soil moisture, commodity price arbitrage, and photo-scanned harvest batches.
          </p>
        </div>

        <div style={{ display: "flex", gap: "10px", alignItems: "center", flexWrap: "wrap" }}>
          {/* Download Comprehensive Farm PDF Report */}
          <button
            type="button"
            onClick={handleDownloadReport}
            disabled={downloadingReport}
            style={{
              background: "#0284C7",
              color: "#FFFFFF",
              padding: "10px 16px",
              borderRadius: "12px",
              fontSize: "12.5px",
              fontWeight: 800,
              border: "none",
              cursor: downloadingReport ? "not-allowed" : "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(2, 132, 199, 0.25)",
              opacity: downloadingReport ? 0.75 : 1,
              transition: "all 0.2s ease",
            }}
          >
            <Download size={16} />
            <span>{downloadingReport ? "Generating PDF..." : "Download Report"}</span>
          </button>

          {/* Snap Photo Action */}
          <button
            type="button"
            onClick={() => setShowAiModal(true)}
            style={{
              background: "#D6F17A",
              color: "#034E32",
              padding: "10px 16px",
              borderRadius: "12px",
              fontSize: "12.5px",
              fontWeight: 800,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "8px",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            <Camera size={16} />
            <span>📸 Snap Produce Photo (Auto-Sync)</span>
          </button>

          <button
            type="button"
            onClick={loadHarvests}
            style={{
              background: "rgba(255, 255, 255, 0.12)",
              color: "#FFFFFF",
              padding: "10px 14px",
              borderRadius: "12px",
              fontSize: "12px",
              fontWeight: 700,
              border: "1px solid rgba(255, 255, 255, 0.2)",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <RefreshCw size={13} className={loadingHarvests ? "spin" : ""} />
            <span>Sync</span>
          </button>
        </div>
      </div>

      {/* Metric Selector & Time Range Controls */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          background: "#FFFFFF",
          padding: "12px 18px",
          borderRadius: "14px",
          border: "1px solid #E2E8F0",
        }}
      >
        {/* Metric Tabs */}
        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {[
            { id: "yield", label: "📈 Yield & Aggregation Velocity", icon: TrendingUp },
            { id: "soil", label: "🌱 LoRaWAN Soil & Microclimate", icon: Droplets },
            { id: "arbitrage", label: "⚖️ Terminal Market Arbitrage", icon: Scale },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveMetricTab(t.id as any)}
              style={{
                padding: "8px 14px",
                borderRadius: "10px",
                fontSize: "12px",
                fontWeight: activeMetricTab === t.id ? 700 : 500,
                background: activeMetricTab === t.id ? "#034E32" : "#F8FAFC",
                color: activeMetricTab === t.id ? "#FFFFFF" : "#475569",
                border: activeMetricTab === t.id ? "1.5px solid #034E32" : "1px solid #E2E8F0",
                cursor: "pointer",
              }}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Time Horizon Selector (For Yield) */}
        {activeMetricTab === "yield" && (
          <div style={{ display: "flex", gap: "4px", background: "#F1F5F9", padding: "3px", borderRadius: "8px" }}>
            {(["7D", "30D", "90D", "1Y"] as const).map((h) => (
              <button
                key={h}
                type="button"
                onClick={() => setTimeHorizon(h)}
                style={{
                  padding: "5px 10px",
                  borderRadius: "6px",
                  fontSize: "11px",
                  fontWeight: timeHorizon === h ? 800 : 600,
                  background: timeHorizon === h ? "#FFFFFF" : "transparent",
                  color: timeHorizon === h ? "#034E32" : "#64748B",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: timeHorizon === h ? "0 1px 3px rgba(0,0,0,0.1)" : "none",
                }}
              >
                {h}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* GRAPH 1: CROP YIELD & AGGREGATION VELOCITY */}
      {activeMetricTab === "yield" && (
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            padding: "22px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.04)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#0F172A" }}>
                Commercial Crop Yield &amp; Revenue Projection ({timeHorizon})
              </div>
              <div style={{ fontSize: "11.5px", color: "#64748B" }}>
                Live actual harvest output vs Historical regional average baseline
              </div>
            </div>
            <div style={{ display: "flex", gap: "16px", fontSize: "11px", fontWeight: 700 }}>
              <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#059669" }}>
                <span style={{ width: "12px", height: "3px", background: "#059669", display: "inline-block" }} />
                Actual Harvest (Output)
              </span>
              <span style={{ display: "flex", alignItems: "center", gap: "6px", color: "#94A3B8" }}>
                <span style={{ width: "12px", height: "2px", borderTop: "2px dashed #94A3B8", display: "inline-block" }} />
                Regional Benchmark
              </span>
            </div>
          </div>

          {/* SVG Interactive Line Chart */}
          <div style={{ position: "relative", width: "100%", height: "240px" }}>
            <svg viewBox="0 0 700 220" style={{ width: "100%", height: "100%", overflow: "visible" }}>
              <defs>
                <linearGradient id="yieldAreaGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#059669" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#059669" stopOpacity="0.0" />
                </linearGradient>
              </defs>

              {/* Grid Lines */}
              {[40, 90, 140, 190].map((gy) => (
                <line key={gy} x1="40" y1={gy} x2="680" y2={gy} stroke="#F1F5F9" strokeWidth="1" />
              ))}

              {/* Path Calculation */}
              {(() => {
                const maxVal = Math.max(...yieldData.map((d) => d.yieldVal)) * 1.15;
                const points = yieldData.map((d, i) => {
                  const x = 60 + (i * (600 / (yieldData.length - 1 || 1)));
                  const y = 190 - (d.yieldVal / maxVal) * 150;
                  return { x, y, ...d };
                });

                const histPoints = yieldData.map((d, i) => {
                  const x = 60 + (i * (600 / (yieldData.length - 1 || 1)));
                  const y = 190 - (d.histAvg / maxVal) * 150;
                  return { x, y };
                });

                const pathD = points.reduce((acc, p, i) => `${acc} ${i === 0 ? "M" : "L"} ${p.x} ${p.y}`, "");
                const areaD = `${pathD} L ${points[points.length - 1].x} 190 L ${points[0].x} 190 Z`;
                const histD = histPoints.reduce((acc, p, i) => `${acc} ${i === 0 ? "M" : "L"} ${p.x} ${p.y}`, "");

                return (
                  <>
                    {/* Area fill */}
                    <path d={areaD} fill="url(#yieldAreaGrad)" />
                    {/* Benchmark dashed */}
                    <path d={histD} fill="none" stroke="#94A3B8" strokeWidth="2" strokeDasharray="4 4" />
                    {/* Actual solid */}
                    <path d={pathD} fill="none" stroke="#059669" strokeWidth="3" strokeLinecap="round" />

                    {/* Interactive Points */}
                    {points.map((p, i) => (
                      <g key={i}>
                        <circle
                          cx={p.x}
                          cy={p.y}
                          r={hoveredPoint?.label === p.label ? "7" : "4.5"}
                          fill="#FFFFFF"
                          stroke="#059669"
                          strokeWidth="2.5"
                          style={{ cursor: "pointer", transition: "all 0.2s" }}
                          onMouseEnter={() => setHoveredPoint(p)}
                        />
                        {/* X-axis labels */}
                        <text
                          x={p.x}
                          y="210"
                          textAnchor="middle"
                          fill="#64748B"
                          fontSize="11"
                          fontWeight="600"
                        >
                          {p.label}
                        </text>
                      </g>
                    ))}
                  </>
                );
              })()}
            </svg>

            {/* Hover Tooltip Overlay */}
            {hoveredPoint && (
              <div
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "16px",
                  background: "#034E32",
                  color: "#FFFFFF",
                  padding: "10px 14px",
                  borderRadius: "10px",
                  fontSize: "11.5px",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "3px",
                  zIndex: 10,
                }}
              >
                <div style={{ fontWeight: 800, color: "#D6F17A" }}>{hoveredPoint.label} Telemetry</div>
                <div>Harvest Output: <strong>{hoveredPoint.yieldVal} units</strong></div>
                <div>Est. Revenue: <strong>KES {hoveredPoint.revenue?.toLocaleString()}</strong></div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* GRAPH 2: LORAWAN SOIL MOISTURE TELEMETRY */}
      {activeMetricTab === "soil" && (
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            padding: "22px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.04)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#0F172A" }}>
                LoRaWAN IoT Multi-Depth Soil Moisture Profile (Field Capacity)
              </div>
              <div style={{ fontSize: "11.5px", color: "#64748B" }}>
                Topsoil (10cm) vs Root Zone (30cm) Volumetric Water Content (%) with Rain Events
              </div>
            </div>
            <div style={{ display: "flex", gap: "14px", fontSize: "11px", fontWeight: 700 }}>
              <span style={{ color: "#16A34A" }}>● 10cm Topsoil Moisture</span>
              <span style={{ color: "#0D9488" }}>● 30cm Root Zone</span>
              <span style={{ color: "#0284C7" }}>■ Rainfall (mm)</span>
            </div>
          </div>

          {/* Soil Moisture Chart */}
          <div style={{ width: "100%", height: "230px" }}>
            <svg viewBox="0 0 700 200" style={{ width: "100%", height: "100%" }}>
              {/* Rain Bars */}
              {soilData.map((d, i) => {
                const x = 70 + i * 110;
                const barH = d.rainMm * 8;
                return (
                  <rect
                    key={i}
                    x={x - 12}
                    y={170 - barH}
                    width="24"
                    height={barH}
                    fill="rgba(14, 165, 233, 0.25)"
                    rx="3"
                  />
                );
              })}

              {/* Moisture 10cm Line */}
              <path
                d={soilData.reduce(
                  (acc, d, i) => `${acc} ${i === 0 ? "M" : "L"} ${70 + i * 110} ${170 - d.topsoil10cm * 2.5}`,
                  ""
                )}
                fill="none"
                stroke="#16A34A"
                strokeWidth="2.5"
              />

              {/* Moisture 30cm Line */}
              <path
                d={soilData.reduce(
                  (acc, d, i) => `${acc} ${i === 0 ? "M" : "L"} ${70 + i * 110} ${170 - d.rootzone30cm * 2.5}`,
                  ""
                )}
                fill="none"
                stroke="#0D9488"
                strokeWidth="3"
              />

              {/* Data Dots & Labels */}
              {soilData.map((d, i) => {
                const x = 70 + i * 110;
                return (
                  <g key={i}>
                    <circle cx={x} cy={170 - d.topsoil10cm * 2.5} r="4" fill="#16A34A" />
                    <circle cx={x} cy={170 - d.rootzone30cm * 2.5} r="4.5" fill="#0D9488" />
                    <text x={x} y="190" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="600">
                      {d.time}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        </div>
      )}

      {/* GRAPH 3: TERMINAL MARKET ARBITRAGE */}
      {activeMetricTab === "arbitrage" && (
        <div
          style={{
            background: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            padding: "22px",
            boxShadow: "0 4px 15px rgba(0, 0, 0, 0.04)",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#0F172A" }}>
                Kenyan Wholesale Commodity Arbitrage Matrix (KES)
              </div>
              <div style={{ fontSize: "11.5px", color: "#64748B" }}>
                Farm-Gate realization vs Nairobi Wakulima, Eldoret, and Mombasa Kongowea terminal hubs
              </div>
            </div>
            <div style={{ display: "flex", gap: "12px", fontSize: "11px", fontWeight: 700 }}>
              <span style={{ color: "#059669" }}>■ Farm-Gate</span>
              <span style={{ color: "#3B82F6" }}>■ Nairobi Wakulima</span>
              <span style={{ color: "#EAB308" }}>■ Eldoret Hub</span>
              <span style={{ color: "#8B5CF6" }}>■ Mombasa Kongowea</span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "16px" }}>
            {arbitrageData.map((a, idx) => (
              <div
                key={idx}
                style={{
                  background: "#F8FAFC",
                  borderRadius: "12px",
                  padding: "16px",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div style={{ fontSize: "13.5px", fontWeight: 800, color: "#0F172A", marginBottom: "12px" }}>
                  {a.crop}
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "#059669", fontWeight: 700 }}>Farm Gate:</span>
                    <strong>KES {a.farmGate.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "#3B82F6", fontWeight: 700 }}>Nairobi Wakulima:</span>
                    <strong>KES {a.wakulima.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "#EAB308", fontWeight: 700 }}>Eldoret Hub:</span>
                    <strong>KES {a.eldoret.toLocaleString()}</strong>
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px" }}>
                    <span style={{ color: "#8B5CF6", fontWeight: 700 }}>Mombasa Kongowea:</span>
                    <strong>KES {a.mombasa.toLocaleString()}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* LIVE FEED: AUTO-RECORDED HARVESTS FROM SHAMBA AI PHOTO SCANNER */}
      <div
        style={{
          background: "#FFFFFF",
          borderRadius: "16px",
          border: "1.5px solid #86EFAC",
          padding: "20px 24px",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.03)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px", flexWrap: "wrap", gap: "10px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <div style={{ width: "36px", height: "36px", borderRadius: "10px", background: "#DCFCE7", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Camera size={18} color="#059669" />
            </div>
            <div>
              <div style={{ fontSize: "15px", fontWeight: 800, color: "#0F172A", display: "flex", alignItems: "center", gap: "8px" }}>
                <span>Live Shamba AI Photo-Recorded Harvests</span>
                <span style={{ fontSize: "10px", background: "#059669", color: "#FFFFFF", padding: "2px 8px", borderRadius: "6px", fontWeight: 800 }}>
                  FIRESTORE SYNC
                </span>
              </div>
              <div style={{ fontSize: "11px", color: "#64748B" }}>
                Auto-recognized batches logged instantly via photo upload without manual form entry
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAiModal(true)}
            style={{
              padding: "8px 14px",
              borderRadius: "10px",
              background: "#034E32",
              color: "#FFFFFF",
              fontSize: "12px",
              fontWeight: 700,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
            }}
          >
            <Camera size={14} color="#D6F17A" />
            <span>Scan New Harvest Photo</span>
          </button>
        </div>

        {harvests.length === 0 ? (
          <div
            style={{
              background: "#F8FAFC",
              borderRadius: "12px",
              padding: "24px",
              textAlign: "center",
              color: "#64748B",
              fontSize: "12.5px",
            }}
          >
            <Camera size={28} color="#94A3B8" style={{ margin: "0 auto 8px" }} />
            <div>No photo harvests recorded yet for your account.</div>
            <div style={{ fontSize: "11.5px", marginTop: "4px" }}>
              Click <strong>"Scan New Harvest Photo"</strong> above to take or upload a crop photo—Shamba AI will analyze and log it right here in real time!
            </div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "12px" }}>
            {harvests.slice(0, 6).map((h, idx) => (
              <div
                key={h.id || idx}
                style={{
                  background: "#F0FDF4",
                  border: "1px solid #BBF7D0",
                  borderRadius: "12px",
                  padding: "14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "6px",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <div style={{ fontSize: "13.5px", fontWeight: 800, color: "#0F172A" }}>
                    {h.crop}
                  </div>
                  <span style={{ fontSize: "10px", fontWeight: 800, color: "#15803D", background: "#DCFCE7", padding: "2px 6px", borderRadius: "4px" }}>
                    {h.yieldQuantity} {h.unit}
                  </span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "11px", color: "#64748B" }}>Harvest Date:</span>
                  <span style={{ fontSize: "11.5px", fontWeight: 600 }}>{h.harvestDate}</span>
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "11px", color: "#64748B" }}>Farm-Gate Value:</span>
                  <strong style={{ fontSize: "13px", color: "#034E32" }}>
                    KES {h.revenueKes?.toLocaleString()}
                  </strong>
                </div>

                {h.notes && (
                  <div style={{ fontSize: "10.5px", color: "#475569", borderTop: "1px dashed #CBD5E1", paddingTop: "6px", marginTop: "4px" }}>
                    {h.notes}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Shamba AI Modal */}
      <AgriAiAssistantModal isOpen={showAiModal} onClose={() => setShowAiModal(false)} />
    </div>
  );
}
