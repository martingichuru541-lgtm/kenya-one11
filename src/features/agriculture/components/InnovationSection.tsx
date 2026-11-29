import React, { useState } from 'react';
import {
  Sparkles,
  FlaskConical,
  Cpu,
  GraduationCap,
  Award,
  ArrowRight,
  Send,
  CheckCircle2,
  ExternalLink,
  Users
} from 'lucide-react';
import { INNOVATION_OPPORTUNITIES } from '../data/mockData';
import { InnovationOpportunity } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';

interface InnovationSectionProps {
  currency: Currency;
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
}

export const InnovationSection: React.FC<InnovationSectionProps> = ({
  currency,
  onOpenProposalModal
}) => {
  const [selectedTech, setSelectedTech] = useState<InnovationOpportunity>(INNOVATION_OPPORTUNITIES[0]);

  return (
    <section id="innovation" className="py-20 bg-[#040c1e] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <FlaskConical className="w-4 h-4" />
              <span>Section G · Research, Technology Transfer &amp; Innovation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Kenya Agricultural Innovation &amp; Technology Exchange
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Linking KALRO, Kenyan public agricultural universities, CGIAR centers (ILRI, ICRAF), and youth agritech founders with international research consortiums, IP licensing partners, and venture philanthropy.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('Research & Technology Call', { title: 'Youth Agritech Innovation Challenge 2026' })}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 shadow-lg shadow-amber-950/50 transition-all flex items-center gap-2"
            >
              <Award className="w-4 h-4 text-amber-200" />
              <span>Join Youth Agritech Challenge</span>
            </button>
          </div>
        </div>

        {/* Priority Technology Streams */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {INNOVATION_OPPORTUNITIES.map((opp) => (
            <div
              key={opp.id}
              onClick={() => setSelectedTech(opp)}
              className={`p-6 rounded-2xl cursor-pointer transition-all border flex flex-col justify-between ${
                selectedTech.id === opp.id
                  ? 'bg-[#0d274f] border-amber-400/80 shadow-2xl'
                  : 'bg-[#071833] border-sky-900/60 hover:bg-[#0a2042]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-sky-400 font-bold">{opp.focusArea}</span>
                  <span className="text-amber-300 font-mono font-semibold bg-[#030d1d] px-2 py-0.5 rounded border border-sky-800">
                    TRL Level {opp.trlLevel}/9
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                  {opp.title}
                </h3>

                <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed">
                  {opp.abstract}
                </p>

                <div className="text-[11px] text-slate-400 pt-2 border-t border-sky-900/60">
                  Lead: <strong className="text-sky-200">{opp.leadInstitution}</strong>
                </div>
              </div>

              <div className="mt-5 pt-3 flex items-center justify-between text-xs border-t border-sky-900/40">
                <span className="text-slate-400">Seeking: <strong className="text-amber-300">{opp.seekingPartnershipType}</strong></span>
                <span className="text-sky-300 font-bold">{formatCurrency(opp.fundingSoughtUSD, currency)}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Selected Technology Collaboration Callout */}
        <div className="mt-8 p-6 rounded-2xl bg-[#0a1e3f] border border-sky-600/40 shadow-xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-amber-300 font-semibold">
              <Sparkles className="w-4 h-4" />
              <span>Technology Commercialization &amp; Pilot Testbed Partnership</span>
            </div>
            <h4 className="text-xl font-bold text-white font-['Space_Grotesk']">
              Partner with: {selectedTech.title}
            </h4>
            <p className="text-xs text-slate-300 max-w-3xl">
              Principal Investigator: <strong>{selectedTech.verifiedPrincipalInvestigator}</strong> · Consortium: {selectedTech.partnerInstitutions.join(', ')}
            </p>
          </div>

          <button
            onClick={() => onOpenProposalModal('Research Collaboration', { title: selectedTech.title, lead: selectedTech.leadInstitution })}
            className="px-5 py-2.5 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-400/40 shrink-0 flex items-center gap-2 transition-all shadow-sm"
          >
            <Send className="w-3.5 h-3.5 text-amber-300" />
            <span>Submit Co-Development / Licensing Expression</span>
          </button>
        </div>
      </div>
    </section>
  );
};
