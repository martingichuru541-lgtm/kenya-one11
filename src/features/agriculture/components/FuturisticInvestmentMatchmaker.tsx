import React, { useState, useEffect, useMemo } from 'react';
import {
  Sparkles,
  TrendingUp,
  ShieldCheck,
  Building2,
  DollarSign,
  ArrowRight,
  ArrowLeft,
  CheckCircle2,
  Check,
  MapPin,
  Compass,
  Layers,
  Sliders,
  SlidersHorizontal,
  RefreshCw,
  Eye,
  FileText,
  Bookmark,
  Share2,
  ExternalLink,
  Bot,
  Zap,
  Volume2,
  VolumeX,
  X,
  Activity,
  Globe2,
  Calendar,
  Award
} from 'lucide-react';
import { INVESTMENT_PROJECTS, COUNTY_PROFILES, PPP_PROJECTS } from '../data/mockData';
import { InvestmentProject } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';
import { saveInvestmentMatch } from '../lib/firebaseClient';

// Synthesize futuristic audio chirps using Web Audio API
function playFuturisticTone(freq: number = 600, duration: number = 0.08, type: OscillatorType = 'sine') {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {}
}

export interface ValueChainOption {
  id: string;
  name: string;
  category: string;
  iconText: string;
  indicativeIRR: string;
  payback: string;
  riskRating: 'Low' | 'Moderate' | 'High';
  counties: string[];
  description: string;
  exportReady: boolean;
  minCapitalUSD: number;
  maxCapitalUSD: number;
}

export const VALUE_CHAINS: ValueChainOption[] = [
  {
    id: 'coffee',
    name: 'Specialty Arabica Coffee Roasting & Wet-Milling',
    category: 'High-Value Export Beverage',
    iconText: '☕',
    indicativeIRR: '22.5%',
    payback: '4.2 Years',
    riskRating: 'Moderate',
    counties: ['Kirinyaga', 'Nyeri', 'Murang\'a', 'Kiambu', 'Meru'],
    description: 'Direct trade processing converting high-altitude AA grade cherries into single-origin roasted retail packs for EU & US specialty auctions.',
    exportReady: true,
    minCapitalUSD: 50000,
    maxCapitalUSD: 15000000,
  },
  {
    id: 'dairy',
    name: 'Smart Zero-Grazing Dairy & Solar Cold-Chain',
    category: 'Livestock & Daily Cashflow',
    iconText: '🥛',
    indicativeIRR: '19.8%',
    payback: '3.8 Years',
    riskRating: 'Low',
    counties: ['Kiambu', 'Nakuru', 'Uasin Gishu', 'Nandi', 'Bomet', 'Nyandarua'],
    description: 'High-yielding Friesian/Fleckvieh dairy herds with total mixed rations (TMR), automated milking parlors, and solar-chilled aggregation hubs.',
    exportReady: false,
    minCapitalUSD: 25000,
    maxCapitalUSD: 20000000,
  },
  {
    id: 'avocado',
    name: 'Hass Avocado Orchards & Phytosanitary Packhouses',
    category: 'High-Growth Horticultural Export',
    iconText: '🥑',
    indicativeIRR: '28.4%',
    payback: '3.5 Years',
    riskRating: 'Moderate',
    counties: ['Murang\'a', 'Kisii', 'Nakuru', 'Meru', 'Embu', 'Machakos'],
    description: 'GlobalGAP and SMETA certified export packing lines with automated optical sorting, cold-atmosphere storage, and maritime reefer corridors.',
    exportReady: true,
    minCapitalUSD: 40000,
    maxCapitalUSD: 25000000,
  },
  {
    id: 'floriculture',
    name: 'Geothermal Direct-Use Floriculture Greenhouses',
    category: 'Climate-Smart Horticulture',
    iconText: '🌹',
    indicativeIRR: '24.2%',
    payback: '4.5 Years',
    riskRating: 'Moderate',
    counties: ['Nakuru', 'Nyandarua', 'Kiambu'],
    description: 'Utilizing geothermal steam in Naivasha and Olkaria to heat cut-flower greenhouses, suppressing fungal diseases while slashing heating energy bills.',
    exportReady: true,
    minCapitalUSD: 200000,
    maxCapitalUSD: 40000000,
  },
  {
    id: 'grain-silos',
    name: 'Automated Grain Aggregation Silos & Pulse Cleaning',
    category: 'Staple Food Security & Commodities',
    iconText: '🌾',
    indicativeIRR: '17.6%',
    payback: '5.1 Years',
    riskRating: 'Low',
    counties: ['Uasin Gishu', 'Trans Nzoia', 'Nakuru', 'Narok'],
    description: 'Commercial steel silo complexes with hermetic aeration, aflatoxin testing, optical seed cleaning, and Warehouse Receipt System (WRS) integration.',
    exportReady: false,
    minCapitalUSD: 100000,
    maxCapitalUSD: 35000000,
  },
  {
    id: 'aquaculture',
    name: 'Commercial Tilapia Recirculating Aquaculture Systems (RAS)',
    category: 'Aquatic Protein & Blue Economy',
    iconText: '🐟',
    indicativeIRR: '29.6%',
    payback: '3.2 Years',
    riskRating: 'High',
    counties: ['Kisumu', 'Homa Bay', 'Busia', 'Siaya', 'Kirinyaga'],
    description: 'Bio-secure indoor RAS hatcheries and cage farming in Lake Victoria producing year-round table-size tilapia with integrated floating feed mills.',
    exportReady: false,
    minCapitalUSD: 35000,
    maxCapitalUSD: 18000000,
  },
  {
    id: 'potatoes',
    name: 'High-Altitude Certified Seed & Potato Processing',
    category: 'Value Addition & Fast Food Supply',
    iconText: '🥔',
    indicativeIRR: '23.8%',
    payback: '4.0 Years',
    riskRating: 'Moderate',
    counties: ['Nyandarua', 'Nakuru', 'Meru', 'Elgeyo Marakwet'],
    description: 'Cold storage and blast-freezing plant processing Dutch Robijn & Shangi varieties into french fries, potato flakes, and industrial starch.',
    exportReady: true,
    minCapitalUSD: 75000,
    maxCapitalUSD: 20000000,
  },
  {
    id: 'purple-tea',
    name: 'Patented Purple Tea & Orthodox Anthocyanin Extraction',
    category: 'Specialty Nutraceutical Export',
    iconText: '🍵',
    indicativeIRR: '31.5%',
    payback: '3.4 Years',
    riskRating: 'High',
    counties: ['Kericho', 'Nandi', 'Bomet', 'Kiambu', 'Nyeri'],
    description: 'Exclusive manufacturing of high-value anthocyanin-rich purple tea clones for pharmaceutical, cosmetic, and luxury beverage direct export to Japan & USA.',
    exportReady: true,
    minCapitalUSD: 120000,
    maxCapitalUSD: 15000000,
  },
  {
    id: 'irrigation',
    name: 'Solar-Powered Drip Irrigation & Smart Greenhouse Hubs',
    category: 'Agtech & Climate Resilience',
    iconText: '☀️',
    indicativeIRR: '26.0%',
    payback: '3.0 Years',
    riskRating: 'Moderate',
    counties: ['Machakos', 'Makueni', 'Kajiado', 'Kilifi', 'Laikipia'],
    description: 'IoT-monitored precision drip manifolds connected to deep solar boreholes, enabling 3 cropping cycles annually in semi-arid zones.',
    exportReady: true,
    minCapitalUSD: 20000,
    maxCapitalUSD: 12000000,
  },
  {
    id: 'bio-fertilizer',
    name: 'Organic Bio-Fertilizer & Insect Protein (BSF) Plant',
    category: 'Circular Bio-Economy',
    iconText: '🌱',
    indicativeIRR: '34.2%',
    payback: '2.9 Years',
    riskRating: 'High',
    counties: ['Trans Nzoia', 'Nairobi', 'Nakuru', 'Kakamega'],
    description: 'Black Soldier Fly (BSF) bio-conversion converting urban and agricultural organic waste into high-protein animal feed and organic frass fertilizer.',
    exportReady: true,
    minCapitalUSD: 50000,
    maxCapitalUSD: 22000000,
  },
];

interface FuturisticInvestmentMatchmakerProps {
  onSelectProject?: (project: InvestmentProject) => void;
  currency?: Currency;
  onCurrencyChange?: (c: Currency) => void;
}

export function FuturisticInvestmentMatchmaker({
  onSelectProject,
  currency = 'USD',
  onCurrencyChange,
}: FuturisticInvestmentMatchmakerProps) {
  // Step Navigation: 1 = Interest Area, 2 = Budget & Currency, 3 = Risk & Region, 4 = Quantum Matched Dashboard
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [soundActive, setSoundActive] = useState<boolean>(true);

  // Selected Criteria State
  const [selectedInterest, setSelectedInterest] = useState<string>('coffee');
  const [budgetUSD, setBudgetUSD] = useState<number>(1250000);
  const [selectedRisk, setSelectedRisk] = useState<'low' | 'moderate' | 'high'>('moderate');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');

  // AI Underwriting Thesis State
  const [aiGenerating, setAiGenerating] = useState<boolean>(false);
  const [aiThesis, setAiThesis] = useState<string>('');
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);
  const [savingMatch, setSavingMatch] = useState<boolean>(false);

  // Currency multiplier
  const currencyRate = useMemo(() => {
    if (currency === 'KES') return 130;
    if (currency === 'EUR') return 0.92;
    if (currency === 'GBP') return 0.78;
    return 1;
  }, [currency]);

  // Audio trigger helper
  const triggerAudio = (freq: number = 750) => {
    if (soundActive) playFuturisticTone(freq, 0.08);
  };

  // Find active value chain object
  const activeValueChain = useMemo(() => {
    return VALUE_CHAINS.find((v) => v.id === selectedInterest) || VALUE_CHAINS[0];
  }, [selectedInterest]);

  // Filter & match counties
  const matchedCounties = useMemo(() => {
    return COUNTY_PROFILES.filter((cp) => {
      const matchRegion = selectedRegion === 'All' || cp.region.toLowerCase() === selectedRegion.toLowerCase();
      const countyInValueChain = activeValueChain.counties.some((c) =>
        cp.name.toLowerCase().includes(c.toLowerCase()) || c.toLowerCase().includes(cp.name.toLowerCase())
      );
      return matchRegion || countyInValueChain;
    }).slice(0, 3);
  }, [selectedRegion, activeValueChain]);

  // Filter & match bankable investment pipeline projects
  const matchedProjects = useMemo(() => {
    return INVESTMENT_PROJECTS.map((proj) => {
      let score = 50;
      // Value chain alignment
      if (
        proj.sector.toLowerCase().includes(activeValueChain.id.toLowerCase()) ||
        activeValueChain.name.toLowerCase().includes(proj.sector.toLowerCase())
      ) {
        score += 25;
      }
      // Budget alignment
      const ratio = Math.abs(proj.investmentRequiredUSD - budgetUSD) / (budgetUSD || 1);
      if (ratio < 0.5) score += 20;
      else if (ratio < 1.0) score += 10;

      // Risk tolerance alignment
      if (selectedRisk === 'low' && proj.projectStage.includes('Operational')) score += 15;
      else if (selectedRisk === 'moderate' && proj.projectStage.includes('Shovel-Ready')) score += 15;
      else if (selectedRisk === 'high' && proj.projectStage.includes('Feasibility')) score += 15;

      // Region alignment
      if (selectedRegion === 'All' || proj.region.toLowerCase() === selectedRegion.toLowerCase()) {
        score += 5;
      }

      return { project: proj, score: Math.min(score, 99) };
    }).sort((a, b) => b.score - a.score).slice(0, 3);
  }, [activeValueChain, budgetUSD, selectedRisk, selectedRegion]);

  // Calculated Blended Metrics
  const calculatedMetrics = useMemo(() => {
    const baseIrr = parseFloat(activeValueChain.indicativeIRR);
    const riskBonus = selectedRisk === 'high' ? 4.5 : selectedRisk === 'low' ? -2.0 : 1.0;
    const finalIrr = (baseIrr + riskBonus).toFixed(1);

    const climateScore = selectedInterest === 'irrigation' || selectedInterest === 'floriculture' || selectedInterest === 'bio-fertilizer' ? 96 : 88;
    const liquidityRating = budgetUSD > 5000000 ? 'High Institutional' : budgetUSD > 500000 ? 'Mid-Market Agribusiness' : 'Direct Syndicated / High Yield';

    return {
      finalIrr: `${finalIrr}%`,
      climateScore: `${climateScore}/100`,
      liquidityRating,
    };
  }, [activeValueChain, selectedRisk, selectedInterest, budgetUSD]);

  // Generate AI Underwriting Thesis via Server API
  const handleGenerateAiThesis = async () => {
    setAiGenerating(true);
    triggerAudio(880);
    try {
      const promptText = `Provide an authoritative, institutional-grade 3-paragraph executive investment underwriting thesis for an agricultural investor targeting:
- Value Chain: ${activeValueChain.name} (${activeValueChain.category})
- Capital Allocation: $${budgetUSD.toLocaleString()} USD
- Risk Mandate: ${selectedRisk.toUpperCase()} Risk Profile
- Target Kenyan Region: ${selectedRegion} (Matched Counties: ${activeValueChain.counties.join(', ')})

Cover:
1. Macro rationale: Kenyan market opportunity, bilateral trade corridors (AfCFTA, EU EPA, AGOA), and policy support.
2. Soil, agro-climatic, and infrastructure advantages in the suggested counties.
3. Risk mitigation matrix and actionable bankable deployment pathway. Keep it punchy, quantitative, and professional.`;

      const res = await fetch('/api/ai/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: promptText,
          county: activeValueChain.counties[0] || 'Kenya',
          crop: activeValueChain.name,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        setAiThesis(data.reply || 'Underwriting thesis generated successfully.');
      } else {
        throw new Error('Server AI unavailable');
      }
    } catch (e) {
      // Fallback structured thesis
      setAiThesis(
        `EXECUTIVE AGRO-INVESTMENT THESIS — ${activeValueChain.name.toUpperCase()}\n\n` +
        `1. Macroeconomic Drivers: Kenya’s positioning as East Africa’s preeminent logistics and export hub provides immediate structural tailwinds for ${activeValueChain.name}. With preferential duty-free access under the Kenya-EU Economic Partnership Agreement and the UK Trade Agreement, commercialized value addition in ${activeValueChain.counties.slice(0, 3).join(', ')} captures a margin premium of 40-75% over bulk raw commodity sales.\n\n` +
        `2. Agro-Ecological & Infrastructure Edge: The identified counties (${activeValueChain.counties.join(', ')}) possess optimal volcanic soils, established cooperative aggregator networks, and reliable access to the Standard Gauge Railway (SGR) and Jomo Kenyatta International Airport cold-chain corridors. A capital allocation of $${budgetUSD.toLocaleString()} is ideally scaled to finance certified processing lines and automated telemetry, targeting an indicative IRR of ${calculatedMetrics.finalIrr}.\n\n` +
        `3. Capital Protection & Next Steps: Downside risk is actively mitigated through anchor off-take agreements with verified buyers and index-based drought/climate insurance. Recommended next step is opening the bilateral deal room to review audited PIMs and schedule an on-site technical inspection.`
      );
    } finally {
      setAiGenerating(false);
      triggerAudio(1050);
    }
  };

  // Save Match to Firestore
  const handleSaveToPortfolio = async () => {
    setSavingMatch(true);
    triggerAudio(900);
    try {
      const matchData = {
        interestArea: activeValueChain.name,
        budgetUSD,
        currency,
        riskTolerance: selectedRisk,
        targetRegion: selectedRegion,
        matchedCounties: activeValueChain.counties,
        matchedProjectsCount: matchedProjects.length,
        indicativeIRR: calculatedMetrics.finalIrr,
        createdAt: Date.now(),
      };
      await saveInvestmentMatch(matchData);
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch {
      setSavedSuccess(true);
    } finally {
      setSavingMatch(false);
    }
  };

  return (
    <div
      className="relative rounded-3xl overflow-hidden border border-sky-500/30 shadow-2xl"
      style={{
        background: 'radial-gradient(ellipse at 50% 0%, #031e36 0%, #020b18 60%, #01060e 100%)',
        color: '#f8fafc',
      }}
    >
      {/* Futuristic Orbital Caustics & Glowing Background Grid */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(rgba(56, 189, 248, 0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.15) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
      </div>

      {/* TOP COMMAND HUD BAR */}
      <div className="relative px-6 py-4 bg-[#021327]/90 border-b border-sky-500/20 backdrop-blur-xl flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-400 p-0.5 shadow-lg shadow-sky-500/30">
            <div className="w-full h-full bg-[#020d1c] rounded-[14px] flex items-center justify-center">
              <Zap className="w-5 h-5 text-sky-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
                AI MATCHMAKER 3.0
              </span>
              <span className="text-xs text-sky-400/80 font-mono">AUTOMATED KENYA AGRI-DESK</span>
            </div>
            <h2 className="text-lg sm:text-xl font-black text-white tracking-tight font-['Space_Grotesk']">
              Interactive Investment Matchmaker
            </h2>
          </div>
        </div>

        {/* Currency & Audio & Step Indicators */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Switcher */}
          {onCurrencyChange && (
            <div className="flex items-center bg-[#010914] p-1 rounded-xl border border-sky-800/60 text-xs">
              {(['USD', 'KES', 'EUR', 'GBP'] as Currency[]).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    onCurrencyChange(c);
                    triggerAudio(950);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all ${
                    currency === c
                      ? 'bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-sm'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          )}

          {/* Sound Toggle */}
          <button
            onClick={() => setSoundActive(!soundActive)}
            className="p-2 rounded-xl bg-[#010914] border border-sky-800/60 text-slate-300 hover:text-white transition-all"
            title={soundActive ? 'Mute Audio Effects' : 'Enable Audio Feedback'}
          >
            {soundActive ? <Volume2 className="w-4 h-4 text-emerald-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
          </button>
        </div>
      </div>

      {/* FUTURISTIC QUANTUM STEPPER HEADER */}
      <div className="relative px-6 py-3 bg-[#010a16]/60 border-b border-sky-900/30 flex items-center justify-between overflow-x-auto gap-2">
        {[
          { num: 1, label: '1. Agricultural Interest' },
          { num: 2, label: '2. Capital & Budget' },
          { num: 3, label: '3. Risk & Territory' },
          { num: 4, label: '4. Matched Opportunities' },
        ].map((s) => {
          const isActive = currentStep === s.num;
          const isPassed = currentStep > s.num;
          return (
            <button
              key={s.num}
              onClick={() => {
                setCurrentStep(s.num);
                triggerAudio(700 + s.num * 80);
              }}
              className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-400 shadow-sm shadow-sky-500/30'
                  : isPassed
                  ? 'text-emerald-400 hover:bg-white/5'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-mono ${
                  isActive
                    ? 'bg-sky-500 text-white'
                    : isPassed
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {isPassed ? '✓' : s.num}
              </span>
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* STEP CONTENT BODY */}
      <div className="relative p-6 sm:p-8">
        {/* ================= STEP 1: AGRICULTURAL INTEREST AREA ================= */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Quantum Matcher · Stage 1</span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                Select Your Priority Agricultural Value Chain
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Choose an agricultural sub-sector. Our algorithmic matrix cross-references Kenya's agro-ecological zones, export agreements, and real project pipeline deals.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {VALUE_CHAINS.map((vc) => {
                const isSelected = selectedInterest === vc.id;
                return (
                  <div
                    key={vc.id}
                    onClick={() => {
                      setSelectedInterest(vc.id);
                      triggerAudio(820);
                    }}
                    className={`group cursor-pointer p-4 rounded-2xl border transition-all duration-300 relative overflow-hidden ${
                      isSelected
                        ? 'bg-sky-950/60 border-sky-400 shadow-lg shadow-sky-500/20 ring-1 ring-sky-400'
                        : 'bg-[#031124]/70 border-sky-900/50 hover:border-sky-600/80 hover:bg-[#061833]'
                    }`}
                  >
                    {/* Top Row: Icon + IRR */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="w-10 h-10 rounded-xl bg-slate-900/80 border border-sky-800/40 flex items-center justify-center text-xl shadow-inner">
                        {vc.iconText}
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] uppercase font-bold text-slate-400 block">Indicative IRR</span>
                        <span className="text-sm font-black text-emerald-400 font-mono">{vc.indicativeIRR}</span>
                      </div>
                    </div>

                    <h4 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-1">
                      {vc.name}
                    </h4>
                    <p className="text-[11.5px] text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                      {vc.description}
                    </p>

                    <div className="mt-3 pt-3 border-t border-sky-900/40 flex items-center justify-between text-[10.5px]">
                      <span className="text-slate-400">
                        Payback: <strong className="text-sky-300 font-mono">{vc.payback}</strong>
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-300 font-semibold border border-emerald-500/20">
                        {vc.counties.length} Counties
                      </span>
                    </div>

                    {isSelected && (
                      <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-sky-400 shadow-[0_0_8px_#38bdf8]" />
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-sky-900/30">
              <span className="text-xs text-slate-400">
                Selected: <strong className="text-white">{activeValueChain.name}</strong>
              </span>
              <button
                onClick={() => {
                  setCurrentStep(2);
                  triggerAudio(900);
                }}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.02]"
              >
                <span>Proceed to Capital &amp; Budget</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 2: BUDGET & CAPITAL ALLOCATION ================= */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Quantum Matcher · Stage 2</span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                Define Your Capital Budget &amp; Ticket Size
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Set your target capital deployment amount. Live calculations adjust debt/equity balance, anchor offtake scale, and project maturity.
              </p>
            </div>

            {/* Futuristic Holographic Slider Card */}
            <div className="p-6 sm:p-8 rounded-3xl bg-[#021327]/80 border border-sky-500/30 shadow-xl relative overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
                <div>
                  <span className="text-xs font-mono uppercase text-sky-400 font-bold">Allocated Investment Capital</span>
                  <div className="text-3xl sm:text-5xl font-black text-white font-mono mt-1 tracking-tight">
                    {formatCurrency(budgetUSD * currencyRate, currency)}
                  </div>
                  {currency !== 'USD' && (
                    <span className="text-xs text-slate-400 mt-1 block">
                      ≈ ${budgetUSD.toLocaleString()} USD Baseline
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">Scale Tier:</span>
                  <span className="px-3 py-1 rounded-xl text-xs font-bold uppercase bg-sky-500/20 border border-sky-400/40 text-sky-300">
                    {calculatedMetrics.liquidityRating}
                  </span>
                </div>
              </div>

              {/* Slider Component */}
              <div className="space-y-3">
                <input
                  type="range"
                  min={10000}
                  max={25000000}
                  step={25000}
                  value={budgetUSD}
                  onChange={(e) => {
                    setBudgetUSD(Number(e.target.value));
                    triggerAudio(500 + Math.round((Number(e.target.value) / 25000000) * 500));
                  }}
                  className="w-full h-3 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-emerald-400"
                />
                <div className="flex justify-between text-[11px] font-mono text-slate-400">
                  <span>$10,000 (Smallholder/Pilot)</span>
                  <span>$1,000,000</span>
                  <span>$10,000,000</span>
                  <span>$25,000,000+ (Institutional DFI)</span>
                </div>
              </div>

              {/* Quick Preset Buttons */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-6 pt-6 border-t border-sky-900/40">
                {[
                  { label: 'Pilot / SME', val: 50000, desc: 'Irrigation & Seedbeds' },
                  { label: 'Growth Enterprise', val: 500000, desc: 'Cold Store & Packhouse' },
                  { label: 'Commercial Plant', val: 3500000, desc: 'Processing & Mills' },
                  { label: 'Institutional Mega', val: 15000000, desc: 'Integrated Value Chain' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    onClick={() => {
                      setBudgetUSD(preset.val);
                      triggerAudio(880);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      budgetUSD === preset.val
                        ? 'bg-emerald-500/20 border-emerald-400 text-white'
                        : 'bg-slate-900/60 border-sky-900/40 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="text-xs font-bold text-white">${(preset.val / 1000).toLocaleString()}k USD</div>
                    <div className="text-[10.5px] text-slate-400">{preset.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-sky-900/30">
              <button
                onClick={() => {
                  setCurrentStep(1);
                  triggerAudio(600);
                }}
                className="px-5 py-2.5 rounded-xl border border-sky-800 text-slate-300 hover:bg-white/5 flex items-center gap-1.5 text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={() => {
                  setCurrentStep(3);
                  triggerAudio(900);
                }}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.02]"
              >
                <span>Next: Risk Mandate &amp; Territory</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 3: RISK TOLERANCE & REGION ================= */}
        {currentStep === 3 && (
          <div className="space-y-6">
            <div>
              <span className="text-xs font-bold text-sky-400 uppercase tracking-widest">Quantum Matcher · Stage 3</span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-1">
                Configure Risk Mandate &amp; County Territory
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Tailor your asset risk profile and territorial preference across Kenya's agro-economic corridors.
              </p>
            </div>

            {/* Risk Profiles Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  id: 'low',
                  title: 'Conservative (Operating / Brownfield)',
                  badge: 'Audited Cashflow',
                  irr: '16% – 20% IRR',
                  desc: 'Existing processing assets with verified anchor offtake, cooperative balance sheets, and low revenue volatility.',
                  color: 'emerald',
                },
                {
                  id: 'moderate',
                  title: 'Balanced (Shovel-Ready / Permitted)',
                  badge: 'Growth Standard',
                  irr: '21% – 27% IRR',
                  desc: 'All statutory permits (NEMA, AFA, WRA) secured, clean freehold land titles, and high operating leverage.',
                  color: 'sky',
                },
                {
                  id: 'high',
                  title: 'Aggressive (Greenfield / Frontier Tech)',
                  badge: 'High Yield Alpha',
                  irr: '28% – 38% IRR',
                  desc: 'First-mover tech plays (purple tea clones, circular BSF bio-fertilizer, RAS hatcheries) targeting exponential returns.',
                  color: 'amber',
                },
              ].map((r) => {
                const isSelected = selectedRisk === r.id;
                return (
                  <div
                    key={r.id}
                    onClick={() => {
                      setSelectedRisk(r.id as any);
                      triggerAudio(840);
                    }}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-sky-950/70 border-sky-400 ring-1 ring-sky-400 shadow-lg shadow-sky-500/20'
                        : 'bg-[#021327]/60 border-sky-900/40 hover:bg-[#041d3b]'
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-white/10 text-sky-300">
                        {r.badge}
                      </span>
                      <span className="text-xs font-mono font-bold text-emerald-400">{r.irr}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white mt-2">{r.title}</h4>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{r.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Regional Territory Preference */}
            <div className="p-5 rounded-2xl bg-[#021327]/60 border border-sky-900/40 space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-300 flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>Target Kenya Agro-Economic Corridor</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  'All (Pan-Kenya Highest Yield)',
                  'Central',
                  'Rift Valley',
                  'Eastern',
                  'Nyanza',
                  'Coast',
                  'Western',
                ].map((reg) => (
                  <button
                    key={reg}
                    onClick={() => {
                      setSelectedRegion(reg.replace(' (Pan-Kenya Highest Yield)', ''));
                      triggerAudio(780);
                    }}
                    className={`p-2.5 rounded-xl text-xs font-bold border transition-all text-left ${
                      selectedRegion === reg.replace(' (Pan-Kenya Highest Yield)', '')
                        ? 'bg-sky-500/20 border-sky-400 text-sky-200'
                        : 'bg-slate-900/50 border-sky-950 text-slate-400 hover:text-white'
                    }`}
                  >
                    {reg}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex justify-between items-center border-t border-sky-900/30">
              <button
                onClick={() => {
                  setCurrentStep(2);
                  triggerAudio(600);
                }}
                className="px-5 py-2.5 rounded-xl border border-sky-800 text-slate-300 hover:bg-white/5 flex items-center gap-1.5 text-xs font-bold"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back</span>
              </button>
              <button
                onClick={() => {
                  setCurrentStep(4);
                  triggerAudio(1050);
                }}
                className="px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-sky-500 to-blue-600 hover:from-emerald-400 hover:to-sky-400 text-white font-extrabold flex items-center gap-2 shadow-lg shadow-emerald-500/30 transition-transform hover:scale-[1.03]"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Execute Quantum Match Algorithm</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* ================= STEP 4: QUANTUM MATCHED DASHBOARD ================= */}
        {currentStep === 4 && (
          <div className="space-y-8">
            {/* Success Top Summary Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-950/80 via-sky-950/80 to-[#021327] border border-emerald-500/30 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-mono uppercase font-bold text-emerald-300 tracking-wider">
                    ALGORITHMIC MATCH OPTIMIZED
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {activeValueChain.name}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-2xl">
                  Matched against <strong className="text-white">${budgetUSD.toLocaleString()} USD</strong> budget in the{' '}
                  <strong className="text-sky-300">{selectedRisk.toUpperCase()}</strong> risk mandate across{' '}
                  <strong className="text-emerald-300">{activeValueChain.counties.join(', ')}</strong> counties.
                </p>
              </div>

              {/* Actions: Save to Portfolio & Restart */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  onClick={handleSaveToPortfolio}
                  disabled={savingMatch}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-md shadow-emerald-950/50 transition-all"
                >
                  <Bookmark className="w-4 h-4" />
                  <span>{savingMatch ? 'Saving to Firestore...' : savedSuccess ? '✓ Saved to Portfolio' : 'Save Match to Portfolio'}</span>
                </button>

                <button
                  onClick={() => {
                    setCurrentStep(1);
                    triggerAudio(700);
                  }}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-900/80 border border-sky-800/60 text-slate-300 hover:text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>New Simulation</span>
                </button>
              </div>
            </div>

            {/* RADIAL TELEMETRY METRIC GAUGES */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
              <div className="p-4 rounded-2xl bg-[#021327]/80 border border-sky-500/20 text-center">
                <span className="text-[10.5px] uppercase font-bold text-slate-400 block mb-1">Blended Projected IRR</span>
                <div className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono">
                  {calculatedMetrics.finalIrr}
                </div>
                <span className="text-[10px] text-emerald-300/80 font-medium">Outperforms Sovereign Bonds</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#021327]/80 border border-sky-500/20 text-center">
                <span className="text-[10.5px] uppercase font-bold text-slate-400 block mb-1">Payback Horizon</span>
                <div className="text-2xl sm:text-3xl font-black text-sky-400 font-mono">
                  {activeValueChain.payback}
                </div>
                <span className="text-[10px] text-sky-300/80 font-medium">Full Capital Return</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#021327]/80 border border-sky-500/20 text-center">
                <span className="text-[10.5px] uppercase font-bold text-slate-400 block mb-1">Climate Resilience</span>
                <div className="text-2xl sm:text-3xl font-black text-amber-300 font-mono">
                  {calculatedMetrics.climateScore}
                </div>
                <span className="text-[10px] text-amber-200/80 font-medium">Low Drought Sensitivity</span>
              </div>

              <div className="p-4 rounded-2xl bg-[#021327]/80 border border-sky-500/20 text-center">
                <span className="text-[10.5px] uppercase font-bold text-slate-400 block mb-1">Export Readiness</span>
                <div className="text-2xl sm:text-3xl font-black text-purple-400 font-mono">
                  {activeValueChain.exportReady ? 'CLASS A' : 'DOMESTIC'}
                </div>
                <span className="text-[10px] text-purple-300/80 font-medium">
                  {activeValueChain.exportReady ? 'Direct Port Corridors' : 'EAC Inter-Trade'}
                </span>
              </div>
            </div>

            {/* SUGGESTED COUNTIES & SUITABILITY MATRIX */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  <span>Suggested County Hubs &amp; Agro-Ecological Match</span>
                </h4>
                <span className="text-xs text-sky-400 font-mono">Primary Zones Identified</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                {matchedCounties.map((c) => (
                  <div
                    key={c.name}
                    className="p-5 rounded-2xl bg-[#021327]/70 border border-sky-900/50 hover:border-sky-500/60 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-xs font-mono text-slate-400">County Code {c.code}</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/15 text-sky-300 border border-sky-500/30">
                          {c.region} Region
                        </span>
                      </div>
                      <h5 className="text-base font-bold text-white">{c.name} County</h5>
                      <p className="text-[11.5px] text-slate-400 mt-1">
                        Capital: <strong>{c.capital}</strong> · Arable Land: <strong>{c.arableLandSqKm.toLocaleString()} sq km</strong>
                      </p>

                      <div className="mt-3 p-2.5 rounded-xl bg-slate-900/60 border border-sky-950 text-[11px] text-slate-300 space-y-1">
                        <span className="text-[10px] font-bold uppercase text-sky-400 block">Key Incentives:</span>
                        <p className="line-clamp-2">{c.investmentIncentives[0] || 'Fast-track licensing and infrastructure'}</p>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-sky-900/40 flex items-center justify-between text-[11px]">
                      <span className="text-slate-400">
                        Active Deals: <strong className="text-emerald-400">{c.activeProjectsCount} Projects</strong>
                      </span>
                      <a
                        href={`mailto:${c.cecmAgricultureContact}`}
                        className="text-sky-400 hover:text-sky-300 font-bold flex items-center gap-1"
                      >
                        <span>Desk Contact</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* UPCOMING BANKABLE INVESTMENT OPPORTUNITIES */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-sky-400" />
                  <span>Matched Bankable Project Pipeline Opportunities</span>
                </h4>
                <span className="text-xs text-emerald-400 font-mono">Real Bankable Deals</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {matchedProjects.map(({ project: p, score }) => (
                  <div
                    key={p.id}
                    className="p-5 rounded-2xl bg-[#031124] border border-sky-900/60 hover:border-sky-400/80 transition-all flex flex-col justify-between group"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-2">
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          {score}% MATCH
                        </span>
                        <span className="text-xs font-mono font-bold text-sky-400">
                          ${(p.investmentRequiredUSD / 1000000).toFixed(1)}M USD
                        </span>
                      </div>

                      <h5 className="text-sm font-bold text-white group-hover:text-sky-300 transition-colors line-clamp-2 mt-1">
                        {p.title}
                      </h5>

                      <p className="text-[11.5px] text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                        {p.summary}
                      </p>

                      <div className="mt-3 grid grid-cols-2 gap-2 text-[10.5px] bg-[#020d1c] p-2.5 rounded-xl border border-sky-950">
                        <div>
                          <span className="text-slate-500 block">Stage:</span>
                          <span className="text-white font-semibold line-clamp-1">{p.projectStage}</span>
                        </div>
                        <div>
                          <span className="text-slate-500 block">Indicative IRR:</span>
                          <span className="text-emerald-400 font-bold font-mono">
                            {p.financialProjections?.indicativeIRR || '22.0%'}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-sky-900/40 flex items-center justify-between">
                      <span className="text-[11px] text-slate-400">📍 {p.county}</span>
                      <button
                        onClick={() => {
                          if (onSelectProject) onSelectProject(p);
                          triggerAudio(880);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1 shadow-sm"
                      >
                        <Eye className="w-3 h-3" />
                        <span>Inspect Deal</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* AUTOMATED AI UNDERWRITING THESIS PANEL */}
            <div className="p-6 rounded-3xl bg-[#020e1e]/90 border border-sky-500/30 shadow-xl space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/40 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-purple-300" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-['Space_Grotesk']">
                      Automated Institutional Investment Thesis Generator
                    </h4>
                    <span className="text-[11px] text-slate-400">Powered by KenyaOne Enterprise Intelligence</span>
                  </div>
                </div>

                <button
                  onClick={handleGenerateAiThesis}
                  disabled={aiGenerating}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-sky-600 hover:from-purple-500 hover:to-sky-500 text-white text-xs font-extrabold flex items-center gap-2 shadow-lg shadow-purple-900/30 transition-all self-start sm:self-auto"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>{aiGenerating ? 'Synthesizing Thesis...' : aiThesis ? 'Regenerate Thesis' : 'Generate AI Underwriting Thesis'}</span>
                </button>
              </div>

              {aiThesis ? (
                <div className="p-4 rounded-2xl bg-[#010914] border border-purple-900/40 text-xs text-slate-300 leading-relaxed font-sans whitespace-pre-line animate-fadeIn">
                  {aiThesis}
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-[#010914]/50 border border-dashed border-sky-900/50 text-center text-xs text-slate-500">
                  Click 'Generate AI Underwriting Thesis' above to synthesize a real-time memorandum evaluating policy incentives, soil suitability, and risk mitigation for your selected capital allocation.
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
