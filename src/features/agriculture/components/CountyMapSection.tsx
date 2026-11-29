import React, { useState } from 'react';
import {
  MapPin,
  Building,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  FileCheck,
  Send,
  Shield,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';
import { COUNTY_PROFILES } from '../data/mockData';
import { CountyProfile } from '../types';

interface CountyMapSectionProps {
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
}

export const CountyMapSection: React.FC<CountyMapSectionProps> = ({
  onOpenProposalModal
}) => {
  const [selectedCounty, setSelectedCounty] = useState<CountyProfile>(COUNTY_PROFILES[0]);
  const [activeZone, setActiveZone] = useState<string>('All');

  const zones = ['All', 'Central', 'Rift Valley', 'Eastern', 'Nyanza', 'Coast'];

  const filteredCounties = COUNTY_PROFILES.filter((c) => {
    return activeZone === 'All' || c.region === activeZone;
  });

  return (
    <section id="counties" className="py-20 bg-[#030816] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <MapPin className="w-4 h-4" />
              <span>Section E · County-Level Agricultural Investment</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Interactive 47 Counties Agricultural Investment Map
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Delve into Kenya’s diverse agro-ecological zones—from the fertile volcanic slopes of Mount Kenya and the Great Rift Valley breadbasket to Lake Victoria aquaculture and Coastal agro-processing corridors.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('County Government Project', { county: selectedCounty.name })}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5 text-amber-300" />
              <span>Submit County Agricultural Opportunity</span>
            </button>
          </div>
        </div>

        {/* Region Filter */}
        <div className="mt-6 flex flex-wrap gap-2 items-center">
          <span className="text-xs text-slate-400 mr-2">Filter Region:</span>
          {zones.map((zone) => (
            <button
              key={zone}
              onClick={() => setActiveZone(zone)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                activeZone === zone
                  ? 'bg-amber-400 text-slate-950 font-semibold shadow-md'
                  : 'bg-[#071833] text-sky-200 hover:text-white hover:bg-sky-900/50 border border-sky-800/40'
              }`}
            >
              {zone}
            </button>
          ))}
        </div>

        {/* Map Explorer & County Dossier Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive Map Visual & County Selector */}
          <div className="lg:col-span-5 bg-[#071833] border border-sky-700/40 rounded-2xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-sky-800/40 text-xs">
              <span className="font-bold text-white uppercase tracking-wider">De-centralized Economic Blocs</span>
              <span className="text-amber-300 font-medium">47 Counties Registry</span>
            </div>

            {/* Stylized SVG Map of Kenya with Clickable County Pins */}
            <div className="relative w-full h-64 bg-[#040d1f] rounded-xl border border-sky-800/40 overflow-hidden flex items-center justify-center p-4">
              <svg
                viewBox="0 0 500 500"
                className="w-full h-full text-sky-800/60"
                style={{ filter: 'drop-shadow(0 0 12px rgba(56, 189, 248, 0.2))' }}
              >
                {/* Kenya country outline polygon approximation */}
                <path
                  d="M160,80 L290,60 L360,110 L420,180 L440,260 L410,340 L340,430 L290,460 L240,400 L200,420 L160,370 L130,320 L110,260 L90,190 L120,130 Z"
                  fill="#081c3b"
                  stroke="#38bdf8"
                  strokeWidth="2"
                />

                {/* Major Agricultural Regions Highlighted */}
                {/* Central Highlands (Kirinyaga, Meru, Nyeri) */}
                <circle cx="230" cy="270" r="28" fill="#1e3a8a" fillOpacity="0.4" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="230" y="275" fontSize="11" fill="#bae6fd" textAnchor="middle" fontWeight="bold">Central</text>

                {/* Rift Valley (Nakuru, Uasin Gishu, Kericho) */}
                <circle cx="170" cy="240" r="34" fill="#1e3a8a" fillOpacity="0.4" stroke="#60a5fa" strokeWidth="1.5" strokeDasharray="3 3" />
                <text x="170" y="245" fontSize="11" fill="#bae6fd" textAnchor="middle" fontWeight="bold">Rift Valley</text>

                {/* Lake Victoria Basin (Kisumu) */}
                <circle cx="120" cy="290" r="22" fill="#0284c7" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="1.5" />
                <text x="120" y="295" fontSize="10" fill="#bae6fd" textAnchor="middle">Kisumu</text>

                {/* Coastal Belt (Kilifi, Mombasa, Galana) */}
                <circle cx="340" cy="380" r="30" fill="#d97706" fillOpacity="0.3" stroke="#fbbf24" strokeWidth="1.5" />
                <text x="340" y="385" fontSize="11" fill="#fde68a" textAnchor="middle">Coast</text>

                {/* Interactive Clickable Pins */}
                {filteredCounties.map((c, i) => {
                  const isSel = selectedCounty.name === c.name;
                  const coords: Record<string, [number, number]> = {
                    'Kirinyaga': [245, 275],
                    'Nakuru': [180, 270],
                    'Uasin Gishu': [160, 215],
                    'Meru': [265, 245],
                    'Kisumu': [125, 280],
                    'Kilifi': [345, 375]
                  };
                  const pos = coords[c.name] || [200 + i * 20, 200 + i * 20];

                  return (
                    <g key={c.name} className="cursor-pointer" onClick={() => setSelectedCounty(c)}>
                      <circle
                        cx={pos[0]}
                        cy={pos[1]}
                        r={isSel ? 9 : 6}
                        fill={isSel ? '#f59e0b' : '#38bdf8'}
                        stroke="#ffffff"
                        strokeWidth={isSel ? 2.5 : 1.5}
                        className="transition-all"
                      />
                      {isSel && (
                        <circle
                          cx={pos[0]}
                          cy={pos[1]}
                          r="14"
                          fill="none"
                          stroke="#f59e0b"
                          strokeWidth="1.5"
                          className="animate-ping"
                        />
                      )}
                    </g>
                  );
                })}
              </svg>

              <div className="absolute bottom-2 left-2 text-[10px] text-sky-400 bg-[#030d1d]/85 px-2 py-0.5 rounded border border-sky-800">
                Click map pins or select from list below
              </div>
            </div>

            {/* Counties Selector list */}
            <div className="space-y-1.5 max-h-56 overflow-y-auto pr-1">
              {filteredCounties.map((c) => (
                <button
                  key={c.name}
                  onClick={() => setSelectedCounty(c)}
                  className={`w-full text-left px-3.5 py-2 rounded-xl text-xs flex items-center justify-between transition-all ${
                    selectedCounty.name === c.name
                      ? 'bg-blue-700/80 text-white font-bold border border-sky-400 shadow-md'
                      : 'bg-[#091f3e]/40 text-sky-200 hover:bg-sky-900/40 border border-sky-900/50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-amber-400" />
                    <span>{c.name} County</span>
                    <span className="text-[10px] text-sky-300 font-normal">({c.region})</span>
                  </div>
                  <span className="text-[11px] text-amber-300 font-semibold">
                    {c.activeProjectsCount} Opportunities
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Detailed County Dossier Right */}
          <div className="lg:col-span-7 bg-[#0a1e3f] border border-sky-600/40 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-sky-800/50">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
                  County Dossier · Code #{selectedCounty.code.toString().padStart(3, '0')}
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk']">
                  {selectedCounty.name} County
                </h3>
                <p className="text-xs text-sky-300/80 mt-0.5">
                  Capital: <strong className="text-white">{selectedCounty.capital}</strong> · Governor: <strong className="text-white">{selectedCounty.governor}</strong>
                </p>
              </div>

              <div className="text-right">
                <div className="text-xs text-slate-400">Total Arable Land</div>
                <div className="text-xl font-bold text-sky-300 font-['Space_Grotesk']">
                  {selectedCounty.arableLandSqKm.toLocaleString()} Sq. Km
                </div>
              </div>
            </div>

            {/* Primary Value Chains */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                Predominant Agricultural Value Chains
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedCounty.primaryValueChains.map((chain, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-1 rounded-md bg-[#071833] border border-sky-800 text-xs text-sky-100 font-medium"
                  >
                    {chain}
                  </span>
                ))}
              </div>
            </div>

            {/* Priority Processing & Agro-Industrial Opportunities */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
                Target Agro-Processing &amp; Value Addition Opportunities
              </h4>
              <div className="space-y-2">
                {selectedCounty.processingOpportunities.map((opp, i) => (
                  <div
                    key={i}
                    className="p-3 rounded-lg bg-[#071833] border border-sky-900/60 flex items-start gap-2.5 text-xs text-slate-200"
                  >
                    <CheckCircle2 className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                    <span>{opp}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* County Investment Incentives */}
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                County Government Investment Incentives &amp; Concessions
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {selectedCounty.investmentIncentives.map((inc, i) => (
                  <div key={i} className="p-2.5 rounded bg-[#051124] border border-sky-800/40 text-sky-200">
                    ✓ {inc}
                  </div>
                ))}
              </div>
            </div>

            {/* Official County Executive Contact */}
            <div className="pt-4 border-t border-sky-800/40 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
              <div className="text-slate-300">
                <span className="text-slate-400">Official Agriculture Executive Contact: </span>
                <span className="text-amber-300 font-semibold">{selectedCounty.cecmAgricultureContact}</span>
              </div>

              <button
                onClick={() => onOpenProposalModal('County Investment Inquiries', { county: selectedCounty.name, contact: selectedCounty.cecmAgricultureContact })}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-500/40 transition-colors shadow-sm"
              >
                Initiate County Consultation
              </button>
            </div>
          </div>
        </div>

        {/* Discovery Caution Notice as instructed */}
        <div className="mt-8 p-3 rounded-xl bg-[#030914] border border-sky-900/60 text-xs text-slate-400 flex items-center gap-2.5">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Discovery Disclaimer:</strong> County dossiers reflect regional ecological suitability and policy priorities, not commercial underwriting guarantees. Prospective investors must conduct independent due diligence regarding soil chemistry, water abstraction rights, and land title confirmation.
          </span>
        </div>
      </div>
    </section>
  );
};
