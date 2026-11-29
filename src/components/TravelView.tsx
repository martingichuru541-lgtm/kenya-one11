import React, { useState } from 'react';
import { 
  Sparkles, 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  PawPrint, 
  Palmtree, 
  Mountain, 
  Binoculars, 
  X, 
  CheckCircle2, 
  ArrowRight,
  Building,
  Car,
  Compass,
  DollarSign,
  Heart,
  ShieldCheck,
  Star,
  Menu,
  Phone,
  Mail,
  Plane,
  Utensils,
  Ticket,
  Wallet,
  Layers,
  Sliders,
  Plus,
  Trash2,
  Edit3,
  Globe,
  Share2,
  Download,
  BarChart3,
  CheckSquare
} from 'lucide-react';

interface TravelViewProps {
  onOpenPayment?: (serviceName: string, amount: string) => void;
}

interface Destination {
  id: string;
  name: string;
  category: 'Safari' | 'Beach' | 'Mountain' | 'Wildlife';
  desc: string;
  price: string;
  icon: any;
  colorBg: string;
  image: string;
}

const DESTINATIONS: Destination[] = [
  { id: 'd1', name: 'Maasai Mara', category: 'Safari', desc: 'World-famous wildlife & Great Migration', price: '$320 / night', icon: PawPrint, colorBg: 'from-amber-700/40 to-amber-900/60', image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=1000' },
  { id: 'd2', name: 'Diani Beach', category: 'Beach', desc: 'White sand & turquoise waters', price: '$180 / night', icon: Palmtree, colorBg: 'from-sky-700/40 to-sky-900/60', image: 'https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=1000' },
  { id: 'd3', name: 'Mount Kenya', category: 'Mountain', desc: 'Hiking, lodges & dramatic landscapes', price: '$210 / night', icon: Mountain, colorBg: 'from-emerald-700/40 to-emerald-900/60', image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000' },
  { id: 'd4', name: 'Amboseli', category: 'Wildlife', desc: 'Elephants with Kilimanjaro views', price: '$290 / night', icon: Binoculars, colorBg: 'from-violet-700/40 to-violet-900/60', image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?q=80&w=1000' }
];

const HOTELS_LIST = [
  { id: 'h1', name: 'Giraffe Manor', location: 'Karen, Nairobi', price: '$850 / night', rating: 4.9, type: 'Boutique Hotel', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1000' },
  { id: 'h2', name: 'Sarova Mara Game Camp', location: 'Maasai Mara', price: '$340 / night', rating: 4.8, type: 'Safari Lodge', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=1000' },
  { id: 'h3', name: 'Le Leopard Beach Resort', location: 'Diani Beach', price: '$220 / night', rating: 4.7, type: 'Beach Resort', image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000' },
  { id: 'h4', name: 'Fairmount Mount Kenya Safari Club', location: 'Nanyuki', price: '$410 / night', rating: 4.9, type: 'Luxury Hotel', image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?q=80&w=1000' }
];

const OPERATORS_LIST = [
  { name: 'Bonfire Adventures', focus: 'Luxury & Group Safaris', counties: 'All 47 Counties', rating: 4.9, verified: true },
  { name: 'Bush & Coast Tours', focus: 'Mara & Diani Packages', counties: 'Nairobi, Narok, Kwale', rating: 4.8, verified: true },
  { name: 'Rift Valley Expeditions', focus: 'Mountain Climbing & Hiking', counties: 'Nakuru, Nyeri, Murang\'a', rating: 4.7, verified: true }
];

const SAFARI_PACKAGES = [
  { id: 's1', duration: '3 Days / 2 Nights', durationType: 'Short', category: 'Wildlife', title: 'Maasai Mara Classic', desc: 'Game drives, bush breakfast, and luxury tented camp in the Mara.', price: '$890' },
  { id: 's2', duration: '5 Days / 4 Nights', durationType: 'Medium', category: 'Beach', title: 'Mara + Diani Combo', desc: 'Safari adventure in Maasai Mara followed by beach relaxation in Diani.', price: '$1,650', popular: true },
  { id: 's3', duration: '7 Days / 6 Nights', durationType: 'Long', category: 'Wildlife', title: 'Grand Kenya Circuit', desc: 'Amboseli, Tsavo, Mara and the Indian Ocean coast.', price: '$2,480' },
  { id: 's4', duration: '3 Days / 2 Nights', durationType: 'Short', category: 'Adventure', title: 'Mount Kenya Hiking Weekend', desc: 'Guided trek through alpine moorlands and dramatic peaks.', price: '$720' },
  { id: 's5', duration: '6 Days / 5 Nights', durationType: 'Long', category: 'Wildlife', title: 'Samburu & Mara Explorer', desc: 'Explore northern special five species and the endless Mara plains.', price: '$2,150' },
  { id: 's6', duration: '4 Days / 3 Nights', durationType: 'Medium', category: 'Beach', title: 'Watamu Marine & Safari Getaway', desc: 'Coral reef snorkeling, dolphin safaris, and coastal luxury.', price: '$1,120' }
];

const ALL_47_COUNTIES = [
  'All Counties', 'Mombasa', 'Kwale', 'Kilifi', 'Tana River', 'Lamu', 'Taita Taveta', 'Garissa', 'Wajir', 'Mandera',
  'Marsabit', 'Isiolo', 'Meru', 'Tharaka Nithi', 'Embu', 'Kitui', 'Machakos', 'Makueni', 'Nyandarua', 'Nyeri',
  'Kirinyaga', "Murang'a", 'Kiambu', 'Turkana', 'West Pokot', 'Samburu', 'Trans Nzoia', 'Uasin Gishu', 'Elgeyo Marakwet', 'Nandi',
  'Baringo', 'Laikipia', 'Nakuru', 'Narok', 'Kajiado', 'Kericho', 'Bomet', 'Kakamega', 'Vihiga', 'Bungoma',
  'Busia', 'Siaya', 'Kisumu', 'Homa Bay', 'Migori', 'Kisii', 'Nyamira', 'Nairobi'
];

export const TravelView: React.FC<TravelViewProps> = ({ onOpenPayment }) => {
  const [travelSubTab, setTravelSubTab] = useState<'home' | 'destinations' | 'operators' | 'hotels' | 'safaris' | 'transport' | 'experiences' | 'planner' | 'ai' | 'dashboard' | 'admin' | 'business-dash' | 'affiliate-admin'>('home');
  const [selectedDestination, setSelectedDestination] = useState('Maasai Mara');
  const [travelDate, setTravelDate] = useState('2026-12-15');
  const [guests, setGuests] = useState('2 Guests');
  const [bookingModal, setBookingModal] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Safari filters state
  const [safariCategoryFilter, setSafariCategoryFilter] = useState<'All' | 'Wildlife' | 'Beach' | 'Adventure'>('All');
  const [safariDurationFilter, setSafariDurationFilter] = useState<'All' | 'Short' | 'Medium' | 'Long'>('All');

  // AI Planner state
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiOutput, setAiOutput] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Itinerary Planner state
  const [itineraryDays, setItineraryDays] = useState('7 Days');
  const [itineraryInterest, setItineraryInterest] = useState('Safari & Beach Combo');
  const [plannedItinerary, setPlannedItinerary] = useState<string[] | null>(null);

  // Affiliate Management state
  const [affiliatesList, setAffiliatesList] = useState([
    { id: 'aff-1', name: 'Bonfire Adventures Affiliate', category: 'Tour Operator', url: 'https://bonfireadventures.com/ref/kenyaone', commission: '8.5%', clicks: 1420, earnings: '$1,210' },
    { id: 'aff-2', name: 'Sarova Hotels Booking Partner', category: 'Hotel Accommodation', url: 'https://sarovahotels.com/booking?ref=k1', commission: '10.0%', clicks: 2890, earnings: '$3,450' }
  ]);
  const [newAffName, setNewAffName] = useState('');
  const [newAffUrl, setNewAffUrl] = useState('');
  const [newAffComm, setNewAffComm] = useState('8.0%');

  // Business Owner state
  const [businessListings, setBusinessListings] = useState([
    { id: 'b1', title: 'Serena Mara Tented Camp', type: 'Safari Lodge', price: '$450/night', status: 'Verified & Active' }
  ]);
  const [newBizTitle, setNewBizTitle] = useState('');
  const [newBizPrice, setNewBizPrice] = useState('');

  const handleBookPackage = (pkgName: string, priceStr: string) => {
    if (onOpenPayment) {
      onOpenPayment(`Safari / Hotel Booking: ${pkgName}`, priceStr);
    } else {
      alert(`Booking confirmed for ${pkgName}! Total: ${priceStr}`);
    }
  };

  const handleGenerateItinerary = (e: React.FormEvent) => {
    e.preventDefault();
    setPlannedItinerary([
      `Day 1: Arrival in Nairobi, check-in at Giraffe Manor, welcome dinner in Karen.`,
      `Day 2: Nairobi National Park game drive & Sheldrick Wildlife Trust elephant orphanage.`,
      `Day 3-4: Fly to Maasai Mara Game Reserve, luxury tented camp game drives (Big Five).`,
      `Day 5: Great Rift Valley scenic transfer to Lake Nakuru National Park (flamingoes & rhinos).`,
      `Day 6-7: Domestic flight to Diani Beach, Indian Ocean dhow cruise & beach relaxation.`
    ]);
  };

  const handleAskTravelAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiOutput(`Magical Kenya AI Concierge Response for "${aiPrompt}":\n\n1. Recommended Itinerary: Best experienced during the Wildebeest Migration (July-October) or sunny December coast.\n2. Logistics & eTA: All international visitors require an Electronic Travel Authorisation (eTA) prior to boarding.\n3. Accommodation Match: Sarova Mara Camp paired with Leopard Beach Resort in Diani.`);
      setAiLoading(false);
    }, 800);
  };

  const handleAddAffiliate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAffName || !newAffUrl) return;
    setAffiliatesList([
      ...affiliatesList,
      { id: `aff-${Date.now()}`, name: newAffName, category: 'Tour Partner', url: newAffUrl, commission: newAffComm, clicks: 0, earnings: '$0' }
    ]);
    setNewAffName('');
    setNewAffUrl('');
    alert('Affiliate partner successfully added and tracking enabled!');
  };

  const filteredSafaris = SAFARI_PACKAGES.filter((pkg: any) => {
    const matchCat = safariCategoryFilter === 'All' || pkg.category === safariCategoryFilter;
    const matchDur = safariDurationFilter === 'All' || pkg.durationType === safariDurationFilter;
    return matchCat && matchDur;
  });

  return (
    <div className="min-h-screen bg-[#1B2E43] text-white font-sans relative overflow-hidden selection:bg-[#FFD000] selection:text-black">
      {/* Background ambient glows */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-10 right-1/4 w-80 h-80 bg-emerald-400/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* ===================== TRAVEL & TOURISM SECONDARY HEADER ===================== */}
      <div className="sticky top-16 z-40 bg-[#17283B]/95 backdrop-blur-[24px] border-b border-white/15 shadow-xl">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-5 text-xs font-bold">
            <span className="text-[#FFD000] tracking-wider uppercase flex items-center gap-1.5"><Compass className="w-4 h-4" /> KENYAONE TOURISM</span>
            <button onClick={() => setTravelSubTab('home')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'home' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Discover</button>
            <button onClick={() => setTravelSubTab('destinations')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'destinations' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Counties & Parks</button>
            <button onClick={() => setTravelSubTab('operators')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'operators' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Tour Guides</button>
            <button onClick={() => setTravelSubTab('hotels')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'hotels' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Hotels</button>
            <button onClick={() => setTravelSubTab('safaris')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'safaris' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Safaris</button>
            <button onClick={() => setTravelSubTab('transport')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'transport' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Transport</button>
            <button onClick={() => setTravelSubTab('planner')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'planner' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Itinerary Planner</button>
            <button onClick={() => setTravelSubTab('ai')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'ai' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Travel AI</button>
            <button onClick={() => setTravelSubTab('dashboard')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'dashboard' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>My Travel</button>
            <button onClick={() => setTravelSubTab('business-dash')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'business-dash' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Business Portal</button>
            <button onClick={() => setTravelSubTab('affiliate-admin')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'affiliate-admin' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Affiliates</button>
            <button onClick={() => setTravelSubTab('admin')} className={`transition pb-1 whitespace-nowrap ${travelSubTab === 'admin' ? 'text-[#FFD000] border-b-2 border-[#FFD000]' : 'text-gray-300 hover:text-white'}`}>Admin</button>
          </div>
        </div>
      </div>

      {travelSubTab === 'home' && (
        <>
          <section className="pt-24 pb-16 relative overflow-hidden" style={{
            background: `linear-gradient(135deg, rgba(27,46,67,0.92) 0%, rgba(37,56,74,0.85) 50%, rgba(27,46,67,0.92) 100%), url('https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2000') center/cover no-repeat`
          }}>
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-5">
              <div className="max-w-2xl mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-sm mb-6">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                  Magical Kenya Travel & Safaris Marketplace
                </div>
                <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5 text-white">
                  Discover Kenya.<br />
                  <span className="bg-gradient-to-r from-[#FFD000] to-[#F5B800] bg-clip-text text-transparent">Experience the Extraordinary.</span>
                </h1>
                <p className="text-lg text-gray-300">From the Maasai Mara savannahs to the white sandy beaches of Diani, plan your dream Kenyan getaway.</p>
              </div>

              {/* Search Widget */}
              <div className="bg-[#25384A]/80 backdrop-blur-[24px] p-6 rounded-3xl border border-white/15 shadow-2xl grid sm:grid-cols-4 gap-4 items-center">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Destination / County</label>
                  <select value={selectedDestination} onChange={e => setSelectedDestination(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs">
                    <option className="bg-[#1B2E43]" value="Maasai Mara">Maasai Mara</option>
                    <option className="bg-[#1B2E43]" value="Diani Beach">Diani Beach</option>
                    <option className="bg-[#1B2E43]" value="Mount Kenya">Mount Kenya</option>
                    <option className="bg-[#1B2E43]" value="Amboseli">Amboseli</option>
                    <option className="bg-[#1B2E43]" value="Nairobi City">Nairobi City</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Travel Date</label>
                  <input type="date" value={travelDate} onChange={e => setTravelDate(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Guests & Travelers</label>
                  <select value={guests} onChange={e => setGuests(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs">
                    <option className="bg-[#1B2E43]" value="1 Guest">1 Guest</option>
                    <option className="bg-[#1B2E43]" value="2 Guests">2 Guests</option>
                    <option className="bg-[#1B2E43]" value="Family (4+)">Family (4+)</option>
                    <option className="bg-[#1B2E43]" value="Group Tour">Group Tour</option>
                  </select>
                </div>
                <div>
                  <button onClick={() => setTravelSubTab('safaris')} className="w-full h-11 mt-5 bg-gradient-to-r from-[#FFD000] to-[#F5B800] text-[#1B2E43] font-bold text-xs rounded-xl shadow-lg hover:from-yellow-300 transition cursor-pointer">
                    Search Packages
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Destinations Grid */}
          <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-white">Top Kenyan Destinations</h2>
                <p className="text-sm text-gray-400">Explore world-renowned parks, beaches and mountains.</p>
              </div>
              <button onClick={() => setTravelSubTab('destinations')} className="text-xs font-bold text-yellow-400 hover:underline flex items-center gap-1">View All 47 Counties →</button>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {DESTINATIONS.map(d => {
                const Icon = d.icon;
                return (
                  <div key={d.id} className="liquid-card rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between group cursor-pointer" onClick={() => setTravelSubTab('safaris')}>
                    <div className="h-48 relative overflow-hidden">
                      <img src={d.image} alt={d.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1B2E43] via-transparent to-transparent"></div>
                      <span className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold text-yellow-300 border border-white/20 flex items-center gap-1">
                        <Icon className="w-3 h-3" /> {d.category}
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="font-bold text-lg text-white">{d.name}</h3>
                      <p className="text-xs text-gray-300">{d.desc}</p>
                      <div className="flex justify-between items-center pt-2 border-t border-white/10">
                        <span className="text-yellow-400 font-bold text-sm">{d.price}</span>
                        <span className="text-xs text-yellow-300 font-bold">Explore →</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {travelSubTab === 'destinations' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl space-y-4">
            <h2 className="text-3xl font-black text-white">All 47 Counties Tourism Discovery</h2>
            <p className="text-sm text-gray-300 max-w-2xl">Discover tourism attractions, wildlife parks, and cultural heritage across every county in Kenya.</p>
          </div>
          <div className="grid sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {ALL_47_COUNTIES.filter(c => c !== 'All Counties').map((c, i) => (
              <div key={i} className="liquid-card p-4 rounded-xl flex items-center justify-between cursor-pointer hover:border-yellow-400/50" onClick={() => alert(`Exploring tourism in ${c} County`)}>
                <span className="font-bold text-sm text-white">{c} County</span>
                <span className="text-xs text-yellow-400">Discover →</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {travelSubTab === 'operators' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl">
            <h2 className="text-3xl font-black text-white mb-2">Verified Tour Guides & Safari Operators</h2>
            <p className="text-sm text-gray-300">KATO-certified professional safari guides and tour companies.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {OPERATORS_LIST.map((op, i) => (
              <div key={i} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full">KATO Verified</span>
                <h3 className="font-bold text-lg text-white">{op.name}</h3>
                <p className="text-xs text-yellow-400">{op.focus}</p>
                <p className="text-xs text-gray-400">Operating Counties: {op.counties}</p>
                <button onClick={() => alert(`Contacting ${op.name}`)} className="w-full py-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs rounded-xl shadow cursor-pointer">
                  Contact Operator
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {travelSubTab === 'hotels' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl">
            <h2 className="text-3xl font-black text-white mb-2">Hotels, Lodges & Beach Resorts Marketplace</h2>
            <p className="text-sm text-gray-300 max-w-2xl">Browse and book luxury hotels, tented camps, and coastal resorts.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {HOTELS_LIST.map(h => (
              <div key={h.id} className="liquid-card rounded-2xl overflow-hidden shadow-xl flex flex-col justify-between">
                <div className="h-44 relative"><img src={h.image} alt={h.name} className="w-full h-full object-cover" /></div>
                <div className="p-4 space-y-2">
                  <h3 className="font-bold text-base text-white">{h.name}</h3>
                  <p className="text-xs text-gray-400">{h.location}</p>
                  <div className="flex justify-between items-center pt-2 border-t border-white/10">
                    <span className="text-yellow-400 font-bold text-sm">{h.price}</span>
                    <button onClick={() => handleBookPackage(h.name, h.price)} className="px-3 py-1 bg-yellow-400 text-black text-xs font-bold rounded-lg cursor-pointer">Book Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {travelSubTab === 'safaris' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6">
            <h2 className="text-3xl font-black text-white">Featured Safari Packages & Wildlife Tours</h2>
            <div className="flex flex-wrap gap-4 pt-2 border-t border-white/10">
              <div className="space-y-1">
                <span className="text-xs text-gray-400 font-semibold uppercase block">Category</span>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Wildlife', 'Beach', 'Adventure'].map(cat => (
                    <button key={cat} onClick={() => setSafariCategoryFilter(cat as any)} className={`px-4 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${safariCategoryFilter === cat ? 'bg-yellow-400 text-black' : 'bg-white/10 text-white'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {filteredSafaris.map(pkg => (
              <div key={pkg.id} className={`liquid-card rounded-2xl p-6 shadow-xl flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 hover:scale-[1.02] hover:shadow-2xl hover:border-yellow-400/50 ${pkg.popular ? 'border-yellow-400/50' : ''}`}>
                <div className="space-y-3">
                  <div className="text-yellow-400 text-xs font-semibold">{pkg.duration}</div>
                  <h3 className="text-xl font-bold text-white">{pkg.title}</h3>
                  <p className="text-gray-400 text-sm">{pkg.desc}</p>
                </div>
                <div className="flex items-center justify-between pt-6 mt-4 border-t border-white/10">
                  <div className="text-2xl font-black text-yellow-400">{pkg.price}</div>
                  <button onClick={() => handleBookPackage(pkg.title, pkg.price)} className="px-5 py-2.5 rounded-full text-xs font-bold bg-gradient-to-r from-yellow-400 to-amber-500 text-black shadow cursor-pointer">
                    Book Package
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {travelSubTab === 'transport' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl">
            <h2 className="text-3xl font-black text-white mb-2">Safari Vehicles & Airport Transfers</h2>
            <p className="text-sm text-gray-300">Rent 4x4 safari Land Cruisers, tour vans, or arrange VIP airport transfers.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {['Extended 4x4 Safari Land Cruiser', 'Executive Safari Van (Pop-up Roof)', 'Airport VIP Chauffeur Transfer'].map((v, i) => (
              <div key={i} className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
                <div className="h-36 bg-gradient-to-br from-amber-700/40 to-yellow-900/60 rounded-xl flex items-center justify-center text-amber-300 font-bold">🚙 Transport</div>
                <h3 className="font-bold text-lg text-white">{v}</h3>
                <p className="text-xs text-gray-400">Includes professional licensed safari driver-guide and fuel options.</p>
                <button onClick={() => alert(`Booking transport: ${v}`)} className="w-full py-2 bg-yellow-400 text-black font-bold text-xs rounded-xl shadow cursor-pointer">Reserve Vehicle</button>
              </div>
            ))}
          </div>
        </section>
      )}

      {travelSubTab === 'planner' && (
        <section className="py-16 relative z-10 max-w-3xl mx-auto px-5 space-y-6">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl space-y-4">
            <h2 className="text-3xl font-black text-white">Personal Itinerary Builder</h2>
            <p className="text-sm text-gray-300">Generate a custom multi-day travel schedule across Kenya based on your duration and interests.</p>

            <form onSubmit={handleGenerateItinerary} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Duration</label>
                  <select value={itineraryDays} onChange={e => setItineraryDays(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs">
                    <option className="bg-[#1B2E43]" value="3 Days">3 Days</option>
                    <option className="bg-[#1B2E43]" value="5 Days">5 Days</option>
                    <option className="bg-[#1B2E43]" value="7 Days">7 Days</option>
                    <option className="bg-[#1B2E43]" value="10 Days+">10 Days+</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Travel Style</label>
                  <select value={itineraryInterest} onChange={e => setItineraryInterest(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs">
                    <option className="bg-[#1B2E43]" value="Safari & Beach Combo">Safari & Beach Combo</option>
                    <option className="bg-[#1B2E43]" value="Pure Wildlife Safari">Pure Wildlife Safari</option>
                    <option className="bg-[#1B2E43]" value="Coastal Relaxation">Coastal Relaxation</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold rounded-xl shadow cursor-pointer">Generate Itinerary</button>
            </form>

            {plannedItinerary && (
              <div className="p-5 bg-black/40 rounded-xl border border-yellow-400/30 space-y-2 text-xs">
                <div className="font-bold text-yellow-300 text-sm">Your Tailored Kenyan Itinerary</div>
                {plannedItinerary.map((step, idx) => (
                  <div key={idx} className="text-slate-200 py-1 border-b border-white/5">{step}</div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {travelSubTab === 'ai' && (
        <section className="py-16 relative z-10 max-w-3xl mx-auto px-5 space-y-6">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl space-y-4">
            <h2 className="text-2xl font-black text-white">Magical Kenya AI Concierge</h2>
            <form onSubmit={handleAskTravelAI} className="space-y-3">
              <textarea value={aiPrompt} onChange={e => setAiPrompt(e.target.value)} placeholder="Ask about eTA, wildlife migration, or safari lodges..." rows={3} className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
              <button type="submit" disabled={aiLoading} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-xs rounded-xl shadow cursor-pointer">
                {aiLoading ? 'Consulting Travel AI...' : 'Ask Travel Concierge'}
              </button>
            </form>
            {aiOutput && <div className="p-5 bg-black/40 rounded-xl border border-purple-500/30 text-xs whitespace-pre-line text-slate-200">{aiOutput}</div>}
          </div>
        </section>
      )}

      {travelSubTab === 'dashboard' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-black text-white">My Travel Wallet & Bookings</h2>
              <p className="text-sm text-gray-300">View confirmed safaris, hotel reservations, and saved itineraries.</p>
            </div>
            <button onClick={() => setTravelSubTab('planner')} className="px-6 py-3 bg-yellow-400 text-black font-bold text-xs rounded-xl shadow cursor-pointer">+ Plan New Trip</button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="liquid-card rounded-2xl p-6 shadow-xl space-y-3">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full">Confirmed Booking</span>
              <h3 className="font-bold text-lg text-white">Maasai Mara Classic Safari</h3>
              <p className="text-xs text-gray-400">Dates: Dec 15 - Dec 18, 2026 • 2 Guests</p>
              <div className="text-yellow-400 font-bold">$890 Paid</div>
            </div>
          </div>
        </section>
      )}

      {/* ===================== BUSINESS OWNER DASHBOARD ===================== */}
      {travelSubTab === 'business-dash' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl space-y-4">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-white">Tourism Business Owner Dashboard</h2>
                <p className="text-sm text-gray-300">Manage your hotel rooms, safari packages, fleet vehicles, and customer bookings.</p>
              </div>
              <span className="px-4 py-1.5 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full">Verified Business Account</span>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4">
              <h3 className="text-lg font-bold text-white">Add New Business Listing or Package</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <input type="text" value={newBizTitle} onChange={e => setNewBizTitle(e.target.value)} placeholder="Listing Title (e.g. Luxury Mara Camp)" className="h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" />
                <input type="text" value={newBizPrice} onChange={e => setNewBizPrice(e.target.value)} placeholder="Price (e.g. $400/night)" className="h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" />
                <button onClick={() => { if (newBizTitle) { setBusinessListings([...businessListings, { id: `b-${Date.now()}`, title: newBizTitle, type: 'Lodge', price: newBizPrice || '$300/night', status: 'Pending Review' }]); setNewBizTitle(''); setNewBizPrice(''); alert('Listing submitted successfully!'); }}} className="h-11 bg-yellow-400 text-black font-bold text-xs rounded-xl cursor-pointer">
                  Publish Listing
                </button>
              </div>
            </div>

            <div className="space-y-3 pt-4">
              <h3 className="text-sm font-bold text-yellow-400">My Active Listings ({businessListings.length})</h3>
              {businessListings.map(b => (
                <div key={b.id} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/10">
                  <div>
                    <div className="font-bold text-sm text-white">{b.title}</div>
                    <div className="text-xs text-gray-400">{b.type} • {b.price}</div>
                  </div>
                  <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full">{b.status}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===================== AFFILIATE MANAGEMENT SYSTEM ===================== */}
      {travelSubTab === 'affiliate-admin' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-3xl font-black text-white">Affiliate Partner Management System</h2>
                <p className="text-sm text-gray-300">Add and manage third-party tourism partners, tracking URLs, and commission percentages.</p>
              </div>
              <span className="px-4 py-1.5 bg-yellow-400/20 text-yellow-300 text-xs font-bold rounded-full">Affiliate Program Active</span>
            </div>

            <form onSubmit={handleAddAffiliate} className="space-y-4 bg-black/30 p-6 rounded-2xl border border-white/10">
              <h3 className="text-sm font-bold text-yellow-400">Register New Affiliate Partner</h3>
              <div className="grid sm:grid-cols-3 gap-4">
                <input type="text" value={newAffName} onChange={e => setNewAffName(e.target.value)} placeholder="Partner Name (e.g. Mara Intrepids Camp)" className="h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" required />
                <input type="url" value={newAffUrl} onChange={e => setNewAffUrl(e.target.value)} placeholder="Affiliate Tracking URL (https://...)" className="h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" required />
                <input type="text" value={newAffComm} onChange={e => setNewAffComm(e.target.value)} placeholder="Commission % (e.g. 10%)" className="h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" />
              </div>
              <button type="submit" className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs rounded-xl shadow cursor-pointer">
                Add Affiliate Partner
              </button>
            </form>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-white">Active Affiliate Partners ({affiliatesList.length})</h3>
              {affiliatesList.map(a => (
                <div key={a.id} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-white/5 rounded-xl border border-white/10 gap-3">
                  <div>
                    <div className="font-bold text-sm text-yellow-300">{a.name}</div>
                    <div className="text-xs text-gray-400">{a.category} • URL: <span className="text-sky-300">{a.url}</span></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right text-xs">
                      <div className="text-emerald-400 font-bold">Commission: {a.commission}</div>
                      <div className="text-gray-400">{a.clicks} Clicks • Earned: {a.earnings}</div>
                    </div>
                    <button onClick={() => setAffiliatesList(affiliatesList.filter(x => x.id !== a.id))} className="text-xs text-red-400 hover:underline">Remove</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {travelSubTab === 'admin' && (
        <section className="py-16 relative z-10 max-w-7xl mx-auto px-5 space-y-8">
          <div className="bg-red-950/40 border border-red-500/30 p-8 rounded-3xl backdrop-blur-2xl shadow-2xl space-y-4">
            <h2 className="text-3xl font-black text-red-400">Tourism Administration Control Dashboard</h2>
            <p className="text-sm text-gray-300">Verify tour operators, approve business listings, monitor affiliate commissions, and manage bookings.</p>
          </div>
        </section>
      )}
    </div>
  );
};
