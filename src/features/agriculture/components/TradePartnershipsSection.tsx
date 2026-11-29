import React, { useState } from 'react';
import {
  Globe2,
  Ship,
  Plane,
  CheckCircle2,
  FileText,
  Building,
  ArrowRight,
  ShieldCheck,
  Send,
  Calendar,
  Layers,
  Sparkles,
  ExternalLink
} from 'lucide-react';
import { TRADE_SOURCING_REQUIREMENTS } from '../data/mockData';
import { TradeRequirement } from '../types';

interface TradePartnershipsSectionProps {
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
  onSubmitTradeOffer: (req: TradeRequirement) => void;
}

export const TradePartnershipsSection: React.FC<TradePartnershipsSectionProps> = ({
  onOpenProposalModal,
  onSubmitTradeOffer
}) => {
  const [selectedReq, setSelectedReq] = useState<TradeRequirement | null>(TRADE_SOURCING_REQUIREMENTS[0]);
  const [activeTab, setActiveTab] = useState<'SourcingBoard' | 'ExportReadiness'>('SourcingBoard');

  return (
    <section id="trade" className="py-20 bg-[#030816] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Globe2 className="w-4 h-4" />
              <span>Section F · International Trade &amp; Market Access Partnerships</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Global Agro-Export &amp; Off-Taker Trade Desk
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Connecting Kenyan certified agricultural cooperatives, aggregators, and commercial processors with international supermarket chains, specialty coffee roasters, flower auctioneers, and Gulf food security procurement boards.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('International Buyer Sourcing RFQ')}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all"
            >
              Post Buyer Sourcing Request (RFQ)
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="mt-6 flex gap-2">
          <button
            onClick={() => setActiveTab('SourcingBoard')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'SourcingBoard'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'bg-[#071833] text-sky-200 hover:text-white border border-sky-800/40'
            }`}
          >
            Live International Buyer Sourcing Board
          </button>
          <button
            onClick={() => setActiveTab('ExportReadiness')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
              activeTab === 'ExportReadiness'
                ? 'bg-amber-400 text-slate-950 shadow-md'
                : 'bg-[#071833] text-sky-200 hover:text-white border border-sky-800/40'
            }`}
          >
            Export Compliance &amp; Standards Hub (KEPHIS / EUDR / AGOA)
          </button>
        </div>

        {activeTab === 'SourcingBoard' ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Buyer RFQ Cards */}
            <div className="lg:col-span-6 space-y-3.5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                Active International Sourcing Inquiries
              </h3>

              {TRADE_SOURCING_REQUIREMENTS.map((req) => (
                <div
                  key={req.id}
                  onClick={() => setSelectedReq(req)}
                  className={`p-5 rounded-2xl cursor-pointer transition-all border ${
                    selectedReq?.id === req.id
                      ? 'bg-[#0d274f] border-amber-400/70 shadow-lg'
                      : 'bg-[#071833] border-sky-900/60 hover:bg-[#0a2042]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 text-[11px] text-amber-300 font-semibold mb-1">
                        <span>{req.country}</span>
                        <span>·</span>
                        <span>Delivery: {req.deliveryTerms}</span>
                      </div>
                      <h4 className="text-base font-bold text-white font-['Space_Grotesk']">
                        {req.commodity}
                      </h4>
                      <p className="text-xs text-slate-300 mt-0.5">
                        Buyer: <strong className="text-sky-200">{req.buyerCompany}</strong>
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[11px] font-semibold text-sky-400 bg-[#040d1f] px-2 py-0.5 rounded border border-sky-800">
                        {req.status}
                      </span>
                      <div className="text-xs text-amber-300 font-bold mt-2">
                        {req.volumeRequired}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 pt-2 border-t border-sky-900/50">
                    {req.requiredCertifications.map((cert, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] bg-[#030914] border border-sky-800/60 px-2 py-0.5 rounded text-sky-300"
                      >
                        ✓ {cert}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Selected Sourcing Detail & Supplier Offer Box */}
            {selectedReq && (
              <div className="lg:col-span-6 bg-[#0a1e3f] border border-sky-600/40 rounded-2xl p-6 sm:p-7 shadow-xl space-y-5">
                <div className="flex items-start justify-between gap-4 pb-4 border-b border-sky-800/40">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
                      International Purchase Tender #{selectedReq.id.toUpperCase()}
                    </div>
                    <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                      {selectedReq.commodity}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1">
                      Procuring Organization: <strong className="text-sky-200">{selectedReq.buyerCompany}</strong> ({selectedReq.country})
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-lg bg-[#071833] border border-sky-900">
                    <div className="text-slate-400 text-[10px]">Volume Required</div>
                    <div className="text-sky-200 font-bold text-sm mt-0.5">{selectedReq.volumeRequired}</div>
                  </div>

                  <div className="p-3 rounded-lg bg-[#071833] border border-sky-900">
                    <div className="text-slate-400 text-[10px]">INCOTERMS &amp; Logistics</div>
                    <div className="text-amber-300 font-semibold text-xs mt-0.5">{selectedReq.deliveryTerms}</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-2">
                    Mandatory Technical &amp; Phytosanitary Certifications
                  </h4>
                  <div className="space-y-1.5">
                    {selectedReq.requiredCertifications.map((c, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-slate-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#040d1f] border border-sky-800/40 space-y-2 text-xs">
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Tender Closing Deadline:</span>
                    <strong className="text-amber-300">{selectedReq.closingDate}</strong>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>Authorized Liaison Office:</span>
                    <span className="text-sky-300">{selectedReq.contactOffice}</span>
                  </div>
                </div>

                <button
                  onClick={() => onSubmitTradeOffer(selectedReq)}
                  className="w-full py-2.5 rounded-lg text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Submit Kenyan Supplier Offer &amp; Capability Profile</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Export Readiness Resources Hub */
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-[#071833] border border-sky-700/40 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900/60 border border-sky-600/40 flex items-center justify-center text-amber-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white font-['Space_Grotesk']">
                KEPHIS Plant Health &amp; Phytosanitary
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Step-by-step guidance for obtaining phytosanitary inspection certificates, packhouse audits, and pest-free area certifications for fresh fruits, vegetables, and cut flowers.
              </p>
              <div className="text-[11px] text-sky-400 font-medium">
                Standard: GlobalGAP + KEPHIS Export Code
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#071833] border border-sky-700/40 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900/60 border border-sky-600/40 flex items-center justify-center text-amber-400">
                <Globe2 className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white font-['Space_Grotesk']">
                EUDR Deforestation Compliance System
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Polygon geolocation farm mapping tools and traceability passports ensuring Kenyan coffee and tea meet the European Union Deforestation Regulation requirements.
              </p>
              <div className="text-[11px] text-sky-400 font-medium">
                Integrated with AFA &amp; Coffee Directorate GIS
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#071833] border border-sky-700/40 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-blue-900/60 border border-sky-600/40 flex items-center justify-center text-amber-400">
                <Ship className="w-5 h-5" />
              </div>
              <h4 className="text-base font-bold text-white font-['Space_Grotesk']">
                Mombasa - Europe Sea Reefer Protocols
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                Controlled atmosphere container booking procedures for avocados and summer cut flowers, reducing carbon footprint by 80% and freight charges by 50%.
              </p>
              <div className="text-[11px] text-sky-400 font-medium">
                Average Transit: 24 days to Rotterdam / Antwerp
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
