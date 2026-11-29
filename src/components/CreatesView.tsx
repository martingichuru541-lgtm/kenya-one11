import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  Plus, 
  MapPin, 
  Heart, 
  ExternalLink, 
  X, 
  CheckCircle2, 
  Sprout, 
  Bot, 
  Sun, 
  Award,
  Layers,
  Users,
  Compass,
  Menu,
  ShieldCheck,
  Building2,
  Briefcase,
  FileText,
  Eye,
  Globe2,
  Lock,
  Trash2,
  Check,
  AlertCircle
} from 'lucide-react';

interface Project {
  id: string;
  title: string;
  category: string;
  county: string;
  status: string;
  description: string;
  author: string;
  colorBg: string;
}

const ALL_47_COUNTIES = [
  'All Counties', 'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita Taveta', 'Garissa', 'Wajir', 'Mandera',
  'Marsabit', 'Isiolo', 'Meru', 'Tharaka Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua', 'Nyeri',
  'Kirinyaga', "Murang'a", 'Kiambu', 'Turkana', 'West Pokot', 'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo Marakwet', 'Nandi',
  'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado', 'Kericho', 'Bomet', 'Kakamega', 'Vihiga', 'Bungoma',
  'Busia', 'Siaya', 'Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira', 'Nairobi'
];

const ALL_21_SECTORS = [
  'All Sectors', 'Agriculture & Agritech', 'Technology & Software', 'Artificial Intelligence & Robotics', 'Science & Research',
  'Engineering & Manufacturing', 'Climate, Environment & Clean Energy', 'Health & Medical Innovation', 'Education & Edtech', 'Business & Entrepreneurship',
  'Architecture & Construction', 'Transport & Mobility', 'Finance & Fintech', 'Music & Entertainment', 'Film & Photography',
  'Arts, Design & Fashion', 'Literature & Publishing', 'Culture & Heritage', 'Sports & Athletics', 'Student & Youth Innovation',
  'Community & Social Impact', 'Tourism & Hospitality'
];

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'pr-1',
    title: 'Smart Irrigation Valve',
    category: 'Agriculture & Agritech',
    county: "Murang'a",
    status: 'Prototype Completed',
    description: 'Low-cost IoT valve that reduces water usage by 40% for smallholder farmers.',
    author: 'James Kamau',
    colorBg: 'from-emerald-700/40 to-emerald-900/60'
  },
  {
    id: 'pr-2',
    title: 'Myoelectric Robotic Hand',
    category: 'Health & Medical Innovation',
    county: 'Kiambu',
    status: 'Testing Stage',
    description: 'Affordable prosthetic controlled by muscle signals for amputees.',
    author: 'Amina Njeri',
    colorBg: 'from-sky-700/40 to-sky-900/60'
  },
  {
    id: 'pr-3',
    title: 'Portable Solar Desalination',
    category: 'Climate, Environment & Clean Energy',
    county: 'Turkana',
    status: 'Pilot',
    description: 'Clean drinking water from brackish sources using only sunlight.',
    author: 'David Otieno',
    colorBg: 'from-violet-700/40 to-violet-900/60'
  }
];

export const CreatesView: React.FC = () => {
  const [createsSubTab, setCreatesSubTab] = useState<'home' | 'counties' | 'categories' | 'registry' | 'creators' | 'arts' | 'exhibitions' | 'awards' | 'collaborate' | 'opportunities' | 'ai' | 'dashboard' | 'admin'>('home');
  const [selectedCategory, setSelectedCategory] = useState('All Sectors');
  const [selectedCounty, setSelectedCounty] = useState('All Counties');
  const [submitModalOpen, setSubmitModalOpen] = useState(false);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAdminMode, setIsAdminMode] = useState(false);

  // 6-step Submission State
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Agriculture & Agritech');
  const [county, setCounty] = useState('Nairobi');
  const [description, setDescription] = useState('');
  const [author, setAuthor] = useState('James Wanjiku');
  const [stage, setStage] = useState('Prototype completed');
  const [needs, setNeeds] = useState('Funding & Investors');
  const [ipConfirmed, setIpConfirmed] = useState(true);

  // AI Assistant state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // 3D Dome view mode
  const [spatialDomeActive, setSpatialDomeActive] = useState(false);

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;

    const newP: Project = {
      id: `pr-${Date.now()}`,
      title,
      category,
      county,
      status: 'Submitted / Under Review',
      description,
      author,
      colorBg: 'from-yellow-700/40 to-amber-900/60'
    };

    setProjects([newP, ...projects]);
    setSubmitModalOpen(false);
    setStep(1);
    setTitle('');
    setDescription('');
    alert('Project successfully submitted to Kenya Creates National Registry!');
  };

  const handleAskAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiOutput(`Kenya Creates Gemini AI Assistant Analysis for "${aiPrompt}":\n\n1. Executive Summary & National Impact: Structured for Kenyan industrial scale and NEMA/KEBS compliance.\n2. 6-Month Roadmap: Prototype refinement -> Kirindi lab testing -> County pilot deployment.\n3. Swahili Translation (Utafiti): Pendekezo hili limeboreshwa kwa ajili ya ushirikiano wa kiuchumi na kijamii humu nchini.`);
      setAiLoading(false);
    }, 800);
  };

  const filteredProjects = projects.filter(p => {
    const matchCat = selectedCategory === 'All Sectors' || p.category === selectedCategory;
    const matchCounty = selectedCounty === 'All Counties' || p.county.toLowerCase() === selectedCounty.toLowerCase();
    return matchCat && matchCounty;
  });

  return (
    <div className="min-h-screen bg-[#0b1a2e] text-[#f1f5f9] font-sans relative overflow-hidden selection:bg-yellow-400 selection:text-black">
      {/* Background ambient glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* ===================== KENYA CREATES SECONDARY HEADER ===================== */}
      <div className="sticky top-16 z-40 bg-[#17283B]/95 backdrop-blur-[24px] border-b border-white/15 shadow-xl">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-extrabold text-sm tracking-tight text-white cursor-pointer" onClick={() => setCreatesSubTab('home')}>🇰🇪 KENYA CREATES</span>
            <span className="text-[10px] text-[#FFD000] italic hidden sm:inline">"What do you have to show Kenya?"</span>
          </div>

          <div className="hidden xl:flex items-center space-x-4 text-xs font-semibold">
            <button onClick={() => setCreatesSubTab('home')} className={`transition pb-1 ${createsSubTab === 'home' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Discover</button>
            <button onClick={() => setCreatesSubTab('counties')} className={`transition pb-1 ${createsSubTab === 'counties' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>47 Counties</button>
            <button onClick={() => setCreatesSubTab('categories')} className={`transition pb-1 ${createsSubTab === 'categories' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>21 Sectors</button>
            <button onClick={() => setCreatesSubTab('registry')} className={`transition pb-1 ${createsSubTab === 'registry' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Innovations</button>
            <button onClick={() => setCreatesSubTab('creators')} className={`transition pb-1 ${createsSubTab === 'creators' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Creators</button>
            <button onClick={() => setCreatesSubTab('arts')} className={`transition pb-1 ${createsSubTab === 'arts' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Arts & Culture</button>
            <button onClick={() => setCreatesSubTab('collaborate')} className={`transition pb-1 ${createsSubTab === 'collaborate' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Collaborate</button>
            <button onClick={() => setCreatesSubTab('opportunities')} className={`transition pb-1 ${createsSubTab === 'opportunities' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Opportunities</button>
            <button onClick={() => setCreatesSubTab('exhibitions')} className={`transition pb-1 ${createsSubTab === 'exhibitions' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Exhibitions</button>
            <button onClick={() => setCreatesSubTab('awards')} className={`transition pb-1 ${createsSubTab === 'awards' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Awards</button>
            <button onClick={() => setCreatesSubTab('ai')} className={`transition pb-1 flex items-center gap-1 ${createsSubTab === 'ai' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>
              <Sparkles className="w-3 h-3 text-yellow-400" /> AI
            </button>
            <button onClick={() => setCreatesSubTab('dashboard')} className={`transition pb-1 ${createsSubTab === 'dashboard' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>My Space</button>
            <button onClick={() => setCreatesSubTab('admin')} className={`transition pb-1 text-red-400 font-bold ${createsSubTab === 'admin' ? 'border-b-2 border-red-400' : 'hover:text-red-300'}`}>Admin</button>
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setSubmitModalOpen(true)}
              className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black font-bold text-xs px-4 py-2 rounded-full shadow-lg cursor-pointer transition flex items-center gap-1"
            >
              <Plus className="w-3.5 h-3.5" /> Submit Creation
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="xl:hidden p-2 rounded-lg bg-white/10 text-white"><Menu className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileMenuOpen && (
          <div className="xl:hidden bg-[#0d1f38] border-t border-white/10 p-4 space-y-2 text-xs">
            <button onClick={() => { setCreatesSubTab('home'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Discover</button>
            <button onClick={() => { setCreatesSubTab('counties'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">47 Counties Explorer</button>
            <button onClick={() => { setCreatesSubTab('categories'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">21 Sectors</button>
            <button onClick={() => { setCreatesSubTab('registry'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Innovation Registry</button>
            <button onClick={() => { setCreatesSubTab('creators'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Creator Directory</button>
            <button onClick={() => { setCreatesSubTab('arts'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Arts & Culture</button>
            <button onClick={() => { setCreatesSubTab('collaborate'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Collaborate Centre</button>
            <button onClick={() => { setCreatesSubTab('opportunities'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Verified Opportunities</button>
            <button onClick={() => { setCreatesSubTab('exhibitions'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Exhibitions & Spatial Dome</button>
            <button onClick={() => { setCreatesSubTab('awards'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">Awards & Challenges</button>
            <button onClick={() => { setCreatesSubTab('ai'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-yellow-400 font-bold">Kenya Creates AI</button>
            <button onClick={() => { setCreatesSubTab('dashboard'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5">My Creative Space</button>
            <button onClick={() => { setCreatesSubTab('admin'); setMobileMenuOpen(false); }} className="w-full text-left px-3 py-2 rounded-lg hover:bg-white/5 text-red-400 font-bold">Administration</button>
          </div>
        )}
      </div>

      {createsSubTab === 'home' && (
        <>
          {/* HERO SECTION */}
          <section className="pt-24 pb-20 relative z-10">
            <div className="max-w-7xl mx-auto px-5">
              <div className="max-w-3xl">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-sm mb-6">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                  What do you have to show Kenya?
                </div>

                <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5">
                  Your Ideas.<br />
                  Your Projects.<br />
                  <span className="bg-gradient-to-r from-yellow-300 via-yellow-400 to-amber-500 bg-clip-text text-transparent">Your Future.</span>
                </h1>

                <p className="text-lg text-gray-300 mb-8 max-w-xl">
                  Showcase what you are creating, inventing, researching or building. From all 47 counties to the world.
                </p>

                <div className="flex flex-wrap gap-4">
                  <button 
                    onClick={() => setSubmitModalOpen(true)}
                    className="bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black font-bold px-8 py-3.5 rounded-full text-lg shadow-xl cursor-pointer transition"
                  >
                    Submit Your Project
                  </button>
                  <button 
                    onClick={() => setCreatesSubTab('counties')}
                    className="liquid-glass px-8 py-3.5 rounded-full font-medium hover:bg-white/10 transition cursor-pointer"
                  >
                    Explore 47 Counties
                  </button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
                <div className="liquid-card rounded-2xl p-5 text-center shadow-xl">
                  <div className="text-3xl font-bold text-yellow-400">{projects.length + 1839}</div>
                  <div className="text-sm text-gray-400 mt-1">Projects Published</div>
                </div>
                <div className="liquid-card rounded-2xl p-5 text-center shadow-xl">
                  <div className="text-3xl font-bold text-emerald-400">47</div>
                  <div className="text-sm text-gray-400 mt-1">Counties Represented</div>
                </div>
                <div className="liquid-card rounded-2xl p-5 text-center shadow-xl">
                  <div className="text-3xl font-bold text-sky-400">3,210</div>
                  <div className="text-sm text-gray-400 mt-1">Registered Creators</div>
                </div>
                <div className="liquid-card rounded-2xl p-5 text-center shadow-xl">
                  <div className="text-3xl font-bold text-violet-400">128</div>
                  <div className="text-sm text-gray-400 mt-1">Verified Opportunities</div>
                </div>
              </div>
            </div>
          </section>

          {/* CATEGORIES */}
          <section className="py-12 relative z-10">
            <div className="max-w-7xl mx-auto px-5">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Browse 21 National Sectors</h3>
                <button onClick={() => setCreatesSubTab('categories')} className="text-xs text-yellow-400 hover:underline cursor-pointer">View All Sectors →</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {ALL_21_SECTORS.slice(0, 9).map(cat => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setCreatesSubTab('home'); }}
                    className={`px-5 py-2.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      selectedCategory === cat 
                        ? 'bg-yellow-400 text-black font-bold shadow-lg' 
                        : 'liquid-glass hover:bg-white/10 text-gray-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* FEATURED PROJECTS */}
          <section id="projects" className="py-16 relative z-10">
            <div className="max-w-7xl mx-auto px-5">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-3xl font-bold">Featured <span className="text-yellow-400">Innovations</span></h2>
                  <p className="text-gray-400 mt-1">Innovations from across Kenya ({filteredProjects.length})</p>
                </div>
                <button onClick={() => setSubmitModalOpen(true)} className="text-yellow-400 hover:underline cursor-pointer">Submit Project →</button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProjects.map(p => (
                  <div key={p.id} className="liquid-card rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
                    <div className={`h-44 bg-gradient-to-br ${p.colorBg} flex items-center justify-center relative`}>
                      <Sparkles className="w-12 h-12 text-yellow-300/50" />
                      <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow">{p.category}</span>
                    </div>
                    <div className="p-5 space-y-3">
                      <h3 className="font-bold text-lg text-white">{p.title}</h3>
                      <p className="text-xs text-yellow-400 font-semibold">{p.county} • {p.status}</p>
                      <p className="text-sm text-gray-300 line-clamp-2">{p.description}</p>
                      <div className="flex items-center justify-between pt-3 border-t border-white/10 text-xs">
                        <span className="text-gray-400">By {p.author}</span>
                        <button onClick={() => alert(`Viewing project: ${p.title}`)} className="text-yellow-400 font-bold hover:underline cursor-pointer">View Details →</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {createsSubTab === 'counties' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">All 47 Counties Innovation Explorer</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Explore brilliant inventions, research projects, and community builders from every single county in Kenya.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {ALL_47_COUNTIES.map(county => (
                <button
                  key={county}
                  onClick={() => { setSelectedCounty(county); setCreatesSubTab('home'); }}
                  className={`liquid-card rounded-xl py-4 px-4 text-xs font-semibold transition cursor-pointer text-center ${
                    selectedCounty === county ? 'border-yellow-400 bg-yellow-400/20 text-yellow-300 font-bold' : 'hover:border-yellow-400/50'
                  }`}
                >
                  📍 {county}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'categories' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">All 21 National Sectors</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Explore discoveries across agriculture, AI, health, green energy, arts, literature, sports, and technology.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {ALL_21_SECTORS.map(sec => (
                <div key={sec} onClick={() => { setSelectedCategory(sec); setCreatesSubTab('home'); }} className="liquid-card rounded-2xl p-6 cursor-pointer hover:-translate-y-1 transition shadow-xl space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center text-yellow-400 font-bold">✨</div>
                  <h3 className="font-bold text-lg text-white">{sec}</h3>
                  <p className="text-xs text-gray-400">Discover verified projects, creators and funding in {sec}.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'registry' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black">National Innovation & Patent Registry</h2>
                <p className="text-sm text-gray-300">Official registry of Kenyan prototypes, patents, and scientific research.</p>
              </div>
              <button onClick={() => setSubmitModalOpen(true)} className="px-6 py-3 bg-yellow-400 text-black font-bold text-xs rounded-xl shadow-lg">+ Register Invention</button>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(p => (
                <div key={p.id} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                  <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 font-bold text-[10px] rounded-full">KIPI Verified Pipeline</span>
                  <h3 className="font-bold text-lg text-white">{p.title}</h3>
                  <p className="text-xs text-gray-400">{p.county} • {p.category}</p>
                  <p className="text-sm text-gray-300">{p.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'creators' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Kenyan Creator & Inventor Directory</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Connect with engineers, scientists, designers, and innovators nationwide and in the diaspora.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { name: 'James Kamau', role: 'IoT & Embedded Systems Engineer', county: "Murang'a", projects: 3 },
                { name: 'Amina Njeri', role: 'Biomedical Engineering Researcher', county: 'Kiambu', projects: 2 },
                { name: 'David Otieno', role: 'Renewable Energy Specialist', county: 'Turkana', projects: 4 }
              ].map((c, i) => (
                <div key={i} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center font-bold text-black text-sm">{c.name.split(' ').map(n=>n[0]).join('')}</div>
                    <div>
                      <h3 className="font-bold text-base text-white">{c.name}</h3>
                      <p className="text-xs text-yellow-400">{c.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400">County: {c.county} • {c.projects} Published Creations</p>
                  <button onClick={() => alert(`Connecting with ${c.name}`)} className="w-full py-2 bg-white/10 hover:bg-white/15 text-white text-xs font-bold rounded-xl border border-white/15 cursor-pointer">
                    View Creator Portfolio
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'arts' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Arts, Culture, Music & Heritage</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Celebrating Kenyan musicians, filmmakers, visual artists, fashion designers, and indigenous heritage preservation.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {['Contemporary Kenyan Art Exhibition', 'Nairobi Fashion Week Showcase', 'Swahili Heritage Audio Archive'].map((art, idx) => (
                <div key={idx} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                  <div className="h-40 bg-gradient-to-br from-pink-700/40 to-purple-900/60 rounded-xl flex items-center justify-center text-pink-300 font-bold text-xl">🎨 Arts & Culture</div>
                  <h3 className="font-bold text-lg text-white">{art}</h3>
                  <p className="text-xs text-gray-400">Curated by Kenya Creates National Heritage Directorate.</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'exhibitions' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black">National Virtual Museum & 3D WebXR Spatial Dome</h2>
                <p className="text-sm text-gray-300">Experience Kenya's central holographic exhibition with 47 orbiting county nodes and prototype demonstrators.</p>
              </div>
              <button onClick={() => setSpatialDomeActive(!spatialDomeActive)} className="px-6 py-3 bg-gradient-to-r from-cyan-400 to-blue-500 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer">
                {spatialDomeActive ? 'Exit 3D Spatial Dome' : 'Launch 3D WebXR Spatial Dome'}
              </button>
            </div>

            {spatialDomeActive ? (
              <div className="bg-black/80 border border-cyan-500/40 rounded-3xl p-10 text-center space-y-6 shadow-2xl">
                <div className="w-24 h-24 mx-auto rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center animate-spin">
                  🌐
                </div>
                <h3 className="text-2xl font-black text-cyan-300">3D WebXR Spatial Dome Active</h3>
                <p className="text-xs text-gray-300 max-w-lg mx-auto">Holographic Kenya centerpiece loaded with 47 county nodes, KIRDI soil valve prototype, spectral drone, desalination tank, and myoelectric robotic hand.</p>
                <button onClick={() => setSpatialDomeActive(false)} className="px-6 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-xl border border-white/15">
                  Return to Standard Web View
                </button>
              </div>
            ) : (
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {['KIRDI Soil Valve Prototype', 'Spectral Drone', 'Desalination Tank', 'Myoelectric Robotic Hand'].map((proto, idx) => (
                  <div key={idx} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                    <div className="h-36 bg-gradient-to-br from-cyan-700/40 to-blue-900/60 rounded-xl flex items-center justify-center text-cyan-300 font-bold text-sm">🏛️ XR Exhibit</div>
                    <h3 className="font-bold text-base text-white">{proto}</h3>
                    <p className="text-xs text-gray-400">Interactive 3D spatial node.</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {createsSubTab === 'awards' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Awards, Competitions & National Challenges</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Participate in county challenges, presidential innovation awards, and youth hackathons.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'Presidential Innovation Award 2026', prize: 'KSh 5,000,000 + Trophy', deadline: 'Dec 31, 2026' },
                { title: 'County Young Inventors Challenge', prize: 'KSh 1,000,000 per County', deadline: 'Jan 15, 2027' }
              ].map((aw, i) => (
                <div key={i} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                  <span className="px-3 py-1 bg-amber-500/20 text-amber-400 font-bold text-[10px] rounded-full">{aw.prize}</span>
                  <h3 className="font-bold text-lg text-white">{aw.title}</h3>
                  <button onClick={() => alert('Challenge entry submitted!')} className="w-full py-2.5 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer">
                    Enter Challenge
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'collaborate' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Collaboration Centre & Co-Builder Network</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Connect with engineers, agronomists, software developers, and manufacturers to bring ideas to life.</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="liquid-card rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg text-yellow-400">Post Collaboration Request</h3>
                <input type="text" placeholder="e.g. Seeking Embedded Systems Engineer in Nairobi" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs" />
                <textarea placeholder="Describe the skills needed and equity/stipend..." rows={3} className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs" />
                <button onClick={() => alert('Collaboration request posted successfully!')} className="px-6 py-2.5 bg-yellow-400 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer">Post Request</button>
              </div>
              <div className="liquid-card rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-lg text-emerald-400">Active Co-Builder Openings</h3>
                <div className="space-y-3">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 text-xs space-y-1">
                    <div className="font-bold">Agronomist Needed for Murang'a Irrigation Project</div>
                    <div className="text-gray-400">Looking for soil science expert for 3-month pilot.</div>
                    <button onClick={() => alert('Proposal submitted!')} className="text-yellow-400 font-semibold hover:underline cursor-pointer">Apply to Collaborate →</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'opportunities' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl">
              <h2 className="text-3xl font-black mb-3">Verified Grants, Accelerators & Competitions</h2>
              <p className="text-sm text-gray-300 max-w-2xl">Explore non-dilutive funding, innovation awards, and incubator programs across Kenya.</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: 'KeNIA National Innovation Award', org: 'Kenya National Innovation Agency', grant: 'KSh 2.5M Seed', deadline: 'Dec 15, 2026' },
                { title: 'KCIC Climate & Agrotech Fund', org: 'Kenya Climate Innovation Centre', grant: '$50,000 Equity-free', deadline: 'Jan 30, 2027' },
                { title: 'Safaricom Spark Accelerator', org: 'Safaricom PLC', grant: 'Tech Scaling + API Access', deadline: 'Feb 28, 2027' }
              ].map((opp, idx) => (
                <div key={idx} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                  <span className="px-3 py-1 bg-yellow-400/20 text-yellow-400 font-bold text-[10px] rounded-full">{opp.grant}</span>
                  <h3 className="font-bold text-lg text-white">{opp.title}</h3>
                  <p className="text-xs text-gray-400">{opp.org}</p>
                  <div className="text-xs text-slate-300 pt-2">Deadline: <strong className="text-white">{opp.deadline}</strong></div>
                  <button onClick={() => alert(`Opening application portal for ${opp.title}`)} className="w-full mt-2 py-2.5 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer">
                    Apply Now
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'ai' && (
        <section className="py-16 relative z-10">
          <div className="max-w-3xl mx-auto px-5 space-y-6">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-300 font-bold">✨</div>
                <div>
                  <h2 className="text-2xl font-black">Kenya Creates Gemini AI Assistant</h2>
                  <p className="text-xs text-gray-400">Structure problem statements, roadmap milestones, and Swahili translations.</p>
                </div>
              </div>

              <form onSubmit={handleAskAI} className="space-y-3">
                <textarea 
                  value={aiPrompt} 
                  onChange={e => setAiPrompt(e.target.value)}
                  placeholder="Describe your innovation idea or ask for a 6-month commercialization roadmap..." 
                  rows={3}
                  className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm"
                  required
                />
                <button type="submit" disabled={aiLoading} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg cursor-pointer">
                  {aiLoading ? 'Generating AI Insights...' : 'Generate AI Roadmap & Summary'}
                </button>
              </form>

              {aiOutput && (
                <div className="p-5 bg-black/40 rounded-xl border border-purple-500/30 text-xs whitespace-pre-line text-slate-200">
                  {aiOutput}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'dashboard' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-white/[0.08] backdrop-blur-[24px] p-8 rounded-3xl border border-white/15 shadow-2xl flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black">My Creative Space</h2>
                <p className="text-sm text-gray-300">Manage your published innovations, drafts, collaboration requests and saved opportunities.</p>
              </div>
              <button onClick={() => setSubmitModalOpen(true)} className="px-6 py-3 bg-yellow-400 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer">
                + Submit New Project
              </button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map(p => (
                <div key={p.id} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full">{p.status}</span>
                    <button onClick={() => setProjects(projects.filter(x => x.id !== p.id))} className="text-xs text-red-400 hover:underline cursor-pointer">Delete</button>
                  </div>
                  <h3 className="font-bold text-lg text-white">{p.title}</h3>
                  <p className="text-xs text-gray-400">{p.county} • {p.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {createsSubTab === 'admin' && (
        <section className="py-16 relative z-10">
          <div className="max-w-7xl mx-auto px-5 space-y-8">
            <div className="bg-red-950/40 border border-red-500/30 p-8 rounded-3xl backdrop-blur-2xl shadow-2xl space-y-4">
              <h2 className="text-3xl font-black text-red-400">Protected Administrator & Moderation Control Centre</h2>
              <p className="text-sm text-gray-300">Review pending project submissions, assign KIPI/KEBS verification badges, and inspect system audit logs.</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                <span className="px-3 py-1 bg-amber-500/20 text-amber-400 text-[10px] font-bold rounded-full">Pending Moderation</span>
                <h3 className="font-bold text-lg text-white">Smart Irrigation Valve</h3>
                <p className="text-xs text-gray-400">Submitted by James Kamau • Murang'a</p>
                <div className="flex gap-2 pt-3">
                  <button onClick={() => alert('Project Approved & Published!')} className="flex-1 py-2 bg-emerald-500 text-black font-bold text-xs rounded-xl shadow cursor-pointer">Approve</button>
                  <button onClick={() => alert('Changes requested from creator')} className="flex-1 py-2 bg-amber-500 text-black font-bold text-xs rounded-xl shadow cursor-pointer">Changes</button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SUBMIT PROJECT MODAL (6-STEP WORKFLOW) */}
      {submitModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="liquid-glass rounded-3xl max-w-xl w-full p-6 sm:p-8 relative shadow-2xl border border-white/20 space-y-6">
            <button onClick={() => setSubmitModalOpen(false)} className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-white cursor-pointer"><X className="w-5 h-5" /></button>
            
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h2 className="text-xl font-bold">Submit Your Creation (Step {step} of 6)</h2>
              <div className="text-xs text-yellow-400 font-semibold">100% IP Ownership Retained</div>
            </div>

            <form onSubmit={handleCreateProject} className="space-y-4">
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Project Title</label>
                    <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g. Solar Water Purifier" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">Sector / Category</label>
                      <select value={category} onChange={e => setCategory(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                        {ALL_21_SECTORS.slice(1).map(s => <option key={s} value={s} className="bg-[#0b1a2e]">{s}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 block mb-1">County</label>
                      <select value={county} onChange={e => setCounty(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                        {ALL_47_COUNTIES.slice(1).map(c => <option key={c} value={c} className="bg-[#0b1a2e]">{c}</option>)}
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Development Stage</label>
                    <select value={stage} onChange={e => setStage(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                      <option className="bg-[#0b1a2e]">Concept / Idea</option>
                      <option className="bg-[#0b1a2e]">Prototype in development</option>
                      <option className="bg-[#0b1a2e]">Prototype completed</option>
                      <option className="bg-[#0b1a2e]">Testing & Pilot</option>
                      <option className="bg-[#0b1a2e]">Operational / Commercialised</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Project Description & Problem Statement</label>
                    <textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="Describe what you are building and its impact..." rows={4} className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <label className="text-xs text-gray-400 block">Upload Media, CAD Files, or Research Papers</label>
                  <div className="border-2 border-dashed border-white/20 rounded-2xl p-6 text-center space-y-2 bg-white/5">
                    <div className="text-2xl">📁</div>
                    <div className="text-xs text-gray-300 font-semibold">Drag & drop files or click to browse</div>
                    <div className="text-[10px] text-gray-500">Supports images, PDF, CAD, MP4</div>
                  </div>
                </div>
              )}

              {step === 4 && (
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Creator Support & Collaboration Needs</label>
                    <select value={needs} onChange={e => setNeeds(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                      <option className="bg-[#0b1a2e]">Funding & Investors</option>
                      <option className="bg-[#0b1a2e]">Software & Hardware Developers</option>
                      <option className="bg-[#0b1a2e]">Manufacturing & Production Support</option>
                      <option className="bg-[#0b1a2e]">Mentorship & Research Partners</option>
                    </select>
                  </div>
                </div>
              )}

              {step === 5 && (
                <div className="space-y-4 text-xs text-gray-300">
                  <div className="p-4 bg-yellow-400/10 border border-yellow-400/30 rounded-xl space-y-2">
                    <div className="font-bold text-yellow-300">Intellectual Property Rights Declaration</div>
                    <p>You retain 100% ownership of your intellectual property. Kenya Creates publishes your work for national and international visibility under your explicit consent.</p>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer pt-2">
                    <input type="checkbox" checked={ipConfirmed} onChange={() => setIpConfirmed(!ipConfirmed)} className="w-4 h-4 accent-yellow-400" />
                    <span>I confirm I own or hold rights to this creation.</span>
                  </label>
                </div>
              )}

              {step === 6 && (
                <div className="space-y-4 text-xs">
                  <div className="p-4 bg-white/5 border border-white/10 rounded-xl space-y-2">
                    <div className="font-bold text-white text-sm">Preview: {title || 'Untitled Project'}</div>
                    <div className="text-gray-400">Category: {category} | County: {county}</div>
                    <p className="text-gray-300">{description || 'No description provided.'}</p>
                  </div>
                </div>
              )}

              <div className="flex justify-between pt-4 border-t border-white/15">
                {step > 1 ? (
                  <button type="button" onClick={() => setStep(step - 1)} className="px-5 py-2.5 rounded-xl border border-white/20 text-xs font-semibold cursor-pointer">Back</button>
                ) : <div />}

                {step < 6 ? (
                  <button type="button" onClick={() => setStep(step + 1)} className="px-6 py-2.5 rounded-xl bg-yellow-400 text-black font-bold text-xs cursor-pointer shadow-lg">Next Step →</button>
                ) : (
                  <button type="submit" className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs cursor-pointer shadow-lg">
                    Submit to National Registry
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
