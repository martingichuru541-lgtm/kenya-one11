import React, { useState } from 'react';
import { NavigationTab } from '../types';
import { 
  Search, 
  Sun, 
  Menu,
  X,
  ArrowRight
} from 'lucide-react';

interface NavbarProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
  onOpenAudit: () => void;
  onOpenPayment: () => void;
  onOpenSettings: () => void;
  isLoggedIn: boolean;
  onToggleLogin: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onSelectTab,
  onOpenAudit,
  onOpenPayment,
  onOpenSettings,
  isLoggedIn,
  onToggleLogin
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#1B2E43]/95 backdrop-blur-2xl border-b border-white/15 text-white shadow-xl">
      
      {/* ===================== TOP HEADER (ROW 1) ===================== */}
      <div className="max-w-[1400px] mx-auto px-5 h-16 flex items-center justify-between">
        
        {/* Logo & Brand */}
        <div className="flex items-center space-x-3 cursor-pointer flex-shrink-0" onClick={() => onSelectTab('home')}>
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-black via-red-600 to-green-600 flex items-center justify-center shadow-lg shadow-red-500/30">
            <span className="text-white font-black text-xs tracking-tighter">KE</span>
          </div>
          <div>
            <div className="font-bold text-base leading-none">Kenya<span className="text-[#FFD000]">One</span></div>
            <div className="text-[8px] text-gray-300 tracking-widest uppercase mt-0.5">Everything Kenya • One Platform</div>
          </div>
        </div>

        {/* Top Right Action Tools */}
        <div className="flex items-center space-x-3 flex-shrink-0">
          <button
            onClick={() => alert('Search KenyaOne platform...')}
            title="Search"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-slate-200 transition flex items-center justify-center border border-white/15"
          >
            <Search className="w-4 h-4 text-[#FFD000]" />
          </button>

          <button
            onClick={onOpenSettings}
            title="Theme & Settings"
            className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/25 text-slate-200 transition flex items-center justify-center border border-white/15"
          >
            <Sun className="w-4 h-4 text-[#FFD000]" />
          </button>

          <button 
            onClick={onToggleLogin}
            className="hidden sm:block text-xs font-bold px-4 py-1.5 rounded-full bg-white/10 hover:bg-white/25 transition text-white border border-white/15"
          >
            {isLoggedIn ? 'Account' : 'Sign In'}
          </button>

          <button 
            onClick={() => onSelectTab('explore')}
            className="bg-gradient-to-r from-[#FFD000] to-[#F5B800] hover:from-yellow-300 hover:to-amber-400 text-[#1B2E43] text-xs font-extrabold px-4.5 py-2 rounded-full transition flex items-center gap-1.5 shadow-lg shadow-yellow-500/20"
          >
            <span>Get Started</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 text-slate-200 hover:text-white border border-white/15"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

      </div>

      {/* ===================== ROW 2: NAVIGATION BAR ===================== */}
      <div className="bg-[#17283B]/90 hidden xl:block">
        <div className="max-w-[1400px] mx-auto px-5 h-11 flex items-center justify-between space-x-1 overflow-x-auto no-scrollbar">
          {[
            { label: 'Explore', tab: 'explore' },
            { label: 'Services', tab: 'government' },
            { label: 'Marketplace', tab: 'marketplace' },
            { label: 'Vehicles & Motors', tab: 'vehicles' },
            { label: 'Kenya Creates', tab: 'creates' },
            { label: 'Community & Food', tab: 'community' },
            { label: 'Governance', tab: 'government' },
            { label: 'Tourism', tab: 'travel' },
            { label: 'Jobs', tab: 'career' },
            { label: 'Real Estate', tab: 'properties' },
            { label: 'Agriculture', tab: 'agriculture' },
            { label: 'eServices', tab: 'government' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => onSelectTab(item.tab as any)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                currentTab === item.tab
                  ? 'bg-[#FFD000] text-[#1B2E43] font-bold shadow-sm'
                  : 'text-gray-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Mobile Collapsed Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0b1a2e]/98 backdrop-blur-2xl border-t border-white/10 px-4 pt-4 pb-8 space-y-2">
          {[
            { label: 'Explore', tab: 'explore' },
            { label: 'Services', tab: 'government' },
            { label: 'Marketplace', tab: 'marketplace' },
            { label: 'Vehicles & Motors', tab: 'vehicles' },
            { label: 'Kenya Creates', tab: 'creates' },
            { label: 'Community & Food', tab: 'community' },
            { label: 'Governance', tab: 'government' },
            { label: 'Tourism', tab: 'travel' },
            { label: 'Jobs', tab: 'career' },
            { label: 'Real Estate', tab: 'properties' },
            { label: 'Agriculture', tab: 'agriculture' },
            { label: 'eServices', tab: 'government' },
          ].map((item) => (
            <button
              key={item.label}
              onClick={() => { onSelectTab(item.tab as any); setMobileMenuOpen(false); }}
              className="w-full text-left px-4 py-2.5 rounded-xl bg-white/5 text-slate-200 hover:text-yellow-400 text-xs font-medium"
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

    </header>
  );
};
