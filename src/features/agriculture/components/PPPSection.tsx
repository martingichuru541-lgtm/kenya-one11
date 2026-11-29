import React, { useState } from 'react';
import {
  Building2,
  FileCheck2,
  ExternalLink,
  ShieldCheck,
  Calendar,
  DollarSign,
  Briefcase,
  AlertCircle,
  HelpCircle,
  ArrowUpRight
} from 'lucide-react';
import { PPP_PROJECTS } from '../data/mockData';
import { PPPProject } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';

interface PPPSectionProps {
  currency: Currency;
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
}

export const PPPSection: React.FC<PPPSectionProps> = ({
  currency,
  onOpenProposalModal
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'Pipeline' | 'Framework'>('Pipeline');

  const categories = [
    'All',
    'County Aggregation & Industrial Park (CAIP)',
    'Irrigation Concession',
    'Cold-Chain Network',
    'Grain Silo Terminal'
  ];

  const filteredProjects = PPP_PROJECTS.filter((p) => {
    return selectedCategory === 'All' || p.category === selectedCategory;
  });

  return (
    <section id="ppp" className="py-20 bg-[#040c1e] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Building2 className="w-4 h-4" />
              <span>Section D · Agricultural Public-Private Partnerships</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              PPP &amp; Strategic Agricultural Infrastructure Centre
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Published pipeline of high-impact strategic concessions structured under the Kenya Public Private Partnerships Act, 2021—accelerating national food security and value-addition infrastructure through private capital and technical expertise.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="https://ppp.treasury.go.ke"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-sky-200 bg-[#071833] hover:bg-[#0a2042] border border-sky-600/40 flex items-center gap-1.5 transition-colors"
            >
              <span>National Treasury PPP Portal</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Procurement Framework Safeguard Banner */}
        <div className="mt-6 p-4 rounded-xl bg-amber-950/20 border border-amber-500/30 text-xs text-amber-200/90 flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <div className="leading-relaxed">
            <strong className="text-amber-100 font-semibold">Statutory Procurement Compliance:</strong> All public-private partnership concessions listed here are governed strictly by the Kenya Public Private Partnerships Act, 2021. This portal does not bypass public procurement regulations. Expressions of interest, RFP bid submissions, and evaluation follow the statutory timelines managed by the Kenya PPP Directorate and respective contracting authorities.
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap gap-2 items-center justify-between">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-sky-600 text-white font-semibold shadow-md'
                    : 'bg-[#071833] text-sky-200/80 hover:text-white hover:bg-sky-900/40 border border-sky-800/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="text-xs text-slate-400">
            {filteredProjects.length} Strategic Infrastructure Concessions
          </div>
        </div>

        {/* PPP Projects List */}
        <div className="mt-6 space-y-4">
          {filteredProjects.map((ppp) => {
            const statusColor =
              ppp.procurementStatus === 'Request for Proposal (RFP)'
                ? 'text-amber-400 bg-amber-950/60 border-amber-600/40'
                : ppp.procurementStatus === 'Preferred Bidder Negotiations'
                ? 'text-sky-300 bg-sky-950/60 border-sky-500/40'
                : 'text-blue-300 bg-blue-950/60 border-blue-600/40';

            return (
              <div
                key={ppp.id}
                className="p-6 rounded-2xl bg-[#071833] border border-sky-700/40 hover:border-sky-500/60 transition-all shadow-xl"
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-sky-900/60">
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-semibold text-sky-400">{ppp.category}</span>
                      <span>·</span>
                      <span className="text-slate-300">{ppp.county}</span>
                      <span>·</span>
                      <span className="text-slate-400">Tenor: {ppp.concessionTenorYears} Years</span>
                    </div>

                    <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                      {ppp.projectName}
                    </h3>

                    <div className="text-xs text-sky-300/80">
                      Sponsoring Authority: <strong className="text-white">{ppp.sponsoringAuthority}</strong>
                    </div>
                  </div>

                  <div className="flex flex-col lg:items-end gap-1.5 shrink-0">
                    <div className="text-xs text-slate-400">Estimated Project CAPEX</div>
                    <div className="text-2xl font-bold text-amber-300 font-['Space_Grotesk']">
                      {formatCurrency(ppp.capitalExpenditureUSD, currency)}
                    </div>
                    <div className={`px-2.5 py-1 rounded text-[11px] font-semibold border ${statusColor}`}>
                      Procurement Status: {ppp.procurementStatus}
                    </div>
                  </div>
                </div>

                {/* Summary & Legal Framework */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-slate-300">
                  <div className="md:col-span-2 space-y-2">
                    <p className="leading-relaxed text-slate-300">
                      {ppp.summary}
                    </p>
                    <div className="text-[11px] text-sky-400">
                      <strong>Applicable Legal Framework:</strong> {ppp.legalFramework}
                    </div>
                  </div>

                  <div className="space-y-2 p-3.5 rounded-xl bg-[#091f3e]/60 border border-sky-900/60">
                    <div className="text-[11px] text-slate-400">Bidding Milestones</div>
                    <div className="text-xs text-sky-200">
                      Target Tender Closing: <strong className="text-amber-300">{ppp.targetClosingDate}</strong>
                    </div>
                    <div className="text-[11px] text-slate-400 pt-1">
                      Official Contact: <span className="text-sky-300">{ppp.verifiedOfficialContact}</span>
                    </div>
                  </div>
                </div>

                {/* Action CTAs */}
                <div className="mt-5 pt-4 border-t border-sky-900/40 flex flex-wrap items-center justify-between gap-3 text-xs">
                  <div className="text-[11px] text-slate-400">
                    Concession Reference: <span className="text-slate-200 font-mono">{ppp.id.toUpperCase()}</span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      onClick={() => onOpenProposalModal('PPP Concession Consortium', { projectName: ppp.projectName, capex: ppp.capitalExpenditureUSD })}
                      className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-500/40 transition-colors shadow-sm"
                    >
                      Express Interest as Concessionaire
                    </button>
                    <a
                      href={ppp.procurementPortalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3.5 py-1.5 rounded-lg text-xs font-medium text-sky-300 hover:text-white bg-[#06142a] hover:bg-[#091f3e] border border-sky-700/40 flex items-center gap-1 transition-colors"
                    >
                      <span>View Tender Notice</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
