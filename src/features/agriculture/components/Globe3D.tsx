import React, { useState } from 'react';
import { Globe2, Navigation, Sparkles, ExternalLink, ArrowRight, X, ChevronRight, Layers, ShieldCheck, TrendingUp, Anchor, Plane } from 'lucide-react';

export interface GlobePartner {
  id: string;
  name: string;
  city: string;
  flag: string;
  lat: number;
  lng: number;
  activeProjectsCount: number;
  partnershipType: string;
  keyProjects: string;
  annualTradeValue: string;
  corridor: string;
}

export const GLOBE_PARTNERS: GlobePartner[] = [
  {
    id: 'kenya',
    name: 'Kenya',
    city: 'Nairobi (National Gateway HQ)',
    flag: '🇰🇪',
    lat: -1.2921,
    lng: 36.8219,
    activeProjectsCount: 68,
    partnershipType: 'National Agricultural Export & Investment Hub',
    keyProjects: 'Tea, Coffee, Geothermal Floriculture, CAIPs, Galana-Kulalu Irrigation',
    annualTradeValue: '$1.84B Pipeline',
    corridor: 'Origin Hub (JKIA Air Cargo & Mombasa Port Maritime Hub)'
  },
  {
    id: 'netherlands',
    name: 'The Netherlands',
    city: 'Rotterdam & Amsterdam',
    flag: '🇳🇱',
    lat: 52.3676,
    lng: 4.9041,
    activeProjectsCount: 7,
    partnershipType: 'Floriculture & Sea Reefer Green Cold-Chain Corridor',
    keyProjects: 'Mombasa-Rotterdam Maritime Reefer Trial, Dairy Genetics Transfer',
    annualTradeValue: '$420M Agri-Trade',
    corridor: 'Direct Sea Reefer & Schiphol Airfreight Hub'
  },
  {
    id: 'uae',
    name: 'United Arab Emirates',
    city: 'Dubai & Abu Dhabi',
    flag: '🇦🇪',
    lat: 25.2048,
    lng: 55.2708,
    activeProjectsCount: 4,
    partnershipType: 'GCC Strategic Food Security & Horticultural Gateway',
    keyProjects: 'Avocado, Macadamia, Fresh Chilled Meat Corridors, DMCC Coffee Floor',
    annualTradeValue: '$310M Export Corridor',
    corridor: 'Jebel Ali Port & Emirates SkyCargo JKIA'
  },
  {
    id: 'uk',
    name: 'United Kingdom',
    city: 'London & Tilbury',
    flag: '🇬🇧',
    lat: 51.5074,
    lng: -0.1278,
    activeProjectsCount: 6,
    partnershipType: 'UK-Kenya Economic Partnership Agreement (EPA)',
    keyProjects: 'Duty-Free Premium Tea & Cut Flower Air Corridors, Ag-Tech Financing',
    annualTradeValue: '$380M Export Value',
    corridor: 'Heathrow Direct & Southampton Maritime'
  },
  {
    id: 'usa',
    name: 'United States',
    city: 'Washington & New York',
    flag: '🇺🇸',
    lat: 38.9072,
    lng: -77.0369,
    activeProjectsCount: 5,
    partnershipType: 'AGOA & Strategic Trade and Investment Partnership (STIP)',
    keyProjects: 'Specialty Arabica Coffee, Macadamia Nuts, USDA Organic Certified Mangoes',
    annualTradeValue: '$285M Export Value',
    corridor: 'New York JFK Direct KQ Cargo Corridor'
  },
  {
    id: 'china',
    name: 'China',
    city: 'Beijing & Shanghai',
    flag: '🇨🇳',
    lat: 39.9042,
    lng: 116.4074,
    activeProjectsCount: 5,
    partnershipType: 'SPS Bilateral Protocols & Belt & Road Agri-Logistics',
    keyProjects: 'Frozen & Fresh Hass Avocado Export Protocol, Aquatic Produce & Anchovy Oils',
    annualTradeValue: '$190M Growing Corridor',
    corridor: 'Guangzhou Air Cargo & Ningbo Maritime Port'
  },
  {
    id: 'rwanda',
    name: 'Rwanda & EAC',
    city: 'Kigali (EAC Regional Corridor)',
    flag: '🇷🇼',
    lat: -1.9403,
    lng: 29.8739,
    activeProjectsCount: 4,
    partnershipType: 'AfCFTA & East African Northern Corridor Integration',
    keyProjects: 'Cross-Border Seed Grain Exchange, Dairy Feed Blends, Digital Trade Barcodes',
    annualTradeValue: '$140M Regional Flow',
    corridor: 'Northern Corridor SGR & Road Freight'
  },
  {
    id: 'japan',
    name: 'Japan',
    city: 'Tokyo & Yokohama',
    flag: '🇯🇵',
    lat: 35.6762,
    lng: 139.6503,
    activeProjectsCount: 3,
    partnershipType: 'TICAD Quality Infrastructure & Green Energy Agri-Cooling',
    keyProjects: 'Geothermal Steam-Powered Vegetable Dehydration, Solai Dam Water Catchment',
    annualTradeValue: '$120M High-Tech Trade',
    corridor: 'Tokyo Narita Airfreight & Yokohama Port'
  }
];

interface Globe3DProps {
  onSelectPartner?: (partner: GlobePartner) => void;
  onViewDetails?: (partner: GlobePartner) => void;
}

// Convert geographic lat/lng to SVG 2D equirectangular coordinate space (viewBox 0 0 1000 500)
function geoToSvg(lat: number, lng: number): { x: number; y: number } {
  // x: -180 to 180 mapped to 0 to 1000
  const x = ((lng + 180) / 360) * 1000;
  // y: 90 to -90 mapped to 0 to 500
  const y = ((90 - lat) / 180) * 500;
  return { x, y };
}

export const Globe3D: React.FC<Globe3DProps> = ({ onSelectPartner, onViewDetails }) => {
  const [selectedPartner, setSelectedPartner] = useState<GlobePartner>(GLOBE_PARTNERS[0]);
  const [hoveredPartner, setHoveredPartner] = useState<GlobePartner | null>(null);

  const kenyaCoords = geoToSvg(-1.2921, 36.8219);

  const handleSelect = (partner: GlobePartner) => {
    setSelectedPartner(partner);
    if (onSelectPartner) onSelectPartner(partner);
  };

  return (
    <div className="relative w-full h-full min-h-[500px] flex flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-[#03150d] via-[#052216] to-[#041b11] border border-emerald-500/20 text-white shadow-2xl">
      {/* Background Decorative Grid */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-15"
        style={{
          backgroundImage: 'radial-gradient(rgba(16, 185, 129, 0.4) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Top HUD Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 p-4 border-b border-emerald-500/20 bg-[#03150d]/80 backdrop-blur-md">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
            <Globe2 className="w-4 h-4 animate-spin-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold tracking-widest text-emerald-400 uppercase">Interactive Trade Atlas</span>
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                Live Corridors Active
              </span>
            </div>
            <p className="text-xs text-slate-300">Kenya Global Bilateral Agricultural Corridors & AfCFTA Export Routes</p>
          </div>
        </div>

        {/* Trade quick metric pills */}
        <div className="flex items-center gap-2 text-xs">
          <div className="px-3 py-1.5 rounded-lg bg-emerald-950/60 border border-emerald-500/30 flex items-center gap-1.5 text-emerald-300">
            <Plane className="w-3.5 h-3.5 text-emerald-400" />
            <span className="font-semibold">JKIA Air Cargo</span>
          </div>
          <div className="px-3 py-1.5 rounded-lg bg-teal-950/60 border border-teal-500/30 flex items-center gap-1.5 text-teal-300">
            <Anchor className="w-3.5 h-3.5 text-teal-400" />
            <span className="font-semibold">Mombasa Green Reefer</span>
          </div>
        </div>
      </div>

      {/* Interactive 2D World Projection Map Canvas */}
      <div className="relative flex-1 w-full min-h-[340px] flex items-center justify-center p-2">
        <svg 
          viewBox="0 0 1000 500" 
          className="w-full h-full max-h-[460px] filter drop-shadow-[0_0_20px_rgba(16,185,129,0.15)]"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            {/* Radial glow around Kenya */}
            <radialGradient id="kenyaHubGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#10B981" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#059669" stopOpacity="0" />
            </radialGradient>

            {/* Linear gradient for trade arcs */}
            <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#34D399" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#6EE7B7" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#F59E0B" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Stylized Continents Outlines (Simplified high-speed 2D vector shapes) */}
          <g fill="#072b1d" stroke="#10b981" strokeWidth="0.8" strokeOpacity="0.35">
            {/* Africa */}
            <path d="M 480 180 Q 550 180 560 220 Q 590 270 560 350 Q 530 430 500 450 Q 470 420 460 340 Q 420 280 430 230 Q 450 180 480 180 Z" />
            {/* Europe */}
            <path d="M 480 100 Q 540 80 570 120 Q 550 170 490 175 Q 460 150 480 100 Z" />
            {/* Asia */}
            <path d="M 580 90 Q 750 80 840 140 Q 820 240 760 260 Q 690 230 630 260 Q 570 210 580 90 Z" />
            {/* North America */}
            <path d="M 160 90 Q 280 80 300 160 Q 260 230 220 240 Q 180 200 150 140 Z" />
            {/* South America */}
            <path d="M 270 260 Q 340 280 340 370 Q 300 450 270 440 Q 250 360 270 260 Z" />
            {/* Australia */}
            <path d="M 770 320 Q 860 310 880 370 Q 840 430 780 410 Q 750 360 770 320 Z" />
          </g>

          {/* Latitude & Longitude Guidelines */}
          <g stroke="#10b981" strokeWidth="0.4" strokeOpacity="0.2" strokeDasharray="3 3">
            <line x1="0" y1="250" x2="1000" y2="250" /> {/* Equator */}
            <line x1="0" y1="125" x2="1000" y2="125" /> {/* Tropic of Cancer */}
            <line x1="0" y1="375" x2="1000" y2="375" /> {/* Tropic of Capricorn */}
            <line x1="500" y1="0" x2="500" y2="500" /> {/* Prime Meridian */}
          </g>

          {/* Trade Route Arcs between Kenya and Partners */}
          {GLOBE_PARTNERS.filter(p => p.id !== 'kenya').map((p) => {
            const dest = geoToSvg(p.lat, p.lng);
            const isSelected = selectedPartner.id === p.id;
            const isHovered = hoveredPartner?.id === p.id;
            // Bezier control point arched upward
            const midX = (kenyaCoords.x + dest.x) / 2;
            const midY = Math.min(kenyaCoords.y, dest.y) - 60;

            return (
              <g key={`arc-${p.id}`} className="transition-all duration-300">
                <path
                  d={`M ${kenyaCoords.x} ${kenyaCoords.y} Q ${midX} ${midY} ${dest.x} ${dest.y}`}
                  fill="none"
                  stroke={isSelected || isHovered ? '#34D399' : '#10B981'}
                  strokeWidth={isSelected || isHovered ? '2.5' : '1.2'}
                  strokeOpacity={isSelected ? '0.95' : isHovered ? '0.85' : '0.4'}
                  strokeDasharray={isSelected ? 'none' : '4 3'}
                />
                {/* Animated pulse packet traveling along path */}
                {(isSelected || isHovered) && (
                  <circle r="4" fill="#FBBF24">
                    <animateMotion
                      path={`M ${kenyaCoords.x} ${kenyaCoords.y} Q ${midX} ${midY} ${dest.x} ${dest.y}`}
                      dur="2.5s"
                      repeatCount="indefinite"
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Partner Location Pins */}
          {GLOBE_PARTNERS.map((p) => {
            const coords = geoToSvg(p.lat, p.lng);
            const isKenya = p.id === 'kenya';
            const isSelected = selectedPartner.id === p.id;
            const isHovered = hoveredPartner?.id === p.id;

            return (
              <g
                key={`pin-${p.id}`}
                transform={`translate(${coords.x}, ${coords.y})`}
                className="cursor-pointer group"
                onClick={() => handleSelect(p)}
                onMouseEnter={() => setHoveredPartner(p)}
                onMouseLeave={() => setHoveredPartner(null)}
              >
                {/* Aura ring */}
                <circle
                  r={isKenya ? 16 : isSelected ? 12 : 7}
                  fill={isKenya ? '#10B981' : isSelected ? '#F59E0B' : '#34D399'}
                  fillOpacity={isKenya ? 0.3 : isSelected ? 0.4 : 0.2}
                  className="transition-all duration-300"
                />

                {/* Core Pin Dot */}
                <circle
                  r={isKenya ? 7 : isSelected ? 5.5 : 3.5}
                  fill={isKenya ? '#34D399' : isSelected ? '#FBBF24' : '#A7F3D0'}
                  stroke="#03150D"
                  strokeWidth="1.5"
                />

                {/* Label on Hover / Selected */}
                {(isSelected || isHovered || isKenya) && (
                  <g transform="translate(0, -14)">
                    <rect
                      x="-45"
                      y="-16"
                      width="90"
                      height="18"
                      rx="4"
                      fill="#03150D"
                      fillOpacity="0.92"
                      stroke={isSelected ? '#F59E0B' : '#10B981'}
                      strokeWidth="1"
                    />
                    <text
                      x="0"
                      y="-4"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="9"
                      fontWeight="bold"
                      fontFamily="sans-serif"
                    >
                      {p.flag} {p.name}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>

        {/* Selected Partner Floater Details Overlay */}
        <div className="absolute bottom-3 left-3 right-3 sm:right-auto sm:max-w-md bg-[#041c12]/90 border border-emerald-500/30 rounded-xl p-3.5 backdrop-blur-md shadow-2xl">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{selectedPartner.flag}</span>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  {selectedPartner.name}
                  <span className="text-[11px] font-normal text-emerald-300">({selectedPartner.city})</span>
                </h4>
                <p className="text-[11px] text-emerald-400 font-medium">{selectedPartner.partnershipType}</p>
              </div>
            </div>
            {onViewDetails && (
              <button
                onClick={() => onViewDetails(selectedPartner)}
                className="text-xs bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold px-2.5 py-1 rounded-lg flex items-center gap-1 transition-all"
              >
                Inspect
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2 text-[11px] border-t border-emerald-500/20 pt-2 text-slate-300">
            <div>
              <span className="text-slate-400 block text-[10px]">Annual Trade / Pipeline:</span>
              <strong className="text-emerald-300">{selectedPartner.annualTradeValue}</strong>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Active Bilateral Projects:</span>
              <strong className="text-white">{selectedPartner.activeProjectsCount} Programs</strong>
            </div>
            <div className="col-span-2">
              <span className="text-slate-400 block text-[10px]">Priority Corridor:</span>
              <span className="text-slate-200">{selectedPartner.corridor}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Country Selection Quick Carousel */}
      <div className="relative z-10 p-3 border-t border-emerald-500/20 bg-[#03150d]/80 backdrop-blur-md">
        <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-2 flex items-center justify-between">
          <span>Active Partner Corridors (Select to Trace)</span>
          <span className="text-emerald-400 font-normal lowercase">{GLOBE_PARTNERS.length} corridors mapped</span>
        </div>
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-emerald-800">
          {GLOBE_PARTNERS.map((partner) => {
            const isSelected = selectedPartner.id === partner.id;
            return (
              <button
                key={partner.id}
                onClick={() => handleSelect(partner)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all border ${
                  isSelected
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-md font-semibold'
                    : 'bg-[#06291a] text-slate-200 border-emerald-500/20 hover:border-emerald-500/50 hover:bg-[#093a25]'
                }`}
              >
                <span>{partner.flag}</span>
                <span>{partner.name}</span>
                <span className={`text-[10px] px-1 rounded ${isSelected ? 'bg-emerald-700/30 text-slate-900' : 'bg-emerald-950/80 text-emerald-400'}`}>
                  {partner.activeProjectsCount}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
