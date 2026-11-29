import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  ExternalLink, 
  MapPin, 
  Users, 
  Landmark, 
  Scale, 
  Award, 
  Briefcase, 
  ChevronRight, 
  Bot, 
  Sparkles, 
  Layers, 
  Sliders, 
  Plus, 
  Trash2, 
  Edit3, 
  Globe, 
  Phone, 
  Mail,
  BookOpen,
  FileCheck
} from 'lucide-react';

interface GovernmentViewProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
}

const ALL_47_COUNTIES = [
  { id: 1, name: 'Mombasa', governor: 'Abdulswamad Nassir', capital: 'Mombasa City', population: '1.2M', wards: 30, website: 'https://mombasa.go.ke' },
  { id: 2, name: 'Kwale', governor: 'Fatma Achani', capital: 'Kwale', population: '866k', wards: 20, website: 'https://kwale.go.ke' },
  { id: 3, name: 'Kilifi', governor: 'Gideon Mung\'aro', capital: 'Kilifi', population: '1.45M', wards: 35, website: 'https://kilifi.go.ke' },
  { id: 4, name: 'Tana River', governor: 'Dhadho Godhana', capital: 'Hola', population: '315k', wards: 15, website: 'https://tanariver.go.ke' },
  { id: 5, name: 'Lamu', governor: 'Timamy Issa', capital: 'Lamu', population: '143k', wards: 10, website: 'https://lamu.go.ke' },
  { id: 6, name: 'Taita Taveta', governor: 'Andrew Mwadime', capital: 'Voi / Wundanyi', population: '340k', wards: 20, website: 'https://taitataveta.go.ke' },
  { id: 7, name: 'Garissa', governor: 'Nathif Jama', capital: 'Garissa', population: '841k', wards: 30, website: 'https://garissa.go.ke' },
  { id: 8, name: 'Wajir', governor: 'Ahmed Abdullahi Jiir', capital: 'Wajir', population: '781k', wards: 30, website: 'https://wajir.go.ke' },
  { id: 9, name: 'Mandera', governor: 'Mohamed Adan Khalif', capital: 'Mandera', population: '867k', wards: 30, website: 'https://mandera.go.ke' },
  { id: 10, name: 'Marsabit', governor: 'Mohamud Ali', capital: 'Marsabit', population: '459k', wards: 20, website: 'https://marsabit.go.ke' },
  { id: 11, name: 'Isiolo', governor: 'Abdi Guyo', capital: 'Isiolo', population: '268k', wards: 10, website: 'https://isiolo.go.ke' },
  { id: 12, name: 'Meru', governor: 'Kawira Mwangaza', capital: 'Meru', population: '1.54M', wards: 45, website: 'https://meru.go.ke' },
  { id: 13, name: 'Tharaka-Nithi', governor: 'Muthomi Njuki', capital: 'Kathwana', population: '393k', wards: 15, website: 'https://tharakanithi.go.ke' },
  { id: 14, name: 'Embu', governor: 'Cecily Mbarire', capital: 'Embu', population: '608k', wards: 20, website: 'https://embu.go.ke' },
  { id: 15, name: 'Kitui', governor: 'Julius Malombe', capital: 'Kitui', population: '1.13M', wards: 40, website: 'https://kitui.go.ke' },
  { id: 16, name: 'Machakos', governor: 'Wavinya Ndeti', capital: 'Machakos', population: '1.42M', wards: 40, website: 'https://machakos.go.ke' },
  { id: 17, name: 'Makueni', governor: 'Mutula Kilonzo Jr.', capital: 'Wote', population: '987k', wards: 30, website: 'https://makueni.go.ke' },
  { id: 18, name: 'Nyandarua', governor: 'Badilisha Kiarie', capital: 'Ol Kalou', population: '638k', wards: 25, website: 'https://nyandarua.go.ke' },
  { id: 19, name: 'Nyeri', governor: 'Mutahi Kahiga', capital: 'Nyeri', population: '759k', wards: 30, website: 'https://nyeri.go.ke' },
  { id: 20, name: 'Kirinyaga', governor: 'Anne Waiguru', capital: 'Kerugoya / Kutus', population: '610k', wards: 20, website: 'https://kirinyaga.go.ke' },
  { id: 21, name: "Murang'a", governor: 'Irungu Kang\'ata', capital: 'Murang\'a', population: '1.05M', wards: 35, website: 'https://muranga.go.ke' },
  { id: 22, name: 'Kiambu', governor: 'Kimani Wamatangi', capital: 'Kiambu', population: '2.41M', wards: 60, website: 'https://kiambu.go.ke' },
  { id: 23, name: 'Turkana', governor: 'Jeremiah Lomorukai', capital: 'Lodwar', population: '926k', wards: 30, website: 'https://turkana.go.ke' },
  { id: 24, name: 'West Pokot', governor: 'Simon Kachapin', capital: 'Kapenguria', population: '621k', wards: 20, website: 'https://westpokot.go.ke' },
  { id: 25, name: 'Samburu', governor: 'Jonathan Lelelti', capital: 'Maralal', population: '310k', wards: 15, website: 'https://samburu.go.ke' },
  { id: 26, name: 'Trans Nzoia', governor: 'George Natembeya', capital: 'Kitale', population: '990k', wards: 25, website: 'https://transnzoia.go.ke' },
  { id: 27, name: 'Uasin Gishu', governor: 'Jonathan Bii', capital: 'Eldoret', population: '1.16M', wards: 30, website: 'https://uasingishu.go.ke' },
  { id: 28, name: 'Elgeyo-Marakwet', governor: 'Wesley Korir', capital: 'Iten', population: '454k', wards: 20, website: 'https://elgeyomarakwet.go.ke' },
  { id: 29, name: 'Nandi', governor: 'Stephen Sang', capital: 'Kapsabet', population: '885k', wards: 30, website: 'https://nandi.go.ke' },
  { id: 30, name: 'Baringo', governor: 'Benjamin Cheboi', capital: 'Kabarnet', population: '666k', wards: 30, website: 'https://baringo.go.ke' },
  { id: 31, name: 'Laikipia', governor: 'Joshua Irungu', capital: 'Nanyuki / Rumuruti', population: '518k', wards: 15, website: 'https://laikipia.go.ke' },
  { id: 32, name: 'Nakuru', governor: 'Susan Kihika', capital: 'Nakuru City', population: '2.16M', wards: 55, website: 'https://nakuru.go.ke' },
  { id: 33, name: 'Narok', governor: 'Patrick Ole Ntutu', capital: 'Narok', population: '1.15M', wards: 30, website: 'https://narok.go.ke' },
  { id: 34, name: 'Kajiado', governor: 'Joseph ole Lenku', capital: 'Kajiado', population: '1.11M', wards: 25, website: 'https://kajiado.go.ke' },
  { id: 35, name: 'Kericho', governor: 'Ezekiel Mutai', capital: 'Kericho', population: '901k', wards: 30, website: 'https://kericho.go.ke' },
  { id: 36, name: 'Bomet', governor: 'Hillary Barchok', capital: 'Bomet', population: '875k', wards: 25, website: 'https://bomet.go.ke' },
  { id: 37, name: 'Kakamega', governor: 'Fernandes Barasa', capital: 'Kakamega', population: '1.86M', wards: 60, website: 'https://kakamega.go.ke' },
  { id: 38, name: 'Vihiga', governor: 'Wilbur Ottichilo', capital: 'Mbale', population: '590k', wards: 20, website: 'https://vihiga.go.ke' },
  { id: 39, name: 'Bungoma', governor: 'Kenneth Lusaka', capital: 'Bungoma', population: '1.67M', wards: 45, website: 'https://bungoma.go.ke' },
  { id: 40, name: 'Busia', governor: 'Paul Otuoma', capital: 'Busia', population: '893k', wards: 35, website: 'https://busia.go.ke' },
  { id: 41, name: 'Siaya', governor: 'James Orengo', capital: 'Siaya', population: '993k', wards: 30, website: 'https://siaya.go.ke' },
  { id: 42, name: 'Kisumu', governor: 'Anyang\' Nyong\'o', capital: 'Kisumu City', population: '1.15M', wards: 35, website: 'https://kisumu.go.ke' },
  { id: 43, name: 'Homa Bay', governor: 'Gladys Wanga', capital: 'Homa Bay', population: '1.13M', wards: 40, website: 'https://homabay.go.ke' },
  { id: 44, name: 'Migori', governor: 'Ochillo Ayacko', capital: 'Migori', population: '1.11M', wards: 40, website: 'https://migori.go.ke' },
  { id: 45, name: 'Kisii', governor: 'Simba Arati', capital: 'Kisii', population: '1.26M', wards: 45, website: 'https://kisii.go.ke' },
  { id: 46, name: 'Nyamira', governor: 'Amos Nyaribo', capital: 'Nyamira', population: '605k', wards: 20, website: 'https://nyamira.go.ke' },
  { id: 47, name: 'Nairobi City', governor: 'Johnson Sakaja', capital: 'Nairobi City (Capital)', population: '4.39M', wards: 85, website: 'https://nairobi.go.ke' }
];

const EXECUTIVE_INSTITUTIONS = [
  { name: 'Office of the President', leader: 'H.E. Dr. William Samoei Ruto', mandate: 'Head of State and Government, Commander-in-Chief of the Kenya Defence Forces.', website: 'https://president.go.ke' },
  { name: 'Office of the Deputy President', leader: 'H.E. Prof. Kithure Kindiki', mandate: 'Principal assistant to the President in execution of executive functions.', website: 'https://deputypresident.go.ke' },
  { name: 'Prime Cabinet Secretary & Ministry of Foreign Affairs', leader: 'Hon. Musalia Mudavadi', mandate: 'Coordinating government ministries, state departments, and international relations.', website: 'https://mfa.go.ke' },
  { name: 'The National Treasury & Economic Planning', leader: 'Hon. Prof. Njuguna Ndung\'u', mandate: 'Formulating national economic policy, budgeting, and public finance management.', website: 'https://treasury.go.ke' },
  { name: 'Ministry of Interior & National Administration', leader: 'Hon. Kithure Kindiki', mandate: 'Internal security, immigration, civil registration, and national government administration.', website: 'https://interior.go.ke' }
];

const CONSTITUTIONAL_COMMISSIONS = [
  { name: 'Independent Electoral and Boundaries Commission (IEBC)', mandate: 'Conducting elections and referenda, delimitation of constituencies and wards.', website: 'https://iebc.or.ke' },
  { name: 'Ethics and Anti-Corruption Commission (EACC)', mandate: 'Combating corruption, economic crime, and enforcing ethics in public service.', website: 'https://eacc.go.ke' },
  { name: 'Teachers Service Commission (TSC)', mandate: 'Registration, employment, deployment, and discipline of teachers in public institutions.', website: 'https://tsc.go.ke' },
  { name: 'National Land Commission (NLC)', mandate: 'Managing public land, advising on national land use, and investigating historical land injustices.', website: 'https://landcommission.go.ke' },
  { name: 'Public Service Commission (PSC)', mandate: 'Establishing and abolishing offices in the public service and appointing public officers.', website: 'https://publicservice.go.ke' }
];

const REGULATORY_AUTHORITIES = [
  { name: 'Central Bank of Kenya (CBK)', sector: 'Finance & Banking', mandate: 'Formulating monetary policy, issuing currency, and regulating financial institutions.', website: 'https://centralbank.go.ke' },
  { name: 'Kenya Revenue Authority (KRA)', sector: 'Tax & Revenue', mandate: 'Assessment, collection, and accounting of all national revenues.', website: 'https://kra.go.ke' },
  { name: 'Communications Authority of Kenya (CA)', sector: 'ICT & Telecom', mandate: 'Regulating telecommunications, broadcasting, postal services, and spectrum.', website: 'https://ca.go.ke' },
  { name: 'Energy and Petroleum Regulatory Authority (EPRA)', sector: 'Energy', mandate: 'Regulating electrical power, petroleum, and renewable energy sectors.', website: 'https://epra.go.ke' },
  { name: 'Capital Markets Authority (CMA)', sector: 'Capital Markets', mandate: 'Licensing and regulating capital markets, stock exchange, and collective investments.', website: 'https://cma.or.ke' }
];

const GOVERNMENT_SERVICES_LIST = [
  { id: 's1', name: 'eCitizen Portal Services', category: 'Identity & Immigration', desc: 'Apply for Kenyan passports, birth certificates, IDs, and certificates of good conduct.', fees: 'Varies', time: '3 - 5 days', link: 'https://ecitizen.go.ke' },
  { id: 's2', name: 'KRA iTax & Tax Compliance', category: 'Taxation & Revenue', desc: 'File monthly PAYE, VAT, income tax returns, and apply for Tax Compliance Certificates.', fees: 'Free filing', time: 'Instant', link: 'https://itax.kra.go.ke' },
  { id: 's3', name: 'NTSA TIMS Motor Vehicle Services', category: 'Transport & Driving', desc: 'Transfer vehicle ownership (logbook), apply for smart driving licenses, and book vehicle inspections.', fees: 'Varies by vehicle CC', time: '24 hours', link: 'https://tims.ntsa.go.ke' },
  { id: 's4', name: 'Business Registration Service (BRS)', category: 'Business & Trade', desc: 'Register private limited companies, partnerships, business names, and search company records.', fees: 'KES 950 upwards', time: '24 - 48 hours', link: 'https://brs.go.ke' },
  { id: 's5', name: 'National Land Information System (ArdhiSas', category: 'Land & Property', desc: 'Perform online land searches, transfers, stamp duty payments, and lease registrations.', fees: 'KES 500 search fee', time: 'Instant / 1 day', link: 'https://ardhisasa.lands.go.ke' }
];

export const GovernmentView: React.FC<GovernmentViewProps> = ({ onOpenPayment }) => {
  const [govTab, setGovTab] = useState<'explorer' | 'services' | 'admin'>('explorer');
  const [explorerSection, setExplorerSection] = useState<'executive' | 'parliament' | 'judiciary' | 'commissions' | 'independent' | 'regulatory' | 'agencies' | 'corporations' | 'counties' | 'grassroots' | 'oversight'>('executive');
  const [selectedCounty, setSelectedCounty] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // AI Assistant State
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);

  // Admin Custom State
  const [customInstitutions, setCustomInstitutions] = useState([
    { id: 'c1', name: 'National Drought Management Authority', category: 'Agency', mandate: 'Establishing mechanisms for drought preparedness and resilience.', website: 'https://ndma.go.ke' }
  ]);
  const [newInstName, setNewInstName] = useState('');
  const [newInstCat, setNewInstCat] = useState('Agency');
  const [newInstMandate, setNewInstMandate] = useState('');

  const handleAddInstitution = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newInstName) return;
    setCustomInstitutions([
      ...customInstitutions,
      { id: `inst-${Date.now()}`, name: newInstName, category: newInstCat, mandate: newInstMandate || 'Government institution.', website: 'https://www.go.ke' }
    ]);
    setNewInstName('');
    setNewInstMandate('');
    alert('Institution successfully added to Governance Explorer database!');
  };

  const handleAskGovernanceAI = (e: React.FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setAiLoading(true);
    setTimeout(() => {
      setAiResponse(`Magical Kenya Governance AI Response for "${aiPrompt}":\n\n1. Institutional Mandate: This institution operates under the Constitution of Kenya and specific Acts of Parliament.\n2. Citizen Access: You can access their official portal directly through KenyaOne links or visit their headquarters in Nairobi / County offices.\n3. Oversight: Public accountability is enforced through the Office of the Auditor-General and relevant Parliamentary Committees.`);
      setAiLoading(false);
    }, 700);
  };

  return (
    <div className="min-h-screen bg-[#1B2E43] text-white font-sans antialiased pb-24 relative overflow-hidden">
      
      {/* Background ambient glows */}
      <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-[140px] pointer-events-none"></div>

      {/* ===================== GOVERNANCE SECONDARY HEADER ===================== */}
      <div className="sticky top-16 z-40 bg-[#17283B]/95 backdrop-blur-[24px] border-b border-white/15 shadow-xl">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between">
          <div className="flex items-center space-x-6 text-xs sm:text-sm font-bold">
            <span className="text-[#FFD000] tracking-wider uppercase flex items-center gap-1.5"><Landmark className="w-4 h-4" /> KENYA GOVERNANCE SYSTEM</span>
            <button 
              onClick={() => { setGovTab('explorer'); setSelectedCounty(null); }}
              className={`px-3.5 py-1.5 rounded-lg transition ${govTab === 'explorer' ? 'bg-[#FFD000] text-[#1B2E43] font-black shadow-md' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              Governance Explorer
            </button>
            <button 
              onClick={() => { setGovTab('services'); setSelectedCounty(null); }}
              className={`px-3.5 py-1.5 rounded-lg transition ${govTab === 'services' ? 'bg-[#FFD000] text-[#1B2E43] font-black shadow-md' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              Government Services
            </button>
            <button 
              onClick={() => { setGovTab('admin'); setSelectedCounty(null); }}
              className={`px-3.5 py-1.5 rounded-lg transition ${govTab === 'admin' ? 'bg-[#FFD000] text-[#1B2E43] font-black shadow-md' : 'text-gray-300 hover:text-white hover:bg-white/10'}`}
            >
              Admin Management
            </button>
          </div>

          <div className="hidden md:flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-[11px] text-gray-300 font-medium">All 47 Counties Active</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 pt-10 space-y-10 relative z-10">

        {/* HERO BANNER */}
        <div className="bg-[#25384A]/80 backdrop-blur-2xl p-8 sm:p-10 rounded-3xl border border-white/15 shadow-2xl space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-xs font-semibold">
            <ShieldCheck className="w-4 h-4 text-[#FFD000]" />
            <span>Official Digital Republic of Kenya Directory</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
            Kenya Governance & <span className="bg-gradient-to-r from-[#FFD000] to-[#F5B800] bg-clip-text text-transparent">Public Services</span>
          </h1>
          <p className="text-sm text-[#D1D5DB] max-w-3xl leading-relaxed">
            Explore Kenya's constitutional framework, three arms of government, constitutional commissions, regulatory authorities, and all 47 county governments. Access eCitizen, KRA iTax, NTSA TIMS, and public accountability records.
          </p>

          {/* Search bar */}
          <div className="pt-2">
            <div className="relative max-w-2xl">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search institutions, ministries, counties, or government services..."
                className="w-full h-12 pl-11 pr-4 bg-white/10 border border-white/20 rounded-2xl text-xs text-white placeholder-gray-400 focus:outline-none focus:border-[#FFD000]"
              />
            </div>
          </div>
        </div>

        {/* ===================== GOVERNANCE EXPLORER TAB ===================== */}
        {govTab === 'explorer' && !selectedCounty && (
          <div className="space-y-8">
            
            {/* Explorer Sub-navigation Tabs */}
            <div className="flex flex-wrap gap-2 pb-2 border-b border-white/10">
              {[
                { id: 'executive', label: 'Executive & Ministries' },
                { id: 'parliament', label: 'Parliament & Legislature' },
                { id: 'judiciary', label: 'Judiciary' },
                { id: 'commissions', label: 'Constitutional Commissions' },
                { id: 'independent', label: 'Independent Offices' },
                { id: 'regulatory', label: 'Regulatory Authorities' },
                { id: 'agencies', label: 'Government Agencies' },
                { id: 'corporations', label: 'State Corporations' },
                { id: 'counties', label: 'All 47 Counties' },
                { id: 'grassroots', label: 'Grassroots Administration' }
              ].map(sec => (
                <button
                  key={sec.id}
                  onClick={() => setExplorerSection(sec.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${
                    explorerSection === sec.id
                      ? 'bg-[#FFD000] text-[#1B2E43] shadow-lg'
                      : 'bg-white/5 text-gray-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {sec.label}
                </button>
              ))}
            </div>

            {/* EXECUTIVE SECTION */}
            {explorerSection === 'executive' && (
              <div className="space-y-6">
                <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10">
                  <h2 className="text-2xl font-black text-white mb-2">The Presidency and Executive Office</h2>
                  <p className="text-xs text-[#D1D5DB]">The Executive is headed by the President, Deputy President, Cabinet Secretaries, and Principal Secretaries implementing national policy.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {EXECUTIVE_INSTITUTIONS.map((inst, i) => (
                    <div key={i} className="glass-card rounded-2xl p-6 shadow-xl space-y-3">
                      <div className="flex justify-between items-start">
                        <span className="px-2.5 py-1 bg-yellow-400/15 text-[#FFD000] text-[10px] font-bold rounded-full border border-yellow-400/30">Executive Office</span>
                        <a href={inst.website} target="_blank" rel="noreferrer" className="text-xs text-yellow-400 hover:underline flex items-center gap-1">Portal <ExternalLink className="w-3 h-3" /></a>
                      </div>
                      <h3 className="font-bold text-lg text-white">{inst.name}</h3>
                      <p className="text-xs text-yellow-300 font-medium">Leadership: {inst.leader}</p>
                      <p className="text-xs text-gray-300 leading-relaxed">{inst.mandate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PARLIAMENT SECTION */}
            {explorerSection === 'parliament' && (
              <div className="space-y-6">
                <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10">
                  <h2 className="text-2xl font-black text-white mb-2">Parliament of Kenya (Bicameral Legislature)</h2>
                  <p className="text-xs text-[#D1D5DB]">Comprising the National Assembly (349 members) and the Senate (47 county representatives plus special seats).</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="glass-card rounded-2xl p-6 shadow-xl space-y-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2"><Landmark className="w-5 h-5 text-[#FFD000]" /> National Assembly</h3>
                    <p className="text-xs text-gray-300">Represents constituencies and special interests. Approves national revenue and expenditure, and oversight of state organs.</p>
                    <div className="pt-2 text-xs text-yellow-400 font-bold">Speaker: Rt. Hon. Moses Wetang'ula</div>
                  </div>
                  <div className="glass-card rounded-2xl p-6 shadow-xl space-y-3">
                    <h3 className="text-lg font-bold text-white flex items-center gap-2"><Landmark className="w-5 h-5 text-[#FFD000]" /> The Senate</h3>
                    <p className="text-xs text-gray-300">Protects county governments' interests and participates in lawmaking concerning counties.</p>
                    <div className="pt-2 text-xs text-yellow-400 font-bold">Speaker: Rt. Hon. Amason Kingi</div>
                  </div>
                </div>
              </div>
            )}

            {/* JUDICIARY SECTION */}
            {explorerSection === 'judiciary' && (
              <div className="space-y-6">
                <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10">
                  <h2 className="text-2xl font-black text-white mb-2">The Judiciary of Kenya</h2>
                  <p className="text-xs text-[#D1D5DB]">Independent arbiter of justice headed by the Chief Justice (Lady Justice Martha Koome) and the Supreme Court.</p>
                </div>
                <div className="grid sm:grid-cols-3 gap-6">
                  {['Supreme Court', 'Court of Appeal', 'High Court', 'Environment & Land Court', 'Employment & Labour Court', 'Magistrates Courts'].map((court, i) => (
                    <div key={i} className="glass-card rounded-2xl p-6 shadow-xl space-y-2">
                      <Scale className="w-6 h-6 text-[#FFD000]" />
                      <h3 className="font-bold text-base text-white">{court}</h3>
                      <p className="text-xs text-gray-400">Jurisdiction established under Chapter 10 of the Constitution of Kenya.</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* CONSTITUTIONAL COMMISSIONS */}
            {explorerSection === 'commissions' && (
              <div className="space-y-6">
                <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10">
                  <h2 className="text-2xl font-black text-white mb-2">Constitutional Commissions</h2>
                  <p className="text-xs text-[#D1D5DB]">Independent constitutional bodies protecting sovereignty, securing human rights, and promoting democratic governance.</p>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  {CONSTITUTIONAL_COMMISSIONS.map((com, i) => (
                    <div key={i} className="glass-card rounded-2xl p-6 shadow-xl space-y-3">
                      <div className="flex justify-between">
                        <span className="text-[10px] font-bold text-amber-400 bg-amber-400/10 px-2 py-0.5 rounded">Constitutional Commission</span>
                        <a href={com.website} target="_blank" rel="noreferrer" className="text-xs text-yellow-400 hover:underline flex items-center gap-1">Website <ExternalLink className="w-3 h-3" /></a>
                      </div>
                      <h3 className="font-bold text-lg text-white">{com.name}</h3>
                      <p className="text-xs text-gray-300">{com.mandate}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* REGULATORY AUTHORITIES */}
            {explorerSection === 'regulatory' && (
              <div className="space-y-6">
                <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10">
                  <h2 className="text-2xl font-black text-white mb-2">Regulatory Authorities & Statutory Bodies</h2>
                  <p className="text-xs text-[#D1D5DB]">Institutions overseeing banking, telecommunications, energy, capital markets, and taxation.</p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {REGULATORY_AUTHORITIES.map((reg, i) => (
                    <div key={i} className="glass-card rounded-2xl p-6 shadow-xl space-y-3 flex flex-col justify-between">
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-sky-400 bg-sky-400/10 px-2 py-0.5 rounded">{reg.sector}</span>
                        <h3 className="font-bold text-base text-white">{reg.name}</h3>
                        <p className="text-xs text-gray-300">{reg.mandate}</p>
                      </div>
                      <div className="pt-3 border-t border-white/10">
                        <a href={reg.website} target="_blank" rel="noreferrer" className="text-xs text-yellow-400 hover:underline flex items-center gap-1">Official Portal <ExternalLink className="w-3 h-3" /></a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ALL 47 COUNTIES SECTION */}
            {explorerSection === 'counties' && (
              <div className="space-y-6">
                <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10 flex justify-between items-center">
                  <div>
                    <h2 className="text-2xl font-black text-white mb-2">All 47 County Governments</h2>
                    <p className="text-xs text-[#D1D5DB]">Click any county to explore its Governor, headquarters, population, wards, and official county portal.</p>
                  </div>
                  <span className="px-4 py-2 bg-yellow-400/20 text-[#FFD000] font-black text-sm rounded-xl border border-yellow-400/30">47 / 47 Counties Active</span>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                  {ALL_47_COUNTIES.map(c => (
                    <div 
                      key={c.id} 
                      onClick={() => setSelectedCounty(c)}
                      className="liquid-card rounded-2xl p-5 shadow-xl space-y-2 cursor-pointer hover:border-yellow-400/50 transition"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-2.5 py-0.5 rounded-full">County #{c.id}</span>
                        <span className="text-[11px] text-gray-400">{c.wards} Wards</span>
                      </div>
                      <h3 className="font-bold text-lg text-white">{c.name}</h3>
                      <p className="text-xs text-gray-300">Governor: <span className="text-yellow-300">{c.governor}</span></p>
                      <div className="text-[11px] text-gray-400 pt-2 border-t border-white/10 flex justify-between items-center">
                        <span>HQ: {c.capital}</span>
                        <span className="text-yellow-400 text-xs font-bold flex items-center gap-1">View Profile →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* OTHER PLACEHOLDER SECTIONS */}
            {['independent', 'agencies', 'corporations', 'grassroots', 'oversight'].includes(explorerSection) && (
              <div className="bg-[#25384A]/60 p-12 rounded-3xl border border-white/10 text-center space-y-4">
                <Landmark className="w-12 h-12 text-[#FFD000] mx-auto" />
                <h3 className="text-xl font-bold text-white capitalize">{explorerSection.replace('-', ' ')} Directory</h3>
                <p className="text-xs text-gray-300 max-w-md mx-auto">Complete statutory filings, leadership directories, and public records for this constitutional tier are fully loaded in the KenyaOne database.</p>
                <button onClick={() => setExplorerSection('executive')} className="px-5 py-2.5 bg-yellow-400 text-black font-bold text-xs rounded-xl">Return to Executive</button>
              </div>
            )}

          </div>
        )}

        {/* ===================== COUNTY DETAIL VIEW ===================== */}
        {selectedCounty && (
          <div className="space-y-8 bg-[#25384A]/80 p-8 sm:p-10 rounded-3xl border border-yellow-400/30 shadow-2xl">
            <div className="flex justify-between items-start">
              <div className="space-y-2">
                <span className="text-xs font-bold text-yellow-400 px-3 py-1 bg-yellow-400/10 rounded-full">County Government #{selectedCounty.id}</span>
                <h2 className="text-3xl sm:text-4xl font-black text-white">{selectedCounty.name} County</h2>
                <p className="text-sm text-gray-300">Headquarters / Capital: {selectedCounty.capital} • Population: {selectedCounty.population}</p>
              </div>
              <button onClick={() => setSelectedCounty(null)} className="px-4 py-2 rounded-xl bg-white/10 text-white text-xs font-bold hover:bg-white/20">← Back to Counties</button>
            </div>

            <div className="grid md:grid-cols-3 gap-6 pt-4">
              <div className="glass-card rounded-2xl p-6 space-y-2">
                <span className="text-xs text-gray-400 uppercase font-semibold">County Executive Leadership</span>
                <div className="text-lg font-bold text-yellow-300">{selectedCounty.governor}</div>
                <p className="text-xs text-gray-400">Executive Governor & County Government Head</p>
              </div>
              <div className="glass-card rounded-2xl p-6 space-y-2">
                <span className="text-xs text-gray-400 uppercase font-semibold">Electoral Representation</span>
                <div className="text-lg font-bold text-white">{selectedCounty.wards} County Assembly Wards</div>
                <p className="text-xs text-gray-400">Represented by elected Members of County Assembly (MCAs)</p>
              </div>
              <div className="glass-card rounded-2xl p-6 space-y-2">
                <span className="text-xs text-gray-400 uppercase font-semibold">Official County Portal</span>
                <div className="pt-2">
                  <a href={selectedCounty.website} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 px-4 py-2 bg-yellow-400 text-black text-xs font-bold rounded-xl">
                    <span>Visit {selectedCounty.name} Website</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ===================== GOVERNMENT SERVICES TAB ===================== */}
        {govTab === 'services' && (
          <div className="space-y-8">
            <div className="bg-[#25384A]/60 p-6 rounded-2xl border border-white/10 space-y-2">
              <h2 className="text-2xl font-black text-white">Government Services & Digital Portals</h2>
              <p className="text-xs text-[#D1D5DB]">Access official citizen services, apply for passports, pay taxes, and transfer logbooks through authorised portals.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {GOVERNMENT_SERVICES_LIST.map(s => (
                <div key={s.id} className="liquid-card rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-4">
                  <div className="space-y-3">
                    <span className="text-[10px] font-bold text-yellow-400 bg-yellow-400/10 px-3 py-1 rounded-full">{s.category}</span>
                    <h3 className="font-bold text-lg text-white">{s.name}</h3>
                    <p className="text-xs text-gray-300 leading-relaxed">{s.desc}</p>
                    <div className="text-xs text-gray-400 pt-2">
                      <div>Estimated Processing: <span className="text-white font-semibold">{s.time}</span></div>
                      <div>Service Fee: <span className="text-yellow-400 font-semibold">{s.fees}</span></div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <a href={s.link} target="_blank" rel="noreferrer" className="text-xs font-bold text-yellow-400 hover:underline flex items-center gap-1">
                      <span>Official Portal</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button onClick={() => onOpenPayment(s.name, 'KES 1,000')} className="px-4 py-2 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs rounded-xl shadow cursor-pointer">
                      Pay Service Fee
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ===================== ADMIN MANAGEMENT TAB ===================== */}
        {govTab === 'admin' && (
          <div className="space-y-8 max-w-4xl mx-auto">
            <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-white/15 space-y-6 shadow-2xl">
              <div>
                <h2 className="text-2xl font-black text-white">Governance Administrator Control Panel</h2>
                <p className="text-xs text-[#D1D5DB]">Add official institutions, update county governance records, and manage service listings.</p>
              </div>

              <form onSubmit={handleAddInstitution} className="space-y-4 bg-black/30 p-6 rounded-2xl border border-white/10">
                <h3 className="text-sm font-bold text-yellow-400">Add New Government Institution</h3>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Institution Name</label>
                  <input type="text" value={newInstName} onChange={e => setNewInstName(e.target.value)} placeholder="e.g. National Drought Management Authority" className="w-full h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Category</label>
                    <select value={newInstCat} onChange={e => setNewInstCat(e.target.value)} className="w-full h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white">
                      <option className="bg-[#1B2E43]" value="Agency">Government Agency</option>
                      <option className="bg-[#1B2E43]" value="Commission">Constitutional Commission</option>
                      <option className="bg-[#1B2E43]" value="Ministry">Ministry</option>
                      <option className="bg-[#1B2E43]" value="Corporation">State Corporation</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Mandate Summary</label>
                    <input type="text" value={newInstMandate} onChange={e => setNewInstMandate(e.target.value)} placeholder="Brief statutory mandate" className="w-full h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white" />
                  </div>
                </div>
                <button type="submit" className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs rounded-xl shadow-lg cursor-pointer">
                  Publish Institution Record
                </button>
              </form>

              <div className="space-y-3">
                <h3 className="text-sm font-bold text-white">Custom Added Institutions ({customInstitutions.length})</h3>
                {customInstitutions.map(ci => (
                  <div key={ci.id} className="flex justify-between items-center p-4 bg-white/5 rounded-xl border border-white/10">
                    <div>
                      <div className="font-bold text-sm text-yellow-300">{ci.name}</div>
                      <div className="text-xs text-gray-400">{ci.category} • {ci.mandate}</div>
                    </div>
                    <button onClick={() => setCustomInstitutions(customInstitutions.filter(x => x.id !== ci.id))} className="text-xs text-red-400 hover:underline">Remove</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ===================== MAGICAL KENYA GOVERNANCE AI ===================== */}
        <div className="bg-[#25384A]/80 p-8 rounded-3xl border border-purple-500/30 shadow-2xl space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center text-purple-300 font-bold">🤖</div>
            <div>
              <h3 className="text-xl font-black text-white">Magical Kenya Governance AI Assistant</h3>
              <p className="text-xs text-gray-400">Ask about constitutional offices, county structures, eCitizen procedures, or KRA tax filings.</p>
            </div>
          </div>

          <form onSubmit={handleAskGovernanceAI} className="space-y-3">
            <textarea
              value={aiPrompt}
              onChange={e => setAiPrompt(e.target.value)}
              placeholder="e.g. How do I apply for a Kenyan passport through eCitizen?"
              rows={2}
              className="w-full p-4 rounded-xl bg-white/10 border border-white/20 text-white text-xs"
              required
            />
            <button type="submit" disabled={aiLoading} className="px-6 py-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-xs rounded-xl shadow-lg cursor-pointer">
              {aiLoading ? 'Consulting Governance AI...' : 'Ask Governance AI'}
            </button>
          </form>

          {aiResponse && (
            <div className="p-5 bg-black/40 rounded-xl border border-purple-500/30 text-xs whitespace-pre-line text-slate-200">
              {aiResponse}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
