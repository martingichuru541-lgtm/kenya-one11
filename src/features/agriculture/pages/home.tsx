import { Link } from "wouter";
import {
  ArrowUpRight,
  Sprout,
  Users,
  Globe2,
  ShieldCheck,
  Activity,
  RefreshCw,
  Droplets,
  Radio,
  Sparkles,
  Building2,
  Tractor,
  Layers,
  HelpCircle,
  BookOpen,
  MapPin,
  Search,
} from "lucide-react";
import { ButtonLink } from "../components/layout";
import { sectors } from "../lib/data";
import { WeatherClimateCenter } from "../components/KenyaOneServices";

export default function Home() {
  return (
    <div style={{ background: "#071a12", color: "#f0fdf4", minHeight: "100vh" }}>
      {/* SECTION 1 — HERO SECTION AT THE VERY TOP */}
      <section className="pt-16 pb-16 px-5" style={{ background: "linear-gradient(180deg, rgba(7,26,18,0.95) 0%, rgba(4,38,26,0.9) 100%)" }}>
        <div className="max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <p className="text-yellow-400/90 text-xs md:text-sm font-semibold mb-3 tracking-widest uppercase">
              GROWING KENYA • FEEDING THE FUTURE
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-5 tracking-tight">
              THE FUTURE OF KENYAN<br />
              <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-400 bg-clip-text text-transparent">
                AGRICULTURE STARTS HERE.
              </span>
            </h1>
            <p className="text-gray-300 text-base md:text-lg mb-8 max-w-2xl leading-relaxed">
              Connect with markets, access knowledge, discover water technology, county registries, and find real agricultural opportunities — all in one unified digital platform.
            </p>

            <div className="flex flex-wrap gap-3.5">
              <ButtonLink href="/sectors" className="bg-yellow-400 text-black font-bold text-sm px-7 py-3 rounded-full hover:bg-yellow-300 transition shadow-lg shadow-yellow-400/20">
                Explore Agriculture
              </ButtonLink>
              <ButtonLink href="/agri-ai" secondary className="bg-white/10 backdrop-blur-xl border border-white/20 text-white font-semibold text-sm px-7 py-3 rounded-full hover:bg-white/20 transition">
                Talk to Agri-AI Advisor
              </ButtonLink>
              <ButtonLink href="/marketplace" secondary className="bg-emerald-500/20 backdrop-blur-xl border border-emerald-400/40 text-emerald-200 font-semibold text-sm px-7 py-3 rounded-full hover:bg-emerald-500/30 transition">
                Explore Marketplace
              </ButtonLink>
            </div>
          </div>

          {/* Key Stats Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-14">
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center transition hover:border-yellow-400/40 hover:-translate-y-1">
              <div className="text-3xl font-extrabold text-yellow-400">12.4k</div>
              <div className="text-xs font-medium text-gray-400 mt-1 uppercase tracking-wider">Registered Farmers</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center transition hover:border-emerald-400/40 hover:-translate-y-1">
              <div className="text-3xl font-extrabold text-emerald-400">47</div>
              <div className="text-xs font-medium text-gray-400 mt-1 uppercase tracking-wider">Kenyan Counties</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center transition hover:border-sky-400/40 hover:-translate-y-1">
              <div className="text-3xl font-extrabold text-sky-400">860+</div>
              <div className="text-xs font-medium text-gray-400 mt-1 uppercase tracking-wider">Verified Products</div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 text-center transition hover:border-amber-400/40 hover:-translate-y-1">
              <div className="text-3xl font-extrabold text-amber-400">142</div>
              <div className="text-xs font-medium text-gray-400 mt-1 uppercase tracking-wider">Active Opportunities</div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2 — DEDICATED SEARCH BAR */}
      <section className="py-10 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="bg-slate-900/80 backdrop-blur-2xl border border-sky-400/30 rounded-3xl p-6 md:p-8 shadow-2xl">
            <h3 className="text-xl font-bold text-white mb-2 flex items-center gap-2">
              <Search size={20} className="text-sky-400" />
              Search KenyaOne Agriculture
            </h3>
            <p className="text-xs md:text-sm text-gray-400 mb-6">
              Search across 47 county registries, certified seeds, market prices, fertilizer subsidies, and farming guides.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const q = (e.currentTarget.elements.namedItem("q") as HTMLInputElement)?.value;
                if (q?.trim()) {
                  window.location.href = `/search?q=${encodeURIComponent(q.trim())}`;
                }
              }}
              className="flex gap-3 flex-wrap"
            >
              <div className="flex-1 min-minw-[280px] flex items-center bg-white/10 border border-sky-400/40 rounded-2xl px-4 py-3">
                <Search size={18} className="text-sky-400 mr-3 shrink-0" />
                <input
                  name="q"
                  placeholder="Search crops, counties, subsidies, buyers, loans..."
                  className="w-full bg-transparent border-none outline-none text-white text-sm placeholder-gray-400"
                />
              </div>
              <button
                type="submit"
                className="bg-gradient-to-r from-sky-400 to-blue-600 text-white font-bold text-sm px-8 py-3 rounded-2xl shadow-lg hover:opacity-90 transition cursor-pointer"
              >
                Search Gateway
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* SECTION 3 — KENYAONE AGRICULTURE AI */}
      <section className="py-6 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-emerald-950/90 to-emerald-900/60 backdrop-blur-2xl border border-emerald-500/40 rounded-3xl p-6 md:p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-3">
                <Sparkles size={13} /> Immersive Conversational Intelligence
              </span>
              <h3 className="text-2xl font-black text-white mb-2">
                KenyaOne Agriculture AI Studio
              </h3>
              <p className="text-sm text-emerald-100/80 max-w-xl leading-relaxed">
                Ask questions about crop spacing, fertilizer vouchers, export phytosanitary rules, or generate farm visuals instantly in our full-screen immersive AI studio.
              </p>
            </div>
            <Link
              href="/agri-ai"
              className="bg-gradient-to-r from-yellow-400 to-amber-400 text-slate-950 font-black text-sm px-8 py-3.5 rounded-2xl shadow-xl hover:scale-105 transition flex items-center gap-2 shrink-0"
            >
              <span>Open Agri-AI Studio</span>
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4 — MAIN AGRICULTURE SERVICES */}
      <section className="py-14 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <span className="text-emerald-400 text-xs font-bold uppercase tracking-widest block mb-1">CORE ECOSYSTEM DIRECTORY</span>
            <h2 className="text-3xl font-extrabold tracking-tight">Main Agriculture Services</h2>
            <p className="text-sm text-gray-400 mt-1">Organized gateways to every service, sector and stakeholder in Kenya’s agricultural economy.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Farming Sectors", desc: "Crops, dairy, tea, coffee & livestock", href: "/sectors", icon: Sprout, color: "text-emerald-400", bg: "bg-emerald-500/10" },
              { title: "Youth in Agriculture", desc: "Roadmaps, chamas & agribusiness grants", href: "/youth", icon: Users, color: "text-sky-400", bg: "bg-sky-500/10" },
              { title: "Marketplace", desc: "Buyers, sellers & produce trading", href: "/marketplace", icon: Tractor, color: "text-yellow-400", bg: "bg-yellow-500/10" },
              { title: "Government Services", desc: "KALRO, KEPHIS, AFA & NCPB resources", href: "/government", icon: Building2, color: "text-purple-400", bg: "bg-purple-500/10" },
              { title: "Logistics", desc: "Transport, cold chain & storage hubs", href: "/logistics", icon: Layers, color: "text-amber-400", bg: "bg-amber-500/10" },
              { title: "Finance & Investments", desc: "AFC 8% loans, Equity, KCB & Co-op", href: "/finance", icon: BanknoteIcon, color: "text-green-400", bg: "bg-green-500/10" },
              { title: "Smart Farming", desc: "Precision tech, IoT & weather telemetry", href: "/smart-farming", icon: Droplets, color: "text-cyan-400", bg: "bg-cyan-500/10" },
              { title: "Training & Knowledge", desc: "Guides, research & extension manuals", href: "/training", icon: BookOpen, color: "text-pink-400", bg: "bg-pink-500/10" },
              { title: "Export & Trade", desc: "Global standards, compliance & USDA", href: "/export", icon: Globe2, color: "text-yellow-300", bg: "bg-yellow-400/10" },
            ].map((item) => {
              const IconComp = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 transition hover:border-emerald-400/40 hover:-translate-y-1 block group"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center mb-4`}>
                    <IconComp size={24} />
                  </div>
                  <h3 className="font-bold text-base text-white group-hover:text-yellow-400 transition">{item.title}</h3>
                  <p className="text-xs text-gray-400 mt-1 leading-relaxed">{item.desc}</p>
                  <div className="flex items-center gap-1 text-xs font-semibold text-emerald-400 mt-4">
                    <span>Access portal</span>
                    <ArrowUpRight size={14} />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 5 — AI TOOLS & INTELLIGENCE */}
      <section className="py-16 px-5 bg-black/30 border-t border-b border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <span className="text-sky-400 text-xs font-bold uppercase tracking-widest block mb-1">ADVANCED CAPABILITIES</span>
            <h2 className="text-3xl font-extrabold tracking-tight">AI Tools &amp; Intelligence</h2>
            <p className="text-sm text-gray-400 mt-1">Precise agricultural intelligence, simulators, matchmakers and scientific tools.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-agromet-radar'))}
              className="bg-white/5 backdrop-blur-xl border border-sky-400/30 rounded-2xl p-5 text-left transition hover:border-sky-400 hover:bg-white/10 cursor-pointer"
            >
              <div className="text-sky-400 mb-3"><Radio size={22} /></div>
              <strong className="text-sm font-bold text-white block">Live Agromet Radar</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Weather &amp; rain telemetry</span>
            </button>

            <Link href="/matchmaker" className="bg-white/5 backdrop-blur-xl border border-yellow-400/30 rounded-2xl p-5 transition hover:border-yellow-400 hover:bg-white/10 block">
              <div className="text-yellow-400 mb-3"><Sparkles size={22} /></div>
              <strong className="text-sm font-bold text-white block">AI Matchmaker</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Investor &amp; buyer pairing</span>
            </Link>

            <Link href="/pipeline" className="bg-white/5 backdrop-blur-xl border border-emerald-400/30 rounded-2xl p-5 transition hover:border-emerald-400 hover:bg-white/10 block">
              <div className="text-emerald-400 mb-3"><Layers size={22} /></div>
              <strong className="text-sm font-bold text-white block">Pipeline &amp; Deals</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Underwriting &amp; stages</span>
            </Link>

            <Link href="/game" className="bg-white/5 backdrop-blur-xl border border-lime-400/30 rounded-2xl p-5 transition hover:border-lime-400 hover:bg-white/10 block">
              <div className="text-lime-400 mb-3"><Sprout size={22} /></div>
              <strong className="text-sm font-bold text-white block">Shamba Simulator</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Interactive farm operations</span>
            </Link>

            <Link href="/science" className="bg-white/5 backdrop-blur-xl border border-cyan-400/30 rounded-2xl p-5 transition hover:border-cyan-400 hover:bg-white/10 block">
              <div className="text-cyan-400 mb-3"><Droplets size={22} /></div>
              <strong className="text-sm font-bold text-white block">Crop Genomics</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">AlphaFold &amp; bio lab</span>
            </Link>

            <Link href="/ai-studio" className="bg-white/5 backdrop-blur-xl border border-purple-400/30 rounded-2xl p-5 transition hover:border-purple-400 hover:bg-white/10 block">
              <div className="text-purple-400 mb-3"><Sparkles size={22} /></div>
              <strong className="text-sm font-bold text-white block">Agri-AI Studio</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Voice API &amp; multimodal</span>
            </Link>

            <Link href="/faq" className="bg-white/5 backdrop-blur-xl border border-emerald-300/30 rounded-2xl p-5 transition hover:border-emerald-300 hover:bg-white/10 block">
              <div className="text-emerald-300 mb-3"><HelpCircle size={22} /></div>
              <strong className="text-sm font-bold text-white block">Investment FAQs</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Land leasing &amp; credit</span>
            </Link>

            <Link href="/international-standards" className="bg-white/5 backdrop-blur-xl border border-teal-400/30 rounded-2xl p-5 transition hover:border-teal-400 hover:bg-white/10 block">
              <div className="text-teal-400 mb-3"><ShieldCheck size={22} /></div>
              <strong className="text-sm font-bold text-white block">USDA &amp; Farm Africa</strong>
              <span className="text-xs text-gray-400 mt-0.5 block">Export standards</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ADDITIONAL SECTORS & INTELLIGENCE */}
      <section className="py-16 px-5">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="text-yellow-400 text-xs font-bold uppercase tracking-widest block mb-1">LIVE OBSERVATIONS</span>
              <h2 className="text-3xl font-extrabold tracking-tight">National Agricultural Intelligence</h2>
            </div>
            <Link href="/smart-farming" className="text-sm text-yellow-400 hover:underline flex items-center gap-1 font-semibold">
              <span>Explore live telemetry</span>
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            {[
              { name: "Dairy production", metric: "5.4M Litres / Day", label: "National collection · THI 68", path: "/sectors/dairy" },
              { name: "Coffee & tea", metric: "KES 412 / Kg Avg", label: "Nairobi & Mombasa auctions", path: "/sectors/coffee" },
              { name: "Horticultural exports", metric: "92% Moisture Target", label: "Naivasha & Mt. Kenya", path: "/sectors/flowers" },
              { name: "Youth & opportunities", metric: "47 Counties Active", label: "2,400+ Smart enterprises", path: "/youth" },
            ].map((item) => (
              <Link key={item.name} href={item.path} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-5 block transition hover:border-sky-400/40 hover:-translate-y-1">
                <div className="text-sky-400 text-xs font-bold uppercase tracking-wider mb-2">{item.name}</div>
                <div className="text-xl font-black text-white mb-1">{item.metric}</div>
                <p className="text-xs text-gray-400">{item.label}</p>
                <div className="text-emerald-400 text-[11px] font-bold mt-4 flex items-center gap-1">
                  <span>● Live telemetry active</span>
                </div>
              </Link>
            ))}
          </div>

          <WeatherClimateCenter />
        </div>
      </section>
    </div>
  );
}

function BanknoteIcon(props: any) {
  return <span {...props}>💵</span>;
}
