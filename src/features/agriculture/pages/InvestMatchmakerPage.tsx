import React, { useState } from 'react';
import { Link } from 'wouter';
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  Globe2,
  Layers,
  ShieldCheck,
  Building2,
  Compass,
  ArrowLeft
} from 'lucide-react';
import { FuturisticInvestmentMatchmaker } from '../components/FuturisticInvestmentMatchmaker';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { ProposalSubmissionModal } from '../components/ProposalSubmissionModal';
import { InvestmentProject, PartnershipProposal } from '../types';
import { Currency } from '../utils/formatters';

export default function InvestMatchmakerPage() {
  const [currency, setCurrency] = useState<Currency>('USD');
  const [selectedProject, setSelectedProject] = useState<InvestmentProject | null>(null);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [proposalDefaultType, setProposalDefaultType] = useState('International Investor');

  return (
    <div className="min-h-screen bg-[#010814] text-slate-100 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Navigation Breadcrumb & Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-sky-400">
            <Link href="/" className="hover:text-white transition-colors">
              KenyaOne Agriculture
            </Link>
            <span>/</span>
            <Link href="/invest" className="hover:text-white transition-colors">
              Global Investment Portal
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">Interactive Investment Matchmaker</span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/pipeline"
              className="px-3.5 py-1.5 rounded-xl bg-slate-900 border border-emerald-500/30 text-emerald-300 hover:text-white text-xs font-bold flex items-center gap-1.5 transition-all"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Dealflow Pipeline</span>
            </Link>

            <Link
              href="/invest"
              className="px-3.5 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-sky-950/50"
            >
              <Globe2 className="w-3.5 h-3.5" />
              <span>Global Trade Portal</span>
            </Link>
          </div>
        </div>

        {/* Page Hero Header */}
        <div className="relative rounded-3xl p-8 sm:p-10 overflow-hidden border border-sky-500/20 bg-gradient-to-r from-[#031c38] via-[#021327] to-[#010b17] shadow-2xl">
          <div className="relative z-10 max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wider bg-emerald-500/15 border border-emerald-500/30 text-emerald-300">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Algorithmic Agro-Capital Allocation Desk</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-['Space_Grotesk']">
              Interactive Investment <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-emerald-400">Matchmaker</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              Configure your targeted agricultural value chain, ticket size, and risk mandate. Our quantum matching matrix cross-references Kenya's 47 counties, verified export off-takers, and shovel-ready bankable projects.
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-4 text-xs text-sky-200">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>NEMA &amp; AFA Pre-Screened Assets</span>
              </div>
              <div className="flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-sky-400" />
                <span>18% – 34% Benchmark IRRs</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Compass className="w-4 h-4 text-amber-300" />
                <span>County-Level Soil &amp; SEZ Incentives</span>
              </div>
            </div>
          </div>
        </div>

        {/* Core Futuristic Interactive Matchmaker Engine */}
        <FuturisticInvestmentMatchmaker
          currency={currency}
          onCurrencyChange={(c) => setCurrency(c)}
          onSelectProject={(proj) => setSelectedProject(proj)}
        />

        {/* Project Detail Modal */}
        {selectedProject && (
          <ProjectDetailModal
            project={selectedProject}
            currency={currency}
            onClose={() => setSelectedProject(null)}
            onOpenProposalModal={(type) => {
              setProposalDefaultType(type || 'International Investor');
              setProposalModalOpen(true);
            }}
          />
        )}

        {/* Proposal Submission Modal */}
        <ProposalSubmissionModal
          isOpen={proposalModalOpen}
          onClose={() => setProposalModalOpen(false)}
          defaultType={proposalDefaultType}
          onSubmitSuccess={(_p: PartnershipProposal) => {
            setProposalModalOpen(false);
          }}
        />
      </div>
    </div>
  );
}
