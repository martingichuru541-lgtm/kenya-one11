import React, { useState } from 'react';
import {
  X,
  MapPin,
  Building,
  CheckCircle2,
  FileText,
  DollarSign,
  TrendingUp,
  Download,
  ShieldCheck,
  Send,
  Calendar,
  Lock,
  Layers
} from 'lucide-react';
import { InvestmentProject } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';

interface ProjectDetailModalProps {
  project: InvestmentProject | null;
  onClose: () => void;
  currency: Currency;
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  currency,
  onOpenProposalModal
}) => {
  if (!project) return null;

  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [investorName, setInvestorName] = useState('');
  const [investorEmail, setInvestorEmail] = useState('');
  const [investorOrg, setInvestorOrg] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-4xl bg-[#06142a] border border-sky-500/40 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header Banner */}
        <div className="relative h-44 sm:h-56 shrink-0 overflow-hidden">
          <img
            src={project.featuredImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#06142a] via-[#06142a]/60 to-black/50" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white border border-white/20 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Top Tags */}
          <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 mb-1">
                <span>{project.sector}</span>
                <span>·</span>
                <span>{project.county} County ({project.region})</span>
                <span>·</span>
                <span className="text-sky-300">{project.projectStage}</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-white font-['Space_Grotesk'] leading-tight">
                {project.title}
              </h2>
            </div>

            <div className="text-right shrink-0">
              <div className="text-[10px] text-slate-300">Required Investment</div>
              <div className="text-2xl font-bold text-amber-300 font-['Space_Grotesk']">
                {formatCurrency(project.investmentRequiredUSD, currency)}
              </div>
            </div>
          </div>
        </div>

        {/* Scrollable Body Content */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-300">
          {/* Executive Summary */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1.5">
              Executive Project Overview
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed bg-[#091f3e]/60 p-4 rounded-xl border border-sky-900/60">
              {project.summary}
            </p>
          </div>

          {/* Financial Metrics Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[#071833] border border-sky-800/60">
              <div className="text-slate-400 text-[10px]">Target Indicative IRR</div>
              <div className="text-xl font-bold text-sky-300 font-['Space_Grotesk'] mt-0.5">
                {project.financialProjections.indicativeIRR}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">Based on certified feasibility</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#071833] border border-sky-800/60">
              <div className="text-slate-400 text-[10px]">Estimated Payback Period</div>
              <div className="text-xl font-bold text-amber-300 font-['Space_Grotesk'] mt-0.5">
                {project.financialProjections.paybackYears}
              </div>
              <div className="text-[10px] text-slate-400 mt-1">Unlevered baseline</div>
            </div>

            <div className="p-3.5 rounded-xl bg-[#071833] border border-sky-800/60">
              <div className="text-slate-400 text-[10px]">EBITDA Margin (Yr 3)</div>
              <div className="text-xl font-bold text-white font-['Space_Grotesk'] mt-0.5">
                {project.financialProjections.ebitdaMarginYear3}
              </div>
              <div className="text-[10px] text-sky-400 mt-1">Operational ramp-up</div>
            </div>
          </div>

          <div className="text-[11px] text-slate-400 italic">
            * {project.financialProjections.note}
          </div>

          {/* Specifications & Capacity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Land, Sponsoring Entity &amp; Capacity
              </h4>
              <div className="space-y-2 bg-[#040d1f] p-4 rounded-xl border border-sky-900/60">
                <div>
                  <span className="text-slate-400">Project Sponsor:</span>{' '}
                  <strong className="text-white">{project.sponsor}</strong> ({project.sponsorType})
                </div>
                <div>
                  <span className="text-slate-400">Land Requirement:</span>{' '}
                  <strong className="text-sky-300">{project.landRequirementHa} Hectares</strong>
                </div>
                <div>
                  <span className="text-slate-400">Land Title Status:</span>{' '}
                  <span className="text-slate-200">{project.landOwnershipStatus}</span>
                </div>
                <div>
                  <span className="text-slate-400">Processing / Yield Capacity:</span>{' '}
                  <span className="text-slate-200">{project.productionCapacity}</span>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                Commercial Model &amp; Off-Take
              </h4>
              <div className="space-y-2 bg-[#040d1f] p-4 rounded-xl border border-sky-900/60">
                <div>
                  <span className="text-slate-400">Commercial Architecture:</span>{' '}
                  <span className="text-slate-200">{project.commercialModel}</span>
                </div>
                <div>
                  <span className="text-slate-400">Export &amp; Local Access:</span>{' '}
                  <span className="text-sky-300">{project.marketAccess}</span>
                </div>
                <div className="pt-1">
                  <span className="text-slate-400">Eligible Structures:</span>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {project.partnershipStructures.map((s, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-[#071833] text-sky-200 border border-sky-800 text-[10px]">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* ESG Impact Scorecard */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-300 mb-2">
              Environmental, Social &amp; Governance (ESG) Impact Scorecard
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#071833]/80 p-4 rounded-xl border border-sky-800/40">
              <div>
                <div className="text-[10px] text-slate-400">Total Direct Jobs</div>
                <div className="text-lg font-bold text-white font-['Space_Grotesk']">{project.esgImpact.jobsCreated}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Youth Employment %</div>
                <div className="text-lg font-bold text-sky-300 font-['Space_Grotesk']">{project.esgImpact.youthPercentage}%</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Smallholders Linked</div>
                <div className="text-lg font-bold text-amber-300 font-['Space_Grotesk']">{project.esgImpact.smallholdersSupported.toLocaleString()}</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400">Annual CO2 Offset</div>
                <div className="text-lg font-bold text-white font-['Space_Grotesk']">{project.esgImpact.carbonOffsetTonsPerYear} Tons</div>
              </div>
            </div>
          </div>

          {/* Due Diligence Documents */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
              Due Diligence Data Room &amp; Verified Documents
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-lg bg-[#040d1f] border border-sky-900/60 flex items-center justify-between text-xs"
                >
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-sky-400" />
                    <div>
                      <div className="font-semibold text-white">{doc.title}</div>
                      <span className="text-[10px] text-slate-400">{doc.type} · {doc.size}</span>
                    </div>
                  </div>

                  {doc.isConfidential ? (
                    <span className="text-[10px] text-amber-300 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> NDA Required
                    </span>
                  ) : (
                    <button
                      onClick={() => alert(`Downloading verified public document: ${doc.title}`)}
                      className="px-2 py-1 rounded bg-blue-900/60 hover:bg-blue-800 text-sky-200 text-[10px] flex items-center gap-1 border border-sky-700/40"
                    >
                      <Download className="w-3 h-3" /> View
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Contact Sponsor / Schedule Call Form */}
          <div className="p-5 rounded-xl bg-[#071833] border border-sky-700/50 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
              Initiate Official Sponsor Dialogue &amp; Request Virtual Data Room Access
            </h4>

            {contactSubmitted ? (
              <div className="p-4 rounded-lg bg-blue-950/80 border border-sky-500 text-sky-100 space-y-1">
                <div className="font-bold text-amber-300">Inquiry Transmitted Successfully</div>
                <p className="text-xs">
                  Your formal request has been routed to <strong>{project.contactPerson.name}</strong> ({project.contactPerson.role}) with Gateway Secretariat oversight. You will receive diligence clearance within 2 business days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Full Name / Representative"
                    value={investorName}
                    onChange={(e) => setInvestorName(e.target.value)}
                    className="px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-600 focus:outline-none focus:border-sky-400"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Institutional Email"
                    value={investorEmail}
                    onChange={(e) => setInvestorEmail(e.target.value)}
                    className="px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-600 focus:outline-none focus:border-sky-400"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Organization / Fund Name"
                    value={investorOrg}
                    onChange={(e) => setInvestorOrg(e.target.value)}
                    className="px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-600 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
                  <div className="text-[11px] text-slate-400">
                    Official Sponsor Contact: {project.contactPerson.email}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-md flex items-center justify-center gap-2"
                  >
                    <Send className="w-3.5 h-3.5 text-amber-300" />
                    <span>Request Full Teaser &amp; Sponsor Call</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
