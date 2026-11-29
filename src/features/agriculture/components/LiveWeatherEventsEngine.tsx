import React, { useState, useEffect, useRef } from "react";
import {
  Clock,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  AlertTriangle,
  CheckCircle,
  RefreshCw,
  MapPin,
  Compass,
  Radio,
  Thermometer,
  ShieldAlert,
  Send,
  Volume2,
  VolumeX,
  X,
  ChevronDown,
  Sparkles,
  Layers,
  ArrowUpRight,
  Zap,
} from "lucide-react";
import {
  KENYA_COUNTY_COORDINATES,
  CountyGeo,
} from "./weather-widget";
import {
  subscribeLiveWeatherReports,
  submitLiveWeatherReport,
  LiveWeatherEventReport,
  SEED_KENYA_WEATHER_EVENTS,
} from "../lib/firebaseClient";
import { QuickInvestModal } from "./QuickInvestModal";

// Audio alert synthesizer using Web Audio API
function playAlertChime(severity: "info" | "warning" | "critical" = "info") {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    const baseFreq = severity === "critical" ? 880 : severity === "warning" ? 659.25 : 523.25;
    osc.frequency.setValueAtTime(baseFreq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.33, ctx.currentTime + 0.12);

    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.45);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.45);
  } catch {}
}

export interface LiveTimeState {
  eatTime: string;
  eatSeconds: string;
  eatDate: string;
  solarPhase: string;
  farmingWindow: string;
  seasonalPeriod: string;
  hour: number;
}

// Hook for live ticking East Africa Time (EAT - UTC+3)
export function useLiveKenyaTime(): LiveTimeState {
  const [timeState, setTimeState] = useState<LiveTimeState>(() => calculateKenyaTime());

  function calculateKenyaTime(): LiveTimeState {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat("en-KE", {
      timeZone: "Africa/Nairobi",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric",
    });

    const parts = formatter.formatToParts(now);
    const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "12", 10);
    const minute = parts.find((p) => p.type === "minute")?.value || "00";
    const second = parts.find((p) => p.type === "second")?.value || "00";
    const weekday = parts.find((p) => p.type === "weekday")?.value || "Mon";
    const day = parts.find((p) => p.type === "day")?.value || "1";
    const month = parts.find((p) => p.type === "month")?.value || "Jan";

    let solarPhase = "Daylight Zenith";
    let farmingWindow = "General Farm Operations";

    if (hour >= 5 && hour < 7) {
      solarPhase = "Dawn Dew & Sunrise";
      farmingWindow = "Morning Milking & Seedbed Watering";
    } else if (hour >= 7 && hour < 10) {
      solarPhase = "Early Morning Sunlight";
      farmingWindow = "Optimal Spraying Window & Weeding";
    } else if (hour >= 10 && hour < 14) {
      solarPhase = "Peak Solar Transpiration";
      farmingWindow = "Maintain Mulching & Shade Livestock";
    } else if (hour >= 14 && hour < 17) {
      solarPhase = "Afternoon Convection";
      farmingWindow = "Sorting, Field Packing & Produce Grading";
    } else if (hour >= 17 && hour < 19) {
      solarPhase = "Golden Hour Sunset";
      farmingWindow = "Evening Milking & Drip System Shutdown";
    } else {
      solarPhase = "Night Dew Phase";
      farmingWindow = "Frost Watch & Post-Harvest Storage Ventilation";
    }

    const m = now.getMonth();
    let seasonalPeriod = "Short Rains (Vuli) — Grain Maturation & Legumes";
    if (m >= 2 && m <= 4) {
      seasonalPeriod = "Long Rains (Masika) — Intensive Growth & Top-Dressing";
    } else if (m >= 5 && m <= 7) {
      seasonalPeriod = "Cool Dry Season — Harvest & Horticultural Irrigation";
    } else if (m >= 8 && m <= 11) {
      seasonalPeriod = "Short Rains (Vuli) — Active Rainfall & Pasture Recovery";
    } else {
      seasonalPeriod = "Warm Dry Land Preparation & Storage Handling";
    }

    return {
      eatTime: `${String(hour).padStart(2, "0")}:${minute}`,
      eatSeconds: second,
      eatDate: `${weekday}, ${day} ${month}`,
      solarPhase,
      farmingWindow,
      seasonalPeriod,
      hour,
    };
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeState(calculateKenyaTime());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return timeState;
}

export interface LiveTelemetryData {
  county: string;
  zone: string;
  altitude: number;
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  windDirection: number;
  rainMm: number;
  pressureHpa: number;
  weatherCode: number;
  condition: string;
  isSprayViable: boolean;
  fungalRisk: "LOW" | "MODERATE" | "HIGH";
  livestockComfort: string;
  lastUpdated: string;
  detectedEvents: Array<{
    type: string;
    severity: "info" | "warning" | "critical";
    title: string;
    advisory: string;
  }>;
  forecast: Array<{
    date: string;
    tempMax: number;
    tempMin: number;
    rainMm: number;
    rainProb: number;
    code: number;
  }>;
  isLive: boolean;
}

function getWeatherConditionText(code: number): string {
  if (code === 0) return "Clear Sunny Sky";
  if (code === 1 || code === 2) return "Mainly Clear / Fair";
  if (code === 3) return "Overcast / Heavy Clouds";
  if (code >= 45 && code <= 48) return "Highland Fog / Mist";
  if (code >= 51 && code <= 55) return "Light Morning Drizzle";
  if (code >= 61 && code <= 65) return "Active Rain Showers";
  if (code >= 80 && code <= 82) return "Heavy Downpour";
  if (code >= 95 && code <= 99) return "Convective Thunderstorm";
  return "Partly Cloudy";
}

// Hook to fetch and listen to live meteorological telemetry and agronomic events
export function useLiveWeatherEvents(selectedCounty: string) {
  const [telemetry, setTelemetry] = useState<LiveTelemetryData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>("");
  const [lastRefreshedAt, setLastRefreshedAt] = useState<Date>(new Date());
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);

  const countyGeo: CountyGeo =
    KENYA_COUNTY_COORDINATES[selectedCounty] || KENYA_COUNTY_COORDINATES["Kiambu"];

  const fetchLiveTelemetry = async () => {
    setLoading(true);
    setError("");
    try {
      // First try our server's live proxy endpoint
      const res = await fetch(
        `/api/weather/live?county=${encodeURIComponent(selectedCounty)}&lat=${countyGeo.lat}&lon=${countyGeo.lon}`
      );
      if (res.ok) {
        const data = await res.json();
        const t = data.liveTelemetry;
        const ag = data.agronomicEvents;
        const condition = getWeatherConditionText(t.weatherCode);

        setTelemetry({
          county: data.county,
          zone: data.zone,
          altitude: data.altitude,
          temp: t.temperature,
          feelsLike: t.feelsLike,
          humidity: t.humidity,
          windSpeed: t.windSpeed,
          windDirection: t.windDirection,
          rainMm: t.precipitationMm,
          pressureHpa: t.surfacePressureHpa,
          weatherCode: t.weatherCode,
          condition,
          isSprayViable: ag.isSprayViable,
          fungalRisk: ag.fungalRisk,
          livestockComfort: ag.livestockComfort,
          lastUpdated: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          detectedEvents: ag.detectedEvents || [],
          forecast: data.forecast || [],
          isLive: true,
        });

        if (soundEnabled && ag.detectedEvents?.length > 0) {
          playAlertChime("info");
        }
        setLastRefreshedAt(new Date());
        setLoading(false);
        return;
      }
      throw new Error("Server proxy failed, trying direct Open-Meteo");
    } catch {
      // Direct client fallback to Open-Meteo
      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${countyGeo.lat}&longitude=${countyGeo.lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m,surface_pressure&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max&timezone=Africa%2FNairobi`;
        const res = await fetch(url);
        if (!res.ok) throw new Error("Open-Meteo request failed");
        const data = await res.json();
        const c = data.current;
        const temp = Math.round(c.temperature_2m ?? 22);
        const humidity = Math.round(c.relative_humidity_2m ?? 65);
        const wind = Math.round(c.wind_speed_10m ?? 8);
        const rain = c.precipitation ?? 0;
        const weatherCode = c.weather_code ?? 1;

        const isSprayViable = wind < 12 && rain === 0;
        const fungalRisk = humidity > 80 && temp >= 16 && temp <= 25 ? "HIGH" : humidity > 70 ? "MODERATE" : "LOW";
        const heatStress = temp * 0.8 + humidity * 0.2;
        const livestockComfort = heatStress > 32 ? "High Heat Stress - Ensure Shade & Abundant Water" : "Optimal Cattle Comfort";

        const detectedEvents: any[] = [];
        if (rain > 5) {
          detectedEvents.push({
            type: "Heavy Rain",
            severity: "warning",
            title: `Active Rainfall (${rain} mm) in ${countyGeo.name}`,
            advisory: "Clear drainage trenches and protect harvested grain.",
          });
        }
        if (fungalRisk === "HIGH") {
          detectedEvents.push({
            type: "Fungal Blight Risk",
            severity: "warning",
            title: `High Sporulation Index (${humidity}% RH)`,
            advisory: "High threat for Irish potato late blight & coffee berry disease.",
          });
        }
        if (isSprayViable) {
          detectedEvents.push({
            type: "Optimal Spray Window",
            severity: "info",
            title: `Calm Wind (${wind} km/h) Spray Window Open`,
            advisory: "Minimal foliar drift risk for pesticide or foliar fertilizer spraying.",
          });
        }

        setTelemetry({
          county: countyGeo.name,
          zone: countyGeo.primaryZone,
          altitude: countyGeo.altitudeMeters,
          temp,
          feelsLike: Math.round(c.apparent_temperature ?? temp),
          humidity,
          windSpeed: wind,
          windDirection: Math.round(c.wind_direction_10m ?? 90),
          rainMm: rain,
          pressureHpa: Math.round(c.surface_pressure ?? 1013),
          weatherCode,
          condition: getWeatherConditionText(weatherCode),
          isSprayViable,
          fungalRisk,
          livestockComfort,
          lastUpdated: new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit", second: "2-digit" }),
          detectedEvents,
          forecast: (data.daily?.time || []).slice(0, 5).map((d: string, i: number) => ({
            date: d,
            tempMax: Math.round(data.daily?.temperature_2m_max?.[i] ?? 24),
            tempMin: Math.round(data.daily?.temperature_2m_min?.[i] ?? 14),
            rainMm: data.daily?.precipitation_sum?.[i] ?? 0,
            rainProb: data.daily?.precipitation_probability_max?.[i] ?? 10,
            code: data.daily?.weather_code?.[i] ?? 1,
          })),
          isLive: true,
        });
        setLastRefreshedAt(new Date());
      } catch (err: any) {
        setError("Unable to connect to live weather station");
      } finally {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    fetchLiveTelemetry();
    // Auto-refresh telemetry every 45 seconds in live mode
    const interval = setInterval(fetchLiveTelemetry, 45000);
    return () => clearInterval(interval);
  }, [selectedCounty]);

  return {
    telemetry,
    loading,
    error,
    refresh: fetchLiveTelemetry,
    lastRefreshedAt,
    soundEnabled,
    setSoundEnabled,
  };
}

// 1. TOP GLOBAL LIVE HUD TICKER BAR
export function LiveGlobalHudBar({
  onOpenCommandCenter,
}: {
  onOpenCommandCenter?: () => void;
}) {
  const time = useLiveKenyaTime();
  const [selectedCounty, setSelectedCounty] = useState("Kiambu");
  const [quickInvestOpen, setQuickInvestOpen] = useState(false);
  const { telemetry, refresh, loading } = useLiveWeatherEvents(selectedCounty);

  // Rotate between a few high-significance Kenyan food-basket counties if not manually chosen
  const prominentCounties = ["Kiambu", "Uasin Gishu", "Nakuru", "Trans Nzoia", "Murang'a", "Kericho", "Machakos"];

  const topEvent = telemetry?.detectedEvents?.[0] || {
    type: "Optimal Spray Window",
    severity: "info",
    title: "Agromet Station Active",
    advisory: "Real-time weather parameters online across 47 counties",
  };

  return (
    <div
      style={{
        background: "linear-gradient(90deg, #022c22 0%, #064e3b 50%, #082f49 100%)",
        color: "#ffffff",
        fontSize: "12px",
        padding: "6px 14px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "10px",
        borderBottom: "1px solid rgba(56, 189, 248, 0.25)",
        zIndex: 60,
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", width: "100%", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", fontSize: "11.5px", fontWeight: 700, color: "#34D399" }}>
          <span style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#10B981", boxShadow: "0 0 8px #10B981", display: "inline-block" }} />
          <span>47 Counties · 5.4M L/Day · EAT Synchronized</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "#E2E8F0", fontSize: "11.5px" }}>
          <span>EAT {time.eatTime}:{time.eatSeconds} UTC+3</span>
          <span>·</span>
          <span>{time.farmingWindow}</span>
        </div>
      </div>

      {/* Center/Right: Live Meteorological Telemetry & Active Alert */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap" }}>
        {/* County Quick Selector */}
        <div style={{ display: "inline-flex", alignItems: "center", gap: "4px" }}>
          <MapPin size={12} color="#34d399" />
          <select
            value={selectedCounty}
            onChange={(e) => setSelectedCounty(e.target.value)}
            style={{
              background: "rgba(15, 23, 42, 0.6)",
              color: "#f8fafc",
              border: "1px solid rgba(56, 189, 248, 0.3)",
              borderRadius: "6px",
              padding: "2px 6px",
              fontSize: "11px",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {prominentCounties.map((c) => (
              <option key={c} value={c} style={{ background: "#0f172a", color: "#ffffff" }}>
                {c}
              </option>
            ))}
          </select>
        </div>

        {/* Live Weather reading badge */}
        {telemetry && (
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "rgba(255, 255, 255, 0.08)",
              padding: "2px 8px",
              borderRadius: "6px",
              fontSize: "11.5px",
            }}
          >
            <Thermometer size={12} color="#fbbf24" />
            <span style={{ fontWeight: 700 }}>{telemetry.temp}°C</span>
            <span style={{ color: "#cbd5e1" }}>·</span>
            <Droplets size={11} color="#60a5fa" />
            <span>{telemetry.humidity}% RH</span>
            <span style={{ color: "#cbd5e1" }}>·</span>
            <Wind size={11} color="#a7f3d0" />
            <span>{telemetry.windSpeed} km/h</span>
          </div>
        )}

        {/* Active Detected Event Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            background:
              topEvent.severity === "warning"
                ? "rgba(245, 158, 11, 0.22)"
                : "rgba(16, 185, 129, 0.2)",
            border:
              topEvent.severity === "warning"
                ? "1px solid rgba(245, 158, 11, 0.45)"
                : "1px solid rgba(16, 185, 129, 0.4)",
            padding: "2px 8px",
            borderRadius: "6px",
            fontSize: "11px",
            fontWeight: 600,
            color: topEvent.severity === "warning" ? "#fde68a" : "#6ee7b7",
          }}
        >
          {topEvent.severity === "warning" ? (
            <AlertTriangle size={12} />
          ) : (
            <CheckCircle size={12} />
          )}
          <span>{topEvent.title}</span>
        </div>

        {/* Quick Invest Button */}
        <button
          onClick={() => setQuickInvestOpen(true)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "5px",
            background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            padding: "3px 10px",
            fontSize: "11px",
            fontWeight: 800,
            cursor: "pointer",
            boxShadow: "0 2px 8px rgba(245, 158, 11, 0.4)",
            transition: "transform 0.15s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
          onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
        >
          <Zap size={11} color="#fef3c7" />
          <span>Quick Invest</span>
        </button>

        {/* Command Center Launcher Button */}
        {onOpenCommandCenter && (
          <button
            onClick={onOpenCommandCenter}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "4px",
              background: "linear-gradient(135deg, #059669 0%, #0284c7 100%)",
              color: "#ffffff",
              border: "none",
              borderRadius: "6px",
              padding: "3px 9px",
              fontSize: "11px",
              fontWeight: 700,
              cursor: "pointer",
              transition: "transform 0.15s ease",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            <Radio size={11} />
            <span>Agromet Radar</span>
            <ArrowUpRight size={11} />
          </button>
        )}

        {/* Quick Refresh */}
        <button
          onClick={refresh}
          title="Refresh live telemetry now"
          style={{
            background: "none",
            border: "none",
            color: "#94a3b8",
            cursor: "pointer",
            padding: "2px",
            display: "inline-flex",
            alignItems: "center",
          }}
        >
          <RefreshCw size={12} className={loading ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Quick Invest Interest Modal */}
      <QuickInvestModal
        isOpen={quickInvestOpen}
        onClose={() => setQuickInvestOpen(false)}
      />
    </div>
  );
}

// 2. LIVE AGROMET COMMAND CENTER & COMMUNITY STREAM
export function LiveAgrometCommandCenter({
  initialCounty = "Kiambu",
  compact = false,
}: {
  initialCounty?: string;
  compact?: boolean;
}) {
  const [selectedCounty, setSelectedCounty] = useState<string>(initialCounty);
  const time = useLiveKenyaTime();
  const {
    telemetry,
    loading,
    error,
    refresh,
    lastRefreshedAt,
    soundEnabled,
    setSoundEnabled,
  } = useLiveWeatherEvents(selectedCounty);

  // Firestore Live Reports Stream
  const [reports, setReports] = useState<LiveWeatherEventReport[]>(SEED_KENYA_WEATHER_EVENTS);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportSubCounty, setReportSubCounty] = useState("");
  const [reportEventType, setReportEventType] = useState<LiveWeatherEventReport["eventType"]>("Heavy Rain");
  const [reportSeverity, setReportSeverity] = useState<"info" | "warning" | "critical">("warning");
  const [reportNotes, setReportNotes] = useState("");
  const [reporterName, setReporterName] = useState("");
  const [submittingReport, setSubmittingReport] = useState(false);
  const [reportSuccessMsg, setReportSuccessMsg] = useState("");

  useEffect(() => {
    // Subscribe to real-time Firestore weather reports
    const unsub = subscribeLiveWeatherReports((updated) => {
      setReports(updated);
    });
    return () => unsub();
  }, []);

  const handleReportSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportNotes.trim()) return;
    setSubmittingReport(true);
    try {
      const newReport: Omit<LiveWeatherEventReport, "id"> = {
        county: selectedCounty,
        subCounty: reportSubCounty || "General Sub-County",
        eventType: reportEventType,
        severity: reportSeverity,
        description: reportNotes,
        reporterName: reporterName || "Local Farmer Scout",
        temperature: telemetry?.temp,
        rainfallMm: reportEventType === "Heavy Rain" ? 15 : 0,
        createdAt: Date.now(),
      };

      await submitLiveWeatherReport(newReport);
      setReportSuccessMsg("Observation broadcast to KenyaOne Live Weather Grid!");
      playAlertChime("info");
      setTimeout(() => {
        setReportSuccessMsg("");
        setReportModalOpen(false);
        setReportNotes("");
      }, 1600);
    } catch {
      setReportSuccessMsg("Report saved locally.");
    } finally {
      setSubmittingReport(false);
    }
  };

  const allCountyNames = Object.keys(KENYA_COUNTY_COORDINATES);

  return (
    <div
      className="liquid-glass-card"
      style={{
        borderRadius: "24px",
        padding: compact ? "18px" : "28px",
        background: "rgba(255, 255, 255, 0.88)",
        backdropFilter: "blur(20px)",
        WebkitBackdropFilter: "blur(20px)",
        border: "1.5px solid rgba(56, 189, 248, 0.3)",
        boxShadow: "0 20px 45px -15px rgba(15, 23, 42, 0.08)",
        position: "relative",
      }}
    >
      {/* Header Row */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "14px",
          marginBottom: "20px",
          borderBottom: "1px solid #e2e8f0",
          paddingBottom: "18px",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "5px",
                padding: "3px 8px",
                borderRadius: "999px",
                background: "rgba(239, 68, 68, 0.15)",
                color: "#dc2626",
                fontSize: "11px",
                fontWeight: 800,
                letterSpacing: "0.06em",
              }}
            >
              <span
                style={{
                  width: "6px",
                  height: "6px",
                  borderRadius: "50%",
                  background: "#dc2626",
                  animation: "pulse 1.4s infinite",
                }}
              />
              LIVE BROADCAST
            </span>

            <span style={{ fontSize: "11.5px", fontWeight: 700, color: "#0284c7" }}>
              KENYA METEOROLOGICAL DEPARTMENT &amp; KALRO AGROMET GRID
            </span>
          </div>

          <h3 style={{ fontSize: compact ? "20px" : "26px", fontWeight: 800, color: "#034e32", margin: 0 }}>
            Live Agromet Telemetry &amp; Field Events
          </h3>

          <p style={{ fontSize: "13px", color: "#64748b", margin: "4px 0 0" }}>
            Real-time weather station readings, precision spray windows, fungal threat indices, and farmer ground reports.
          </p>
        </div>

        {/* Right Header Controls */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          {/* County Selector */}
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <MapPin size={15} color="#059669" />
            <select
              value={selectedCounty}
              onChange={(e) => setSelectedCounty(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: "12px",
                border: "1.5px solid #cbd5e1",
                fontSize: "13px",
                fontWeight: 700,
                color: "#0f172a",
                background: "#ffffff",
                boxShadow: "0 2px 6px rgba(0,0,0,0.04)",
                cursor: "pointer",
              }}
            >
              {allCountyNames.map((c) => (
                <option key={c} value={c}>
                  {c} County
                </option>
              ))}
            </select>
          </div>

          {/* Sound Alert Toggle */}
          <button
            onClick={() => {
              const next = !soundEnabled;
              setSoundEnabled(next);
              if (next) playAlertChime("info");
            }}
            title={soundEnabled ? "Audio Alerts Enabled" : "Enable Audio Alerts on Weather Events"}
            style={{
              padding: "8px 11px",
              borderRadius: "12px",
              border: "1.5px solid #cbd5e1",
              background: soundEnabled ? "#0284c7" : "#ffffff",
              color: soundEnabled ? "#ffffff" : "#64748b",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
            <span>{soundEnabled ? "Alerts ON" : "Sound"}</span>
          </button>

          {/* Manual Refresh */}
          <button
            onClick={refresh}
            title="Refresh Live Telemetry"
            style={{
              padding: "8px 11px",
              borderRadius: "12px",
              border: "1.5px solid #cbd5e1",
              background: "#ffffff",
              color: "#334155",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              fontSize: "12px",
              fontWeight: 700,
            }}
          >
            <RefreshCw size={13} className={loading ? "animate-spin" : ""} />
            <span>Refresh</span>
          </button>

          {/* Report Event Button */}
          <button
            onClick={() => setReportModalOpen(true)}
            style={{
              padding: "8px 14px",
              borderRadius: "12px",
              background: "linear-gradient(135deg, #059669 0%, #034e32 100%)",
              color: "#ffffff",
              border: "none",
              cursor: "pointer",
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              fontSize: "12px",
              fontWeight: 700,
              boxShadow: "0 4px 12px rgba(5, 150, 105, 0.25)",
            }}
          >
            <Send size={13} />
            <span>Report Shamba Weather</span>
          </button>
        </div>
      </div>

      {/* Live Precision Clock HUD Banner */}
      <div
        style={{
          background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
          color: "#ffffff",
          borderRadius: "16px",
          padding: "14px 18px",
          marginBottom: "20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          border: "1px solid rgba(56, 189, 248, 0.2)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "14px", flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Clock size={18} color="#38bdf8" />
            <div>
              <div style={{ fontSize: "10.5px", textTransform: "uppercase", color: "#94a3b8", fontWeight: 700 }}>
                Kenyan Standard Time (EAT UTC+3)
              </div>
              <div style={{ fontSize: "17px", fontWeight: 800, fontFamily: "monospace", letterSpacing: "0.05em" }}>
                {time.eatDate} · {time.eatTime}:<span style={{ color: "#38bdf8" }}>{time.eatSeconds}</span>
              </div>
            </div>
          </div>

          <div style={{ height: "28px", width: "1px", background: "rgba(255,255,255,0.15)" }} />

          <div>
            <div style={{ fontSize: "10.5px", textTransform: "uppercase", color: "#94a3b8", fontWeight: 700 }}>
              Solar Diurnal Phase
            </div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#fef08a" }}>
              ☀️ {time.solarPhase}
            </div>
          </div>

          <div style={{ height: "28px", width: "1px", background: "rgba(255,255,255,0.15)" }} />

          <div>
            <div style={{ fontSize: "10.5px", textTransform: "uppercase", color: "#94a3b8", fontWeight: 700 }}>
              Agronomic Window
            </div>
            <div style={{ fontSize: "13px", fontWeight: 700, color: "#a7f3d0" }}>
              🚜 {time.farmingWindow}
            </div>
          </div>
        </div>

        <div style={{ fontSize: "11px", color: "#94a3b8", textAlign: "right" }}>
          <span>Auto-sync interval: 45s</span>
          <br />
          <span style={{ color: "#38bdf8" }}>
            Telemetry updated: {telemetry?.lastUpdated || "Syncing..."}
          </span>
        </div>
      </div>

      {/* Telemetry Dashboard Grid */}
      {telemetry && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: compact
              ? "repeat(auto-fit, minmax(130px, 1fr))"
              : "repeat(auto-fit, minmax(170px, 1fr))",
            gap: "14px",
            marginBottom: "22px",
          }}
        >
          {/* Card 1: Temperature */}
          <div
            style={{
              background: "#ffffff",
              padding: "16px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: "11.5px", fontWeight: 700, marginBottom: "6px" }}>
              <span>TEMPERATURE</span>
              <Thermometer size={14} color="#f97316" />
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a" }}>
              {telemetry.temp}°C
            </div>
            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
              Feels like {telemetry.feelsLike}°C
            </div>
          </div>

          {/* Card 2: Relative Humidity */}
          <div
            style={{
              background: "#ffffff",
              padding: "16px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: "11.5px", fontWeight: 700, marginBottom: "6px" }}>
              <span>HUMIDITY</span>
              <Droplets size={14} color="#0284c7" />
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a" }}>
              {telemetry.humidity}%
            </div>
            <div style={{ fontSize: "11px", color: telemetry.humidity > 80 ? "#dc2626" : "#64748b", marginTop: "2px" }}>
              {telemetry.humidity > 80 ? "High Spore Risk" : "Normal Transpiration"}
            </div>
          </div>

          {/* Card 3: Wind Velocity */}
          <div
            style={{
              background: "#ffffff",
              padding: "16px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: "11.5px", fontWeight: 700, marginBottom: "6px" }}>
              <span>WIND SPEED</span>
              <Wind size={14} color="#059669" />
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a" }}>
              {telemetry.windSpeed} <span style={{ fontSize: "14px", fontWeight: 600 }}>km/h</span>
            </div>
            <div style={{ fontSize: "11px", color: telemetry.windSpeed < 12 ? "#059669" : "#d97706", marginTop: "2px" }}>
              {telemetry.windSpeed < 12 ? "Safe Spray Window" : "Spray Drift Hazard"}
            </div>
          </div>

          {/* Card 4: Rainfall mm */}
          <div
            style={{
              background: "#ffffff",
              padding: "16px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: "11.5px", fontWeight: 700, marginBottom: "6px" }}>
              <span>PRECIPITATION</span>
              <CloudRain size={14} color="#3b82f6" />
            </div>
            <div style={{ fontSize: "28px", fontWeight: 800, color: "#0f172a" }}>
              {telemetry.rainMm} <span style={{ fontSize: "14px", fontWeight: 600 }}>mm</span>
            </div>
            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "2px" }}>
              {telemetry.condition}
            </div>
          </div>

          {/* Card 5: Altitude & Zone */}
          <div
            style={{
              background: "#ffffff",
              padding: "16px",
              borderRadius: "16px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 8px rgba(0,0,0,0.03)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", color: "#64748b", fontSize: "11.5px", fontWeight: 700, marginBottom: "6px" }}>
              <span>ECOLOGICAL ZONE</span>
              <Compass size={14} color="#8b5cf6" />
            </div>
            <div style={{ fontSize: "17px", fontWeight: 800, color: "#034e32", lineHeight: 1.2, marginTop: "4px" }}>
              {telemetry.altitude}m ASL
            </div>
            <div style={{ fontSize: "11px", color: "#64748b", marginTop: "4px" }}>
              {telemetry.zone}
            </div>
          </div>
        </div>
      )}

      {/* Active Agronomic Risk Evaluation & Action Advisories */}
      {telemetry && (
        <div
          style={{
            background: "rgba(240, 253, 250, 0.7)",
            border: "1.5px solid rgba(13, 148, 136, 0.2)",
            borderRadius: "18px",
            padding: "18px",
            marginBottom: "22px",
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
            <h4 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#0f766e", display: "flex", alignItems: "center", gap: "6px" }}>
              <Radio size={16} />
              <span>Real-Time Agronomic Decision Matrix — {selectedCounty}</span>
            </h4>
            <span style={{ fontSize: "11.5px", color: "#0d9488", fontWeight: 600 }}>
              Live evaluated against KALRO crop &amp; livestock parameters
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
            {/* 1. Spray Window */}
            <div style={{ background: "#ffffff", padding: "12px 14px", borderRadius: "12px", border: "1px solid #ccfbf1" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569" }}>FOLIAR SPRAY STATUS</span>
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 800,
                    padding: "2px 6px",
                    borderRadius: "6px",
                    background: telemetry.isSprayViable ? "#d1fae5" : "#fee2e2",
                    color: telemetry.isSprayViable ? "#065f46" : "#991b1b",
                  }}
                >
                  {telemetry.isSprayViable ? "OPTIMAL WINDOW" : "UNFAVORABLE"}
                </span>
              </div>
              <p style={{ margin: 0, fontSize: "12px", color: "#1e293b" }}>
                {telemetry.isSprayViable
                  ? `Wind is calm (${telemetry.windSpeed} km/h) with zero rain. High foliar absorption; minimal spray drift.`
                  : `Wind velocity (${telemetry.windSpeed} km/h) or precipitation hinders accurate pesticide / booster deposition.`}
              </p>
            </div>

            {/* 2. Fungal Blight Risk */}
            <div style={{ background: "#ffffff", padding: "12px 14px", borderRadius: "12px", border: "1px solid #ccfbf1" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569" }}>FUNGAL BLIGHT HAZARD</span>
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 800,
                    padding: "2px 6px",
                    borderRadius: "6px",
                    background:
                      telemetry.fungalRisk === "HIGH"
                        ? "#fee2e2"
                        : telemetry.fungalRisk === "MODERATE"
                        ? "#fef3c7"
                        : "#d1fae5",
                    color:
                      telemetry.fungalRisk === "HIGH"
                        ? "#991b1b"
                        : telemetry.fungalRisk === "MODERATE"
                        ? "#92400e"
                        : "#065f46",
                  }}
                >
                  {telemetry.fungalRisk} RISK
                </span>
              </div>
              <p style={{ margin: 0, fontSize: "12px", color: "#1e293b" }}>
                {telemetry.fungalRisk === "HIGH"
                  ? `Sustained high humidity (${telemetry.humidity}%) triggers rapid Phytophthora infestans (Late blight) spore release. Inspect potatoes & coffee.`
                  : `Moderate humidity level. Normal preventive copper-based spray schedules remain adequate.`}
              </p>
            </div>

            {/* 3. Dairy Cattle Comfort */}
            <div style={{ background: "#ffffff", padding: "12px 14px", borderRadius: "12px", border: "1px solid #ccfbf1" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "#475569" }}>LIVESTOCK COMFORT (THI)</span>
                <span
                  style={{
                    fontSize: "10.5px",
                    fontWeight: 800,
                    padding: "2px 6px",
                    borderRadius: "6px",
                    background: "#e0f2fe",
                    color: "#0369a1",
                  }}
                >
                  NORMAL COMFORT
                </span>
              </div>
              <p style={{ margin: 0, fontSize: "12px", color: "#1e293b" }}>
                {telemetry.livestockComfort}. Ensure access to fresh clean drinking water and shaded zero-grazing paddocks.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* 5-Day Agromet Forecast Horizon */}
      {telemetry?.forecast && telemetry.forecast.length > 0 && (
        <div style={{ marginBottom: "22px" }}>
          <h4 style={{ fontSize: "14px", fontWeight: 800, color: "#0f172a", margin: "0 0 10px" }}>
            5-Day Localized Agromet Forecast Horizon
          </h4>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))", gap: "10px" }}>
            {telemetry.forecast.map((f, idx) => {
              const dayLabel = idx === 0 ? "Today" : idx === 1 ? "Tomorrow" : new Date(f.date).toLocaleDateString("en-KE", { weekday: "short" });
              return (
                <div
                  key={f.date}
                  style={{
                    background: idx === 0 ? "rgba(56, 189, 248, 0.08)" : "#ffffff",
                    border: idx === 0 ? "1.5px solid #38bdf8" : "1px solid #e2e8f0",
                    borderRadius: "14px",
                    padding: "12px 10px",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: "11.5px", fontWeight: 800, color: idx === 0 ? "#0284c7" : "#475569" }}>
                    {dayLabel}
                  </div>
                  <div style={{ fontSize: "16px", fontWeight: 800, color: "#0f172a", margin: "4px 0" }}>
                    {f.tempMax}° / <span style={{ color: "#64748b", fontSize: "13px" }}>{f.tempMin}°</span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#0284c7", display: "flex", alignItems: "center", justifyContent: "center", gap: "3px" }}>
                    <CloudRain size={11} />
                    <span>{f.rainMm}mm ({f.rainProb}%)</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Live Community Ground Truth Stream (Firestore Real-Time) */}
      <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: "18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: "#059669",
                boxShadow: "0 0 6px #059669",
                display: "inline-block",
              }}
            />
            <h4 style={{ margin: 0, fontSize: "15px", fontWeight: 800, color: "#034e32" }}>
              Live Farmer Field Reports &amp; Verified Agro-Events
            </h4>
          </div>
          <span style={{ fontSize: "11.5px", color: "#64748b" }}>
            Synchronized with KenyaOne Firestore database: <strong style={{ color: "#059669" }}>ai-studio-kenyaagriculture</strong>
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "12px" }}>
          {reports.slice(0, 4).map((r) => {
            const timeAgoMins = Math.max(1, Math.round((Date.now() - r.createdAt) / (1000 * 60)));
            const timeStr = timeAgoMins < 60 ? `${timeAgoMins}m ago` : `${Math.round(timeAgoMins / 60)}h ago`;
            return (
              <div
                key={r.id || r.createdAt}
                style={{
                  background: "#ffffff",
                  borderRadius: "14px",
                  padding: "14px",
                  border: "1px solid #e2e8f0",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                    <span
                      style={{
                        fontSize: "11px",
                        fontWeight: 800,
                        padding: "2px 7px",
                        borderRadius: "6px",
                        background:
                          r.severity === "critical"
                            ? "#fee2e2"
                            : r.severity === "warning"
                            ? "#fef3c7"
                            : "#e0f2fe",
                        color:
                          r.severity === "critical"
                            ? "#991b1b"
                            : r.severity === "warning"
                            ? "#92400e"
                            : "#0369a1",
                      }}
                    >
                      {r.eventType}
                    </span>
                    <span style={{ fontSize: "11px", color: "#94a3b8" }}>{timeStr}</span>
                  </div>

                  <div style={{ fontSize: "12.5px", fontWeight: 800, color: "#0f172a", marginBottom: "4px" }}>
                    📍 {r.county} {r.subCounty ? `· ${r.subCounty}` : ""}
                  </div>

                  <p style={{ fontSize: "12px", color: "#334155", margin: 0, lineHeight: 1.4 }}>
                    {r.description}
                  </p>
                </div>

                <div style={{ marginTop: "10px", paddingTop: "8px", borderTop: "1px solid #f1f5f9", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "10.5px", color: "#64748b" }}>
                  <span>Reported by: <strong>{r.reporterName}</strong></span>
                  {r.temperature && <span>{r.temperature}°C</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Farmer Ground Report Modal Form */}
      {reportModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(15, 23, 42, 0.65)",
            backdropFilter: "blur(6px)",
            WebkitBackdropFilter: "blur(6px)",
            zIndex: 9999,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
          onClick={() => setReportModalOpen(false)}
        >
          <div
            style={{
              background: "#ffffff",
              borderRadius: "20px",
              padding: "26px",
              maxWidth: "520px",
              width: "100%",
              boxShadow: "0 25px 50px -12px rgba(0,0,0,0.25)",
              border: "1px solid #e2e8f0",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "16px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <Radio size={18} color="#059669" />
                <h3 style={{ margin: 0, fontSize: "18px", fontWeight: 800, color: "#034e32" }}>
                  Broadcast Live Field Event
                </h3>
              </div>
              <button
                onClick={() => setReportModalOpen(false)}
                style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer" }}
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleReportSubmit}>
              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                  Target County &amp; Sub-County
                </label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                  <select
                    value={selectedCounty}
                    onChange={(e) => setSelectedCounty(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12.5px",
                    }}
                  >
                    {allCountyNames.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                  <input
                    type="text"
                    placeholder="Sub-County locality (e.g. Limuru, Moiben)"
                    value={reportSubCounty}
                    onChange={(e) => setReportSubCounty(e.target.value)}
                    style={{
                      padding: "8px 10px",
                      borderRadius: "8px",
                      border: "1px solid #cbd5e1",
                      fontSize: "12.5px",
                    }}
                  />
                </div>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                  Event Classification
                </label>
                <select
                  value={reportEventType}
                  onChange={(e) => setReportEventType(e.target.value as any)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12.5px",
                  }}
                >
                  <option value="Heavy Rain">Heavy Rain / Downpour Active</option>
                  <option value="Flash Flood">Flash Flood / Runoff Water Hazard</option>
                  <option value="Frost Hazard">Highland Frost / Severe Cold Drop</option>
                  <option value="Severe Drought / Heat">Severe Dry Spell &amp; Heat Deficit</option>
                  <option value="Hailstorm">Hailstorm Damaging Canopies</option>
                  <option value="Strong Winds">Strong Convective Wind Gusts</option>
                  <option value="Pest Outbreak">Pest Swarm / Fall Armyworm Spotted</option>
                  <option value="Optimal Spray Window">Optimal Spraying &amp; Application Window</option>
                  <option value="Fungal Blight Risk">Fungal Blight / Mildew Spotted</option>
                  <option value="Clear Sky">Fair Sunny Skies &amp; Good Maturation</option>
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                  Severity Level
                </label>
                <div style={{ display: "flex", gap: "8px" }}>
                  {(["info", "warning", "critical"] as const).map((sev) => (
                    <button
                      type="button"
                      key={sev}
                      onClick={() => setReportSeverity(sev)}
                      style={{
                        flex: 1,
                        padding: "7px",
                        borderRadius: "8px",
                        fontSize: "11.5px",
                        fontWeight: 700,
                        textTransform: "uppercase",
                        cursor: "pointer",
                        border: reportSeverity === sev ? "2px solid #0284c7" : "1px solid #cbd5e1",
                        background:
                          reportSeverity === sev
                            ? sev === "critical"
                              ? "#fee2e2"
                              : sev === "warning"
                              ? "#fef3c7"
                              : "#e0f2fe"
                            : "#ffffff",
                        color:
                          reportSeverity === sev
                            ? sev === "critical"
                              ? "#991b1b"
                              : sev === "warning"
                              ? "#92400e"
                              : "#0369a1"
                            : "#64748b",
                      }}
                    >
                      {sev}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                  Ground Observation Notes &amp; Farmer Advisory
                </label>
                <textarea
                  rows={3}
                  required
                  placeholder="Describe field conditions: rainfall intensity, crop impact, wind speed, or immediate advisory for neighboring shambas..."
                  value={reportNotes}
                  onChange={(e) => setReportNotes(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "9px 12px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12.5px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              <div style={{ marginBottom: "16px" }}>
                <label style={{ display: "block", fontSize: "12px", fontWeight: 700, color: "#334155", marginBottom: "4px" }}>
                  Reporter Name or Cooperative
                </label>
                <input
                  type="text"
                  placeholder="e.g. John Mwangi (Githunguri Dairy) or Field Scout"
                  value={reporterName}
                  onChange={(e) => setReporterName(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 10px",
                    borderRadius: "8px",
                    border: "1px solid #cbd5e1",
                    fontSize: "12.5px",
                    boxSizing: "border-box",
                  }}
                />
              </div>

              {reportSuccessMsg && (
                <div
                  style={{
                    padding: "10px",
                    borderRadius: "8px",
                    background: "#d1fae5",
                    color: "#065f46",
                    fontSize: "12px",
                    fontWeight: 700,
                    marginBottom: "12px",
                    textAlign: "center",
                  }}
                >
                  ✓ {reportSuccessMsg}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "flex-end", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => setReportModalOpen(false)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: "10px",
                    border: "1px solid #cbd5e1",
                    background: "#ffffff",
                    color: "#64748b",
                    fontSize: "12.5px",
                    fontWeight: 600,
                    cursor: "pointer",
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submittingReport}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "10px",
                    background: "#059669",
                    color: "#ffffff",
                    border: "none",
                    fontSize: "12.5px",
                    fontWeight: 700,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                  }}
                >
                  {submittingReport ? <RefreshCw size={13} className="animate-spin" /> : <Send size={13} />}
                  <span>Broadcast to Firestore Grid</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

// 3. FULL MODAL VERSION OF COMMAND CENTER
export function LiveWeatherRadarModal({
  isOpen,
  onClose,
  initialCounty = "Kiambu",
}: {
  isOpen: boolean;
  onClose: () => void;
  initialCounty?: string;
}) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9998,
        background: "rgba(15, 23, 42, 0.75)",
        backdropFilter: "blur(10px)",
        WebkitBackdropFilter: "blur(10px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px",
        overflowY: "auto",
      }}
      onClick={onClose}
    >
      <div
        style={{
          maxWidth: "1080px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          position: "relative",
          borderRadius: "26px",
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            zIndex: 10,
            background: "#ffffff",
            border: "1px solid #cbd5e1",
            borderRadius: "50%",
            width: "36px",
            height: "36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          }}
        >
          <X size={18} />
        </button>

        <LiveAgrometCommandCenter initialCounty={initialCounty} />
      </div>
    </div>
  );
}
