import React, { useState } from 'react';
import {
  Sparkles,
  TrendingUp,
  Building2,
  DollarSign,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Filter,
  Eye,
  FileText,
  UserCheck,
  Sliders,
  ChevronRight
} from 'lucide-react';
import { INVESTMENT_PROJECTS } from '../data/mockData';
import { InvestmentProject } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';

interface InvestorMatchingSectionProps {
  currency: Currency;
  onSelectProject: (p: InvestmentProject) => void;
  onOpenProposalModal: (type?: string) => void;
}

export const InvestorMatchingSection: React.FC<InvestorMatchingSectionProps> = ({
  currency,
  onSelectProject,
  onOpenProposalModal
}) => {
  // Matching Engine State
  const [investorType, setInvestorType] = useState<string>('Development Finance Institution (DFI)');
  const [preferredSector, setPreferredSector] = useState<string>('All');
  const [ticketRangeUSD, setTicketRangeUSD] = useState<number>(20000000);
  const [riskTolerance, setRiskTolerance] = useState<'Low (Brownfield / Operating)' | 'Medium (Permitted / Shovel-Ready)' | 'High (Early Feasibility)'>('Medium (Permitted / Shovel-Ready)');
  const [targetRegion, setTargetRegion] = useState<string>('All');
  const [hasCalculated, setHasCalculated] = useState<boolean>(true);

  const investorCategories = [
    'Development Finance Institution (DFI)',
    'Sovereign Wealth Fund',
    'Private Equity & Infrastructure Fund',
    'Impact Investor / Climate Fund',
    'International Agribusiness Corporation',
    'Commercial Bank & Agricultural Lender',
    'Philanthropic Foundation',
    'Diaspora Investor Syndicate',
    'Agritech Venture Capital'
  ];

  // Scored matching algorithm
  const matchedProjects = INVESTMENT_PROJECTS.map((project) => {
    let score = 50;

    // Sector match
    if (preferredSector === 'All' || project.sector === preferredSector) {
      score += 20;
    }

    // Budget match (within ±40%)
    const diffRatio = Math.abs(project.investmentRequiredUSD - ticketRangeUSD) / ticketRangeUSD;
    if (diffRatio < 0.3) {
      score += 20;
    } else if (diffRatio < 0.7) {
      score += 10;
    }

    // Risk & Maturity
    if (riskTolerance.includes('Low') && (project.projectStage === 'Operational & Scaling' || project.projectStage === 'Under Construction / Brownfield')) {
      score += 10;
    } else if (riskTolerance.includes('Medium') && project.projectStage === 'Shovel-Ready / Permitted') {
      score += 10;
    }

    // Region match
    if (targetRegion === 'All' || project.region === targetRegion) {
      score += 5;
    }

    return {
      project,
      matchScore: Math.min(score, 98)
    };
  }).sort((a, b) => b.matchScore - a.matchScore);

  const topMatches = matchedProjects.slice(0, 3);

  return (
    <section id="investors" className="py-20 bg-[#030816] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <TrendingUp className="w-4 h-4" />
              <span>Section C · International Investors &amp; Development Finance</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Investor Matching Engine &amp; Strategic Capital Desk
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Connecting sovereign wealth funds, institutional impact investors, private equity, and development finance institutions with bankable Kenyan agricultural assets matching their mandate, ticket size, and ESG guidelines.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('International Investor')}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all"
            >
              Register Institutional Investor Profile
            </button>
          </div>
        </div>

        {/* 12 Investor Portals Badges */}
        <div className="mt-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
            Dedicated Investment Windows &amp; Counterparts
          </div>
          <div className="flex flex-wrap gap-2">
            {investorCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setInvestorType(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  investorType === cat
                    ? 'bg-amber-400 text-slate-950 font-semibold shadow-md'
                    : 'bg-[#071833] text-sky-200/80 hover:text-white hover:bg-sky-900/50 border border-sky-800/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Interactive Matching Tool Container */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Form Controls Left */}
          <div className="lg:col-span-5 bg-[#071833] border border-sky-700/40 rounded-2xl p-6 sm:p-7 shadow-xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-sky-800/40">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-amber-400" />
                <h3 className="text-sm font-bold text-white">Investment Mandate Parameters</h3>
              </div>
              <span className="text-[11px] text-sky-300">Live Scored</span>
            </div>

            {/* Target Ticket Slider */}
            <div>
              <div className="flex items-center justify-between text-xs mb-1.5">
                <label className="text-slate-300 font-medium">Target Investment Ticket Size</label>
                <span className="text-amber-300 font-bold font-['Space_Grotesk'] text-sm">
                  {formatCurrency(ticketRangeUSD, currency)}
                </span>
              </div>
              <input
                type="range"
                min={5000000}
                max={60000000}
                step={2500000}
                value={ticketRangeUSD}
                onChange={(e) => setTicketRangeUSD(Number(e.target.value))}
                aria-label="Target Investment Ticket Size"
                className="w-full accent-sky-400 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 mt-1">
                <span>$5M</span>
                <span>$25M</span>
                <span>$60M+</span>
              </div>
            </div>

            {/* Preferred Sector */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Target Agricultural Sector Focus
              </label>
              <select
                value={preferredSector}
                onChange={(e) => setPreferredSector(e.target.value)}
                className="w-full px-3 py-2 bg-[#091f3e]/90 border border-sky-800/60 rounded-lg text-xs text-sky-100 focus:outline-none focus:border-sky-400 cursor-pointer"
              >
                <option value="All">All 14 Sectors (Diversified Portfolio)</option>
                <option value="Coffee Value Addition">Coffee Processing &amp; Roasting</option>
                <option value="Dairy & Milk Processing">Dairy &amp; Aseptic Packaging</option>
                <option value="Floriculture & Horticulture">Geothermal Greenhouses &amp; Floriculture</option>
                <option value="Irrigation & Commercial Farming">Commercial Grain &amp; Irrigation</option>
                <option value="Cold-Chain & Logistics">Cold-Chain &amp; Export Reefer</option>
                <option value="Fertilizer & Animal Feeds">Bio-Fertilizer &amp; Animal Feeds</option>
                <option value="Aquaculture & Livestock">Lake Victoria Aquaculture</option>
              </select>
            </div>

            {/* Risk & Maturity */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Project Maturity &amp; Risk Tolerance
              </label>
              <select
                value={riskTolerance}
                onChange={(e) => setRiskTolerance(e.target.value as any)}
                className="w-full px-3 py-2 bg-[#091f3e]/90 border border-sky-800/60 rounded-lg text-xs text-sky-100 focus:outline-none focus:border-sky-400 cursor-pointer"
              >
                <option value="Low (Brownfield / Operating)">Brownfield Expansion / Operational Cash-Flow</option>
                <option value="Medium (Permitted / Shovel-Ready)">Shovel-Ready / Permitted &amp; Land Secured</option>
                <option value="High (Early Feasibility)">Greenfield / Feasibility Stage</option>
              </select>
            </div>

            {/* Target Region */}
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                Geographic Preference in Kenya
              </label>
              <select
                value={targetRegion}
                onChange={(e) => setTargetRegion(e.target.value)}
                className="w-full px-3 py-2 bg-[#091f3e]/90 border border-sky-800/60 rounded-lg text-xs text-sky-100 focus:outline-none focus:border-sky-400 cursor-pointer"
              >
                <option value="All">Nationwide / Multi-County Strategy</option>
                <option value="Central">Central Kenya (Coffee, Dairy, Potatoes)</option>
                <option value="Rift Valley">Rift Valley (Tea, Floriculture, Grain, Seeds)</option>
                <option value="Eastern">Eastern Kenya (Dairy, Bananas, Macadamia)</option>
                <option value="Coast">Coast (Galana-Kulalu, Cashews, Livestock Export)</option>
                <option value="Nyanza">Nyanza &amp; Lake Victoria (Aquaculture, Rice)</option>
              </select>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setHasCalculated(true)}
                className="w-full py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-md flex items-center justify-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Re-score Opportunities Pipeline</span>
              </button>
            </div>
          </div>

          {/* Scored Matches Output Right */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Top Tailored Matches for {investorType}
              </h3>
              <span className="text-xs text-slate-400">Ranked by mandate compatibility</span>
            </div>

            <div className="space-y-3.5">
              {topMatches.map(({ project, matchScore }) => (
                <div
                  key={project.id}
                  className="p-5 rounded-2xl bg-[#0a1e3f] border border-sky-700/50 hover:border-amber-400/50 transition-all shadow-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2 text-[11px]">
                      <span className="font-bold text-sky-400">{project.sector}</span>
                      <span>·</span>
                      <span className="text-slate-400">{project.county} County</span>
                      <span>·</span>
                      <span className="text-amber-300 font-semibold">{project.projectStage}</span>
                    </div>

                    <h4 className="text-base font-bold text-white font-['Space_Grotesk']">
                      {project.title}
                    </h4>

                    <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300">
                      <span>Ticket: <strong className="text-amber-300">{formatCurrency(project.investmentRequiredUSD, currency)}</strong></span>
                      <span>·</span>
                      <span>Indicative IRR: <strong className="text-sky-300">{project.financialProjections.indicativeIRR}</strong></span>
                      <span>·</span>
                      <span>Payback: <strong className="text-slate-200">{project.financialProjections.paybackYears}</strong></span>
                    </div>

                    <p className="text-xs text-slate-400 line-clamp-1 mt-1">
                      {project.summary}
                    </p>
                  </div>

                  {/* Match Score Badge & CTA */}
                  <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-center w-full sm:w-auto shrink-0 gap-2 border-t sm:border-t-0 pt-2 sm:pt-0 border-sky-900/60">
                    <div className="text-center sm:text-right">
                      <div className="text-xs text-slate-400">Mandate Match</div>
                      <div className="text-xl font-extrabold text-amber-300 font-['Space_Grotesk']">
                        {matchScore}%
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectProject(project)}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-500/40 flex items-center gap-1.5 shadow-sm"
                    >
                      <Eye className="w-3.5 h-3.5 text-amber-300" />
                      <span>Inspect Teaser</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Pipeline Stage Clarification Box */}
            <div className="p-4 rounded-xl bg-[#030914] border border-sky-900/60 text-xs text-slate-400 space-y-1">
              <div className="font-semibold text-sky-200 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-sky-400" />
                Capital Commitments Integrity Rule
              </div>
              <p className="text-[11px] leading-relaxed">
                In strict adherence to international securities disclosures and Kenya financial regulations, expressions of interest (EOIs) and indicative teasers are never represented as committed capital or signed investment contracts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
