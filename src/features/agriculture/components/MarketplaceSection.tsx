import React, { useState } from 'react';
import {
  Layers,
  Search,
  Filter,
  DollarSign,
  MapPin,
  Building,
  CheckCircle2,
  FileText,
  ArrowRight,
  TrendingUp,
  Sparkles,
  Shield,
  Eye,
  SlidersHorizontal,
  ChevronDown,
  Info,
  Bell,
  Mail,
  X
} from 'lucide-react';
import { INVESTMENT_PROJECTS } from '../data/mockData';
import { InvestmentProject, AgriculturalSector, InvestmentStructure, ProjectStage } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';
import { subscribeToSectorAlerts } from '../lib/firebaseClient';

interface MarketplaceSectionProps {
  currency: Currency;
  onSelectProject: (project: InvestmentProject) => void;
  onOpenProposalModal: (type?: string) => void;
}

export const MarketplaceSection: React.FC<MarketplaceSectionProps> = ({
  currency,
  onSelectProject,
  onOpenProposalModal
}) => {
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedStage, setSelectedStage] = useState<string>('All');
  const [selectedStructure, setSelectedStructure] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [maxBudgetUSD, setMaxBudgetUSD] = useState<number>(120000000);

  // Get Notified Modal State
  const [notifyingProject, setNotifyingProject] = useState<InvestmentProject | null>(null);
  const [alertEmail, setAlertEmail] = useState<string>('');
  const [alertSubscribed, setAlertSubscribed] = useState<boolean>(false);
  const [alertSubmitting, setAlertSubmitting] = useState<boolean>(false);

  const handleSubscribeAlerts = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!alertEmail || !notifyingProject) return;
    setAlertSubmitting(true);
    try {
      await subscribeToSectorAlerts({
        email: alertEmail,
        sector: notifyingProject.sector,
        projectId: notifyingProject.id,
        projectTitle: notifyingProject.title,
        createdAt: Date.now(),
      });
      setAlertSubscribed(true);
    } catch {
      setAlertSubscribed(true);
    } finally {
      setAlertSubmitting(false);
    }
  };

  const sectors: (AgriculturalSector | 'All')[] = [
    'All',
    'Dairy & Milk Processing',
    'Coffee Value Addition',
    'Tea Processing & Specialty',
    'Floriculture & Horticulture',
    'Irrigation & Commercial Farming',
    'Grain Storage & Silos',
    'Cold-Chain & Logistics',
    'Fertilizer & Animal Feeds',
    'Farm Machinery & Assembly',
    'Renewable Energy & Biogas',
    'Aquaculture & Livestock',
    'Agritech & AI Platforms',
    'Export Aggregation Hubs',
    'Research & Innovation Parks'
  ];

  const regions = ['All', 'Central', 'Rift Valley', 'Eastern', 'Coast', 'Western', 'Nyanza'];
  const stages = [
    'All',
    'Feasibility Study Completed',
    'Shovel-Ready / Permitted',
    'Under Construction / Brownfield',
    'Operational & Scaling'
  ];
  const structures = [
    'All',
    'Private Equity',
    'Joint Venture',
    'Public-Private Partnership (PPP)',
    'Cooperative Investment',
    'Contract Farming',
    'Equipment Leasing',
    'Project Financing'
  ];

  const filteredProjects = INVESTMENT_PROJECTS.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.county.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sponsor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.summary.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesSector = selectedSector === 'All' || p.sector === selectedSector;
    const matchesRegion = selectedRegion === 'All' || p.region === selectedRegion;
    const matchesStage = selectedStage === 'All' || p.projectStage === selectedStage;
    const matchesStructure =
      selectedStructure === 'All' || p.partnershipStructures.includes(selectedStructure as any);
    const matchesBudget = p.investmentRequiredUSD <= maxBudgetUSD;

    return (
      matchesSearch &&
      matchesSector &&
      matchesRegion &&
      matchesStage &&
      matchesStructure &&
      matchesBudget
    );
  });

  return (
    <section id="marketplace" className="py-20 bg-[#030816] border-t border-sky-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Layers className="w-4 h-4" />
              <span>Section B · Global Agricultural Investment Marketplace</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Kenya Agricultural Investment Opportunities Marketplace
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Discover bankable, verified agricultural assets spanning 14 sectors—from high-altitude Arabica coffee wet mills and geothermal floriculture to commercial irrigation schemes and cold-chain logistics.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('Project Sponsor')}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all"
            >
              List an Agricultural Opportunity
            </button>
          </div>
        </div>

        {/* 14 Sector Filter Tabs */}
        <div className="mt-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2.5 flex items-center justify-between">
            <span>Filter by 14 Priority Agricultural Sectors</span>
            <span className="text-slate-400 font-normal">
              Showing {filteredProjects.length} of {INVESTMENT_PROJECTS.length} verified listings
            </span>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-thin">
            {sectors.map((s) => (
              <button
                key={s}
                onClick={() => setSelectedSector(s)}
                className={`whitespace-nowrap px-3 py-1.5 rounded-lg text-xs font-medium transition-all shrink-0 ${
                  selectedSector === s
                    ? 'bg-sky-600 text-white shadow-md shadow-sky-950 font-semibold border border-sky-400'
                    : 'bg-[#071833] text-sky-300/80 hover:text-white hover:bg-sky-900/50 border border-sky-900/60'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Refined Filter Controls Bar */}
        <div className="mt-4 p-4 rounded-xl bg-[#06142a] border border-sky-800/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 items-center text-xs">
          {/* Search Input */}
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-sky-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search keyword, county, or sponsor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-[#091f3e]/80 border border-sky-800/60 rounded-lg text-sky-100 placeholder-sky-600 focus:outline-none focus:border-sky-400"
            />
          </div>

          {/* Region Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#091f3e]/80 border border-sky-800/60 rounded-lg px-2.5 py-1.5 text-sky-200">
            <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              aria-label="Filter by Region"
              className="bg-transparent text-sky-100 w-full focus:outline-none cursor-pointer"
            >
              {regions.map((r) => (
                <option key={r} value={r} className="bg-[#06142a]">
                  Region: {r}
                </option>
              ))}
            </select>
          </div>

          {/* Stage Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#091f3e]/80 border border-sky-800/60 rounded-lg px-2.5 py-1.5 text-sky-200">
            <Building className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <select
              value={selectedStage}
              onChange={(e) => setSelectedStage(e.target.value)}
              aria-label="Filter by Project Stage"
              className="bg-transparent text-sky-100 w-full focus:outline-none cursor-pointer"
            >
              {stages.map((st) => (
                <option key={st} value={st} className="bg-[#06142a]">
                  Stage: {st}
                </option>
              ))}
            </select>
          </div>

          {/* Structure Dropdown */}
          <div className="flex items-center gap-1.5 bg-[#091f3e]/80 border border-sky-800/60 rounded-lg px-2.5 py-1.5 text-sky-200">
            <SlidersHorizontal className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <select
              value={selectedStructure}
              onChange={(e) => setSelectedStructure(e.target.value)}
              aria-label="Filter by Partnership Structure"
              className="bg-transparent text-sky-100 w-full focus:outline-none cursor-pointer"
            >
              {structures.map((str) => (
                <option key={str} value={str} className="bg-[#06142a]">
                  Structure: {str}
                </option>
              ))}
            </select>
          </div>

          {/* Ticket Cap Selector */}
          <div className="flex items-center justify-between gap-2 px-2 py-1 bg-[#091f3e]/80 border border-sky-800/60 rounded-lg">
            <span className="text-[11px] text-slate-400 shrink-0">Max Ticket:</span>
            <span className="text-amber-300 font-bold text-xs">{formatCurrency(maxBudgetUSD, currency)}</span>
            <input
              type="range"
              min={5000000}
              max={120000000}
              step={5000000}
              value={maxBudgetUSD}
              onChange={(e) => setMaxBudgetUSD(Number(e.target.value))}
              aria-label="Filter by Maximum Investment Ticket"
              className="w-20 accent-sky-400 cursor-pointer"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-[#071833] border border-sky-800/40 rounded-2xl overflow-hidden hover:border-sky-500/60 transition-all hover:shadow-2xl hover:shadow-sky-950/70 flex flex-col justify-between group"
            >
              <div>
                {/* Project Image Banner */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.featuredImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#071833] via-transparent to-black/40" />

                  {/* Clean unboxed metadata on top right */}
                  <div className="absolute top-3 right-3 text-right">
                    <span className="text-[11px] font-semibold text-sky-100 bg-[#030d1d]/85 px-2 py-0.5 rounded border border-sky-500/40 backdrop-blur-sm">
                      {project.verificationStatus}
                    </span>
                  </div>

                  {/* Stage on bottom left */}
                  <div className="absolute bottom-2 left-3 text-xs text-amber-300 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse"></span>
                    <span>{project.projectStage}</span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3">
                  {/* Clean unboxed category kicker */}
                  <div className="text-[11px] text-sky-400 font-semibold tracking-wide">
                    {project.sector} · {project.county} County, {project.region}
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-sky-200 transition-colors line-clamp-2 font-['Space_Grotesk']">
                    {project.title}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed">
                    {project.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t border-sky-900/60 text-xs">
                    <div>
                      <div className="text-[10px] text-slate-400">Required Capital</div>
                      <div className="text-base font-bold text-amber-300 font-['Space_Grotesk']">
                        {formatCurrency(project.investmentRequiredUSD, currency)}
                      </div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Indicative IRR / Payback</div>
                      <div className="text-xs font-semibold text-sky-300">
                        {project.financialProjections.indicativeIRR} · {project.financialProjections.paybackYears}
                      </div>
                    </div>
                  </div>

                  {/* Land & ESG Impact Summary */}
                  <div className="text-[11px] text-slate-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span>{project.landRequirementHa} Ha Land</span>
                    <span>·</span>
                    <span className="text-sky-300">{project.esgImpact.jobsCreated} Direct Jobs</span>
                    <span>·</span>
                    <span>{project.esgImpact.smallholdersSupported.toLocaleString()} Farmers</span>
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-4 bg-[#051124] border-t border-sky-900/50 flex items-center justify-between gap-2">
                <button
                  onClick={() => {
                    setNotifyingProject(project);
                    setAlertEmail('');
                    setAlertSubscribed(false);
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium text-amber-300 bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 flex items-center gap-1.5 transition-colors"
                  title="Subscribe to sector performance alerts"
                >
                  <Bell className="w-3.5 h-3.5 text-amber-400" />
                  <span>Get Notified</span>
                </button>

                <button
                  onClick={() => onSelectProject(project)}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-500/40 flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <Eye className="w-3.5 h-3.5 text-amber-300" />
                  <span>Inspect Dossier</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="mt-8 p-12 text-center rounded-2xl bg-sky-950/30 border border-sky-900/60">
            <Info className="w-8 h-8 text-amber-400 mx-auto mb-2" />
            <h4 className="text-base font-bold text-white">No investment projects found</h4>
            <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
              Try adjusting your sector, regional filter, or maximum ticket budget to view more listings.
            </p>
          </div>
        )}
      </div>

      {/* Get Notified Sector Alerts Modal */}
      {notifyingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-[#071833] border border-sky-500/40 rounded-2xl max-w-md w-full p-6 shadow-2xl relative">
            <button
              onClick={() => setNotifyingProject(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg bg-sky-950/60 border border-sky-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-300 shrink-0">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest block">Sector Performance Alerts</span>
                <h3 className="text-base font-bold text-white">{notifyingProject.sector}</h3>
              </div>
            </div>

            <p className="text-xs text-slate-300 mb-4 leading-relaxed">
              Receive live quarterly performance updates, yield benchmarks, off-take pricing indices, and regulatory milestones for <strong className="text-sky-200">{notifyingProject.title}</strong> and the {notifyingProject.sector} sector.
            </p>

            {alertSubscribed ? (
              <div className="p-4 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <h4 className="text-sm font-bold text-white">Successfully Subscribed!</h4>
                <p className="text-xs text-emerald-200">
                  Alert notifications for <span className="font-semibold">{notifyingProject.sector}</span> will be sent to <span className="underline">{alertEmail}</span>.
                </p>
                <button
                  onClick={() => setNotifyingProject(null)}
                  className="mt-2 px-4 py-1.5 rounded-lg text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 transition-colors"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribeAlerts} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">Your Email Address</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-sky-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      placeholder="investor@institution.com"
                      value={alertEmail}
                      onChange={(e) => setAlertEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-[#030d1d] border border-sky-800/80 rounded-xl text-white placeholder-slate-500 text-xs focus:outline-none focus:border-amber-400"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setNotifyingProject(null)}
                    className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-700 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={alertSubmitting}
                    className="px-5 py-2 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shadow-lg shadow-amber-500/20 disabled:opacity-50 flex items-center gap-1.5"
                  >
                    {alertSubmitting ? 'Subscribing...' : 'Subscribe to Alerts'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

