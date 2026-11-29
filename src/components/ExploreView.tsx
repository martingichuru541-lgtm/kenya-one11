import React, { useState } from 'react';
import { NavigationTab } from '../types';
import { Search, Compass, ExternalLink, ArrowRight, Building2, Sprout, Palmtree, ShoppingBag, Briefcase, Users } from 'lucide-react';

interface ExploreViewProps {
  onSelectTab: (tab: NavigationTab) => void;
}

export const ExploreView: React.FC<ExploreViewProps> = ({ onSelectTab }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const catalog = [
    { title: 'eCitizen Government Portal', category: 'Government', tab: 'government' as NavigationTab, desc: 'Passports, ID replacement, police clearance, and civil registration.' },
    { title: 'KRA iTax & Tax Compliance', category: 'Government', tab: 'government' as NavigationTab, desc: 'File returns, apply for compliance certificates, and PIN registration.' },
    { title: 'NTSA TIMS Transport', category: 'Government', tab: 'government' as NavigationTab, desc: 'Logbook transfers, driving licenses, and vehicle inspections.' },
    { title: 'Kenya Agriculture Gateway', category: 'Agriculture', tab: 'agriculture' as NavigationTab, desc: 'Fertilizer subsidies, NCPB market prices, soil testing, and livestock auctions.' },
    { title: 'FostChef Food & Recipes', category: 'Community & Food', tab: 'community' as NavigationTab, desc: 'Traditional Kenyan recipes, restaurant table reservations, and culinary AI.' },
    { title: 'Fitness & Iten Wellness Hub', category: 'Community & Food', tab: 'community' as NavigationTab, desc: 'High-altitude endurance training, Swahili workouts, and local nutrition tracker.' },
    { title: 'Magical Kenya Safari & Diani', category: 'Travel', tab: 'travel' as NavigationTab, desc: 'Maasai Mara wildlife reserves, coastal beach lodges, and eTA travel guidance.' },
    { title: 'Multi-Vendor Global Marketplace', category: 'Marketplace', tab: 'marketplace' as NavigationTab, desc: 'Kenyan coffee, artisan crafts, apparel, with M-Pesa & Paystack checkout.' },
    { title: 'KenInvest Business Directory', category: 'Business', tab: 'business' as NavigationTab, desc: 'SME grants, company registration guidance, and investor matching.' },
    { title: 'Community Events & QR Tickets', category: 'Community & Food', tab: 'community' as NavigationTab, desc: 'Tech summits, music festivals, marathons, and charity campaigns.' }
  ];

  const categories = ['All', 'Government', 'Agriculture', 'Travel', 'Marketplace', 'Business', 'Community & Food'];

  const filtered = catalog.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.desc.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = selectedCategory === 'All' || item.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 bg-[#030712] min-h-[calc(100vh-80px)] text-slate-100">
      
      <div className="glass-panel p-8 rounded-3xl space-y-3 relative overflow-hidden holographic-glow">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-cyan-500/10 text-cyan-300 text-xs font-semibold border border-cyan-500/30">
          <Compass className="w-4 h-4 text-cyan-400" />
          <span>KenyaOne Holographic Directory</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Explore Everything Kenya</h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          Search across all 42 digital services, migrated applications, government portals, and commercial hubs in one unified ecosystem.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-cyan-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search services, recipes, eCitizen, travel destinations..."
            className="w-full bg-slate-900/90 border border-cyan-500/30 rounded-2xl pl-12 pr-4 py-3.5 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 shadow-xl"
          />
        </div>

        <div className="flex items-center space-x-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-3 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-cyan-600 to-teal-600 text-white shadow-lg shadow-cyan-600/30 border border-cyan-400'
                  : 'glass-card text-slate-300 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((item, idx) => (
          <div
            key={idx}
            onClick={() => onSelectTab(item.tab)}
            className="glass-card rounded-3xl p-6 cursor-pointer flex flex-col justify-between group shadow-xl hover:border-cyan-400 transition"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                  {item.category}
                </span>
                <span className="text-slate-400 text-xs font-semibold">Verified</span>
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-cyan-400 transition">
                {item.title}
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800 mt-6 flex items-center justify-between text-xs font-bold text-cyan-400">
              <span>Launch Service</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-20 glass-panel rounded-3xl border border-slate-800">
          <p className="text-sm text-slate-400">No services found matching your search term.</p>
        </div>
      )}

    </div>
  );
};
