import React, { useState } from 'react';
import {
  Globe2,
  Building2,
  Briefcase,
  TrendingUp,
  MapPin,
  ChevronDown,
  Menu,
  X,
  FileCheck2,
  Shield,
  Layers,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Currency } from '../utils/formatters';

interface NavbarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  userRole: 'public' | 'diplomat' | 'dfi' | 'county_officer' | 'admin';
  setUserRole: (role: 'public' | 'diplomat' | 'dfi' | 'county_officer' | 'admin') => void;
  onOpenProposalModal: (defaultType?: string) => void;
  onOpenMatchingModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  setActiveSection,
  currency,
  setCurrency,
  userRole,
  setUserRole,
  onOpenProposalModal,
  onOpenMatchingModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navItems = [
    { id: 'overview', label: 'Overview' },
    { id: 'g2g', label: 'G2G Partnerships' },
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'investors', label: 'DFI & Investors' },
    { id: 'ppp', label: 'PPP Concessions' },
    { id: 'counties', label: '47 Counties Map' },
    { id: 'trade', label: 'Global Trade' },
    { id: 'innovation', label: 'Agritech Exchange' },
    { id: 'diaspora', label: 'Diaspora Desk' },
    { id: 'tracker', label: 'Proposal Tracker' },
    { id: 'dashboard', label: 'Pipeline' },
    { id: 'faq', label: 'Investment FAQs' },
  ];

  const handleNavClick = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const roleLabels: Record<string, string> = {
    public: 'International Investor View',
    diplomat: 'Foreign Diplomatic Mission View',
    dfi: 'DFI / Sovereign Fund View',
    county_officer: 'County Executive (CECM) View',
    admin: 'Gateway Secretariat Admin'
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-emerald-500/20 bg-[#03130d]/90 backdrop-blur-md">
      {/* Top Diplomatic Bar */}
      <div className="bg-[#020b08] px-4 py-1.5 text-xs text-emerald-300/80 border-b border-emerald-900/40">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="font-medium text-emerald-100">Republic of Kenya</span>
            <span className="text-emerald-700" aria-hidden="true">/</span>
            <span>Ministry of Agriculture &amp; Livestock Development</span>
            <span className="text-emerald-700 hidden sm:inline" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-emerald-400/90">Official Agricultural Investment &amp; International Partnerships Portal</span>
          </div>

          <div className="flex items-center gap-4 text-xs">
            {/* Currency Selector */}
            <div className="flex items-center gap-1">
              <span className="text-slate-400">Currency:</span>
              <div className="inline-flex rounded border border-emerald-800/60 bg-emerald-950/60 p-0.5">
                {(['USD', 'EUR', 'GBP', 'KES'] as Currency[]).map((c) => (
                  <button
                    key={c}
                    onClick={() => setCurrency(c)}
                    className={`px-1.5 py-0.5 rounded text-[11px] font-medium transition-colors ${
                      currency === c
                        ? 'bg-emerald-600 text-white'
                        : 'text-emerald-300/70 hover:text-white'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            {/* Institutional Role Switcher */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 text-emerald-200 hover:text-emerald-100 bg-emerald-900/50 hover:bg-emerald-800/50 border border-emerald-700/40 px-2 py-0.5 rounded transition-colors"
                title="Switch Institutional Perspective"
              >
                <Shield className="w-3 h-3 text-amber-400" />
                <span className="font-medium">{roleLabels[userRole]}</span>
                <ChevronDown className="w-3 h-3" />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-1 w-64 rounded-md shadow-xl bg-[#061d15] border border-emerald-600/30 py-1 text-xs z-50">
                  <div className="px-3 py-1 font-semibold text-emerald-400 border-b border-emerald-800/50">
                    Institutional Access Mode
                  </div>
                  {Object.entries(roleLabels).map(([roleKey, label]) => (
                    <button
                      key={roleKey}
                      onClick={() => {
                        setUserRole(roleKey as any);
                        setRoleDropdownOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 flex items-center justify-between hover:bg-emerald-800/40 transition-colors ${
                        userRole === roleKey ? 'text-amber-400 font-semibold bg-emerald-900/40' : 'text-slate-200'
                      }`}
                    >
                      <span>{label}</span>
                      {userRole === roleKey && <span className="text-amber-400">✓</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo & Brand Identity */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNavClick('overview')}>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-600 via-emerald-800 to-green-950 border border-amber-400/40 flex items-center justify-center shadow-lg shadow-emerald-900/40">
              <Globe2 className="w-7 h-7 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold tracking-tight text-white font-['Space_Grotesk']">
                  KENYA AGRICULTURE GATEWAY
                </span>
              </div>
              <p className="text-xs text-amber-300/90 font-medium tracking-wide">
                Invest in Kenya Agriculture <span className="text-emerald-500">·</span> Global Partnerships
              </p>
            </div>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-2 text-xs font-medium rounded-md transition-all ${
                  activeSection === item.id
                    ? 'text-white bg-emerald-800/60 border border-emerald-500/40 shadow-sm'
                    : 'text-emerald-200/80 hover:text-white hover:bg-emerald-900/30'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-2.5">
            <button
              onClick={onOpenMatchingModal}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-emerald-200 bg-emerald-900/50 hover:bg-emerald-800/60 border border-emerald-500/30 transition-all hover:border-emerald-400"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Investor Matching</span>
            </button>

            <button
              onClick={() => onOpenProposalModal()}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 shadow-md shadow-emerald-900/50 border border-emerald-400/30 transition-all"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-amber-300" />
              <span>Submit Proposal</span>
            </button>
          </div>

          {/* Mobile menu toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => onOpenProposalModal()}
              className="px-2.5 py-1.5 text-xs rounded bg-emerald-600 text-white font-medium"
            >
              Submit
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-emerald-300 hover:text-white hover:bg-emerald-900/40"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#041a12] border-b border-emerald-700/40 px-4 pt-2 pb-6 space-y-1">
          <div className="grid grid-cols-2 gap-1 py-2 border-b border-emerald-900/60">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`text-left px-3 py-2 text-xs font-medium rounded ${
                  activeSection === item.id
                    ? 'text-amber-300 bg-emerald-800/50'
                    : 'text-emerald-200 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          <div className="pt-3 flex flex-col gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMatchingModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-emerald-100 bg-emerald-900/60 border border-emerald-600/40"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              Investor Matching Engine
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProposalModal();
              }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500"
            >
              <FileCheck2 className="w-4 h-4 text-amber-300" />
              Submit Agricultural Proposal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
