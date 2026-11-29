import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import {
  Search,
  Filter,
  Plus,
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  ChevronDown,
  Sun,
  Moon,
  Bell,
  Sparkles,
  TrendingUp,
  Activity,
  CheckCircle2,
  Clock,
  Building2,
  ShieldCheck,
  DollarSign,
  Layers,
  Sliders,
  SlidersHorizontal,
  ExternalLink,
  Users,
  Wheat,
  Share2,
  FileText,
  Briefcase,
  Check,
  X,
  Compass,
} from "lucide-react";

export type NavTab = "dashboard" | "applications" | "brokers" | "incentives" | "agencies" | "agriai";

export interface PipelineDeal {
  id: string;
  appNumber: string;
  name: string;
  category: string;
  stage: "Draft" | "Clearing" | "Pre-tender" | "Bid received" | "Offer" | "Bound";
  premium: number;
  insuredValue: number;
  broker: string;
  agency: string;
  leadUnderwriter: string;
  effectiveDate: string;
  inceptionDate: string;
  statusText: string;
  priority: "high" | "normal" | "urgent";
}

export const INITIAL_DEALS: PipelineDeal[] = [
  {
    id: "deal-1",
    appNumber: "APP-49021",
    name: "Pell Harbor Ferry & Agri-Logistics Co.",
    category: "Marine Agri-Cold-Chain & Freight",
    stage: "Offer",
    premium: 66500,
    insuredValue: 1850000,
    broker: "Osho Agricultural Marine Brokers",
    agency: "Agency 841 / Coast Hub",
    leadUnderwriter: "Kilimo Maritime Underwriters",
    effectiveDate: "Nov 15, 2026",
    inceptionDate: "Nov 01, 2026",
    statusText: "18 days · subscription & pricing review underway",
    priority: "high",
  },
  {
    id: "deal-2",
    appNumber: "APP-49022",
    name: "Kitale Commercial Cereal Silos",
    category: "Grain Storage & Warehousing",
    stage: "Pre-tender",
    premium: 124000,
    insuredValue: 3400000,
    broker: "Trans Nzoia Farmers Coop Union",
    agency: "Rift Valley Hub 02",
    leadUnderwriter: "Kenya Agricultural Re",
    effectiveDate: "Dec 01, 2026",
    inceptionDate: "Nov 10, 2026",
    statusText: "Pre-tender specifications circulated to 3 underwriters",
    priority: "urgent",
  },
  {
    id: "deal-3",
    appNumber: "APP-49023",
    name: "Naivasha Export Floriculture Estate",
    category: "Greenhouse Horticulture & Cut Flowers",
    stage: "Bound",
    premium: 98200,
    insuredValue: 2900000,
    broker: "Lakeside Insurance Intermediaries",
    agency: "Naivasha Export Office",
    leadUnderwriter: "Alliance Africa Underwriting",
    effectiveDate: "Oct 28, 2026",
    inceptionDate: "Oct 15, 2026",
    statusText: "Policy bound · certificates issued for Dutch auction",
    priority: "normal",
  },
  {
    id: "deal-4",
    appNumber: "APP-49024",
    name: "Murang'a Hass Avocado Export Packhouse",
    category: "Fruit Processing & Packhouse",
    stage: "Bid received",
    premium: 54300,
    insuredValue: 1450000,
    broker: "Central Kenya Agro-Advisory",
    agency: "Thika Agribusiness Desk",
    leadUnderwriter: "CIC Crop Underwriters",
    effectiveDate: "Nov 20, 2026",
    inceptionDate: "Nov 05, 2026",
    statusText: "2 carrier bids received · awaiting broker review",
    priority: "high",
  },
  {
    id: "deal-5",
    appNumber: "APP-49025",
    name: "Eldoret Seed Maize Foundation Farm",
    category: "Seed Multiplication & Germplasm",
    stage: "Clearing",
    premium: 72800,
    insuredValue: 2100000,
    broker: "Western Highland Agriservices",
    agency: "Eldoret Branch",
    leadUnderwriter: "Heritage Agri Risk",
    effectiveDate: "Dec 10, 2026",
    inceptionDate: "Nov 12, 2026",
    statusText: "Clearing sanitization & KEPHIS compliance check",
    priority: "normal",
  },
  {
    id: "deal-6",
    appNumber: "APP-49026",
    name: "Kilifi Cashew & Macadamia Processing",
    category: "Agro-Processing & Value Addition",
    stage: "Draft",
    premium: 41200,
    insuredValue: 1100000,
    broker: "Pwani Coastal Agribusiness",
    agency: "Mombasa Regional Desk",
    leadUnderwriter: "Kilimo Underwriters",
    effectiveDate: "Jan 05, 2027",
    inceptionDate: "Nov 20, 2026",
    statusText: "Drafting risk engineering schedule",
    priority: "normal",
  },
  {
    id: "deal-7",
    appNumber: "APP-49027",
    name: "Kiambu Dairy Cooperative Chilling Hub",
    category: "Livestock & Milk Aggregation",
    stage: "Bid received",
    premium: 89000,
    insuredValue: 2400000,
    broker: "Mount Kenya Financial Advisors",
    agency: "Kiambu Agribusiness Wing",
    leadUnderwriter: "Co-op Insurance Kenya",
    effectiveDate: "Nov 25, 2026",
    inceptionDate: "Nov 08, 2026",
    statusText: "Bid analysis in progress · cold-storage audit complete",
    priority: "urgent",
  },
  {
    id: "deal-8",
    appNumber: "APP-49028",
    name: "Baringo Drip Irrigation Scheme",
    category: "Irrigation Infrastructure & Water Works",
    stage: "Draft",
    premium: 63000,
    insuredValue: 1750000,
    broker: "Arid Lands Agribrokers",
    agency: "Nakuru Zonal Bureau",
    leadUnderwriter: "UAP Old Mutual Agri",
    effectiveDate: "Dec 15, 2026",
    inceptionDate: "Nov 18, 2026",
    statusText: "Awaiting hydrological test documentation",
    priority: "normal",
  },
];

const STAGES = [
  "Draft",
  "Clearing",
  "Pre-tender",
  "Bid received",
  "Offer",
  "Bound",
] as const;

export function HverlyLiquidPipeline() {
  const [currentTab, setCurrentTab] = useState<NavTab>("dashboard");
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  const [selectedDeal, setSelectedDeal] = useState<PipelineDeal | null>(null);
  const [deals, setDeals] = useState<PipelineDeal[]>(INITIAL_DEALS);
  const [searchFilter, setSearchFilter] = useState("");
  const [selectedStageFilter, setSelectedStageFilter] = useState<string>("All");

  // Quick Builder interactive slider state (as demonstrated in video 00:08)
  const [sliderCoverage, setSliderCoverage] = useState<number>(65679);
  const [waveSweepActive, setWaveSweepActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Trigger liquid wave sweep whenever view changes
  const triggerLiquidSweep = (callback: () => void) => {
    setWaveSweepActive(true);
    // Execute state change mid-sweep for seamless transition
    setTimeout(() => {
      callback();
    }, 280);
    setTimeout(() => {
      setWaveSweepActive(false);
    }, 700);
  };

  // Liquid Sinusoidal Ribbon Wave Canvas Animation (Exact motion from video 00:02, 00:04, 00:10)
  useEffect(() => {
    if (!waveSweepActive) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    const width = (canvas.width = window.innerWidth);
    const height = (canvas.height = window.innerHeight);

    let progress = 0;
    const isDark = themeMode === "dark";

    const drawWave = () => {
      progress += 0.038;
      ctx.clearRect(0, 0, width, height);

      // Sinuous horizontal wave sweeping across screen
      const sweepX = progress * (width * 1.6) - width * 0.3;

      // Layer 1: Deep Background Lagoon Wave
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sweepX - 80, 0);
      for (let y = 0; y <= height; y += 12) {
        const waveOffset = Math.sin(y * 0.008 + progress * 6) * 75 + Math.cos(y * 0.015) * 35;
        ctx.lineTo(sweepX + waveOffset, y);
      }
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = isDark ? "rgba(4, 30, 23, 0.96)" : "rgba(224, 242, 254, 0.95)";
      ctx.fill();

      // Layer 2: Middle Teal Wave
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sweepX - 160, 0);
      for (let y = 0; y <= height; y += 12) {
        const waveOffset = Math.sin(y * 0.01 + progress * 5 + 1.2) * 90 + Math.cos(y * 0.02) * 45;
        ctx.lineTo(sweepX - 70 + waveOffset, y);
      }
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = isDark ? "rgba(10, 61, 49, 0.92)" : "rgba(186, 230, 253, 0.92)";
      ctx.fill();

      // Layer 3: Foreground Cyan Ribbon
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(sweepX - 250, 0);
      for (let y = 0; y <= height; y += 10) {
        const waveOffset = Math.sin(y * 0.012 + progress * 7 + 2.5) * 60;
        ctx.lineTo(sweepX - 150 + waveOffset, y);
      }
      ctx.lineTo(0, height);
      ctx.closePath();
      ctx.fillStyle = isDark ? "rgba(16, 185, 129, 0.75)" : "rgba(56, 189, 248, 0.8)";
      ctx.fill();

      // Highlight Wave Crest Line
      ctx.beginPath();
      for (let y = 0; y <= height; y += 10) {
        const waveOffset = Math.sin(y * 0.012 + progress * 7 + 2.5) * 60;
        const x = sweepX - 150 + waveOffset;
        if (y === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = isDark ? "#34d399" : "#0284c7";
      ctx.lineWidth = 3;
      ctx.stroke();

      if (progress < 1.25) {
        animId = requestAnimationFrame(drawWave);
      }
    };

    animId = requestAnimationFrame(drawWave);
    return () => cancelAnimationFrame(animId);
  }, [waveSweepActive, themeMode]);

  // Tab switch with wave sweep
  const handleTabClick = (tab: NavTab) => {
    if (tab === currentTab && !selectedDeal) return;
    triggerLiquidSweep(() => {
      setSelectedDeal(null);
      setCurrentTab(tab);
    });
  };

  // Deal select with wave sweep
  const handleDealSelect = (deal: PipelineDeal) => {
    triggerLiquidSweep(() => {
      setSelectedDeal(deal);
      setSliderCoverage(deal.premium);
    });
  };

  // Back to pipeline
  const handleBackToPipeline = () => {
    triggerLiquidSweep(() => {
      setSelectedDeal(null);
      setCurrentTab("applications");
    });
  };

  // Theme toggle with fluid transition
  const toggleTheme = () => {
    setThemeMode((prev) => (prev === "dark" ? "light" : "dark"));
  };

  // Calculated figures based on Quick Builder interactive slider
  const calculatedInsuredValue = Math.round(sliderCoverage * 27.8);
  const calculatedDeductible = Math.round(sliderCoverage * 0.15);
  const calculatedCommission = Math.round(sliderCoverage * 0.07);

  const isDark = themeMode === "dark";

  return (
    <div
      className={`min-h-screen w-full font-sans transition-colors duration-500 relative select-none ${
        isDark
          ? "bg-[#040e09] text-slate-100"
          : "bg-[#f5f9f6] text-slate-900"
      }`}
    >
      {/* Sinuous Liquid Wave Canvas Transition Overlay */}
      {waveSweepActive && (
        <canvas
          ref={canvasRef}
          className="fixed inset-0 pointer-events-none z-50 w-full h-full"
        />
      )}

      {/* ================= TOP NAVIGATION BAR (As seen in video 00:00 - 00:02) ================= */}
      <header
        className={`sticky top-0 z-40 px-4 sm:px-6 py-2.5 backdrop-blur-xl border-b transition-colors duration-300 ${
          isDark
            ? "bg-[#06170e]/90 border-emerald-900/40 shadow-lg shadow-black/40"
            : "bg-white/85 border-slate-200/80 shadow-sm"
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: Brand & Division Badge */}
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-2 group">
              <div
                className={`w-8 h-8 rounded-xl flex items-center justify-center font-black text-sm tracking-tighter transition-transform group-hover:scale-105 ${
                  isDark
                    ? "bg-gradient-to-tr from-emerald-600 to-lime-400 text-slate-950 shadow-md shadow-emerald-500/20"
                    : "bg-gradient-to-tr from-emerald-600 to-emerald-800 text-white shadow-md shadow-emerald-600/20"
                }`}
              >
                K1
              </div>
              <div className="flex flex-col">
                <span className="font-extrabold text-xs sm:text-sm tracking-tight flex items-center gap-1.5">
                  <span className={isDark ? "text-white" : "text-slate-950"}>KENYAONE</span>
                  <span className="px-1.5 py-0.2 rounded-md bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 font-bold text-[9px] uppercase tracking-wider">
                    Pipeline
                  </span>
                </span>
                <span className="text-[9px] text-slate-400 -mt-0.5 hidden sm:inline">
                  Agricultural Dealflow &amp; Market Underwriting
                </span>
              </div>
            </Link>
          </div>

          {/* Center: Sleek Horizontal Pill Navigation (Video signature design) */}
          <nav className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto py-0.5 px-1 rounded-full bg-slate-950/20 border border-emerald-500/10">
            {[
              { id: "dashboard", label: "Dashboard" },
              { id: "applications", label: "Applications" },
              { id: "brokers", label: "Brokers" },
              { id: "incentives", label: "Incentives" },
              { id: "agencies", label: "Agencies" },
              { id: "agriai", label: "Agri AI" },
            ].map((tab) => {
              const active = currentTab === tab.id && !selectedDeal;
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabClick(tab.id as NavTab)}
                  className={`px-3 sm:px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all duration-200 relative ${
                    active
                      ? isDark
                        ? "bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 shadow-sm shadow-emerald-500/30 font-bold"
                        : "bg-emerald-600 text-white shadow-sm font-bold"
                      : isDark
                      ? "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span
                      className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full ${
                        isDark ? "bg-emerald-400" : "bg-white"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: Quick Apply, Theme Switcher, Notifications, Avatar */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => {
                triggerLiquidSweep(() => {
                  setSelectedDeal(deals[0]);
                });
              }}
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm ${
                isDark
                  ? "bg-gradient-to-r from-emerald-500 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950"
                  : "bg-emerald-600 hover:bg-emerald-700 text-white"
              }`}
            >
              <Plus size={13} strokeWidth={3} />
              <span>New Application</span>
            </button>

            {/* Light / Dark Mode Toggle (Video 00:06 exact toggle) */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle visual theme"
              className={`p-2 rounded-full border transition-all ${
                isDark
                  ? "bg-slate-900/80 border-slate-700 text-amber-300 hover:bg-slate-800"
                  : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
              }`}
              title={isDark ? "Switch to Daylight Glass Theme" : "Switch to Deep Emerald Night"}
            >
              {isDark ? <Sun size={15} /> : <Moon size={15} />}
            </button>

            {/* Notifications Bell */}
            <button
              className={`p-2 rounded-full border relative transition-all ${
                isDark
                  ? "bg-slate-900/80 border-slate-700 text-slate-300 hover:bg-slate-800"
                  : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
              }`}
              title="Recent alerts & underwriting tasks"
            >
              <Bell size={15} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </button>

            {/* Profile Avatar ("Martin Gichuru / Noa") */}
            <div className="flex items-center gap-2 pl-1 border-l border-slate-700/40">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 text-slate-950 font-black text-xs flex items-center justify-center ring-2 ring-emerald-500/30">
                MG
              </div>
              <span className="text-xs font-bold hidden lg:inline">Martin G.</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* ================= VIEW 1: DEAL DETAIL & QUICK BUILDER (Video 00:05 - 00:09) ================= */}
        {selectedDeal ? (
          <div className="space-y-6">
            {/* Top Bar with Back Button & Deal Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-emerald-900/30">
              <div className="flex items-center gap-3">
                <button
                  onClick={handleBackToPipeline}
                  className={`p-2 rounded-xl border flex items-center justify-center transition-all ${
                    isDark
                      ? "bg-slate-900/90 border-slate-800 text-emerald-400 hover:bg-slate-800"
                      : "bg-white border-slate-200 text-emerald-700 hover:bg-slate-50"
                  }`}
                  title="Return to Pipeline"
                >
                  <ArrowLeft size={16} />
                </button>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-slate-400">
                      {selectedDeal.appNumber}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                      {selectedDeal.category}
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight mt-0.5">
                    {selectedDeal.name}
                  </h1>
                </div>
              </div>

              {/* Status info pill */}
              <div
                className={`px-3.5 py-1.5 rounded-2xl border text-xs font-semibold flex items-center gap-2 ${
                  isDark
                    ? "bg-emerald-950/50 border-emerald-500/30 text-emerald-300"
                    : "bg-emerald-50 border-emerald-300 text-emerald-800"
                }`}
              >
                <Clock size={13} />
                <span>{selectedDeal.statusText}</span>
              </div>
            </div>

            {/* Stepper Progress Bar (Video 00:05 top stage stepper) */}
            <div
              className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md ${
                isDark
                  ? "bg-[#06170e]/80 border-emerald-900/40 shadow-lg"
                  : "bg-white border-slate-200 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between relative">
                {/* Horizontal connecting background line */}
                <div
                  className={`absolute top-1/2 left-4 right-4 h-1 -translate-y-1/2 z-0 rounded-full ${
                    isDark ? "bg-slate-800" : "bg-slate-200"
                  }`}
                />
                {/* Active progress track */}
                <div
                  className="absolute top-1/2 left-4 h-1 -translate-y-1/2 z-0 rounded-full bg-gradient-to-r from-emerald-500 to-lime-400 transition-all duration-500"
                  style={{
                    width: `${(STAGES.indexOf(selectedDeal.stage) / (STAGES.length - 1)) * 96}%`,
                  }}
                />

                {STAGES.map((stg, idx) => {
                  const currentIdx = STAGES.indexOf(selectedDeal.stage);
                  const isPast = idx < currentIdx;
                  const isCurrent = idx === currentIdx;

                  return (
                    <button
                      key={stg}
                      onClick={() => {
                        const updated = { ...selectedDeal, stage: stg };
                        setSelectedDeal(updated);
                        setDeals((prev) =>
                          prev.map((d) => (d.id === updated.id ? updated : d))
                        );
                      }}
                      className="flex flex-col items-center gap-2 relative z-10 group"
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all ${
                          isCurrent
                            ? isDark
                              ? "bg-emerald-400 text-slate-950 ring-4 ring-emerald-500/30 scale-110 shadow-lg"
                              : "bg-emerald-600 text-white ring-4 ring-emerald-300 scale-110 shadow-md"
                            : isPast
                            ? "bg-emerald-500 text-slate-950 font-bold"
                            : isDark
                            ? "bg-slate-800 text-slate-400 border border-slate-700"
                            : "bg-slate-200 text-slate-500"
                        }`}
                      >
                        {isPast ? <Check size={14} strokeWidth={3} /> : idx + 1}
                      </div>
                      <span
                        className={`text-[10px] sm:text-xs font-semibold whitespace-nowrap transition-colors ${
                          isCurrent
                            ? isDark
                              ? "text-emerald-300 font-bold"
                              : "text-emerald-700 font-bold"
                            : "text-slate-400"
                        }`}
                      >
                        {stg}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Two Column Layout: Quick Builder on Left, Indicated Premium on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left 7 Cols: Quick Builder Interactive Slider & Key Details */}
              <div className="lg:col-span-7 space-y-6">
                {/* Quick Builder Card (Video 00:08) */}
                <div
                  className={`p-6 rounded-2xl border backdrop-blur-md space-y-5 ${
                    isDark
                      ? "bg-[#06170e]/80 border-emerald-900/40 shadow-lg"
                      : "bg-white border-slate-200 shadow-sm"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block">
                        Interactive Deal Engine
                      </span>
                      <h3 className="text-lg font-bold">Quick Builder &amp; Premium Adjuster</h3>
                    </div>
                    <span className="px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold">
                      Real-time Dynamic
                    </span>
                  </div>

                  {/* Slider Display Value */}
                  <div className="flex items-baseline justify-between pt-2">
                    <span className="text-xs text-slate-400 font-medium">
                      Target Annual Premium Quote
                    </span>
                    <div className="text-3xl font-black text-emerald-400 font-mono tracking-tight">
                      ${sliderCoverage.toLocaleString()}
                    </div>
                  </div>

                  {/* Interactive Slider Handle */}
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="25000"
                      max="150000"
                      step="500"
                      value={sliderCoverage}
                      onChange={(e) => setSliderCoverage(Number(e.target.value))}
                      className="w-full h-2.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                    />
                    <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                      <span>$25,000</span>
                      <span>$65,679 (Benchmark)</span>
                      <span>$150,000</span>
                    </div>
                  </div>

                  {/* Dynamic Calculation Breakdown */}
                  <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-800/60 text-center">
                    <div
                      className={`p-3 rounded-xl border ${
                        isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <span className="text-[10px] text-slate-400 block">Total Insured Value</span>
                      <span className="text-sm font-bold mt-0.5 block font-mono">
                        ${calculatedInsuredValue.toLocaleString()}
                      </span>
                    </div>
                    <div
                      className={`p-3 rounded-xl border ${
                        isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <span className="text-[10px] text-slate-400 block">Deductible Cap</span>
                      <span className="text-sm font-bold text-amber-400 mt-0.5 block font-mono">
                        ${calculatedDeductible.toLocaleString()}
                      </span>
                    </div>
                    <div
                      className={`p-3 rounded-xl border ${
                        isDark ? "bg-slate-950/60 border-slate-800" : "bg-slate-50 border-slate-200"
                      }`}
                    >
                      <span className="text-[10px] text-slate-400 block">Broker Fee (7%)</span>
                      <span className="text-sm font-bold text-sky-400 mt-0.5 block font-mono">
                        ${calculatedCommission.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Key Information Summary Grid */}
                <div
                  className={`p-6 rounded-2xl border backdrop-blur-md space-y-4 ${
                    isDark
                      ? "bg-[#06170e]/80 border-emerald-900/40 shadow-lg"
                      : "bg-white border-slate-200 shadow-sm"
                  }`}
                >
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                    Application Metadata &amp; Brokerage
                  </h4>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
                    <div>
                      <span className="text-slate-400 text-[11px] block">Lead Underwriter</span>
                      <strong className="text-slate-200 font-semibold block mt-0.5">
                        {selectedDeal.leadUnderwriter}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Appointed Broker</span>
                      <strong className="text-slate-200 font-semibold block mt-0.5">
                        {selectedDeal.broker}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Agency / Regional Bureau</span>
                      <strong className="text-slate-200 font-semibold block mt-0.5">
                        {selectedDeal.agency}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Effective Date</span>
                      <strong className="text-slate-200 font-semibold block mt-0.5">
                        {selectedDeal.effectiveDate}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">Inception</span>
                      <strong className="text-slate-200 font-semibold block mt-0.5">
                        {selectedDeal.inceptionDate}
                      </strong>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px] block">KEPHIS Inspection</span>
                      <strong className="text-emerald-400 font-semibold block mt-0.5 flex items-center gap-1">
                        <CheckCircle2 size={12} /> Verified
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right 5 Cols: Indicated Premium Summary Card & Action Buttons */}
              <div className="lg:col-span-5 space-y-6">
                <div
                  className={`p-6 rounded-2xl border backdrop-blur-md space-y-5 ${
                    isDark
                      ? "bg-gradient-to-br from-[#061e14] to-[#03291b] border-emerald-500/40 shadow-xl shadow-emerald-950/50"
                      : "bg-gradient-to-br from-emerald-50 to-teal-50/50 border-emerald-300 shadow-md"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Indicated Premium Quote
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">January 15, 2026</span>
                  </div>

                  <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight">
                    ${sliderCoverage.toLocaleString()}
                  </div>

                  <div className="space-y-2 pt-2 border-t border-emerald-500/20 text-xs text-slate-300">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Total Exposure Limit:</span>
                      <strong className="font-mono text-white">
                        ${calculatedInsuredValue.toLocaleString()}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Deductible Limit:</span>
                      <strong className="font-mono text-white">
                        ${calculatedDeductible.toLocaleString()}
                      </strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Intermediary Commission:</span>
                      <strong className="font-mono text-emerald-400">
                        ${calculatedCommission.toLocaleString()}
                      </strong>
                    </div>
                  </div>

                  <div className="pt-3 space-y-2.5">
                    <button
                      onClick={() => {
                        const updated = { ...selectedDeal, stage: "Bound" as const };
                        setSelectedDeal(updated);
                        setDeals((prev) =>
                          prev.map((d) => (d.id === updated.id ? updated : d))
                        );
                      }}
                      className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-500 to-lime-400 hover:from-emerald-400 hover:to-lime-300 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/30 transition-all flex items-center justify-center gap-2"
                    >
                      <CheckCircle2 size={16} />
                      <span>BIND APPLICATION OFFER</span>
                    </button>
                    <button
                      onClick={handleBackToPipeline}
                      className={`w-full py-2.5 px-4 rounded-xl border text-xs font-bold transition-all flex items-center justify-center gap-1.5 ${
                        isDark
                          ? "bg-slate-900 hover:bg-slate-800 text-slate-200 border-slate-700"
                          : "bg-white hover:bg-slate-100 text-slate-800 border-slate-300"
                      }`}
                    >
                      <ArrowLeft size={13} />
                      <span>Return to Pipeline Board</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : currentTab === "applications" ? (
          /* ================= VIEW 2: PIPELINE BOARD (Video 00:03) ================= */
          <div className="space-y-6">
            {/* Pipeline Header & Search / Filter Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl font-black tracking-tight flex items-center gap-2">
                  <span>Applications Pipeline</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
                    24 Active
                  </span>
                </h1>
                <p className="text-xs text-slate-400 mt-0.5">
                  24 applications incoming • $1,462,100 indicated value across 6 underwriting stages
                </p>
              </div>

              {/* Search Bar & Stage Filters */}
              <div className="flex items-center gap-2">
                <div className="relative">
                  <Search
                    size={14}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                  />
                  <input
                    type="text"
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    placeholder="Search applicant or app #..."
                    className={`pl-8 pr-3 py-1.5 rounded-xl text-xs border focus:outline-none transition-all ${
                      isDark
                        ? "bg-slate-900/90 border-slate-800 text-white focus:border-emerald-500"
                        : "bg-white border-slate-300 text-slate-900 focus:border-emerald-600"
                    }`}
                  />
                </div>

                <select
                  value={selectedStageFilter}
                  onChange={(e) => setSelectedStageFilter(e.target.value)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border focus:outline-none ${
                    isDark
                      ? "bg-slate-900/90 border-slate-800 text-slate-200"
                      : "bg-white border-slate-300 text-slate-800"
                  }`}
                >
                  <option value="All">All Stages</option>
                  {STAGES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* 6-Column Kanban Pipeline Board */}
            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-3 overflow-x-auto pb-4">
              {STAGES.map((stage) => {
                const stageDeals = deals.filter(
                  (d) =>
                    d.stage === stage &&
                    (selectedStageFilter === "All" || d.stage === selectedStageFilter) &&
                    (!searchFilter ||
                      d.name.toLowerCase().includes(searchFilter.toLowerCase()) ||
                      d.appNumber.toLowerCase().includes(searchFilter.toLowerCase()))
                );

                const stageTotalValue = stageDeals.reduce((sum, d) => sum + d.premium, 0);

                return (
                  <div
                    key={stage}
                    className={`rounded-2xl p-3 border flex flex-col min-w-[210px] ${
                      isDark
                        ? "bg-[#06170e]/60 border-emerald-950/60"
                        : "bg-slate-100/70 border-slate-200"
                    }`}
                  >
                    {/* Stage Header */}
                    <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800/40">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-emerald-400" />
                        <span className="text-xs font-bold tracking-tight">{stage}</span>
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 font-bold px-1.5 py-0.5 rounded bg-slate-900/40">
                        {stageDeals.length}
                      </span>
                    </div>

                    <div className="text-[10px] text-slate-400 font-mono mb-2">
                      Total: ${stageTotalValue.toLocaleString()}
                    </div>

                    {/* Deal Cards */}
                    <div className="space-y-2 flex-1">
                      {stageDeals.map((deal) => (
                        <div
                          key={deal.id}
                          onClick={() => handleDealSelect(deal)}
                          className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
                            isDark
                              ? "bg-slate-900/90 border-emerald-900/40 hover:border-emerald-500/60"
                              : "bg-white border-slate-200 hover:border-emerald-500"
                          }`}
                        >
                          <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono mb-1">
                            <span>{deal.appNumber}</span>
                            <span className="font-bold text-emerald-400">
                              ${deal.premium.toLocaleString()}
                            </span>
                          </div>

                          <h4 className="text-xs font-bold line-clamp-2 leading-snug">
                            {deal.name}
                          </h4>

                          <div className="text-[10px] text-slate-400 line-clamp-1 mt-1">
                            {deal.broker}
                          </div>

                          <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-slate-800/40 text-[9px]">
                            <span className="text-slate-500">{deal.effectiveDate}</span>
                            <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                              View →
                            </span>
                          </div>
                        </div>
                      ))}

                      {stageDeals.length === 0 && (
                        <div className="p-4 text-center text-[11px] text-slate-500 italic">
                          No active deals
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          /* ================= VIEW 3: EXECUTIVE DASHBOARD (Video 00:00 - 00:01) ================= */
          <div className="space-y-6">
            {/* Header Greeting (As in video 00:00) */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
                  Good morning, Martin
                </h1>
                <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                  Here is what is happening across your Kenyan agricultural underwriting pipeline today.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                  ⚡ 8 Tasks Pending Review
                </span>
              </div>
            </div>

            {/* 4 Metric Cards (Video 00:00) */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {/* Card 1: Applications */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-all ${
                  isDark
                    ? "bg-[#06170e]/80 border-emerald-900/40"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Applications Active</span>
                  <Layers size={15} className="text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono">24</div>
                <div className="text-[11px] text-emerald-400 font-semibold flex items-center gap-1 mt-1">
                  <TrendingUp size={12} />
                  <span>+14% vs last week</span>
                </div>
              </div>

              {/* Card 2: Written Premium */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-all ${
                  isDark
                    ? "bg-[#06170e]/80 border-emerald-900/40"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Written Premium</span>
                  <DollarSign size={15} className="text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-emerald-400">
                  $857,734
                </div>
                <div className="text-[11px] text-slate-400 mt-1">
                  Indicated pipeline volume
                </div>
              </div>

              {/* Card 3: Bound Volume */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-all ${
                  isDark
                    ? "bg-[#06170e]/80 border-emerald-900/40"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Bound Volume</span>
                  <CheckCircle2 size={15} className="text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono">$1.75M</div>
                <div className="text-[11px] text-slate-400 mt-1">8 contracts finalized</div>
              </div>

              {/* Card 4: Commissions */}
              <div
                className={`p-4 sm:p-5 rounded-2xl border backdrop-blur-md transition-all ${
                  isDark
                    ? "bg-[#06170e]/80 border-emerald-900/40"
                    : "bg-white border-slate-200"
                }`}
              >
                <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                  <span>Intermediary Pool</span>
                  <Briefcase size={15} className="text-emerald-400" />
                </div>
                <div className="text-2xl sm:text-3xl font-black font-mono text-sky-400">
                  $34,355
                </div>
                <div className="text-[11px] text-slate-400 mt-1">Earned margin pool</div>
              </div>
            </div>

            {/* Bottom Section: Spline Wave Chart (Left) + Waiting On Me Queue (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Spline Wave Chart (Video 00:00 - 00:01 "Premium vs Target") */}
              <div
                className={`lg:col-span-8 p-5 sm:p-6 rounded-2xl border backdrop-blur-md space-y-4 ${
                  isDark
                    ? "bg-[#06170e]/80 border-emerald-900/40 shadow-lg"
                    : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold tracking-tight">Premium vs Target</h3>
                    <p className="text-[11px] text-slate-400">
                      Indicative underwriting yield across 47 Kenyan agricultural hubs
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    {(["Daily", "Monthly", "Quarterly"] as const).map((period) => (
                      <button
                        key={period}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                          period === "Monthly"
                            ? isDark
                              ? "bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30"
                              : "bg-emerald-600 text-white font-bold"
                            : "text-slate-400 hover:text-slate-200"
                        }`}
                      >
                        {period}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Sinuous SVG Wave Chart Line */}
                <div className="h-56 w-full pt-4 relative">
                  <svg
                    viewBox="0 0 600 180"
                    className="w-full h-full overflow-visible"
                    preserveAspectRatio="none"
                  >
                    <defs>
                      <linearGradient id="splineGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#10b981" stopOpacity="0.38" />
                        <stop offset="100%" stopColor="#10b981" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>

                    {/* Horizontal Grid lines */}
                    <line x1="0" y1="40" x2="600" y2="40" stroke="rgba(100,116,139,0.15)" strokeDasharray="3 3" />
                    <line x1="0" y1="90" x2="600" y2="90" stroke="rgba(100,116,139,0.15)" strokeDasharray="3 3" />
                    <line x1="0" y1="140" x2="600" y2="140" stroke="rgba(100,116,139,0.15)" strokeDasharray="3 3" />

                    {/* Gradient Area Fill */}
                    <path
                      d="M 0,140 Q 60,110 120,130 T 240,85 T 360,105 T 480,55 T 600,45 L 600,180 L 0,180 Z"
                      fill="url(#splineGrad)"
                    />

                    {/* Spline Curve Stroke */}
                    <path
                      d="M 0,140 Q 60,110 120,130 T 240,85 T 360,105 T 480,55 T 600,45"
                      fill="none"
                      stroke="#10b981"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />

                    {/* Interactive glowing node dots */}
                    {[
                      { x: 120, y: 130, val: "$420K" },
                      { x: 240, y: 85, val: "$610K" },
                      { x: 360, y: 105, val: "$580K" },
                      { x: 480, y: 55, val: "$790K" },
                      { x: 600, y: 45, val: "$857K" },
                    ].map((dot, idx) => (
                      <g key={idx}>
                        <circle cx={dot.x} cy={dot.y} r="5" fill="#34d399" />
                        <circle cx={dot.x} cy={dot.y} r="9" fill="none" stroke="#34d399" strokeOpacity="0.4" strokeWidth="2" />
                      </g>
                    ))}
                  </svg>
                </div>
              </div>

              {/* "Waiting On Me" Queue (Video 00:00 right side list) */}
              <div
                className={`lg:col-span-4 p-5 sm:p-6 rounded-2xl border backdrop-blur-md space-y-4 ${
                  isDark
                    ? "bg-[#06170e]/80 border-emerald-900/40 shadow-lg"
                    : "bg-white border-slate-200 shadow-sm"
                }`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold tracking-tight">Waiting on Me</h3>
                  <span className="text-[10px] text-slate-400 font-mono">4 items</span>
                </div>

                <div className="space-y-2.5">
                  {[
                    {
                      title: "Review Kitale maize off-take proposal",
                      sub: "Trans Nzoia Farmers Coop Union",
                      time: "2h ago",
                      dealId: "deal-2",
                    },
                    {
                      title: "Confirm port cold-chain inspection",
                      sub: "Mombasa Agro-Freight Hub",
                      time: "4h ago",
                      dealId: "deal-1",
                    },
                    {
                      title: "Avocado export certificate sign-off",
                      sub: "AFA & KEPHIS Registry",
                      time: "Yesterday",
                      dealId: "deal-4",
                    },
                    {
                      title: "Offer out: $66,500 - Pell Harbor Ferry",
                      sub: "Awaiting broker feedback",
                      time: "2d ago",
                      dealId: "deal-1",
                    },
                  ].map((task, idx) => (
                    <div
                      key={idx}
                      onClick={() => {
                        const target = deals.find((d) => d.id === task.dealId);
                        if (target) handleDealSelect(target);
                      }}
                      className={`p-3 rounded-xl border cursor-pointer transition-all hover:translate-x-1 ${
                        isDark
                          ? "bg-slate-900/80 border-slate-800 hover:border-emerald-500/50"
                          : "bg-slate-50 border-slate-200 hover:border-emerald-500"
                      }`}
                    >
                      <div className="flex justify-between items-start text-xs font-bold">
                        <span>{task.title}</span>
                        <span className="text-[10px] text-slate-500 font-mono">{task.time}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 mt-0.5">{task.sub}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default HverlyLiquidPipeline;
