import React, { useState, useEffect } from "react";
import { Link } from "wouter";
import {
  Trophy,
  RotateCcw,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ArrowLeft,
  Droplets,
  Coins,
  Timer,
  Zap,
  Info,
  Sprout,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Sun,
  CloudRain,
  AlertTriangle,
  PackageCheck,
  Truck,
  ArrowRight
} from "lucide-react";

interface FarmPlot {
  id: number;
  name: string;
  crop: "Maize" | "Avocado" | "French Beans" | "Dairy Napier" | "Coffee";
  soilHealth: number; // 0 - 100%
  moisture: number; // 0 - 100%
  growthStage: number; // 0 - 100%
  pestRisk: number; // 0 - 100%
  fertilized: boolean;
  irrigated: boolean;
  yieldKg: number;
  marketRateKesPerKg: number;
}

const INITIAL_PLOTS: FarmPlot[] = [
  { id: 1, name: "Plot A - Highland Red Loam", crop: "Maize", soilHealth: 88, moisture: 65, growthStage: 35, pestRisk: 15, fertilized: true, irrigated: false, yieldKg: 4200, marketRateKesPerKg: 42 },
  { id: 2, name: "Plot B - Valley Terraces", crop: "Avocado", soilHealth: 92, moisture: 75, growthStage: 70, pestRisk: 10, fertilized: true, irrigated: true, yieldKg: 2800, marketRateKesPerKg: 85 },
  { id: 3, name: "Plot C - Drip Greenhouse", crop: "French Beans", soilHealth: 85, moisture: 80, growthStage: 90, pestRisk: 5, fertilized: true, irrigated: true, yieldKg: 1500, marketRateKesPerKg: 120 },
  { id: 4, name: "Plot D - Fodder Pasture", crop: "Dairy Napier", soilHealth: 78, moisture: 55, growthStage: 50, pestRisk: 20, fertilized: false, irrigated: false, yieldKg: 5000, marketRateKesPerKg: 18 },
  { id: 5, name: "Plot E - Central Slope", crop: "Coffee", soilHealth: 90, moisture: 60, growthStage: 80, pestRisk: 12, fertilized: true, irrigated: false, yieldKg: 1200, marketRateKesPerKg: 140 },
  { id: 6, name: "Plot F - Expansion Zone", crop: "Maize", soilHealth: 82, moisture: 50, growthStage: 15, pestRisk: 25, fertilized: false, irrigated: false, yieldKg: 3800, marketRateKesPerKg: 42 }
];

export default function AgriGame3D() {
  const [cashBalanceKes, setCashBalanceKes] = useState(145000);
  const [waterReserveLiters, setWaterReserveLiters] = useState(12000);
  const [day, setDay] = useState(24);
  const [isRunning, setIsRunning] = useState(true);
  const [weatherCondition, setWeatherCondition] = useState<"Sunny" | "Rainy" | "Dry Spell">("Sunny");
  const [plots, setPlots] = useState<FarmPlot[]>(INITIAL_PLOTS);
  const [harvestLog, setHarvestLog] = useState<{ id: string; plot: string; crop: string; revenue: number; time: string }[]>([]);
  const [selectedPlot, setSelectedPlot] = useState<FarmPlot>(INITIAL_PLOTS[0]);
  const [eventNotification, setEventNotification] = useState<string | null>("Short Rains season commencing. Monitor soil moisture and irrigate strategically.");

  // Simulation Game Tick
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setDay((prev) => prev + 1);

      // Random weather shifts every 5 days
      if (Math.random() < 0.2) {
        const conditions: ("Sunny" | "Rainy" | "Dry Spell")[] = ["Sunny", "Rainy", "Dry Spell"];
        const nextWeather = conditions[Math.floor(Math.random() * conditions.length)];
        setWeatherCondition(nextWeather);

        if (nextWeather === "Rainy") {
          setWaterReserveLiters((w) => Math.min(25000, w + 3500));
          setEventNotification("Convective rains over the catchment! Water harvesting cisterns replenished +3,500L.");
        } else if (nextWeather === "Dry Spell") {
          setEventNotification("High evapotranspiration warning. Solar drip irrigation recommended to protect yield.");
        }
      }

      // Progress crops
      setPlots((prevPlots) =>
        prevPlots.map((plot) => {
          let moistureDelta = weatherCondition === "Rainy" ? 12 : plot.irrigated ? 6 : -4;
          let newMoisture = Math.max(10, Math.min(100, plot.moisture + moistureDelta));

          // Growth speed depends on moisture & fertilizer
          const growthDelta = (newMoisture > 40 ? 2 : 0.8) * (plot.fertilized ? 1.4 : 1.0);
          let newGrowth = Math.min(100, plot.growthStage + growthDelta);

          // Pest risk increases if dry or unfertilized
          let newPest = Math.max(0, Math.min(100, plot.pestRisk + (newMoisture < 30 ? 2 : -1)));

          return {
            ...plot,
            moisture: Math.round(newMoisture),
            growthStage: Math.round(newGrowth),
            pestRisk: Math.round(newPest)
          };
        })
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [isRunning, weatherCondition]);

  // Action: Irrigate Plot
  const handleIrrigate = (plotId: number) => {
    if (waterReserveLiters < 800) {
      setEventNotification("Water reserve insufficient. Await rainfall or request county solar tanker.");
      return;
    }
    setWaterReserveLiters((w) => w - 800);
    setPlots((prev) =>
      prev.map((p) => (p.id === plotId ? { ...p, irrigated: true, moisture: Math.min(100, p.moisture + 25) } : p))
    );
    setEventNotification(`Irrigation activated on ${selectedPlot.name}. Moisture boosted.`);
  };

  // Action: Apply Eco-Fertilizer / Compost
  const handleFertilize = (plotId: number) => {
    const cost = 4500;
    if (cashBalanceKes < cost) {
      setEventNotification("Insufficient cash balance for certified NCPB fertilizer batch.");
      return;
    }
    setCashBalanceKes((c) => c - cost);
    setPlots((prev) =>
      prev.map((p) => (p.id === plotId ? { ...p, fertilized: true, soilHealth: Math.min(100, p.soilHealth + 12) } : p))
    );
    setEventNotification(`Subsidized DAP/Bio-organic fertilizer applied to ${selectedPlot.name}.`);
  };

  // Action: Organic Pest Control Spray
  const handleSpray = (plotId: number) => {
    const cost = 2800;
    if (cashBalanceKes < cost) {
      setEventNotification("Insufficient funds for biopesticide spray.");
      return;
    }
    setCashBalanceKes((c) => c - cost);
    setPlots((prev) =>
      prev.map((p) => (p.id === plotId ? { ...p, pestRisk: Math.max(2, p.pestRisk - 35) } : p))
    );
    setEventNotification(`KALRO-approved neem bio-spray completed. Pest risk minimized.`);
  };

  // Action: Harvest & Offtake
  const handleHarvest = (plotId: number) => {
    const plot = plots.find((p) => p.id === plotId);
    if (!plot || plot.growthStage < 90) {
      setEventNotification("Crop has not reached physiological maturity (90%+). Harvesting prematurely reduces grade.");
      return;
    }

    const healthFactor = (plot.soilHealth / 100) * (1 - plot.pestRisk / 200);
    const finalYield = Math.round(plot.yieldKg * healthFactor);
    const revenueKes = Math.round(finalYield * plot.marketRateKesPerKg);

    setCashBalanceKes((c) => c + revenueKes);
    setHarvestLog((prev) => [
      {
        id: "harv-" + Date.now(),
        plot: plot.name,
        crop: plot.crop,
        revenue: revenueKes,
        time: `Season Day ${day}`
      },
      ...prev
    ]);

    // Reset plot for next rotation
    setPlots((prev) =>
      prev.map((p) =>
        p.id === plotId
          ? {
              ...p,
              growthStage: 5,
              pestRisk: 10,
              moisture: 50,
              fertilized: false,
              irrigated: false
            }
          : p
      )
    );

    setEventNotification(`Harvest recorded! ${finalYield.toLocaleString()} kg of ${plot.crop} sold to cooperative offtaker for KES ${revenueKes.toLocaleString()}.`);
  };

  return (
    <div className="min-h-screen bg-[#03150d] text-white flex flex-col">
      {/* Top Bar */}
      <header className="border-b border-emerald-500/20 bg-[#041c12]/90 backdrop-blur-md px-4 py-3 sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-xs text-slate-300 hover:text-white px-2.5 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 transition-all"
          >
            <ArrowLeft size={14} />
            <span>Return to Gateway</span>
          </Link>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h1 className="text-base font-bold text-white tracking-tight">KenyaOne Shamba Operations Simulator</h1>
            <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
              Interactive 2D Agronomic Engine
            </span>
          </div>
        </div>

        {/* Global HUD Metrics */}
        <div className="flex items-center gap-3 text-xs flex-wrap">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-950/80 border border-emerald-500/30 text-emerald-300">
            <Coins className="w-4 h-4 text-amber-400" />
            <span>KES</span>
            <strong className="text-white text-sm">{cashBalanceKes.toLocaleString()}</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-950/80 border border-teal-500/30 text-teal-300">
            <Droplets className="w-4 h-4 text-teal-400" />
            <strong className="text-white text-sm">{waterReserveLiters.toLocaleString()}</strong>
            <span>Liters</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-slate-300">
            <Timer className="w-4 h-4 text-sky-400" />
            <span>Day:</span>
            <strong className="text-white text-sm">{day}</strong>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-900/60 border border-emerald-500/30 text-emerald-200">
            {weatherCondition === "Rainy" ? (
              <CloudRain className="w-4 h-4 text-sky-400 animate-bounce" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400 animate-spin-slow" />
            )}
            <span className="font-semibold">{weatherCondition}</span>
          </div>
          <button
            onClick={() => setIsRunning(!isRunning)}
            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-all"
          >
            {isRunning ? <Pause size={14} /> : <Play size={14} />}
            <span>{isRunning ? "Pause" : "Resume"}</span>
          </button>
        </div>
      </header>

      {/* Seasonal Alert Banner */}
      {eventNotification && (
        <div className="bg-emerald-950/90 border-b border-emerald-500/30 px-4 py-2 text-xs flex items-center justify-between text-emerald-200">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>{eventNotification}</span>
          </div>
          <button onClick={() => setEventNotification(null)} className="text-slate-400 hover:text-white">
            Dismiss
          </button>
        </div>
      )}

      {/* Main Simulator Workspace */}
      <div className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left 8 Cols: Farm Cadastral Parcel Grid */}
        <div className="lg:col-span-8 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <Sprout className="w-5 h-5 text-emerald-400" />
                Active Shamba Parcels &amp; Crop Zones
              </h2>
              <p className="text-xs text-slate-400">Click any parcel to inspect agronomic parameters and execute farm operations.</p>
            </div>
            <span className="text-xs text-emerald-400 font-semibold">{plots.length} Parcels Managed</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {plots.map((plot) => {
              const isSelected = selectedPlot.id === plot.id;
              const isReady = plot.growthStage >= 90;

              return (
                <div
                  key={plot.id}
                  onClick={() => setSelectedPlot(plot)}
                  className={`p-4 rounded-xl border cursor-pointer transition-all ${
                    isSelected
                      ? "bg-emerald-900/40 border-emerald-400 shadow-lg shadow-emerald-500/10 ring-1 ring-emerald-400"
                      : "bg-[#052216]/80 border-emerald-500/20 hover:border-emerald-500/50 hover:bg-[#072b1d]"
                  }`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-[10px] text-emerald-400 uppercase tracking-wider font-semibold block">{plot.name}</span>
                      <h3 className="text-sm font-bold text-white">{plot.crop}</h3>
                    </div>
                    {isReady ? (
                      <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-2 py-0.5 rounded-full animate-pulse">
                        Ready to Harvest
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-400 bg-slate-900/60 px-2 py-0.5 rounded">
                        Stage: {plot.growthStage}%
                      </span>
                    )}
                  </div>

                  {/* Growth Progress Bar */}
                  <div className="w-full bg-slate-900 rounded-full h-2 mb-3 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${isReady ? "bg-amber-400" : "bg-emerald-400"}`}
                      style={{ width: `${plot.growthStage}%` }}
                    />
                  </div>

                  {/* Telemetry Micro-Pills */}
                  <div className="grid grid-cols-3 gap-1 text-[11px] text-slate-300 mb-2">
                    <div className="bg-[#03150d] p-1.5 rounded border border-emerald-500/20 text-center">
                      <span className="block text-[9px] text-slate-400">Moisture</span>
                      <strong className={plot.moisture < 35 ? "text-amber-400" : "text-teal-300"}>{plot.moisture}%</strong>
                    </div>
                    <div className="bg-[#03150d] p-1.5 rounded border border-emerald-500/20 text-center">
                      <span className="block text-[9px] text-slate-400">Soil Health</span>
                      <strong className="text-emerald-300">{plot.soilHealth}%</strong>
                    </div>
                    <div className="bg-[#03150d] p-1.5 rounded border border-emerald-500/20 text-center">
                      <span className="block text-[9px] text-slate-400">Pest Hazard</span>
                      <strong className={plot.pestRisk > 40 ? "text-rose-400" : "text-slate-300"}>{plot.pestRisk}%</strong>
                    </div>
                  </div>

                  {/* Quick Status Tags */}
                  <div className="flex items-center gap-1 text-[10px]">
                    {plot.irrigated && (
                      <span className="px-1.5 py-0.5 rounded bg-teal-500/20 text-teal-300 border border-teal-500/30">Drip Active</span>
                    )}
                    {plot.fertilized && (
                      <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">Fertilized</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Harvest & Sales Activity Ledger */}
          <div className="mt-2 p-4 rounded-xl bg-[#052216]/60 border border-emerald-500/20">
            <h3 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <PackageCheck className="w-4 h-4 text-emerald-400" />
              Recent Harvest Off-take Transactions
            </h3>
            {harvestLog.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">No harvests logged yet this season. Nurture parcels to 90%+ maturity to trigger cooperative collection.</p>
            ) : (
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {harvestLog.map((log) => (
                  <div key={log.id} className="flex items-center justify-between text-xs py-1.5 px-3 rounded bg-[#03150d] border border-emerald-500/20">
                    <span className="text-slate-300 font-medium">{log.plot} ({log.crop})</span>
                    <span className="text-slate-400 text-[11px]">{log.time}</span>
                    <strong className="text-emerald-300">+KES {log.revenue.toLocaleString()}</strong>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right 4 Cols: Agronomic Control Console */}
        <div className="lg:col-span-4 flex flex-col gap-4">
          <div className="p-4 rounded-xl bg-[#052216] border border-emerald-500/30 shadow-xl">
            <div className="flex items-start justify-between border-b border-emerald-500/20 pb-3 mb-3">
              <div>
                <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">Active Parcel Console</span>
                <h3 className="text-base font-bold text-white">{selectedPlot.name}</h3>
                <span className="text-xs text-slate-300 font-medium">Crop: {selectedPlot.crop}</span>
              </div>
              <div className="text-right">
                <span className="text-[10px] text-slate-400 block">Est. Market Value</span>
                <strong className="text-sm text-emerald-300">KES {(selectedPlot.yieldKg * selectedPlot.marketRateKesPerKg).toLocaleString()}</strong>
              </div>
            </div>

            {/* Diagnostics Details */}
            <div className="space-y-2 text-xs mb-4">
              <div className="flex justify-between py-1 border-b border-emerald-500/10">
                <span className="text-slate-400">Current Biomass Growth:</span>
                <strong className="text-white">{selectedPlot.growthStage}%</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-500/10">
                <span className="text-slate-400">Root-zone Soil Moisture:</span>
                <strong className={selectedPlot.moisture < 40 ? "text-amber-400" : "text-teal-300"}>{selectedPlot.moisture}%</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-500/10">
                <span className="text-slate-400">Soil Health Index:</span>
                <strong className="text-emerald-300">{selectedPlot.soilHealth}%</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-emerald-500/10">
                <span className="text-slate-400">Biotic Pest &amp; Blight Threat:</span>
                <strong className={selectedPlot.pestRisk > 30 ? "text-rose-400" : "text-slate-300"}>{selectedPlot.pestRisk}%</strong>
              </div>
              <div className="flex justify-between py-1">
                <span className="text-slate-400">Target Harvest Volume:</span>
                <strong className="text-white">{selectedPlot.yieldKg.toLocaleString()} kg</strong>
              </div>
            </div>

            {/* Farm Actions Dispatch Panel */}
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Execute Field Operations:</h4>
            <div className="space-y-2">
              <button
                onClick={() => handleIrrigate(selectedPlot.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-teal-950/80 hover:bg-teal-900 border border-teal-500/30 text-teal-200 text-xs font-semibold transition-all"
              >
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-teal-400" />
                  <span>Solar Drip Irrigation</span>
                </div>
                <span className="text-[11px] text-teal-300 font-normal">-800L Water</span>
              </button>

              <button
                onClick={() => handleFertilize(selectedPlot.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-500/30 text-emerald-200 text-xs font-semibold transition-all"
              >
                <div className="flex items-center gap-2">
                  <Sprout className="w-4 h-4 text-emerald-400" />
                  <span>Apply Subsidized Organic NPK</span>
                </div>
                <span className="text-[11px] text-emerald-300 font-normal">-KES 4,500</span>
              </button>

              <button
                onClick={() => handleSpray(selectedPlot.id)}
                className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg bg-indigo-950/80 hover:bg-indigo-900 border border-indigo-500/30 text-indigo-200 text-xs font-semibold transition-all"
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-indigo-400" />
                  <span>KALRO Biocontrol Spray</span>
                </div>
                <span className="text-[11px] text-indigo-300 font-normal">-KES 2,800</span>
              </button>

              <button
                onClick={() => handleHarvest(selectedPlot.id)}
                disabled={selectedPlot.growthStage < 90}
                className={`w-full flex items-center justify-between px-3 py-3 rounded-lg text-xs font-bold transition-all ${
                  selectedPlot.growthStage >= 90
                    ? "bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-lg shadow-amber-500/20"
                    : "bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4" />
                  <span>Harvest &amp; Dispatch to Cooperative</span>
                </div>
                <span>{selectedPlot.growthStage >= 90 ? "Collect Cash" : `${selectedPlot.growthStage}% / 90%`}</span>
              </button>
            </div>
          </div>

          {/* Agronomic Advisory Card */}
          <div className="p-4 rounded-xl bg-[#041c12] border border-emerald-500/20 text-xs">
            <h4 className="font-bold text-emerald-400 mb-1 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              KALRO Field Agronomy Advisory
            </h4>
            <p className="text-slate-300 leading-relaxed">
              Maintain optimal root-zone moisture above 45% during flowering and pod-filling. Crop rotation between legumes and cereals restores nitrogen fixing bacteria and minimizes soil fungal build-up.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
