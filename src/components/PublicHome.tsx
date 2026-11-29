import React, { useState } from 'react';
import { NavigationTab } from '../types';
import { 
  Sparkles, 
  ArrowRight, 
  Building2, 
  Palmtree, 
  Sprout, 
  ShoppingBag, 
  Briefcase, 
  Users, 
  ShieldCheck, 
  Compass,
  Search,
  Sun,
  Moon,
  ChevronRight,
  User,
  Menu,
  X,
  Play,
  Landmark,
  ShieldAlert,
  HeartPulse,
  Globe2,
  ExternalLink
} from 'lucide-react';

interface PublicHomeProps {
  onSelectTab: (tab: NavigationTab) => void;
  onOpenAI: () => void;
  onOpenAudit: () => void;
  onOpenProposal: () => void;
}

export const PublicHome: React.FC<PublicHomeProps> = ({
  onSelectTab,
  onOpenAI,
  onOpenAudit,
  onOpenProposal
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLightMode, setIsLightMode] = useState(false);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      alert(`Searching KenyaOne for: "${searchQuery.trim()}"`);
    } else {
      alert('Please enter a search term for destinations, services, or businesses.');
    }
  };

  return (
    <div className={`min-h-screen ${isLightMode ? 'bg-[#f0f4f8] text-[#0f172a]' : 'bg-[#07111f] text-white'} font-sans antialiased selection:bg-yellow-400 selection:text-black transition-colors duration-300`}>
      
      {/* ===================== HERO ===================== */}
      <section className="hero-bg relative pt-24 pb-20 overflow-hidden" style={{
        background: `linear-gradient(135deg, rgba(7,17,31,0.92) 0%, rgba(15,40,70,0.75) 50%, rgba(7,17,31,0.88) 100%), linear-gradient(to top, rgba(7,17,31,0.95) 0%, transparent 60%), url('/assets/aistudio/image_63cf9942_557b5d1b.jpg') center/cover no-repeat`
      }}>
        <div className="max-w-[1400px] mx-auto px-5 relative z-10">
          
          <div className="grid lg:grid-cols-12 gap-8 items-start pt-8 md:pt-14">
            
            {/* Left content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-sm font-medium mb-6">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                Kenya’s Official Digital Platform
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-black leading-[0.95] mb-3">
                <span className="text-white">Kenya</span><span className="bg-gradient-to-r from-[#fde047] via-[#facc15] to-[#eab308] bg-clip-text text-transparent">One</span>
              </h1>
              <div className="text-3xl sm:text-4xl md:text-[42px] font-extrabold text-white leading-tight mb-1">
                EVERYTHING KENYA.
              </div>
              <div className="text-3xl sm:text-4xl md:text-[42px] font-extrabold bg-gradient-to-r from-[#fde047] via-[#facc15] to-[#eab308] bg-clip-text text-transparent leading-tight mb-6">
                ONE PLATFORM. ONE AI.
              </div>
              
              <p className="text-lg text-gray-100 max-w-lg mb-8 leading-relaxed">
                Discover, Explore, Connect and Grow — Your Digital Front Door to Kenya.
              </p>

              {/* Search */}
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl mb-6">
                <div className="relative flex-1">
                  <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input 
                    id="searchInput" 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search destinations, services, businesses..."
                    className="w-full h-14 pl-12 pr-5 rounded-full bg-white/10 border border-white/25 text-white placeholder-gray-300 focus:outline-none focus:border-yellow-400 focus:bg-white/15 transition shadow-lg"
                  />
                </div>
                <button 
                  onClick={handleSearch}
                  className="h-14 px-8 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-black font-bold rounded-full transition flex items-center justify-center gap-2 shadow-xl shadow-yellow-500/30"
                >
                  Search <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Floating Navigation Capsules Row */}
              <div className="mt-4 mb-2">
                <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-none flex-nowrap sm:flex-wrap">
                  {[
                    { label: 'Services', tab: 'explore', icon: <ShieldCheck className="w-4 h-4 text-cyan-400" /> },
                    { label: 'Marketplace', tab: 'marketplace', icon: <ShoppingBag className="w-4 h-4 text-yellow-400" /> },
                    { label: 'Community & Food', tab: 'community', icon: <Users className="w-4 h-4 text-emerald-400" /> },
                    { label: 'Governance', tab: 'government', icon: <Landmark className="w-4 h-4 text-purple-400" /> },
                    { label: 'Tourism', tab: 'travel', icon: <Palmtree className="w-4 h-4 text-teal-400" /> },
                    { label: 'Jobs', tab: 'career', icon: <Briefcase className="w-4 h-4 text-blue-400" /> },
                    { label: 'Real Estate', tab: 'properties', icon: <Building2 className="w-4 h-4 text-amber-400" /> },
                    { label: 'Agriculture', tab: 'agriculture', icon: <Sprout className="w-4 h-4 text-green-400" /> },
                    { label: 'eServices', tab: 'government', icon: <Compass className="w-4 h-4 text-sky-400" /> },
                  ].map((nav) => (
                    <button
                      key={nav.label}
                      onClick={() => onSelectTab(nav.tab as any)}
                      className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-slate-900/60 hover:bg-slate-800/80 border border-cyan-500/30 hover:border-cyan-400 text-white text-xs sm:text-sm font-medium transition duration-300 shadow-[0_0_15px_rgba(6,182,212,0.15)] hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] shrink-0 backdrop-blur-xl group cursor-pointer"
                    >
                      <span className="p-1 rounded-full bg-white/10 group-hover:bg-cyan-500/20 transition">{nav.icon}</span>
                      <span className="tracking-wide text-slate-100 group-hover:text-cyan-300 transition">{nav.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              </div>

            {/* Right floating card */}
            <div className="lg:col-span-5 flex justify-end pt-4">
              <div className="bg-white/15 backdrop-blur-2xl rounded-2xl p-6 w-full max-w-sm shadow-2xl border border-yellow-400/25">
                <div className="text-right mb-5">
                  <div className="text-yellow-300 font-semibold text-lg italic">Explore Kenya</div>
                  <div className="text-white font-medium text-lg">Like Never Before</div>
                </div>
                <button 
                  onClick={() => onSelectTab('travel')}
                  className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-yellow-400/20 to-amber-500/20 hover:from-yellow-400/30 hover:to-amber-500/30 border border-yellow-400/40 rounded-xl py-4 transition text-white"
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center text-black shadow-lg">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                  <span className="font-semibold text-yellow-100">Watch Video</span>
                </button>
              </div>
            </div>
          </div>

          {/* ===================== PHOTOGRAPHIC SERVICE CARDS ===================== */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4 mt-16">
            {[
              { title: 'Travel', subtitle: 'Flights, Hotels, Tours', tab: 'travel', img: 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=1000' },
              { title: 'Marketplace', subtitle: 'Buy & Sell', tab: 'marketplace', img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000' },
              { title: 'Agriculture', subtitle: 'Farm Smarter', tab: 'agriculture', img: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?q=80&w=1000' },
              { title: 'Community & Food', subtitle: 'Dine, Cook, Connect', tab: 'community', img: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1000' },
              { title: 'Governance', subtitle: 'Services & Info', tab: 'government', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000' },
              { title: 'Careers', subtitle: 'Find Opportunities', tab: 'career', img: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1000' },
              { title: 'Business', subtitle: 'Grow Your Business', tab: 'business', img: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000' },
            ].map((card) => (
              <div 
                key={card.title}
                onClick={() => onSelectTab(card.tab as any)}
                className="rounded-2xl overflow-hidden cursor-pointer relative group border border-white/25 hover:border-yellow-400 hover:-translate-y-3 hover:scale-[1.03] shadow-2xl transition duration-300 min-h-[190px] flex flex-col justify-end p-4"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition duration-700"
                  style={{ backgroundImage: `url('${card.img}')`, filter: 'brightness(0.65)' }}
                ></div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#07111f] via-[#07111f]/80 to-transparent"></div>
                <div className="relative z-10">
                  <div className="font-bold text-[15px] mb-0.5 text-white group-hover:text-yellow-400 transition">{card.title}</div>
                  <div className="text-[11px] text-slate-300 font-medium">{card.subtitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===================== MIDDLE SECTION ===================== */}
      <section className="py-16 bg-gradient-to-b from-[#0b1a2e] to-[#0f243d]">
        <div className="max-w-[1400px] mx-auto px-5">
          <div className="grid lg:grid-cols-3 gap-6">

            {/* Kenya 360 */}
            <div className="rounded-3xl p-6 relative overflow-hidden bg-gradient-to-br from-emerald-900/40 to-green-900/20 border border-emerald-500/30">
              <div className="absolute -top-10 -right-10 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl"></div>
              <h3 className="text-2xl font-bold mb-1 text-white">Kenya <span className="text-emerald-300">360</span></h3>
              <p className="text-sm text-emerald-200/80 mb-4">A Unified Digital Nation</p>
              <p className="text-sm text-gray-200 leading-relaxed mb-6">
                From government services to business opportunities, KenyaOne brings everything Kenya in one powerful platform.
              </p>

              <div className="h-36 relative mb-6 flex items-center justify-center">
                <div className="relative w-28 h-36">
                  <div className="absolute inset-0 opacity-95 shadow-2xl" style={{
                    background: 'linear-gradient(135deg, #10b981, #dc2626, #000)',
                    clipPath: 'polygon(28% 0%, 72% 0%, 100% 30%, 90% 100%, 10% 100%, 0% 28%)',
                    borderRadius: '8px'
                  }}></div>
                  <div className="absolute top-5 left-7 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-[0_0_15px_#facc15] animate-pulse"></div>
                  <div className="absolute top-14 right-5 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-[0_0_15px_#facc15] animate-pulse" style={{animationDelay:'0.4s'}}></div>
                  <div className="absolute bottom-10 left-9 w-2.5 h-2.5 bg-yellow-400 rounded-full shadow-[0_0_15px_#facc15] animate-pulse" style={{animationDelay:'0.8s'}}></div>
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10px] font-black tracking-tighter text-white">KE</div>
                </div>
              </div>

              <button 
                onClick={() => onSelectTab('government')}
                className="bg-gradient-to-r from-emerald-400 to-green-500 hover:from-emerald-300 hover:to-green-400 text-black font-semibold text-sm px-6 py-2.5 rounded-full transition shadow-lg shadow-emerald-500/30"
              >
                Explore Kenya 360 →
              </button>
            </div>

            {/* Key Highlights */}
            <div className="rounded-3xl p-6 bg-gradient-to-br from-amber-900/30 to-yellow-900/20 border border-yellow-500/30 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-7 text-yellow-100">Key Highlights</h3>
                <div className="grid grid-cols-2 gap-y-8 gap-x-4">
                  <div className="text-center">
                    <div className="text-4xl font-extrabold bg-gradient-to-b from-[#fcd34d] to-[#f59e0b] bg-clip-text text-transparent">54M+</div>
                    <div className="text-sm text-yellow-100/70 mt-1.5 font-medium">Citizens</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-extrabold bg-gradient-to-b from-[#fcd34d] to-[#f59e0b] bg-clip-text text-transparent">47</div>
                    <div className="text-sm text-yellow-100/70 mt-1.5 font-medium">Counties</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-extrabold bg-gradient-to-b from-[#fcd34d] to-[#f59e0b] bg-clip-text text-transparent">1000+</div>
                    <div className="text-sm text-yellow-100/70 mt-1.5 font-medium">Businesses</div>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-extrabold bg-gradient-to-b from-[#fcd34d] to-[#f59e0b] bg-clip-text text-transparent">100+</div>
                    <div className="text-sm text-yellow-100/70 mt-1.5 font-medium">Services</div>
                  </div>
                </div>
              </div>
              <p className="text-center text-yellow-300/80 text-sm mt-9 italic tracking-wide font-semibold">A Smarter Kenya, Together</p>
            </div>

            {/* Quick Access */}
            <div className="rounded-3xl p-6 bg-gradient-to-br from-blue-900/30 to-indigo-900/20 border border-blue-500/30">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-bold text-blue-100">Quick Access</h3>
                <button onClick={() => onSelectTab('explore')} className="text-sm text-yellow-400 hover:underline">View All →</button>
              </div>
              <div className="space-y-2.5">
                {[
                  { title: 'KenyaOne Pulse', sub: 'News & Updates', tab: 'pulse', icon: <Sparkles className="w-4 h-4 text-blue-300" />, bg: 'bg-blue-500/30' },
                  { title: 'Kenya 360 Elections', sub: '2027 Dashboard', tab: 'election', icon: <Landmark className="w-4 h-4 text-red-300" />, bg: 'bg-red-500/30' },
                  { title: 'Project Tracker', sub: 'Public Projects', tab: 'government', icon: <Building2 className="w-4 h-4 text-emerald-300" />, bg: 'bg-emerald-500/30' },
                  { title: 'Fraud & Scam Reporting', sub: 'Report & Stay Safe', tab: 'antifraud', icon: <ShieldAlert className="w-4 h-4 text-orange-300" />, bg: 'bg-orange-500/30' },
                ].map((item) => (
                  <div 
                    key={item.title}
                    onClick={() => onSelectTab(item.tab as any)}
                    className="flex items-center gap-3.5 p-3 rounded-xl hover:bg-white/10 transition cursor-pointer group border border-transparent hover:border-white/10"
                  >
                    <div className={`w-10 h-10 rounded-lg ${item.bg} flex items-center justify-center shrink-0`}>
                      {item.icon}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-sm text-white truncate group-hover:text-yellow-400 transition">{item.title}</div>
                      <div className="text-xs text-blue-200/60">{item.sub}</div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-500 group-hover:text-yellow-400 transition" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== BOTTOM CTA ===================== */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 via-amber-500/15 to-orange-600/20"></div>
        <div className="absolute inset-0 bg-[#0b1a2e]/80"></div>
        <div className="absolute inset-0 opacity-20" style={{backgroundImage:"url('https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?q=80&w=2144')", backgroundSize:'cover', backgroundPosition:'center 70%'}}></div>
        
        <div className="relative max-w-[1400px] mx-auto px-5 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 text-white">Building a Digital Kenya</h2>
          <p className="text-lg text-yellow-100/90 mb-10 tracking-wide font-semibold">Innovate • Empower • Transform</p>
          
          <button 
            onClick={() => onSelectTab('government')}
            className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 hover:to-amber-400 text-black font-bold text-lg px-12 py-4 rounded-full transition shadow-2xl shadow-yellow-500/40 mb-12"
          >
            Join KenyaOne Today →
          </button>

          <div className="flex justify-center gap-4 flex-wrap">
            <div className="bg-black/70 hover:bg-black text-white px-5 py-2.5 rounded-xl flex items-center gap-3 transition border border-yellow-500/30 cursor-pointer">
              <Globe2 className="w-6 h-6 text-white" />
              <div className="text-left leading-tight">
                <div className="text-[10px] text-gray-400">Download on the</div>
                <div className="font-semibold text-sm">App Store</div>
              </div>
            </div>
            <div className="bg-black/70 hover:bg-black text-white px-5 py-2.5 rounded-xl flex items-center gap-3 transition border border-yellow-500/30 cursor-pointer">
              <ExternalLink className="w-6 h-6 text-white" />
              <div className="text-left leading-tight">
                <div className="text-[10px] text-gray-400">GET IT ON</div>
                <div className="font-semibold text-sm">Google Play</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#07111f] py-7 border-t border-white/5 text-center text-sm text-gray-500">
        © 2026 KenyaOne. Everything Kenya. One Platform. One AI.
      </footer>

    </div>
  );
};
