import React, { useState, useMemo } from 'react';
import { 
  Car, 
  Search, 
  Filter, 
  ShieldCheck, 
  MapPin, 
  Tag, 
  Fuel, 
  Gauge, 
  Settings, 
  Heart, 
  Phone, 
  Calendar, 
  CheckCircle2, 
  DollarSign, 
  FileText, 
  Truck, 
  Bus, 
  Bike, 
  PlusCircle, 
  X, 
  Star,
  Award,
  Plus,
  Edit,
  Download,
  LayoutDashboard,
  Bell,
  MessageSquare,
  TrendingUp,
  Wallet,
  Users,
  Building,
  Layers,
  PieChart,
  Wrench,
  FileCheck,
  ClipboardList,
  ShieldAlert,
  Sparkles,
  Eye,
  ChevronDown,
  ChevronRight,
  Menu
} from 'lucide-react';

export interface Vehicle {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  priceKsh: number;
  priceFormatted: string;
  category: 'SUV' | 'Sedan' | 'Pickup' | 'Truck' | 'Van' | 'Bus' | 'Bike';
  condition: 'Foreign Used (Reg KC...)' | 'Locally Used' | 'Brand New (Zero KM)' | 'Import on Order';
  mileage: string;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
  engineSize: string;
  location: string;
  dealer: string;
  verified: boolean;
  image: string;
  description: string;
  features: string[];
}

type VehicleTab = 'browse' | 'sell' | 'import' | 'dealers' | 'saved' | 'dashboard';
type VehicleDashSection = 
  | 'overview' | 'analytics' | 'activity'
  | 'my-listings' | 'add-vehicle' | 'drafts' | 'pending' | 'published' | 'sold' | 'archived'
  | 'enquiries' | 'messages' | 'test-drive' | 'appointments' | 'offers' | 'leads'
  | 'dealer-profile' | 'inventory' | 'showrooms' | 'team' | 'dealer-verify' | 'dealer-performance'
  | 'import-calc' | 'import-records' | 'loan-calc' | 'loan-enquiries' | 'insurance' | 'inspection'
  | 'saved' | 'comparisons' | 'saved-searches' | 'notifications' | 'recent-viewed'
  | 'service-records' | 'maintenance' | 'ownership-docs' | 'warranty'
  | 'sales-reports' | 'listing-perf' | 'revenue-expenses' | 'customer-analytics' | 'inventory-reports'
  | 'profile' | 'business-info' | 'verification' | 'documents' | 'security' | 'settings'
  | 'admin-listings' | 'admin-dealers' | 'admin-users' | 'admin-fraud' | 'admin-moderation' | 'admin-analytics' | 'admin-logs' | 'admin-config';

type VehicleUserRole = 'buyer' | 'seller' | 'dealer' | 'dealer-admin' | 'importer' | 'fleet' | 'service' | 'admin';

interface VehicleSidebarItem {
  label: string;
  section: VehicleDashSection;
  icon: any;
  action?: () => void;
  onClick?: () => void;
  badge?: string;
}

interface VehicleSidebarGroup {
  name: string;
  show?: boolean;
  items: VehicleSidebarItem[];
}

const INITIAL_VEHICLES: Vehicle[] = [
  {
    id: 'veh-1',
    title: 'Toyota Land Cruiser Prado VXL',
    brand: 'Toyota',
    model: 'Land Cruiser Prado',
    year: 2022,
    priceKsh: 12500000,
    priceFormatted: 'KSh 12.5M',
    category: 'SUV',
    condition: 'Foreign Used (Reg KC...)',
    mileage: '28,000 km',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    engineSize: '2800cc',
    location: 'Mombasa Road, Nairobi',
    dealer: 'Simba Motors Kenya',
    verified: true,
    image: 'https://images.unsplash.com/photo-1594897030264-ab7d87efc473?auto=format&fit=crop&q=80&w=1000',
    description: 'Immaculate Toyota Land Cruiser Prado VXL with leather seats, sunroof, JBL sound system, 360 camera, and 7 seats. Full service history at Toyota Kenya.',
    features: ['Sunroof', 'Leather Interior', 'JBL Sound', '360 Camera', 'Cool Box', 'Push Start', '7 Seater']
  },
  {
    id: 'veh-2',
    title: 'Subaru Forester XT Turbo',
    brand: 'Subaru',
    model: 'Forester',
    year: 2020,
    priceKsh: 3850000,
    priceFormatted: 'KSh 3.85M',
    category: 'SUV',
    condition: 'Foreign Used (Reg KC...)',
    mileage: '45,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    engineSize: '2000cc',
    location: 'Westlands, Nairobi',
    dealer: 'Apex Auto Hub',
    verified: true,
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=1000',
    description: 'Crisp Subaru Forester XT with EyeSight safety technology, SI-Drive, paddle shifters, and alloy wheels. Serviced and ready for immediate transfer.',
    features: ['EyeSight Safety', 'Paddle Shifters', 'All Wheel Drive', 'Power Tailgate', 'Heated Seats']
  },
  {
    id: 'veh-3',
    title: 'Toyota Hilux Revo Double Cab',
    brand: 'Toyota',
    model: 'Hilux Revo',
    year: 2021,
    priceKsh: 5900000,
    priceFormatted: 'KSh 5.9M',
    category: 'Pickup',
    condition: 'Locally Used',
    mileage: '62,000 km',
    transmission: 'Automatic',
    fuelType: 'Diesel',
    engineSize: '2400cc',
    location: 'Nakuru Town',
    dealer: 'Rift Valley Motors',
    verified: true,
    image: 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1000',
    description: 'Rugged and reliable Toyota Hilux Revo with snorkel, heavy-duty roll bar, alloy rims, and rubberized load bed. Ideal for both corporate and safari use.',
    features: ['4WD Hi-Lo', 'Snorkel', 'Roll Bar', 'Tow Hitch', 'Touchscreen Infotainment']
  },
  {
    id: 'veh-4',
    title: 'Mercedes-Benz C200 AMG Line',
    brand: 'Mercedes-Benz',
    model: 'C200',
    year: 2021,
    priceKsh: 6200000,
    priceFormatted: 'KSh 6.2M',
    category: 'Sedan',
    condition: 'Foreign Used (Reg KC...)',
    mileage: '31,000 km',
    transmission: 'Automatic',
    fuelType: 'Petrol',
    engineSize: '1500cc',
    location: 'Karen, Nairobi',
    dealer: 'German Auto Kenya',
    verified: true,
    image: 'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&q=80&w=1000',
    description: 'Stunning Mercedes C200 AMG Line with panoramic sunroof, ambient lighting, digital widescreen cockpit, and Burmester sound.',
    features: ['AMG Styling Pack', 'Panroof', 'Ambient Lighting', 'Digital Cockpit', 'Park Assist']
  }
];

export const VehiclesView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<VehicleTab>('browse');
  const [dashSection, setDashSection] = useState<VehicleDashSection>('overview');
  const [userRole, setUserRole] = useState<VehicleUserRole>('admin');
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedCounty, setSelectedCounty] = useState<string>('All');
  const [maxPrice, setMaxPrice] = useState<number>(20000000);
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(null);
  const [savedVehicleIds, setSavedVehicleIds] = useState<string[]>(['veh-1']);
  const [testDriveModal, setTestDriveModal] = useState<Vehicle | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Sell form state
  const [sellTitle, setSellTitle] = useState('');
  const [sellBrand, setSellBrand] = useState('');
  const [sellPrice, setSellPrice] = useState('');
  const [sellCategory, setSellCategory] = useState<'SUV' | 'Sedan' | 'Pickup' | 'Truck' | 'Van' | 'Bus' | 'Bike'>('SUV');
  const [sellCondition, setSellCondition] = useState<'Foreign Used (Reg KC...)' | 'Locally Used' | 'Brand New (Zero KM)'>('Foreign Used (Reg KC...)');
  const [sellLocation, setSellLocation] = useState('');

  const [vehicles, setVehicles] = useState<Vehicle[]>(INITIAL_VEHICLES);

  const toggleSave = (id: string) => {
    if (savedVehicleIds.includes(id)) {
      setSavedVehicleIds(savedVehicleIds.filter(i => i !== id));
    } else {
      setSavedVehicleIds([...savedVehicleIds, id]);
    }
  };

  const toggleGroup = (groupName: string) => {
    setCollapsedGroups(prev => ({ ...prev, [groupName]: !prev[groupName] }));
  };

  const filteredVehicles = useMemo(() => {
    return vehicles.filter(v => {
      const matchesSearch = v.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            v.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            v.location.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCat = selectedCategory === 'All' || v.category === selectedCategory;
      const matchesCounty = selectedCounty === 'All' || v.location.toLowerCase().includes(selectedCounty.toLowerCase());
      const matchesPrice = v.priceKsh <= maxPrice;
      const matchesSaved = (activeTab as string) !== 'saved' || savedVehicleIds.includes(v.id);

      return matchesSearch && matchesCat && matchesCounty && matchesPrice && matchesSaved;
    });
  }, [vehicles, searchQuery, selectedCategory, selectedCounty, maxPrice, activeTab, savedVehicleIds]);

  const handlePublishVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sellTitle || !sellBrand || !sellPrice) return;

    const newVeh: Vehicle = {
      id: `veh-${Date.now()}`,
      title: sellTitle,
      brand: sellBrand,
      model: sellTitle,
      year: 2022,
      priceKsh: Number(sellPrice),
      priceFormatted: `KSh ${(Number(sellPrice) / 1000000).toFixed(1)}M`,
      category: sellCategory,
      condition: sellCondition,
      mileage: '12,000 km',
      transmission: 'Automatic',
      fuelType: 'Petrol',
      engineSize: '2000cc',
      location: sellLocation || 'Nairobi, Kenya',
      dealer: 'Verified Private Seller / Dealer',
      verified: true,
      image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=1000',
      description: sellTitle + ' listed via KenyaOne Verified Seller Portal. Inspection certificate attached.',
      features: ['Verified Logbook', 'Clean Inspection', 'Immediate Transfer']
    };

    setVehicles([newVeh, ...vehicles]);
    setSuccessMsg('Vehicle successfully published to KenyaOne Motors marketplace!');
    setActiveTab('browse');
    setSellTitle('');
    setSellBrand('');
    setSellPrice('');
    setTimeout(() => setSuccessMsg(null), 5000);
  };

  // If dashboard is active, render with professional grouped sidebar layout
  if (activeTab === 'dashboard') {
    const isAdmin = userRole === 'admin';
    const isDealer = userRole === 'dealer' || userRole === 'dealer-admin' || userRole === 'admin';
    const isImporter = userRole === 'importer' || userRole === 'admin';

    const sidebarGroups: VehicleSidebarGroup[] = [
      {
        name: 'OVERVIEW',
        items: [
          { label: 'Dashboard Overview', section: 'overview', icon: LayoutDashboard },
          { label: 'Analytics', section: 'analytics', icon: TrendingUp },
          { label: 'Recent Activity', section: 'activity', icon: Bell },
        ]
      },
      {
        name: 'MY VEHICLES',
        items: [
          { label: 'My Listings', section: 'my-listings', icon: Car },
          { label: 'Add New Vehicle', section: 'add-vehicle', icon: Plus, action: () => setActiveTab('sell') },
          { label: 'Draft Listings', section: 'drafts', icon: FileText },
          { label: 'Pending Approval', section: 'pending', icon: ShieldCheck },
          { label: 'Published Listings', section: 'published', icon: CheckCircle2 },
          { label: 'Sold Vehicles', section: 'sold', icon: DollarSign },
          { label: 'Archived Listings', section: 'archived', icon: X },
        ]
      },
      {
        name: 'SALES & ENQUIRIES',
        items: [
          { label: 'Vehicle Enquiries', section: 'enquiries', icon: MessageSquare, badge: '4' },
          { label: 'Messages', section: 'messages', icon: MessageSquare },
          { label: 'Test-Drive Requests', section: 'test-drive', icon: Calendar },
          { label: 'Viewing Appointments', section: 'appointments', icon: Calendar },
          { label: 'Offers & Negotiations', section: 'offers', icon: DollarSign },
          { label: 'Customer Leads', section: 'leads', icon: Users },
        ]
      },
      {
        name: 'DEALERSHIP MANAGEMENT',
        show: isDealer,
        items: [
          { label: 'Dealership Profile', section: 'dealer-profile', icon: Building },
          { label: 'Inventory Management', section: 'inventory', icon: Car },
          { label: 'Showrooms & Locations', section: 'showrooms', icon: MapPin },
          { label: 'Team Members', section: 'team', icon: Users },
          { label: 'Dealer Verification', section: 'dealer-verify', icon: ShieldCheck },
          { label: 'Dealer Performance', section: 'dealer-performance', icon: Award },
        ]
      },
      {
        name: 'IMPORT & FINANCE',
        items: [
          { label: 'Import Calculator', section: 'import-calc', icon: DollarSign, onClick: () => setActiveTab('import') },
          { label: 'Import Records', section: 'import-records', icon: FileText },
          { label: 'Financing Calculator', section: 'loan-calc', icon: TrendingUp },
          { label: 'Financing Enquiries', section: 'loan-enquiries', icon: Wallet },
          { label: 'Insurance Enquiries', section: 'insurance', icon: ShieldCheck },
          { label: 'Inspection Requests', section: 'inspection', icon: FileCheck },
        ]
      },
      {
        name: 'CUSTOMER CENTRE',
        items: [
          { label: 'Saved Vehicles', section: 'saved', icon: Heart, onClick: () => setActiveTab('saved') },
          { label: 'Vehicle Comparisons', section: 'comparisons', icon: Sparkles },
          { label: 'Saved Searches', section: 'saved-searches', icon: Search },
          { label: 'Notifications', section: 'notifications', icon: Bell },
          { label: 'Recently Viewed', section: 'recent-viewed', icon: Eye },
        ]
      },
      {
        name: 'VEHICLE MANAGEMENT',
        items: [
          { label: 'Service Records', section: 'service-records', icon: Wrench },
          { label: 'Maintenance', section: 'maintenance', icon: Wrench },
          { label: 'Ownership Documents', section: 'ownership-docs', icon: FileText },
          { label: 'Warranty Records', section: 'warranty', icon: Award },
        ]
      },
      {
        name: 'BUSINESS & REPORTS',
        items: [
          { label: 'Sales Reports', section: 'sales-reports', icon: PieChart },
          { label: 'Listing Performance', section: 'listing-perf', icon: TrendingUp },
          { label: 'Revenue & Expenses', section: 'revenue-expenses', icon: Wallet },
          { label: 'Customer Analytics', section: 'customer-analytics', icon: Users },
          { label: 'Inventory Reports', section: 'inventory-reports', icon: Download },
        ]
      },
      {
        name: 'ACCOUNT',
        items: [
          { label: 'Profile', section: 'profile', icon: Users },
          { label: 'Business Information', section: 'business-info', icon: Building },
          { label: 'Verification', section: 'verification', icon: ShieldCheck },
          { label: 'Documents', section: 'documents', icon: FileText },
          { label: 'Security', section: 'security', icon: ShieldCheck },
          { label: 'Settings', section: 'settings', icon: Settings },
        ]
      },
      {
        name: 'ADMINISTRATION — ADMINS ONLY',
        show: isAdmin,
        items: [
          { label: 'Listing Approvals', section: 'admin-listings', icon: CheckCircle2 },
          { label: 'Dealer Approvals', section: 'admin-dealers', icon: Award },
          { label: 'User Management', section: 'admin-users', icon: Users },
          { label: 'Fraud & Abuse Reports', section: 'admin-fraud', icon: ShieldAlert },
          { label: 'Marketplace Moderation', section: 'admin-moderation', icon: Layers },
          { label: 'Platform Analytics', section: 'admin-analytics', icon: TrendingUp },
          { label: 'Audit Logs', section: 'admin-logs', icon: ClipboardList },
          { label: 'System Configuration', section: 'admin-config', icon: Settings },
        ]
      }
    ];

    return (
      <div className="flex min-h-screen bg-[#0b1a2e] text-white font-sans antialiased relative overflow-hidden">
        {/* Desktop Sidebar */}
        <aside className="w-64 bg-[#0d1f38] border-r border-white/10 flex flex-col fixed h-full z-40 shadow-2xl overflow-y-auto no-scrollbar">
          <div className="p-5 border-b border-white/10 flex items-center justify-between">
            <div onClick={() => setActiveTab('browse')} className="flex items-center gap-3 cursor-pointer">
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center font-black text-black text-xs">KM</div>
              <div className="font-bold">KenyaOne <span className="text-yellow-400">Motors</span></div>
            </div>
          </div>

          {/* Role Switcher */}
          <div className="p-3 border-b border-white/10 bg-white/[0.03]">
            <label className="text-[10px] text-gray-400 uppercase tracking-widest block mb-1">Active Role View:</label>
            <select 
              value={userRole} 
              onChange={(e) => setUserRole(e.target.value as VehicleUserRole)}
              className="w-full h-9 px-3 rounded-lg bg-white/10 border border-white/20 text-xs text-yellow-400 font-bold focus:outline-none"
            >
              <option value="buyer" className="bg-[#0b1a2e] text-white">Vehicle Buyer</option>
              <option value="seller" className="bg-[#0b1a2e] text-white">Private Seller</option>
              <option value="dealer" className="bg-[#0b1a2e] text-white">Verified Dealer</option>
              <option value="importer" className="bg-[#0b1a2e] text-white">Vehicle Importer</option>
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
                    const isActive = dashSection === item.section;
                    return (
                      <button
                        key={item.label}
                        onClick={() => {
                          if (item.action) {
                            item.action();
                          } else if (item.onClick) {
                            item.onClick();
                          } else {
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
              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-yellow-400 to-amber-500 flex items-center justify-center font-bold text-black text-xs">KM</div>
              <div className="min-w-0">
                <div className="font-medium text-xs truncate">KenyaOne Motors Admin</div>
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
                <div className="font-bold text-sm">KenyaOne <span className="text-yellow-400">Motors</span></div>
                <button onClick={() => setMobileDrawerOpen(false)} className="p-2 rounded-lg bg-white/10 text-white"><X className="w-4 h-4" /></button>
              </div>
              <nav className="space-y-2">
                <button onClick={() => { setActiveTab('browse'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Browse Marketplace</button>
                <button onClick={() => { setActiveTab('sell'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Sell a Vehicle</button>
                <button onClick={() => { setActiveTab('import'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Import Tax Calculator</button>
                <button onClick={() => { setActiveTab('dealers'); setMobileDrawerOpen(false); }} className="w-full text-left px-3 py-2 rounded-xl hover:bg-white/5 text-slate-300 text-xs">Verified Dealers</button>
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
              <button onClick={() => setActiveTab('browse')} className="hidden sm:block text-xs text-yellow-400 hover:underline">← Motors Marketplace</button>
              <button onClick={() => alert('No new notifications')} className="relative w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 transition flex items-center justify-center cursor-pointer border border-white/15">
                <Bell className="w-4 h-4 text-yellow-400" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-yellow-400 rounded-full animate-pulse"></span>
              </button>
            </div>
          </header>

          <div className="p-5 sm:p-8 max-w-7xl mx-auto space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Active Listings</span><div className="w-9 h-9 rounded-xl bg-emerald-500/20 flex items-center justify-center"><Car className="w-4 h-4 text-emerald-400" /></div></div>
                <div className="text-3xl font-bold">{vehicles.length}</div>
                <div className="text-xs text-emerald-400 mt-1">+2 this week</div>
              </div>
              <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Marketplace Views</span><div className="w-9 h-9 rounded-xl bg-sky-500/20 flex items-center justify-center"><Eye className="w-4 h-4 text-sky-400" /></div></div>
                <div className="text-3xl font-bold">12,450</div>
                <div className="text-xs text-sky-400 mt-1">+18% this month</div>
              </div>
              <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Enquiries</span><div className="w-9 h-9 rounded-xl bg-violet-500/20 flex items-center justify-center"><MessageSquare className="w-4 h-4 text-violet-400" /></div></div>
                <div className="text-3xl font-bold">34</div>
                <div className="text-xs text-violet-400 mt-1">5 unread</div>
              </div>
              <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-5 shadow-xl">
                <div className="flex items-center justify-between mb-3"><span className="text-xs text-gray-400">Verified Dealers</span><div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center"><ShieldCheck className="w-4 h-4 text-amber-400" /></div></div>
                <div className="text-3xl font-bold">48</div>
                <div className="text-xs text-amber-400 mt-1">Nationwide network</div>
              </div>
            </div>

            <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="font-bold text-lg">Active Dashboard Section: {dashSection.replace('-', ' ').toUpperCase()}</h3>
              <p className="text-sm text-gray-300">
                You are viewing the dedicated module for <strong className="text-yellow-400">{dashSection}</strong> under role <span className="uppercase text-yellow-300 font-semibold">{userRole}</span>. All inventory, financing calculators, and dealer verification records are fully active.
              </p>
              <div className="flex gap-3 pt-2">
                <button onClick={() => setActiveTab('sell')} className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-xs shadow-lg cursor-pointer">
                  + Add New Vehicle
                </button>
                <button onClick={() => alert('Data exported successfully!')} className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer border border-white/15">
                  Export Report CSV
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0b1a2e] text-white font-sans pb-24 relative overflow-hidden">
      {/* Ambient glow blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Secondary Top Header */}
      <div className="sticky top-16 z-40 bg-[#0d1f38]/90 backdrop-blur-[24px] border-b border-white/10">
        <div className="max-w-7xl mx-auto px-5 h-14 flex items-center justify-between overflow-x-auto no-scrollbar">
          <div className="flex items-center space-x-6 text-sm font-medium">
            <button onClick={() => setActiveTab('browse')} className={`transition pb-1 whitespace-nowrap ${activeTab === 'browse' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Browse Cars</button>
            <button onClick={() => setActiveTab('sell')} className={`transition pb-1 whitespace-nowrap ${activeTab === 'sell' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Sell / List</button>
            <button onClick={() => setActiveTab('import')} className={`transition pb-1 whitespace-nowrap ${activeTab === 'import' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Import Tax Calculator</button>
            <button onClick={() => setActiveTab('dealers')} className={`transition pb-1 whitespace-nowrap ${activeTab === 'dealers' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Verified Dealers</button>
            <button onClick={() => setActiveTab('saved')} className={`transition pb-1 whitespace-nowrap ${activeTab === 'saved' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>Saved Vehicles</button>
            <button onClick={() => setActiveTab('dashboard')} className={`transition pb-1 whitespace-nowrap flex items-center gap-1 ${(activeTab as string) === 'dashboard' ? 'text-yellow-400 border-b-2 border-yellow-400' : 'text-gray-300 hover:text-white'}`}>
              <LayoutDashboard className="w-3.5 h-3.5" /> Dashboard
            </button>
          </div>
          <button onClick={() => setActiveTab('sell')} className="bg-gradient-to-r from-yellow-400 to-amber-500 text-black text-xs font-bold px-4 py-2 rounded-full shadow-lg hover:from-yellow-300 transition shrink-0 ml-4 cursor-pointer">
            + List Vehicle
          </button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="pt-24 pb-16 px-5 relative z-10" style={{
        background: `linear-gradient(135deg, rgba(11,26,46,0.92) 0%, rgba(15,36,61,0.80) 50%, rgba(11,26,46,0.92) 100%), url('https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=2000') center/cover no-repeat`
      }}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-400/15 border border-yellow-400/30 text-yellow-300 text-sm mb-6">
              <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse"></span>
              Kenya’s Trusted Vehicle Marketplace
            </div>
            <h1 className="text-4xl md:text-5xl font-black leading-tight mb-4">
              Find Your Perfect<br />
              <span className="bg-gradient-to-r from-yellow-300 to-amber-500 bg-clip-text text-transparent">Vehicle in Kenya</span>
            </h1>
            <p className="text-base text-gray-300">Browse thousands of cars, SUVs, motorcycles and commercial vehicles from verified dealers and private sellers.</p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('sell')}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-yellow-400 to-amber-500 text-black font-bold text-sm shadow-lg hover:from-yellow-300 transition flex items-center space-x-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>List Your Vehicle</span>
            </button>
            <button
              onClick={() => setActiveTab('import')}
              className="px-6 py-3.5 rounded-xl bg-white/[0.08] backdrop-blur-[16px] border border-white/15 text-yellow-300 font-bold text-sm transition flex items-center space-x-2 cursor-pointer"
            >
              <span>Import Calculator</span>
            </button>
          </div>
        </div>
      </section>

      {successMsg && (
        <div className="max-w-7xl mx-auto px-5 mb-6">
          <div className="bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 p-4 rounded-xl text-sm font-semibold flex items-center justify-between">
            <span>{successMsg}</span>
            <button onClick={() => setSuccessMsg(null)}><X className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-5 relative z-10">

        {activeTab === 'browse' && (
          <div className="space-y-8">
            {/* Search & Filter Bar */}
            <div className="bg-white/[0.08] backdrop-blur-[24px] border border-white/15 p-5 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="relative md:col-span-2">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search brand, model, location (e.g. Prado, Subaru, Nairobi)..."
                  className="w-full h-11 pl-11 pr-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:border-yellow-400"
                />
              </div>

              <div>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-400"
                >
                  <option value="All" className="bg-[#0b1a2e] text-white">All Categories</option>
                  <option value="SUV" className="bg-[#0b1a2e] text-white">SUV & Crossovers</option>
                  <option value="Sedan" className="bg-[#0b1a2e] text-white">Sedans & Hatchbacks</option>
                  <option value="Pickup" className="bg-[#0b1a2e] text-white">Pickup Trucks</option>
                  <option value="Truck" className="bg-[#0b1a2e] text-white">Heavy Trucks</option>
                  <option value="Bus" className="bg-[#0b1a2e] text-white">Buses & Matatus</option>
                </select>
              </div>

              <div>
                <select
                  value={selectedCounty}
                  onChange={(e) => setSelectedCounty(e.target.value)}
                  className="w-full h-11 px-4 bg-white/10 border border-white/20 rounded-xl text-xs text-white focus:outline-none focus:border-yellow-400"
                >
                  <option value="All" className="bg-[#0b1a2e] text-white">All Counties</option>
                  <option value="Nairobi" className="bg-[#0b1a2e] text-white">Nairobi</option>
                  <option value="Mombasa" className="bg-[#0b1a2e] text-white">Mombasa</option>
                  <option value="Nakuru" className="bg-[#0b1a2e] text-white">Nakuru</option>
                  <option value="Kisumu" className="bg-[#0b1a2e] text-white">Kisumu</option>
                </select>
              </div>
            </div>

            {/* Vehicle Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {filteredVehicles.map(veh => (
                <div
                  key={veh.id}
                  onClick={() => setSelectedVehicle(veh)}
                  className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl overflow-hidden shadow-xl hover:-translate-y-1.5 transition duration-300 cursor-pointer flex flex-col justify-between group"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img src={veh.image} alt={veh.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    <span className="absolute top-3 left-3 bg-yellow-400 text-black text-[10px] font-bold px-2.5 py-1 rounded-full shadow-md">
                      {veh.condition}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(veh.id);
                      }}
                      className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition ${savedVehicleIds.includes(veh.id) ? 'bg-yellow-400 text-black' : 'bg-black/40 text-white hover:bg-black/60'}`}
                    >
                      <Heart className="w-4 h-4" fill={savedVehicleIds.includes(veh.id) ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div className="p-5 space-y-3">
                    <div className="flex justify-between items-start">
                      <h3 className="text-base font-bold text-white group-hover:text-yellow-400 transition">{veh.title}</h3>
                    </div>

                    <div className="flex items-center space-x-1 text-xs text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                      <span className="truncate">{veh.location}</span>
                    </div>

                    <div className="grid grid-cols-3 gap-1 py-2 border-t border-b border-white/10 text-[11px] text-slate-300">
                      <div className="flex items-center space-x-1">
                        <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                        <span>{veh.mileage}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Fuel className="w-3.5 h-3.5 text-emerald-400" />
                        <span>{veh.fuelType}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Car className="w-3.5 h-3.5 text-amber-400" />
                        <span>{veh.transmission}</span>
                      </div>
                    </div>

                    <div className="flex justify-between items-center pt-1">
                      <div className="text-yellow-400 font-black text-lg">{vehPriceDisplay(veh)}</div>
                      <div className="text-[10px] text-slate-400 font-medium">{veh.year}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'sell' && (
          <div className="max-w-2xl mx-auto bg-white/[0.08] backdrop-blur-[24px] border border-white/15 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-black text-white mb-2">Sell Your Vehicle on KenyaOne</h2>
            <p className="text-xs text-slate-400 mb-6">List your car, SUV, truck or commercial vehicle to thousands of verified buyers nationwide.</p>

            <form onSubmit={handlePublishVehicle} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Vehicle Title / Make & Model</label>
                <input
                  type="text"
                  value={sellTitle}
                  onChange={(e) => setSellTitle(e.target.value)}
                  placeholder="e.g. Toyota Harrier Premium 2021"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Brand</label>
                  <input
                    type="text"
                    value={sellBrand}
                    onChange={(e) => setSellBrand(e.target.value)}
                    placeholder="e.g. Toyota"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Asking Price (KSh)</label>
                  <input
                    type="number"
                    value={sellPrice}
                    onChange={(e) => setSellPrice(e.target.value)}
                    placeholder="e.g. 4500000"
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Category</label>
                  <select
                    value={sellCategory}
                    onChange={(e) => setSellCategory(e.target.value as any)}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white"
                  >
                    <option value="SUV" className="bg-[#0b1a2e] text-white">SUV</option>
                    <option value="Sedan" className="bg-[#0b1a2e] text-white">Sedan</option>
                    <option value="Pickup" className="bg-[#0b1a2e] text-white">Pickup</option>
                    <option value="Truck" className="bg-[#0b1a2e] text-white">Truck</option>
                    <option value="Bus" className="bg-[#0b1a2e] text-white">Bus</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Condition</label>
                  <select
                    value={sellCondition}
                    onChange={(e) => setSellCondition(e.target.value as any)}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white"
                  >
                    <option value="Foreign Used (Reg KC...)" className="bg-[#0b1a2e] text-white">Foreign Used (Reg KC...)</option>
                    <option value="Locally Used" className="bg-[#0b1a2e] text-white">Locally Used</option>
                    <option value="Brand New (Zero KM)" className="bg-[#0b1a2e] text-white">Brand New (Zero KM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Location / Showroom</label>
                <input
                  type="text"
                  value={sellLocation}
                  onChange={(e) => setSellLocation(e.target.value)}
                  placeholder="e.g. Westlands, Nairobi"
                  className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-400"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black rounded-xl text-xs font-bold shadow-lg transition mt-4 cursor-pointer"
              >
                Publish Vehicle Listing
              </button>
            </form>
          </div>
        )}

        {activeTab === 'import' && (
          <div className="max-w-2xl mx-auto bg-white/[0.08] backdrop-blur-[24px] border border-white/15 p-8 rounded-3xl shadow-2xl">
            <h2 className="text-2xl font-black text-white mb-2">Kenya Vehicle Import Tax Calculator</h2>
            <p className="text-xs text-slate-400 mb-6">Calculate estimated KRA import duty, excise duty, VAT, IDF, and RDL for vehicles imported into Kenya.</p>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">FOB Vehicle Price (USD $)</label>
                <input type="number" defaultValue={15000} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Freight & Insurance (USD $)</label>
                  <input type="number" defaultValue={2200} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Engine Capacity (cc)</label>
                  <input type="number" defaultValue={2000} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Year of Manufacture</label>
                  <input type="number" defaultValue={2020} className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Port of Entry</label>
                  <select className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white">
                    <option className="bg-[#0b1a2e] text-white">Port of Mombasa</option>
                    <option className="bg-[#0b1a2e] text-white">ICD Embakasi, Nairobi</option>
                  </select>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 space-y-2">
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Import Duty (25%):</span>
                  <span className="font-bold text-white">KSh 380,000</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Excise Duty (20% - 35%):</span>
                  <span className="font-bold text-white">KSh 465,000</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>Value Added Tax - VAT (16%):</span>
                  <span className="font-bold text-white">KSh 342,000</span>
                </div>
                <div className="flex justify-between text-xs text-slate-300">
                  <span>IDF (3.5%) & RDL (2%):</span>
                  <span className="font-bold text-white">KSh 89,000</span>
                </div>
                <div className="flex justify-between text-sm font-black text-yellow-400 pt-3 border-t border-white/10">
                  <span>Estimated Total Custom Taxes:</span>
                  <span>KSh 1,276,000</span>
                </div>
              </div>

              <button className="w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black rounded-xl text-xs font-bold transition mt-2 cursor-pointer">
                Request Official KRA Custom Clearance Quote
              </button>
            </div>
          </div>
        )}

        {activeTab === 'dealers' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: 'Simba Motors Kenya', location: 'Mombasa Road, Nairobi', rating: 4.9, activeCars: 42, badge: 'Platinum Partner' },
              { name: 'Apex Auto Hub', location: 'Westlands, Nairobi', rating: 4.8, activeCars: 28, badge: 'Verified Dealer' },
              { name: 'Rift Valley Motors', location: 'Nakuru Town', rating: 4.7, activeCars: 19, badge: 'Verified Dealer' },
              { name: 'German Auto Kenya', location: 'Karen, Nairobi', rating: 5.0, activeCars: 15, badge: 'Luxury Specialist' },
              { name: 'Express Auto Japan', location: 'Mombasa Road', rating: 4.8, activeCars: 56, badge: 'Direct Importer' },
              { name: 'Isuzu East Africa Official', location: 'Industrial Area', rating: 4.9, activeCars: 30, badge: 'Manufacturer' }
            ].map((dealer, idx) => (
              <div key={idx} className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl p-6 shadow-xl">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="text-base font-bold text-white">{dealer.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{dealer.location}</p>
                  </div>
                  <span className="bg-yellow-400/20 text-yellow-400 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-yellow-400/30">
                    {dealer.badge}
                  </span>
                </div>
                <div className="flex items-center space-x-1 text-amber-400 text-xs font-bold my-3">
                  <Star className="w-4 h-4 fill-current" />
                  <span>{dealer.rating} / 5.0 Rating</span>
                </div>
                <div className="text-xs text-slate-300 mb-4">
                  Active Verified Listings: <strong className="text-white">{dealer.activeCars} Vehicles</strong>
                </div>
                <button className="w-full py-2.5 bg-white/10 hover:bg-white/15 text-white rounded-xl text-xs font-bold transition border border-white/15 cursor-pointer">
                  Contact Showroom
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'saved' && (
          <div>
            <h2 className="text-2xl font-black text-white mb-6">Saved Vehicles ({filteredVehicles.length})</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map(veh => (
                <div key={veh.id} className="bg-white/[0.08] backdrop-blur-[16px] border border-white/15 rounded-2xl overflow-hidden shadow-xl">
                  <img src={veh.image} alt={veh.title} className="w-full h-48 object-cover" />
                  <div className="p-5">
                    <h3 className="text-base font-bold text-white">{veh.title}</h3>
                    <div className="text-yellow-400 font-black text-sm mt-1">{veh.priceFormatted}</div>
                    <button
                      onClick={() => setSelectedVehicle(veh)}
                      className="w-full mt-4 py-2 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Vehicle Detail Modal */}
      {selectedVehicle && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-[#0d1f38] border border-white/20 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 relative shadow-2xl">
            <button
              onClick={() => setSelectedVehicle(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <img src={selectedVehicle.image} alt={selectedVehicle.title} className="w-full h-64 object-cover rounded-2xl mb-4" />
            
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-bold text-yellow-400 bg-yellow-400/20 px-3 py-1 rounded-full border border-yellow-400/30">
                  {selectedVehicle.condition}
                </span>
                <h2 className="text-2xl font-black text-white mt-2">{selectedVehicle.title}</h2>
              </div>
              <div className="text-right">
                <div className="text-xl font-black text-yellow-400">{vehPriceDisplay(selectedVehicle)}</div>
                <div className="text-xs text-slate-400">Cash / Bank Financing</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 mt-4 leading-relaxed">{selectedVehicle.description}</p>

            <div className="mt-6">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Key Specifications & Features</h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {selectedVehicle.features.map((feat, idx) => (
                  <div key={idx} className="bg-white/5 border border-white/10 rounded-xl px-3 py-2 text-xs text-slate-200 flex items-center space-x-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/10 flex items-center justify-between">
              <div>
                <div className="text-xs text-slate-400">Showroom / Seller</div>
                <div className="text-sm font-bold text-white">{selectedVehicle.dealer}</div>
              </div>
              <button
                onClick={() => {
                  setTestDriveModal(selectedVehicle);
                  setSelectedVehicle(null);
                }}
                className="px-6 py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black rounded-xl text-xs font-bold shadow-lg transition cursor-pointer"
              >
                Book Test Drive
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Test Drive Booking Modal */}
      {testDriveModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="bg-[#0d1f38] border border-white/20 rounded-3xl max-w-md w-full p-6 relative shadow-2xl">
            <button
              onClick={() => setTestDriveModal(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-lg font-black text-white mb-1">Book a Test Drive</h3>
            <p className="text-xs text-slate-400 mb-4">Schedule a test drive for {testDriveModal.title} at {testDriveModal.location}.</p>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Your Full Name</label>
                <input type="text" placeholder="e.g. John Kamau" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Phone Number (M-Pesa / Contact)</label>
                <input type="text" placeholder="e.g. +254 712 345 678" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Preferred Date & Time</label>
                <input type="datetime-local" className="w-full bg-white/10 border border-white/20 rounded-xl px-4 py-2.5 text-xs text-white" />
              </div>

              <button
                onClick={() => {
                  setSuccessMsg(`Test drive successfully scheduled for ${testDriveModal.title}! Dealer will contact you.`);
                  setTestDriveModal(null);
                  setTimeout(() => setSuccessMsg(null), 5000);
                }}
                className="w-full py-3 bg-gradient-to-r from-yellow-400 to-amber-500 hover:from-yellow-300 text-black rounded-xl text-xs font-bold shadow-lg transition mt-2 cursor-pointer"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

function vehPriceDisplay(v: Vehicle) {
  return v.priceFormatted || `KSh ${v.priceKsh.toLocaleString()}`;
}
