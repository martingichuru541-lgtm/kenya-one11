import React, { useState, useEffect } from 'react';
import {
  Globe2,
  Compass,
  Layers,
  TrendingUp,
  Building2,
  MapPin,
  Ship,
  FlaskConical,
  Sparkles,
  FileCheck2,
  PieChart,
  Shield,
  ChevronDown,
  X,
  ArrowRight,
  Maximize2,
  Volume2,
  VolumeX,
  Activity
} from 'lucide-react';
import { Currency } from '../utils/formatters';

interface Cinematic3DNavigationProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  userRole: 'public' | 'diplomat' | 'dfi' | 'county_officer' | 'admin';
  setUserRole: (role: 'public' | 'diplomat' | 'dfi' | 'county_officer' | 'admin') => void;
  onOpenProposalModal: (defaultType?: string) => void;
  onOpenMatchingModal: () => void;
}

// Procedural futuristic Web Audio API synth sound effects (0 external audio files)
function playHoloSound(frequency = 520, type: OscillatorType = 'sine', duration = 0.08) {
  try {
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(frequency, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 1.5, ctx.currentTime + duration);

    gain.gain.setValueAtTime(0.04, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    // Audio context may be restricted before user gesture
  }
}

export const Cinematic3DNavigation: React.FC<Cinematic3DNavigationProps> = ({
  activeSection,
  setActiveSection,
  currency,
  setCurrency,
  userRole,
  setUserRole,
  onOpenProposalModal,
  onOpenMatchingModal
}) => {
  const [isConsoleOpen, setIsConsoleOpen] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [theme, setTheme] = useState<'sapphire' | 'obsidian' | 'emerald'>('sapphire');
  const [mouseParallax, setMouseParallax] = useState({ x: 0, y: 0 });
  const [hoveredPortalIndex, setHoveredPortalIndex] = useState<number | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const portals = [
    {
      id: 'overview',
      title: 'Global Gateway Hero',
      kicker: 'National Anchor',
      icon: Globe2,
      tag: 'Overview & 3D Globe',
      desc: 'National Agricultural Vision & Bilateral Corridors'
    },
    {
      id: 'g2g',
      title: 'G2G Diplomatic Desk',
      kicker: 'Sovereign Treaties',
      icon: Building2,
      tag: 'Bilateral Portals',
      desc: 'Foreign Government Ministries & Pacts'
    },
    {
      id: 'marketplace',
      title: '14-Sector Marketplace',
      kicker: 'Bankable Assets',
      icon: Layers,
      tag: 'Commercial Pipeline',
      desc: 'Dairy, Coffee, Tea, Floriculture & Irrigation'
    },
    {
      id: 'investors',
      title: 'DFI & Investor Matching',
      kicker: 'Capital Allocation',
      icon: TrendingUp,
      tag: 'Institutional Engine',
      desc: 'Sovereign Wealth & Private Equity Matching'
    },
    {
      id: 'ppp',
      title: 'Strategic PPP Centre',
      kicker: 'PPP Act 2021',
      icon: Shield,
      tag: 'Concessions Pipeline',
      desc: 'CAIP Industrial Parks & Irrigation Schemes'
    },
    {
      id: 'counties',
      title: '47 Counties 3D Map',
      kicker: 'Regional Dossiers',
      icon: MapPin,
      tag: 'Sub-National Blocs',
      desc: 'Agro-Ecological Zones & Local Incentives'
    },
    {
      id: 'trade',
      title: 'Global Trade & RFQs',
      kicker: 'Export Corridors',
      icon: Ship,
      tag: 'Off-Taker Board',
      desc: 'Supermarkets, Roasters & KEPHIS Standards'
    },
    {
      id: 'innovation',
      title: 'Agritech Exchange',
      kicker: 'Research Transfer',
      icon: FlaskConical,
      tag: 'KALRO & CGIAR',
      desc: 'Biotech, AI Farming & Youth Challenge'
    },
    {
      id: 'diaspora',
      title: 'Diaspora Asset Desk',
      kicker: 'Remittance Capital',
      icon: Compass,
      tag: 'Direct Investments',
      desc: 'Verified Farmland & Agri-Infrastructure Bonds'
    },
    {
      id: 'tracker',
      title: '9-Stage Protocol Tracker',
      kicker: 'Process Transparency',
      icon: FileCheck2,
      tag: 'Proposal Audit',
      desc: 'National Security & Treasury Clearance'
    },
    {
      id: 'pipeline',
      title: 'Live Pipeline Intelligence',
      kicker: 'National Dashboard',
      icon: PieChart,
      tag: 'KPI Metrics',
      desc: 'US$ 4.2B Committed Across 47 Counties'
    }
  ];

  const handleNavigate = (id: string) => {
    setActiveSection(id);
    setIsConsoleOpen(false);
    if (soundEnabled) playHoloSound(680, 'sine', 0.12);

    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 20;
    const y = (clientY / innerHeight - 0.5) * 20;
    setMouseParallax({ x, y });
  };

  const roleLabels: Record<string, string> = {
    public: 'Public / Commercial Investor',
    diplomat: 'Foreign Diplomatic Mission',
    dfi: 'DFI / Sovereign Wealth Fund',
    county_officer: 'County Agricultural Executive',
    admin: 'National Treasury / Gateway Desk'
  };

  return (
    <>
      {/* 1. Floating 3D Holographic HUD Navigation Dock at Bottom Center */}
      <nav
        aria-label="Cinematic 3D Navigation Console"
        className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-40 w-[95%] max-w-5xl pointer-events-auto transition-all duration-300"
      >
        <div
          className="hud-glass rounded-2xl p-2.5 sm:p-3 shadow-2xl flex items-center justify-between gap-2.5 sm:gap-4 border border-sky-500/40 relative overflow-hidden group bg-[#06142a]/90 backdrop-blur-xl"
          style={{
            transform: `perspective(1000px) rotateX(${mouseParallax.y * 0.15}deg)`
          }}
        >
          {/* Animated Glowing Laser Conduits */}
          <div className="absolute inset-0 scanline opacity-25 pointer-events-none" />
          <div className="absolute -top-1 left-1/4 right-1/4 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent animate-pulse" />

          {/* Left: Brand Identity & Active Section Status */}
          <div
            className="flex items-center gap-3 cursor-pointer shrink-0"
            onClick={() => handleNavigate('overview')}
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-600 via-[#0a2347] to-[#030914] border border-amber-400/50 flex items-center justify-center shadow-lg shadow-sky-950/60 relative overflow-hidden group-hover:scale-105 transition-transform">
              <Globe2 className="w-5 h-5 text-amber-300" />
              <div className="absolute inset-0 bg-sky-400/10 animate-ping rounded-xl opacity-40" />
            </div>

            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-tight text-white font-['Space_Grotesk']">
                <span>KENYA GATEWAY</span>
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse" />
              </div>
              <div className="text-[10px] text-amber-300/90 font-mono capitalize">
                Section: <span className="text-white font-bold">{activeSection}</span>
              </div>
            </div>
          </div>

          {/* Center: Warp Gateway 3D Spatial Navigator Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                if (soundEnabled) playHoloSound(440, 'triangle', 0.12);
                setIsConsoleOpen(!isConsoleOpen);
              }}
              className="relative px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-xl bg-gradient-to-r from-sky-600 via-blue-700 to-indigo-800 hover:from-sky-500 hover:to-blue-600 border border-sky-400/60 shadow-xl shadow-sky-950/80 text-white font-bold text-xs flex items-center gap-2 transition-all transform hover:scale-[1.03] active:scale-95 group/btn"
            >
              <Sparkles className="w-4 h-4 text-amber-300 group-hover/btn:rotate-45 transition-transform duration-300" />
              <span className="tracking-wide">
                {isConsoleOpen ? 'Close Navigation Hub' : 'Gateway Command Hub'}
              </span>
              <span className="hidden md:inline text-[10px] font-mono bg-black/40 px-1.5 py-0.5 rounded text-amber-300 border border-amber-400/30">
                11 Portals
              </span>
            </button>

            {/* Quick-Scroll Shortcuts */}
            <div className="hidden lg:flex items-center gap-1 bg-black/40 p-1 rounded-xl border border-sky-900/60">
              {portals.slice(1, 6).map((p) => {
                const Icon = p.icon;
                const isActive = activeSection === p.id;
                return (
                  <button
                    key={p.id}
                    onClick={() => handleNavigate(p.id)}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-sky-600 text-white shadow-md font-bold'
                        : 'text-sky-200/80 hover:text-white hover:bg-sky-900/40'
                    }`}
                    title={p.title}
                  >
                    <Icon className="w-3 h-3 text-amber-300" />
                    <span>{p.title.split(' ')[0]}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Controls: Theme Selector, Currency, Actions */}
          <div className="flex items-center gap-2">
            {/* Theme Color Selector Pill */}
            <div className="flex items-center gap-1 bg-black/60 border border-sky-800/60 rounded-lg p-1 text-[11px]" title="Change Website Color Theme">
              <button
                onClick={() => {
                  if (soundEnabled) playHoloSound(640, 'sine', 0.06);
                  setTheme('sapphire');
                }}
                className={`px-1.5 py-0.5 rounded flex items-center gap-1 font-bold transition-all ${
                  theme === 'sapphire' ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="Royal Midnight Sapphire & Gold"
              >
                <span className="w-2 h-2 rounded-full bg-sky-400"></span>
                <span className="hidden xl:inline text-[10px]">Sapphire</span>
              </button>

              <button
                onClick={() => {
                  if (soundEnabled) playHoloSound(550, 'sine', 0.06);
                  setTheme('obsidian');
                }}
                className={`px-1.5 py-0.5 rounded flex items-center gap-1 font-bold transition-all ${
                  theme === 'obsidian' ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="Obsidian Carbon & Gold"
              >
                <span className="w-2 h-2 rounded-full bg-amber-400"></span>
                <span className="hidden xl:inline text-[10px]">Obsidian</span>
              </button>

              <button
                onClick={() => {
                  if (soundEnabled) playHoloSound(720, 'sine', 0.06);
                  setTheme('emerald');
                }}
                className={`px-1.5 py-0.5 rounded flex items-center gap-1 font-bold transition-all ${
                  theme === 'emerald' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="Imperial Heritage Emerald"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span className="hidden xl:inline text-[10px]">Emerald</span>
              </button>
            </div>

            {/* Currency Pill */}
            <div className="flex items-center gap-0.5 bg-black/50 border border-sky-800/60 rounded-lg p-0.5 text-[11px]">
              {(['USD', 'EUR', 'KES'] as Currency[]).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    if (soundEnabled) playHoloSound(720, 'sine', 0.05);
                    setCurrency(c);
                  }}
                  className={`px-1.5 py-0.5 rounded font-bold transition-all ${
                    currency === c ? 'bg-amber-400 text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Quick Matching Action */}
            <button
              onClick={() => {
                if (soundEnabled) playHoloSound(600, 'sine', 0.08);
                onOpenMatchingModal();
              }}
              className="hidden sm:flex items-center gap-1 px-3 py-2 rounded-xl bg-[#061e3d] hover:bg-[#0a2e5c] border border-sky-500/40 text-sky-100 font-bold text-xs transition-colors"
            >
              <Compass className="w-3.5 h-3.5 text-amber-400" />
              <span>Match</span>
            </button>

            {/* Quick Submit Action */}
            <button
              onClick={() => {
                if (soundEnabled) playHoloSound(750, 'sine', 0.08);
                onOpenProposalModal();
              }}
              className="px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs shadow-md transition-all flex items-center gap-1"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-slate-950" />
              <span className="hidden sm:inline">Submit</span>
            </button>
          </div>
        </div>
      </nav>

      {/* 2. Fullscreen 3D Spatial Gateway Console Modal Overlay */}
      {isConsoleOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 animate-in fade-in duration-200">
          {/* Top Console Bar */}
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between pb-4 border-b border-sky-800/60">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#071833] border border-amber-400/50 flex items-center justify-center text-amber-300">
                <Globe2 className="w-6 h-6 animate-spin" style={{ animationDuration: '18s' }} />
              </div>
              <div>
                <h3 className="text-xl font-extrabold text-white font-['Space_Grotesk'] tracking-tight flex items-center gap-2">
                  <span>GATEWAY NAVIGATION CONSOLE</span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-400 text-slate-950">
                    WARP COMMAND
                  </span>
                </h3>
                <p className="text-xs text-sky-300/80">
                  Select any coordinate node to initiate instant navigation
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Sound Toggle */}
              <button
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="p-2 rounded-lg bg-[#071833] border border-sky-800 text-slate-300 hover:text-white"
                title={soundEnabled ? 'Mute Holo Sounds' : 'Enable Holo Sounds'}
              >
                {soundEnabled ? <Volume2 className="w-4 h-4 text-sky-400" /> : <VolumeX className="w-4 h-4 text-slate-500" />}
              </button>

              {/* Close Button */}
              <button
                onClick={() => setIsConsoleOpen(false)}
                className="p-2 rounded-xl bg-[#092247] hover:bg-[#0c2f63] border border-sky-500/40 text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Portal Grid */}
          <div className="max-w-7xl mx-auto w-full py-8 my-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {portals.map((portal, idx) => {
                const Icon = portal.icon;
                const isActive = activeSection === portal.id;
                const isHovered = hoveredPortalIndex === idx;

                return (
                  <div
                    key={portal.id}
                    onMouseEnter={() => {
                      setHoveredPortalIndex(idx);
                      if (soundEnabled) playHoloSound(500 + idx * 30, 'triangle', 0.05);
                    }}
                    onMouseLeave={() => setHoveredPortalIndex(null)}
                    onClick={() => handleNavigate(portal.id)}
                    className={`relative p-5 rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden group ${
                      isActive
                        ? 'bg-gradient-to-br from-[#0c2b57] to-[#040e1f] border-amber-400 shadow-2xl shadow-sky-950 scale-[1.02]'
                        : 'bg-[#051329]/80 border-sky-800/60 hover:border-sky-400 hover:bg-[#071a38]'
                    }`}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: isHovered ? 'translateZ(20px) scale(1.02)' : 'translateZ(0px)'
                    }}
                  >
                    {/* Hover Glow Light */}
                    <div className="absolute -top-12 -right-12 w-28 h-28 bg-sky-500/10 rounded-full blur-2xl group-hover:bg-amber-400/20 transition-all pointer-events-none" />

                    <div className="flex items-start justify-between mb-3">
                      <div
                        className={`w-11 h-11 rounded-xl flex items-center justify-center border transition-all ${
                          isActive
                            ? 'bg-amber-400 text-slate-950 border-amber-300 font-bold'
                            : 'bg-[#040c1a] border-sky-700/60 text-sky-300 group-hover:border-amber-400 group-hover:text-amber-300'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>

                      <div className="flex flex-col items-end">
                        <span className="text-[10px] font-mono tracking-wider uppercase text-amber-300 font-semibold">
                          {portal.kicker}
                        </span>
                        <span className="text-[9px] font-mono text-slate-400">NODE 0{idx + 1}</span>
                      </div>
                    </div>

                    <h4 className="text-base font-bold text-white mb-1 group-hover:text-amber-300 transition-colors font-['Space_Grotesk']">
                      {portal.title}
                    </h4>

                    <p className="text-xs text-slate-300/80 mb-3 line-clamp-2 leading-relaxed">
                      {portal.desc}
                    </p>

                    <div className="flex items-center justify-between pt-2 border-t border-sky-900/60 text-[11px]">
                      <span className="text-sky-300 font-mono text-[10px]">{portal.tag}</span>
                      <div className="flex items-center gap-1 text-amber-300 font-bold group-hover:translate-x-1 transition-transform">
                        <span>Warp</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Console Controls: Role Selection & Global Actions */}
          <div className="max-w-7xl mx-auto w-full pt-4 border-t border-sky-800/60 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-300">
            {/* Perspective Role Switcher */}
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-amber-400" />
              <span className="text-slate-400">Institutional Perspective:</span>
              <select
                value={userRole}
                onChange={(e) => setUserRole(e.target.value as any)}
                className="bg-[#051329] border border-sky-700 text-sky-200 px-3 py-1.5 rounded-lg text-xs font-semibold focus:outline-none focus:border-amber-400 cursor-pointer"
              >
                {Object.entries(roleLabels).map(([k, label]) => (
                  <option key={k} value={k} className="bg-[#030a17] text-white">
                    {label}
                  </option>
                ))}
              </select>
            </div>

            {/* Quick Triggers */}
            <div className="flex items-center gap-3">
              <button
                onClick={() => {
                  setIsConsoleOpen(false);
                  onOpenMatchingModal();
                }}
                className="px-4 py-2 rounded-xl bg-[#092247] hover:bg-[#0c2f63] text-white font-bold flex items-center gap-2 border border-sky-500/40"
              >
                <Compass className="w-3.5 h-3.5 text-amber-400" />
                <span>Launch Investor Matching Engine</span>
              </button>

              <button
                onClick={() => {
                  setIsConsoleOpen(false);
                  onOpenProposalModal();
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 text-slate-950 font-bold flex items-center gap-2 shadow-lg"
              >
                <FileCheck2 className="w-3.5 h-3.5 text-slate-950" />
                <span>Submit New Agricultural Proposal</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
