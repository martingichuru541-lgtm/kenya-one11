import React, { useState } from 'react';
import {
  FileCheck2,
  Search,
  CheckCircle2,
  Clock,
  AlertCircle,
  FileText,
  User,
  Shield,
  Send,
  Building,
  ChevronRight,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { PartnershipProposal, ProposalStatus } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';

interface ProposalTrackerSectionProps {
  proposals: PartnershipProposal[];
  onOpenProposalModal: (type?: string) => void;
  currency: Currency;
  isAdmin: boolean;
  onUpdateProposalStatus?: (ref: string, newStatus: ProposalStatus, remarks: string) => void;
}

export const ProposalTrackerSection: React.FC<ProposalTrackerSectionProps> = ({
  proposals,
  onOpenProposalModal,
  currency,
  isAdmin,
  onUpdateProposalStatus
}) => {
  const [searchRef, setSearchRef] = useState<string>('');
  const [selectedProposal, setSelectedProposal] = useState<PartnershipProposal>(proposals[0]);

  const allStatuses: ProposalStatus[] = [
    'SUBMITTED',
    'UNDER REVIEW',
    'ADDITIONAL INFORMATION REQUIRED',
    'QUALIFIED',
    'INTRODUCTION REQUESTED',
    'DUE DILIGENCE',
    'NEGOTIATION',
    'AGREEMENT SIGNED',
    'ACTIVE PROJECT'
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchRef.trim()) return;
    const found = proposals.find((p) =>
      p.referenceNumber.toLowerCase() === searchRef.trim().toLowerCase()
    );
    if (found) {
      setSelectedProposal(found);
    } else {
      alert(`No proposal found matching reference "${searchRef}". Try searching "KAG-2026-G2G-8910" or "KAG-2026-DFI-4421".`);
    }
  };

  const getStatusIndex = (st: ProposalStatus) => allStatuses.indexOf(st);
  const currentStep = getStatusIndex(selectedProposal.status);

  return (
    <section id="tracker" className="py-20 bg-[#040c1e] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <FileCheck2 className="w-4 h-4" />
              <span>Section I · Partnership Proposal Portal &amp; 9-Stage Tracker</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Partnership Proposal Status &amp; Diligence Tracker
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Track submitted bilateral initiatives, investment teasers, and agricultural infrastructure proposals through Kenya Agriculture Gateway’s statutory 9-stage evaluation and clearance lifecycle.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal()}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5 text-amber-300" />
              <span>Submit New Agricultural Proposal</span>
            </button>
          </div>
        </div>

        {/* Reference Number Search Bar */}
        <div className="mt-8 max-w-2xl">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-sky-400 absolute left-3.5 top-3" />
              <input
                type="text"
                placeholder="Enter Reference Number (e.g. KAG-2026-G2G-8910 or KAG-2026-DFI-4421)..."
                value={searchRef}
                onChange={(e) => setSearchRef(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#071833] border border-sky-800/80 rounded-xl text-xs text-sky-100 placeholder-sky-600 focus:outline-none focus:border-amber-400"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-amber-400 hover:bg-amber-300 transition-colors shrink-0 shadow-md"
            >
              Track Application
            </button>
          </form>

          {/* Quick Select Buttons */}
          <div className="flex items-center gap-2 mt-2.5 text-xs text-slate-400">
            <span>Sample Proposals:</span>
            {proposals.slice(0, 3).map((p) => (
              <button
                key={p.referenceNumber}
                onClick={() => setSelectedProposal(p)}
                className={`text-[11px] font-mono px-2 py-0.5 rounded border transition-colors ${
                  selectedProposal.referenceNumber === p.referenceNumber
                    ? 'bg-amber-400/20 text-amber-300 border-amber-400/50'
                    : 'bg-[#071833] text-sky-300 hover:text-white border-sky-900'
                }`}
              >
                {p.referenceNumber}
              </button>
            ))}
          </div>
        </div>

        {/* Active Proposal Showcase Card */}
        <div className="mt-8 bg-[#0a1e3f] border border-sky-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl">
          {/* Top Info */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-6 border-b border-sky-800/50">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono text-amber-400 font-bold">{selectedProposal.referenceNumber}</span>
                <span>·</span>
                <span className="text-sky-300">{selectedProposal.entityType}</span>
                <span>·</span>
                <span className="text-slate-300">{selectedProposal.country}</span>
              </div>

              <h3 className="text-2xl font-bold text-white mt-1 font-['Space_Grotesk']">
                {selectedProposal.partnershipType}
              </h3>
              <p className="text-xs text-slate-300 mt-0.5">
                Proponent Organization: <strong className="text-white">{selectedProposal.organizationName}</strong> · Lead: {selectedProposal.contactPerson} ({selectedProposal.email})
              </p>
            </div>

            <div className="flex flex-col lg:items-end gap-1.5 shrink-0">
              <div className="text-xs text-slate-400">Proposed Funding / Ticket</div>
              <div className="text-2xl font-extrabold text-amber-300 font-['Space_Grotesk']">
                {formatCurrency(selectedProposal.estimatedFundingUSD, currency)}
              </div>
              <span className="px-3 py-1 rounded-full text-xs font-bold text-white bg-blue-700 border border-sky-400/40">
                Current Status: {selectedProposal.status}
              </span>
            </div>
          </div>

          {/* 9-Stage Statutory Workflow Visualization */}
          <div className="mt-8">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-4">
              9-Stage Statutory Evaluation Pipeline Progress
            </h4>

            {/* Stepper Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2">
              {allStatuses.map((st, idx) => {
                const isPassed = idx < currentStep;
                const isCurrent = idx === currentStep;
                const isPending = idx > currentStep;

                let borderStyle = 'border-sky-950 bg-sky-950/20 text-slate-500';
                if (isPassed) {
                  borderStyle = 'border-sky-600 bg-blue-900/40 text-sky-300';
                } else if (isCurrent) {
                  borderStyle = 'border-amber-400 bg-amber-400/20 text-amber-300 font-bold shadow-lg shadow-amber-950/50';
                }

                return (
                  <div
                    key={st}
                    className={`p-2.5 rounded-xl border text-[10px] flex flex-col justify-between h-20 transition-all ${borderStyle}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[9px] opacity-75">0{idx + 1}</span>
                      {isPassed && <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />}
                      {isCurrent && <Clock className="w-3.5 h-3.5 text-amber-400 animate-spin" />}
                    </div>
                    <div className="leading-tight capitalize">{st.toLowerCase()}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Proposal Description & Expected Outcomes */}
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6 text-xs text-slate-300">
            <div className="lg:col-span-2 space-y-3">
              <div>
                <h5 className="font-semibold text-sky-400 uppercase tracking-wider text-[11px] mb-1">
                  Project Description
                </h5>
                <p className="leading-relaxed bg-[#071833] p-3.5 rounded-xl border border-sky-900/60">
                  {selectedProposal.projectDescription}
                </p>
              </div>

              <div>
                <h5 className="font-semibold text-sky-400 uppercase tracking-wider text-[11px] mb-1">
                  Expected Economic &amp; Smallholder Outcomes
                </h5>
                <p className="leading-relaxed bg-[#071833] p-3.5 rounded-xl border border-sky-900/60">
                  {selectedProposal.expectedOutcomes}
                </p>
              </div>
            </div>

            {/* Institutional Case Officers */}
            <div className="p-4 rounded-xl bg-[#040d1f] border border-sky-800/40 space-y-3">
              <h5 className="font-semibold text-amber-300 uppercase tracking-wider text-[11px]">
                Coordination Desk Assignment
              </h5>

              <div className="space-y-1">
                <div className="text-[10px] text-slate-400">Assigned Gateway Specialist:</div>
                <div className="text-white font-semibold">{selectedProposal.assignedSpecialist || 'Secretariat Evaluation Pool'}</div>
              </div>

              <div className="space-y-1">
                <div className="text-[10px] text-slate-400">Next Scheduled Milestone:</div>
                <div className="text-sky-300 font-medium">{selectedProposal.nextMilestone || 'Under Committee Review'}</div>
              </div>

              <div className="space-y-1 pt-2 border-t border-sky-900">
                <div className="text-[10px] text-slate-400">Submission Timestamp:</div>
                <div className="text-slate-300 font-mono text-[11px]">{selectedProposal.submissionDate}</div>
              </div>
            </div>
          </div>

          {/* Audit Trail Timeline */}
          <div className="mt-8 pt-6 border-t border-sky-800/40">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-3">
              Verified Proposal Audit Trail &amp; Secretariat Case Notes
            </h4>

            <div className="space-y-2.5">
              {selectedProposal.statusHistory.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 text-xs p-3 rounded-lg bg-[#071833] border border-sky-900/50"
                >
                  <span className="font-mono text-amber-300 shrink-0 text-[11px] mt-0.5">{item.date}</span>
                  <span className="text-slate-500">·</span>
                  <span className="font-semibold text-white shrink-0 text-[11px]">{item.status}</span>
                  <span className="text-slate-500">·</span>
                  <span className="text-slate-300 leading-normal">{item.remarks}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
