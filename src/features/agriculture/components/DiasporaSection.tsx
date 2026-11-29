import React, { useState } from 'react';
import {
  Globe2,
  ShieldCheck,
  Video,
  FileCheck2,
  Lock,
  ArrowRight,
  TrendingUp,
  Landmark,
  Eye,
  CheckCircle2,
  Info
} from 'lucide-react';
import { DIASPORA_OPPORTUNITIES } from '../data/mockData';
import { DiasporaOpportunity } from '../types';
import { Currency, formatCurrency } from '../utils/formatters';

interface DiasporaSectionProps {
  currency: Currency;
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
}

export const DiasporaSection: React.FC<DiasporaSectionProps> = ({
  currency,
  onOpenProposalModal
}) => {
  const [selectedOpp, setSelectedOpp] = useState<DiasporaOpportunity>(DIASPORA_OPPORTUNITIES[0]);

  return (
    <section id="diaspora" className="py-20 bg-[#030816] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Globe2 className="w-4 h-4" />
              <span>Section H · Diaspora Agricultural Investment Desk</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Kenya Diaspora Agribusiness &amp; Asset Desk
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              Empowering Kenyans living in the UK, USA, Europe, the Gulf, and worldwide to invest securely in high-yield agribusiness back home—backed by verified title deed searches, professional farm operators, escrow banking, and real-time telemetry cameras.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('Diaspora Syndicate / Investor')}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all"
            >
              Join Diaspora Agribusiness Syndicate
            </button>
          </div>
        </div>

        {/* 4 Pillars of Diaspora Security */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-[#071833] border border-sky-800/40 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold">
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>Title Deed Verification</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Every parcel is cleared through Ministry of Lands ArdhiSasa digital registry, ensuring 100% clean freehold or registered 99-year leasehold ownership.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#071833] border border-sky-800/40 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold">
              <Video className="w-4 h-4 text-amber-400" />
              <span>Live Remote Telemetry</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Monitor your orchard or greenhouse from your smartphone via 24/7 solar IP cameras, soil moisture telemetry, and quarterly drone canopy health surveys.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#071833] border border-sky-800/40 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold">
              <Landmark className="w-4 h-4 text-amber-400" />
              <span>Direct Bank Escrow</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              Funds are ring-fenced in commercial bank escrow accounts (KCB, Co-op Bank, Standard Chartered) and disbursed strictly against certified operational milestones.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-[#071833] border border-sky-800/40 space-y-2">
            <div className="flex items-center gap-2 text-sky-400 font-bold">
              <FileCheck2 className="w-4 h-4 text-amber-400" />
              <span>Professional Operators</span>
            </div>
            <p className="text-slate-300 text-[11px] leading-relaxed">
              No reliance on informal caretakers. Projects are managed by certified agronomists and ISO-accredited commercial farm management companies.
            </p>
          </div>
        </div>

        {/* Diaspora Verified Projects Showcase */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {DIASPORA_OPPORTUNITIES.map((opp) => (
            <div
              key={opp.id}
              className="p-6 rounded-2xl bg-[#071833] border border-sky-700/40 hover:border-amber-400/50 transition-all shadow-xl flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-amber-300 font-semibold">{opp.assetClass}</span>
                  <span className="text-sky-300 font-mono text-[11px]">{opp.tenorYears}-Yr Tenor</span>
                </div>

                <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                  {opp.title}
                </h3>

                <div className="text-xs text-slate-300">
                  Location: <strong className="text-sky-200">{opp.location}</strong>
                </div>

                <div className="p-3 rounded-xl bg-[#040d1f] border border-sky-900/60 text-xs space-y-1.5">
                  <div className="text-[10px] text-slate-400">Ownership Status:</div>
                  <div className="text-sky-300 font-semibold">{opp.titleDeedStatus}</div>
                  <div className="text-[10px] text-slate-400 pt-1">Management Partner:</div>
                  <div className="text-slate-200">{opp.managementPartner}</div>
                </div>

                <div className="space-y-1 text-[11px] text-slate-300 pt-2 border-t border-sky-900/50">
                  <div className="text-sky-400 font-semibold mb-1">Remote Telemetry Features:</div>
                  {opp.remoteMonitoringFeatures.map((feat, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                      <span className="text-amber-400">✓</span>
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-sky-900/60 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400">Min. Entry Ticket</div>
                  <div className="text-lg font-bold text-amber-300 font-['Space_Grotesk']">
                    {formatCurrency(opp.minimumInvestmentUSD, currency)}
                  </div>
                </div>

                <button
                  onClick={() => onOpenProposalModal('Diaspora Syndicate Allocation', { project: opp.title, minUSD: opp.minimumInvestmentUSD })}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-500/40 transition-colors shadow-sm"
                >
                  Reserve Share
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Fiduciary Notice */}
        <div className="mt-8 p-3 rounded-xl bg-[#030914] border border-sky-900/60 text-xs text-slate-400 flex items-center gap-2.5">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Diaspora Investment Protection Assurance:</strong> The platform does not guarantee commercial profits or agricultural yields. All contracts are governed by Kenyan commercial law with mandatory alternative dispute resolution (ADR) clauses through the Nairobi Centre for International Arbitration (NCIA).
          </span>
        </div>
      </div>
    </section>
  );
};
