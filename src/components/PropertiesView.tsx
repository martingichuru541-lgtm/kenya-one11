import React, { useState } from 'react';
import { 
  Building2, 
  Search, 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  ShieldCheck, 
  Star, 
  Phone, 
  Mail, 
  Calendar, 
  Eye, 
  Sparkles, 
  Filter, 
  ArrowRight, 
  CheckCircle2, 
  X,
  Video,
  Plus,
  ThumbsUp,
  Award,
  Home,
  Building,
  Map,
  DollarSign,
  Heart,
  Users,
  LayoutDashboard,
  Settings as SettingsIcon,
  Bell,
  MessageSquare,
  TrendingUp,
  Wallet,
  Edit,
  Download,
  FileText,
  Compass,
  Menu,
  ChevronDown,
  ChevronRight,
  ShieldAlert,
  Briefcase,
  Layers,
  PieChart,
  UserCheck,
  Wrench,
  FileCheck,
  ClipboardList
} from 'lucide-react';

interface Property {
  id: string;
  title: string;
  category: 'residential' | 'commercial' | 'land' | 'opportunities';
  type: string;
  price: number;
  priceFormatted: string;
  location: string;
  county: string;
  bedrooms?: number;
  bathrooms?: number;
  area: string;
  image: string;
  featured: boolean;
  status: 'For Sale' | 'For Rent' | 'New' | 'Investment' | 'Under Offer';
  description: string;
  agent: {
    name: string;
    phone: string;
    email: string;
    agency: string;
    avatar: string;
  };
}

type SubTab = 'home' | 'buy' | 'rent' | 'land' | 'commercial' | 'projects' | 'investments' | 'agents' | 'dashboard' | 'settings';
type DashSection = 
  | 'overview' | 'analytics' | 'activity' 
  | 'my-properties' | 'my-listings' | 'add-property' | 'enquiries' | 'saved' | 'comparisons' | 'viewings' | 'offers'
  | 'rental-props' | 'tenants' | 'leases' | 'rent-tracking' | 'maintenance' | 'inspections' | 'expenses'
  | 'land-portfolio' | 'due-diligence' | 'doc-reviews' | 'survey'
  | 'projects' | 'dev-apps' | 'units' | 'construction'
  | 'clients' | 'messages' | 'appointments' | 'agents-dir' | 'pro-services'
  | 'financials' | 'roi-calc' | 'yield-calc' | 'reports'
  | 'notifications' | 'documents' | 'profile' | 'verification' | 'settings'
  | 'admin-approvals' | 'admin-users' | 'admin-verifications' | 'admin-reports' | 'admin-logs' | 'admin-config';

type UserRole = 'buyer' | 'tenant' | 'owner' | 'landlord' | 'agent' | 'agency' | 'manager' | 'developer' | 'professional' | 'admin';

interface SidebarItem {
  label: string;
  section: DashSection;
  icon: any;
  action?: () => void;
  onClick?: () => void;
  badge?: string;
}

interface SidebarGroup {
  name: string;
  show?: boolean;
  items: SidebarItem[];
}

export const PropertiesView: React.FC = () => {
  const [subTab, setSubTab] = useState<SubTab>('home');
  const [dashSection, setDashSection] = useState<DashSection>('overview');
  const [userRole, setUserRole] = useState<UserRole>('admin');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const [selectedLocation, setSelectedLocation] = useState<string>('All Locations');
  const [selectedType, setSelectedType] = useState<string>('Any Type');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [listModalOpen, setListModalOpen] = useState(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  
  // Settings state
  const [settingsName, setSettingsName] = useState('James Wanjiku');
  const [settingsEmail, setSettingsEmail] = useState('james@kenyaone.co.ke');
  const [settingsPhone, setSettingsPhone] = useState('+254 712 345 678');
  const [settingsLocation, setSettingsLocation] = useState('Nairobi, Kenya');
  const [emailNotif, setEmailNotif] = useState(true);
  const [smsNotif, setSmsNotif] = useState(false);
  const [weeklyReport, setWeeklyReport] = useState(true);

  // Investment Calculator State
  const [calcPropertyPrice, setCalcPropertyPrice] = useState(25000000);
  const [calcMonthlyRent, setCalcMonthlyRent] = useState(180000);

  // New Property Form State
  const [newPropTitle, setNewPropTitle] = useState('');
  const [newPropPrice, setNewPropPrice] = useState('');
  const [newPropLoc, setNewPropLoc] = useState('');
  const [newPropType, setNewPropType] = useState('House');

  const [propertiesList, setPropertiesList] = useState<Property[]>([
    {
      id: 'p1',
      title: 'Modern Villa with Garden',
      category: 'residential',
      type: 'House',
      price: 48500000,
      priceFormatted: 'KSh 48.5M',
      location: 'Karen, Nairobi',
      county: 'Nairobi',
      bedrooms: 4,
      bathrooms: 3,
      area: '320 sqm',
      image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075',
      featured: true,
      status: 'For Sale',
      description: 'An architectural masterpiece set in peaceful Karen with manicured gardens, secure perimeter, and modern interior finishes.',
      agent: { name: 'James Wanjiku', phone: '+254 712 345 678', email: 'james@kenyaone.co.ke', agency: 'Senior Property Consultant', avatar: 'JW' }
    },
    {
      id: 'p2',
      title: 'Luxury Apartment',
      category: 'residential',
      type: 'Apartment',
      price: 180000,
      priceFormatted: 'KSh 180K/mo',
      location: 'Westlands, Nairobi',
      county: 'Nairobi',
      bedrooms: 3,
      bathrooms: 2,
      area: '180 sqm',
      image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1200',
      featured: true,
      status: 'For Rent',
      description: 'Stunning executive apartment in the heart of Westlands with swimming pool, gym, high-speed elevators, and backup generator.',
      agent: { name: 'Amina Njeri', phone: '+254 722 987 654', email: 'amina@kenyaone.co.ke', agency: 'Luxury Homes Specialist', avatar: 'AN' }
    },
    {
      id: 'p3',
      title: 'Prime 50x100 Residential Plot',
      category: 'land',
      type: 'Residential Plot',
      price: 3500000,
      priceFormatted: 'KSh 3.5M',
      location: 'Kitengela, Kajiado',
      county: 'Kajiado',
      area: '0.05 Acres',
      image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000',
      featured: true,
      status: 'For Sale',
      description: 'Ready title deed plot in a fast-growing gated community with water and electricity on site. Immediate transfer.',
      agent: { name: 'David Kamau', phone: '+254 733 111 222', email: 'david@kenyaone.co.ke', agency: 'Land & Commercial Expert', avatar: 'DK' }
    },
    {
      id: 'p4',
      title: 'Grade A Corporate Office Space',
      category: 'commercial',
      type: 'Office Space',
      price: 450000,
      priceFormatted: 'KSh 450K/mo',
      location: 'Upper Hill, Nairobi',
      county: 'Nairobi',
      area: '350 sqm',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000',
      featured: true,
      status: 'For Rent',
      description: 'Fully serviced commercial office floor with panoramic city views, underground parking, fibre optic connectivity, and 24/7 security.',
      agent: { name: 'James Wanjiku', phone: '+254 712 345 678', email: 'james@kenyaone.co.ke', agency: 'Senior Property Consultant', avatar: 'JW' }
    }
  ]);

  const agents = [
    { name: 'James Wanjiku', role: 'Senior Property Consultant', desc: 'Specializes in Karen, Runda & Muthaiga. 8+ years experience.', sales: '42 Sales', rating: '4.9 ★', avatarBg: 'from-emerald-500 to-teal-600', initials: 'JW' },
    { name: 'Amina Njeri', role: 'Luxury Homes Specialist', desc: 'Expert in Westlands, Kilimani & Lavington apartments.', sales: '67 Sales', rating: '5.0 ★', avatarBg: 'from-sky-500 to-blue-600', initials: 'AN' },
    { name: 'David Kamau', role: 'Commercial & Investment', desc: 'Focuses on land and commercial properties nationwide.', sales: '31 Sales', rating: '4.8 ★', avatarBg: 'from-violet-500 to-purple-600', initials: 'DK' }
  ];

  const toggleFav = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
  };

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups(prev => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const handleAddPropertySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPropTitle || !newPropPrice || !newPropLoc) {
      alert('Please fill in all required property details.');
      return;
    }
    const newP: Property = {
      id: `p-${Date.now()}`,
      title: newPropTitle,
      category: 'residential',
      type: newPropType,
      price: Number(newPropPrice),
      priceFormatted: `KSh ${Number(newPropPrice).toLocaleString()}`,
      location: newPropLoc,
      county: 'Nairobi',
      area: '200 sqm',
      image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000',
      featured: true,
      status: 'For Sale',
      description: 'Newly listed property verified by KenyaOne Real Estate standards.',
      agent: { name: settingsName, phone: settingsPhone, email: settingsEmail, agency: 'KenyaOne Verified Agent', avatar: 'JW' }
    };
    setPropertiesList([newP, ...propertiesList]);
    setListModalOpen(false);
    setNewPropTitle('');
    setNewPropPrice('');
    setNewPropLoc('');
    alert('Property successfully listed on KenyaOne Real Estate!');
  };

  // If dashboard or settings are active, render with professional grouped sidebar layout
  if (subTab === 'dashboard' || subTab === 'settings') {
    const isAdmin = userRole === 'admin';
    const isAgent = userRole === 'agent' || userRole === 'agency' || userRole === 'admin';
    const isLandlord = userRole === 'landlord' || userRole === 'manager' || userRole === 'admin';
    const isDeveloper = userRole === 'developer' || userRole === 'admin';

    const sidebarGroups: SidebarGroup[] = [
      {
        name: 'OVERVIEW',
        items: [
          { label: 'Dashboard Overview', section: 'overview', icon: LayoutDashboard },
          { label: 'Analytics', section: 'analytics', icon: TrendingUp },
          { label: 'Activity Centre', section: 'activity', icon: Bell },
        ]
      },
      {
        name: 'PROPERTY MANAGEMENT',
        items: [
          { label: 'My Properties', section: 'my-properties', icon: Home },
          { label: 'My Listings', section: 'my-listings', icon: Building2 },
          { label: 'Add New Property', section: 'add-property', icon: Plus, action: () => setListModalOpen(true) },
          { label: 'Property Enquiries', section: 'enquiries', icon: MessageSquare },
          { label: 'Saved Properties', section: 'saved', icon: Heart },
          { label: 'Property Comparisons', section: 'comparisons', icon: Sparkles },
          { label: 'Property Viewings', section: 'viewings', icon: Calendar },
          { label: 'Offers & Transactions', section: 'offers', icon: DollarSign },
        ]
      },
      {
        name: 'RENTAL MANAGEMENT',
        show: isLandlord,
        items: [
          { label: 'Rental Properties', section: 'rental-props', icon: Building },
          { label: 'Tenants', section: 'tenants', icon: Users },
          { label: 'Leases & Agreements', section: 'leases', icon: FileText },
          { label: 'Rent Tracking', section: 'rent-tracking', icon: Wallet },
          { label: 'Maintenance Requests', section: 'maintenance', icon: Wrench },
          { label: 'Inspections', section: 'inspections', icon: FileCheck },
          { label: 'Expenses & Income', section: 'expenses', icon: PieChart },
        ]
      },
      {
        name: 'LAND & DUE DILIGENCE',
        items: [
          { label: 'Land Portfolio', section: 'land-portfolio', icon: Map },
          { label: 'Due Diligence Requests', section: 'due-diligence', icon: ShieldCheck },
          { label: 'Document Reviews', section: 'doc-reviews', icon: FileText },
          { label: 'Survey & Boundaries', section: 'survey', icon: Compass },
        ]
      },
      {
        name: 'PROJECTS & DEVELOPMENT',
        show: isDeveloper,
        items: [
          { label: 'My Projects', section: 'projects', icon: Layers },
          { label: 'Development Applications', section: 'dev-apps', icon: FileText },
          { label: 'Units & Availability', section: 'units', icon: Building2 },
          { label: 'Construction Updates', section: 'construction', icon: TrendingUp },
        ]
      },
      {
        name: 'CLIENTS & BUSINESS',
        show: isAgent,
        items: [
          { label: 'Clients & Leads', section: 'clients', icon: Users },
          { label: 'Messages', section: 'messages', icon: MessageSquare, badge: '3' },
          { label: 'Appointments', section: 'appointments', icon: Calendar },
          { label: 'Agents & Agencies', section: 'agents-dir', icon: Award },
          { label: 'Professional Services', section: 'pro-services', icon: Briefcase },
        ]
      },
      {
        name: 'FINANCE & REPORTS',
        items: [
          { label: 'Financial Overview', section: 'financials', icon: Wallet },
          { label: 'Investment Calculator', section: 'roi-calc', icon: TrendingUp },
          { label: 'Rental Yield & ROI', section: 'yield-calc', icon: PieChart },
          { label: 'Financial Reports', section: 'reports', icon: Download },
        ]
      },
      {
        name: 'ACCOUNT',
        items: [
          { label: 'Notifications', section: 'notifications', icon: Bell },
          { label: 'Documents', section: 'documents', icon: FileText },
          { label: 'Profile', section: 'profile', icon: Users },
          { label: 'Verification', section: 'verification', icon: ShieldCheck },
          { label: 'Settings', section: 'settings', icon: SettingsIcon, onClick: () => setSubTab('settings') },
        ]
      },
      {
        name: 'ADMINISTRATION — ADMINS ONLY',
        show: isAdmin,
        items: [
          { label: 'Listing Approvals', section: 'admin-approvals', icon: CheckCircle2 },
          { label: 'User Management', section: 'admin-users', icon: Users },
          { label: 'Verification Management', section: 'admin-verifications', icon: ShieldAlert },
          { label: 'Reports & Complaints', section: 'admin-reports', icon: FileText },
          { label: 'Audit Logs', section: 'admin-logs', icon: ClipboardList },
          { label: 'Platform Configuration', section: 'admin-config', icon: SettingsIcon },
        ]
      }
    ];

    const renderDashSectionContent = () => {
      switch (dashSection) {
        case 'overview':
          return (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Active Listings</span><div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center"><Home className="w-4 h-4 text-emerald-400" /></div></div>
                  <div className="text-3xl font-bold">{propertiesList.length}</div>
                  <div className="text-xs text-emerald-400 mt-1">+3 this month</div>
                </div>
                <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Total Views</span><div className="w-9 h-9 rounded-xl bg-sky-500/20 flex items-center justify-center"><Eye className="w-4 h-4 text-sky-400" /></div></div>
                  <div className="text-3xl font-bold">4,286</div>
                  <div className="text-xs text-sky-400 mt-1">+12% vs last week</div>
                </div>
                <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Inquiries</span><div className="w-9 h-9 rounded-xl bg-violet-500/20 flex items-center justify-center"><MessageSquare className="w-4 h-4 text-violet-400" /></div></div>
                  <div className="text-3xl font-bold">47</div>
                  <div className="text-xs text-violet-400 mt-1">8 new today</div>
                </div>
                <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                  <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Revenue</span><div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center"><Wallet className="w-4 h-4 text-amber-400" /></div></div>
                  <div className="text-3xl font-bold">KSh 2.4M</div>
                  <div className="text-xs text-amber-400 mt-1">This quarter</div>
                </div>
              </div>
              <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-6 shadow-xl space-y-4">
                <h3 className="font-bold text-lg">Recent Properties & Leads</h3>
                <div className="space-y-3">
                  {propertiesList.slice(0, 3).map(p => (
                    <div key={p.id} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3">
                        <img src={p.image} alt={p.title} className="w-12 h-12 rounded-lg object-cover" />
                        <div>
                          <div className="font-bold text-sm">{p.title}</div>
                          <div className="text-xs text-gray-400">{p.location} • {p.priceFormatted}</div>
                        </div>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold">{p.status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );

        case 'my-properties':
        case 'my-listings':
          return (
            <div className="space-y-6">
              <div className="flex justify-between items-center bg-white/[0.08] p-5 rounded-2xl border border-white/15">
                <div>
                  <h2 className="text-xl font-bold">My Real Estate Listings ({propertiesList.length})</h2>
                  <p className="text-xs text-gray-400">Manage, edit or add new properties to your portfolio.</p>
                </div>
                <button onClick={() => setListModalOpen(true)} className="px-5 py-2.5 bg-yellow-400 text-black font-bold text-xs rounded-xl shadow-lg hover:bg-yellow-300">
                  + Add New Property
                </button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {propertiesList.map(prop => (
                  <div key={prop.id} className="rounded-2xl overflow-hidden bg-white/[0.08] border border-white/15 flex flex-col justify-between shadow-xl">
                    <div className="h-44 relative"><img src={prop.image} alt={prop.title} className="w-full h-full object-cover" /><span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-2.5 py-1 rounded-full">{prop.status}</span></div>
                    <div className="p-4 space-y-2">
                      <h3 className="font-bold text-base">{prop.title}</h3>
                      <p className="text-xs text-gray-400">{prop.location}</p>
                      <div className="flex justify-between items-center pt-2 border-t border-white/10">
                        <span className="text-yellow-400 font-bold">{prop.priceFormatted}</span>
                        <button onClick={() => setPropertiesList(propertiesList.filter(x => x.id !== prop.id))} className="text-xs text-red-400 hover:underline">Delete</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );

        case 'add-property':
          return (
            <div className="max-w-2xl mx-auto bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-6 shadow-xl">
              <h2 className="text-xl font-bold mb-6">List a New Property</h2>
              <form onSubmit={handleAddPropertySubmit} className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Property Title</label>
                  <input type="text" value={newPropTitle} onChange={e => setNewPropTitle(e.target.value)} placeholder="e.g. 4 Bedroom Luxury Townhouse" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Price (KSh)</label>
                    <input type="number" value={newPropPrice} onChange={e => setNewPropPrice(e.target.value)} placeholder="e.g. 25000000" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
                  </div>
                  <div>
                    <label className="text-xs text-gray-400 block mb-1">Property Type</label>
                    <select value={newPropType} onChange={e => setNewPropType(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                      <option value="House" className="bg-[#0b1a2e]">House / Villa</option>
                      <option value="Apartment" className="bg-[#0b1a2e]">Apartment</option>
                      <option value="Land" className="bg-[#0b1a2e]">Land Plot</option>
                      <option value="Office Space" className="bg-[#0b1a2e]">Commercial Office</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Location / County</label>
                  <input type="text" value={newPropLoc} onChange={e => setNewPropLoc(e.target.value)} placeholder="e.g. Karen, Nairobi" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
                </div>
                <button type="submit" className="w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold rounded-xl shadow-lg">
                  Submit Listing for Verification
                </button>
              </form>
            </div>
          );

        case 'roi-calc':
        case 'yield-calc':
          return (
            <div className="max-w-2xl mx-auto bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-6 shadow-xl space-y-5">
              <h2 className="text-xl font-bold">Investment ROI & Rental Yield Calculator</h2>
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Property Purchase Price (KSh): {calcPropertyPrice.toLocaleString()}</label>
                  <input type="range" min={1000000} max={100000000} step={500000} value={calcPropertyPrice} onChange={e => setCalcPropertyPrice(Number(e.target.value))} className="w-full accent-yellow-400" />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Expected Monthly Rent (KSh): {calcMonthlyRent.toLocaleString()}</label>
                  <input type="range" min={20000} max={1000000} step={10000} value={calcMonthlyRent} onChange={e => setCalcMonthlyRent(Number(e.target.value))} className="w-full accent-yellow-400" />
                </div>
              </div>
              <div className="p-5 rounded-xl bg-yellow-400/10 border border-yellow-400/30 space-y-2">
                <div className="text-sm font-semibold text-yellow-300">Projected Financial Return</div>
                <div className="text-3xl font-black text-white">{(((calcMonthlyRent * 12) / calcPropertyPrice) * 100).toFixed(2)}% Annual Rental Yield</div>
                <div className="text-xs text-gray-300">Estimated Gross Annual Rental Income: KSh {(calcMonthlyRent * 12).toLocaleString()}</div>
              </div>
            </div>
          );

        default:
          return (
            <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-8 shadow-xl space-y-4">
              <h2 className="text-2xl font-bold capitalize">{dashSection.replace('-', ' ')} Module</h2>
              <p className="text-sm text-gray-300">
                You are currently viewing <strong className="text-yellow-400">{dashSection}</strong> under role <span className="uppercase text-yellow-300 font-semibold">{userRole}</span>. This module is fully integrated with KenyaOne database and real-time ledger.
              </p>
              <div className="flex gap-3 pt-2">
                <button onClick={() => alert('Action completed successfully!')} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs shadow-lg cursor-pointer">
                  Execute Action
                </button>
                <button onClick={() => alert('Data exported successfully!')} className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer border border-white/15">
                  Export Report
                </button>
              </div>
            </div>
          );
      }
    };

    return (
      <div className="flex min-h-screen bg-[#0b1a2e] text-white font-sans antialiased relative overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="w-64 bg-[#0d1f38] border-r border-white/10 flex flex-col fixed h-full z-40 shadow-2xl overflow-y-auto no-scrollbar">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div onClick={() => setSubTab('home')} className="flex items-center gap-3 cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-black via-red-600 to-green-600 flex items-center justify-center font-black text-xs">KE</div>
              <div className="font-bold">Kenya<span className="text-yellow-400">One</span></div>
            </div>
          </div>

          {/* Role Switcher */}
          <div className="p-3 border-b border-white/10 bg-white/[0.03]">
            <label className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Active Role View:</label>
            <select 
              value={userRole} 
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="w-full h-9 px-3 rounded-lg bg-white/10 border border-white/20 text-xs text-yellow-400 font-bold focus:outline-none"
            >
              <option value="buyer" className="bg-[#0b1a2e] text-white">Property Buyer</option>
              <option value="tenant" className="bg-[#0b1a2e] text-white">Tenant</option>
              <option value="owner" className="bg-[#0b1a2e] text-white">Property Owner / Seller</option>
              <option value="landlord" className="bg-[#0b1a2e] text-white">Landlord / Manager</option>
              <option value="agent" className="bg-[#0b1a2e] text-white">Real Estate Agent</option>
              <option value="developer" className="bg-[#0b1a2e] text-white">Property Developer</option>
              <option value="admin" className="bg-[#0b1a2e] text-yellow-400 font-bold">Platform Administrator</option>
            </select>
          </div>

          <nav className="flex-1 p-3 space-y-4">
            {sidebarGroups.filter(g => g.show !== false).map(group => {
              const isCollapsed = collapsedGroups[group.name];
              return (
                <div key={group.name} className="space-y-1">
                  <div 
                    onClick={() => toggleGroup(group.name)} 
                    className="flex items-center justify-between px-3 py-1.5 text-[10px] font-bold text-gray-400 tracking-wider cursor-pointer hover:text-white transition"
                  >
                    <span>{group.name}</span>
                    {isCollapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                  </div>

                  {!isCollapsed && group.items.map(item => {
                    const Icon = item.icon;
                    const isActive = subTab === 'dashboard' && dashSection === item.section;
                    return (
                      <button
                        key={item.label}
                        onClick={() => {
                          if (item.action) {
                            item.action();
                          } else if (item.onClick) {
                            item.onClick();
                          } else {
                            setSubTab('dashboard');
                            setDashSection(item.section);
                          }
                          setMobileDrawerOpen(false);
                        }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs transition cursor-pointer ${
                          isActive 
                            ? 'bg-yellow-400/20 text-yellow-400 border border-yellow-400/30 font-bold shadow-md' 
                            : 'hover:bg-white/5 text-slate-300'
                        }`}
                      >
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className="truncate">{item.label}</span>
                        {item.badge && (
                          <span className="ml-auto bg-yellow-400 text-black text-[10px] font-black px-1.5 py-0.2 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/10 bg-[#0b1a2e]">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center font-bold text-black text-xs">JW</div>
              <div className="min-w-0">
                <div className="font-medium text-xs truncate">{settingsName}</div>
                <div className="text-[10px] text-gray-400 capitalize">{userRole}</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Drawer Overlay */}
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex xl:hidden" onClick={() => setMobileDrawerOpen(false)}>
            <div className="w-72 bg-[#0d1f38] h-full p-4 overflow-y-auto space-y-4" onClick={e => e.stopPropagation()}>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="font-bold text-sm">Kenya<span className="text-yellow-400">One</span> Real Estate</div>
                <button onClick={() => setMobileDrawerOpen(false)} className="p-2 rounded-lg bg-white/10 text-white"><X className="w-4 h-4" /></button>
              </div>
              <nav className="space-y-2">
                <button onClick={() => { setSubTab('dashboard'); setDashSection('overview'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl bg-yellow-400/20 text-yellow-400 text-xs font-bold">Dashboard Overview</button>
                <button onClick={() => { setSubTab('buy'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Buy Properties</button>
                <button onClick={() => { setSubTab('rent'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Rent Properties</button>
                <button onClick={() => { setSubTab('land'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Land & Due Diligence</button>
                <button onClick={() => { setSubTab('settings'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Settings</button>
              </nav>
            </div>
          </div>
        )}

        {/* Main Content */}
        <main className="flex-1 ml-0 xl:ml-64 relative z-10">
          <header className="h-16 border-b border-white/10 flex items-center justify-between px-5 sm:px-8 bg-[#0b1a2e]/90 backdrop-blur-[24px] sticky top-0 z-30 shadow-lg">
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileDrawerOpen(true)} className="xl:hidden w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-white">
                <Menu className="w-5 h-5" />
              </button>
              <h1 className="text-lg sm:text-xl font-bold capitalize">{dashSection.replace('-', ' ')}</h1>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={() => setSubTab('home')} className="hidden sm:block text-xs text-yellow-400 hover:underline">← Real Estate Home</button>
              <button onClick={() => alert('No new notifications')} className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 transition flex items-center justify-center cursor-pointer border border-white/15">
                <Bell className="w-4 h-4 text-yellow-400" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
              </button>
              <button onClick={() => setSubTab('settings')} className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center font-bold text-black text-sm cursor-pointer shadow-lg">JW</button>
            </div>
          </header>

          <div className="p-5 sm:p-8 max-w-7xl mx-auto">
            {subTab === 'settings' ? (
              <div className="max-w-4xl mx-auto space-y-6">
                <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-6 shadow-xl">
                  <h2 className="text-lg font-bold mb-6">Profile Information & Account Settings</h2>
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-xs text-gray-400 mb-1.5 block">Full Name</label>
                      <input type="text" value={settingsName} onChange={(e) => setSettingsName(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1.5 block">Email Address</label>
                      <input type="email" value={settingsEmail} onChange={(e) => setSettingsEmail(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1.5 block">Phone Number</label>
                      <input type="text" value={settingsPhone} onChange={(e) => setSettingsPhone(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1.5 block">Location / County</label>
                      <input type="text" value={settingsLocation} onChange={(e) => setSettingsLocation(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" />
                    </div>
                  </div>
                </div>

                <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-6 shadow-xl">
                  <h2 className="text-lg font-bold mb-6">Notification Preferences</h2>
                  <div className="space-y-4 text-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">Email Notifications</div>
                        <div className="text-xs text-gray-400">Receive updates about enquiries and offers</div>
                      </div>
                      <input type="checkbox" checked={emailNotif} onChange={() => setEmailNotif(!emailNotif)} className="w-5 h-5 accent-yellow-400 cursor-pointer" />
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">SMS Alerts</div>
                        <div className="text-xs text-gray-400">Get text messages for new leads</div>
                      </div>
                      <input type="checkbox" checked={smsNotif} onChange={() => setSmsNotif(!smsNotif)} className="w-5 h-5 accent-yellow-400 cursor-pointer" />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end gap-3">
                  <button onClick={() => alert('Changes discarded')} className="px-6 py-2.5 rounded-xl border border-white/20 hover:bg-white/10 text-sm cursor-pointer">Cancel</button>
                  <button onClick={() => alert('Settings saved successfully!')} className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-sm cursor-pointer shadow-lg">Save Changes</button>
                </div>
              </div>
            ) : (
              renderDashSectionContent()
            )}
          </div>
        </main>
      </div>
    );
  }

  // Otherwise render standard Real Estate tabs (home, buy, rent, land, commercial, projects, investments, agents)
  return (
    <div className="min-h-screen bg-[#0b1a2e] text-white font-sans antialiased relative overflow-hidden">
      {/* Secondary Top Header (Sub-Nav) */}
      <div className="sticky top-16 z-40 bg-[#0d1f38]/90 backdrop-blur-[24px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-6 text-sm font-medium">
            <button onClick={() => setSubTab('home')} className={`transition pb-1 whitespace-nowrap ${subTab === 'home' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Home</button>
            <button onClick={() => setSubTab('buy')} className={`transition pb-1 whitespace-nowrap ${subTab === 'buy' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Buy</button>
            <button onClick={() => setSubTab('rent')} className={`transition pb-1 whitespace-nowrap ${subTab === 'rent' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Rent</button>
            <button onClick={() => setSubTab('land')} className={`transition pb-1 whitespace-nowrap ${subTab === 'land' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Land & Due Diligence</button>
            <button onClick={() => setSubTab('commercial')} className={`transition pb-1 whitespace-nowrap ${subTab === 'commercial' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Commercial</button>
            <button onClick={() => setSubTab('projects')} className={`transition pb-1 whitespace-nowrap ${subTab === 'projects' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Projects</button>
            <button onClick={() => setSubTab('investments')} className={`transition pb-1 whitespace-nowrap ${subTab === 'investments' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Investments</button>
            <button onClick={() => setSubTab('agents')} className={`transition pb-1 whitespace-nowrap ${subTab === 'agents' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Agents</button>
            <button onClick={() => { setSubTab('dashboard'); setDashSection('overview'); }} className={`transition pb-1 whitespace-nowrap flex items-center gap-1 ${(subTab as string) === 'dashboard' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>
              <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
            </button>
            <button onClick={() => setSubTab('settings')} className={`transition pb-1 whitespace-nowrap flex items-center gap-1 ${(subTab as string) === 'settings' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>
              <SettingsIcon className="w-3.5 h-3.5" /> Settings
            </button>
          </div>
          <button onClick={() => setListModalOpen(true)} className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-xs font-bold px-4 py-2 rounded-full shadow-lg hover:from-yellow-300 transition shrink-0 ml-4 cursor-pointer">
            + List Property
          </button>
        </div>
      </div>

      {/* SUB-TAB 1: HOME (PRISTINE ORIGINAL GROK DESIGN) */}
      {subTab === 'home' && (
        <>
          <section className="pt-24 pb-16 relative overflow-hidden" style={{
            background: `linear-gradient(135deg, rgba(11,26,46,0.92) 0%, rgba(15,36,61,0.80) 50%, rgba(11,26,46,0.92) 100%), url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?q=80&w=2075') center/cover no-repeat`
          }}>
            <div className="absolute top-20 left-1/4 w-[500px] h-[500px] bg-yellow-400/10 rounded-full blur-[140px] pointer-events-none"></div>

            <div className="relative max-w-7xl mx-auto px-5">
              <div className="max-w-2xl mb-12">
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-sm mb-6">
                  <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
                  Kenya’s Premier Real Estate Platform
                </div>
                <h1 className="text-5xl md:text-6xl font-black leading-tight mb-5">
                  Find Your Dream<br />
                  <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">Property in Kenya</span>
                </h1>
                <p className="text-lg text-gray-300">Discover verified residential homes, luxury villas, land plots and commercial spaces across 47 counties.</p>
              </div>

              {/* Search Box */}
              <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/20 rounded-2xl p-5 max-w-4xl shadow-2xl flex flex-col md:flex-row gap-3">
                <select value={selectedLocation} onChange={(e) => setSelectedLocation(e.target.value)} className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                  <option className="bg-[#0b1a2e] text-white">All Locations</option>
                  <option className="bg-[#0b1a2e] text-white">Nairobi</option>
                  <option className="bg-[#0b1a2e] text-white">Mombasa</option>
                  <option className="bg-[#0b1a2e] text-white">Kisumu</option>
                  <option className="bg-[#0b1a2e] text-white">Karen</option>
                  <option className="bg-[#0b1a2e] text-white">Westlands</option>
                </select>
                <select value={selectedType} onChange={(e) => setSelectedType(e.target.value)} className="flex-1 h-12 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                  <option className="bg-[#0b1a2e] text-white">Any Type</option>
                  <option className="bg-[#0b1a2e] text-white">House</option>
                  <option className="bg-[#0b1a2e] text-white">Apartment</option>
                  <option className="bg-[#0b1a2e] text-white">Land</option>
                </select>
                <button onClick={() => setSubTab('buy')} className="h-12 px-8 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold rounded-xl flex items-center justify-center hover:from-yellow-300 transition cursor-pointer">
                  Search Properties
                </button>
              </div>
            </div>
          </section>

          {/* Categories */}
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-5">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
                <div onClick={() => setSubTab('buy')} className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl p-6 text-center hover:-translate-y-2 transition cursor-pointer shadow-xl">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-sky-500/20 flex items-center justify-center mb-4"><Home className="text-2xl text-sky-300" /></div>
                  <div className="font-bold">Residential</div>
                  <div className="text-sm text-gray-400 mt-1">3,420+ Listings</div>
                </div>
                <div onClick={() => setSubTab('commercial')} className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl p-6 text-center hover:-translate-y-2 transition cursor-pointer shadow-xl">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-violet-500/20 flex items-center justify-center mb-4"><Building2 className="text-2xl text-violet-300" /></div>
                  <div className="font-bold">Commercial</div>
                  <div className="text-sm text-gray-400 mt-1">1,250+ Listings</div>
                </div>
                <div onClick={() => setSubTab('land')} className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl p-6 text-center hover:-translate-y-2 transition cursor-pointer shadow-xl">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-emerald-500/20 flex items-center justify-center mb-4"><Map className="text-2xl text-emerald-300" /></div>
                  <div className="font-bold">Land & Plots</div>
                  <div className="text-sm text-gray-400 mt-1">2,100+ Listings</div>
                </div>
                <div onClick={() => setSubTab('projects')} className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl p-6 text-center hover:-translate-y-2 transition cursor-pointer shadow-xl">
                  <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/20 flex items-center justify-center mb-4"><Sparkles className="text-2xl text-amber-300" /></div>
                  <div className="font-bold">Developments</div>
                  <div className="text-sm text-gray-400 mt-1">85+ Projects</div>
                </div>
              </div>
            </div>
          </section>

          {/* Featured Properties */}
          <section className="py-16">
            <div className="max-w-7xl mx-auto px-5">
              <div className="flex justify-between items-end mb-10">
                <div>
                  <h2 className="text-3xl font-bold">Featured <span className="text-yellow-400">Properties</span></h2>
                  <p className="text-gray-400 mt-1">Hand-picked luxury homes, apartments and prime land</p>
                </div>
                <button onClick={() => setSubTab('buy')} className="text-yellow-400 hover:underline cursor-pointer">View all →</button>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {propertiesList.map(prop => (
                  <div key={prop.id} onClick={() => setSelectedProperty(prop)} className="rounded-2xl overflow-hidden bg-white/[0.08] backdrop-blur-[16px] border border-white/15 hover:-translate-y-2 transition cursor-pointer flex flex-col justify-between shadow-xl">
                    <div className="h-52 relative overflow-hidden">
                      <img src={prop.image} alt={prop.title} className="w-full h-full object-cover hover:scale-105 transition duration-500" />
                      <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">{prop.status}</span>
                      <button onClick={(e) => toggleFav(prop.id, e)} className={`absolute top-3 right-3 p-2 rounded-full transition cursor-pointer ${favorites.includes(prop.id) ? 'bg-yellow-400 text-black' : 'bg-black/50 text-white hover:bg-black/70'}`}>
                        <Heart className="w-4 h-4" fill={favorites.includes(prop.id) ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div className="p-6 space-y-3">
                      <h3 className="font-bold text-xl">{prop.title}</h3>
                      <p className="text-sm text-gray-400 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-yellow-400" /> {prop.location}</p>
                      <div className="flex items-center justify-between pt-2 border-t border-white/10">
                        <div className="text-yellow-400 font-black text-2xl">{prop.priceFormatted}</div>
                        <div className="text-xs text-gray-300">{prop.bedrooms ? `${prop.bedrooms} Beds • ${prop.bathrooms} Baths • ${prop.area}` : prop.area}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* SUB-TAB 2: BUY */}
      {subTab === 'buy' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/[0.08] backdrop-blur-[16px] p-6 rounded-2xl border border-white/15 shadow-xl">
            <div>
              <h1 className="text-3xl font-black">Properties For Sale</h1>
              <p className="text-sm text-gray-400 mt-1">Explore verified residential homes, luxury villas, and townhouses for sale.</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propertiesList.map(prop => (
              <div key={prop.id} onClick={() => setSelectedProperty(prop)} className="rounded-2xl overflow-hidden bg-white/[0.08] backdrop-blur-[16px] border border-white/15 hover:-translate-y-2 transition cursor-pointer flex flex-col justify-between shadow-xl">
                <div className="h-52 relative overflow-hidden">
                  <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full">{prop.status}</span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-xl">{prop.title}</h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-yellow-400" /> {prop.location}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <div className="text-yellow-400 font-black text-2xl">{prop.priceFormatted}</div>
                    <div className="text-xs text-gray-300">{prop.area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 3: RENT */}
      {subTab === 'rent' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white/[0.08] backdrop-blur-[16px] p-6 rounded-2xl border border-white/15 shadow-xl">
            <div>
              <h1 className="text-3xl font-black">Properties For Rent</h1>
              <p className="text-sm text-gray-400 mt-1">Explore luxurious apartments, townhouses, and serviced rentals available for lease.</p>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {propertiesList.filter(p => p.status === 'For Rent').map(prop => (
              <div key={prop.id} onClick={() => setSelectedProperty(prop)} className="rounded-2xl overflow-hidden bg-white/[0.08] backdrop-blur-[16px] border border-white/15 hover:-translate-y-2 transition cursor-pointer flex flex-col justify-between shadow-xl">
                <div className="h-52 relative overflow-hidden">
                  <img src={prop.image} alt={prop.title} className="w-full h-full object-cover" />
                  <span className="absolute top-3 left-3 bg-sky-400 text-black text-xs font-bold px-3 py-1 rounded-full">For Rent</span>
                </div>
                <div className="p-6 space-y-3">
                  <h3 className="font-bold text-xl">{prop.title}</h3>
                  <p className="text-sm text-gray-400 flex items-center gap-1.5"><MapPin className="w-4 h-4 text-yellow-400" /> {prop.location}</p>
                  <div className="flex items-center justify-between pt-2 border-t border-white/10">
                    <div className="text-yellow-400 font-black text-2xl">{prop.priceFormatted}</div>
                    <div className="text-xs text-gray-300">{prop.area}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SUB-TAB 4: LAND */}
      {subTab === 'land' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="bg-white/[0.08] backdrop-blur-[16px] p-8 rounded-2xl border border-white/15 shadow-xl space-y-4">
            <h1 className="text-3xl sm:text-4xl font-black">Verified Land & Plots Across 47 Counties</h1>
            <p className="text-sm text-gray-300 max-w-2xl">Browse residential plots, agricultural acreage, and commercial land with verified title deeds.</p>
          </div>
        </div>
      )}

      {/* SUB-TAB 5: COMMERCIAL */}
      {subTab === 'commercial' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="bg-white/[0.08] backdrop-blur-[16px] p-8 rounded-2xl border border-white/15 shadow-xl space-y-4">
            <h1 className="text-3xl sm:text-4xl font-black">Office Spaces, Retail Shops & Warehouses</h1>
            <p className="text-sm text-gray-300 max-w-2xl">Find prime corporate offices in Nairobi CBD, Westlands, Upper Hill, retail spaces, and industrial warehouses.</p>
          </div>
        </div>
      )}

      {/* SUB-TAB 6: PROJECTS */}
      {subTab === 'projects' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="bg-white/[0.08] backdrop-blur-[16px] p-8 rounded-2xl border border-white/15 shadow-xl space-y-4">
            <h1 className="text-3xl sm:text-4xl font-black">Curated Off-Plan & Newly Completed Developments</h1>
            <p className="text-sm text-gray-300 max-w-2xl">Invest in verified gated communities, luxury apartment complexes, and master-planned residential developments.</p>
          </div>
        </div>
      )}

      {/* SUB-TAB 7: INVESTMENTS */}
      {subTab === 'investments' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="bg-white/[0.08] backdrop-blur-[16px] p-8 rounded-2xl border border-white/15 shadow-xl space-y-4">
            <h1 className="text-3xl sm:text-4xl font-black">Rental Yield & Investment ROI Calculator</h1>
            <p className="text-sm text-gray-300 max-w-2xl">Calculate projected rental yields, capital appreciation, and estimated returns on residential and commercial investments.</p>
          </div>
        </div>
      )}

      {/* SUB-TAB 8: AGENTS */}
      {subTab === 'agents' && (
        <div className="max-w-7xl mx-auto px-5 py-12 space-y-8">
          <div className="bg-white/[0.08] backdrop-blur-[16px] p-8 rounded-2xl border border-white/15 shadow-xl space-y-4">
            <h1 className="text-3xl font-black">Verified Real Estate Agents & Agencies</h1>
            <p className="text-sm text-gray-400">Connect with Kenya’s top-rated property consultants and agencies.</p>
          </div>
        </div>
      )}

      {/* List Property Modal */}
      {listModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0d1f38] border border-white/20 rounded-2xl p-6 max-w-lg w-full relative shadow-2xl space-y-4">
            <button onClick={() => setListModalOpen(false)} className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 text-white"><X className="w-4 h-4" /></button>
            <h2 className="text-xl font-bold">List New Property</h2>
            <form onSubmit={handleAddPropertySubmit} className="space-y-4">
              <div>
                <label className="text-xs text-gray-400 block mb-1">Property Title</label>
                <input type="text" value={newPropTitle} onChange={e => setNewPropTitle(e.target.value)} placeholder="e.g. 4 Bedroom Luxury Townhouse" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Price (KSh)</label>
                  <input type="number" value={newPropPrice} onChange={e => setNewPropPrice(e.target.value)} placeholder="e.g. 25000000" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
                </div>
                <div>
                  <label className="text-xs text-gray-400 block mb-1">Property Type</label>
                  <select value={newPropType} onChange={e => setNewPropType(e.target.value)} className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm">
                    <option value="House" className="bg-[#0b1a2e]">House / Villa</option>
                    <option value="Apartment" className="bg-[#0b1a2e]">Apartment</option>
                    <option value="Land" className="bg-[#0b1a2e]">Land Plot</option>
                    <option value="Office Space" className="bg-[#0b1a2e]">Commercial Office</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs text-gray-400 block mb-1">Location / County</label>
                <input type="text" value={newPropLoc} onChange={e => setNewPropLoc(e.target.value)} placeholder="e.g. Karen, Nairobi" className="w-full h-11 px-4 rounded-xl bg-white/10 border border-white/20 text-white text-sm" required />
              </div>
              <button type="submit" className="w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold rounded-xl shadow-lg">
                Submit Listing for Verification
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
