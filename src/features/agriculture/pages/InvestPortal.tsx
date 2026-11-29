import React, { useState } from 'react';
import { Link } from 'wouter';
import { Cinematic3DNavigation } from '../components/Cinematic3DNavigation';
import { HeroSection } from '../components/HeroSection';
import { G2GSection } from '../components/G2GSection';
import { MarketplaceSection } from '../components/MarketplaceSection';
import { InvestorMatchingSection } from '../components/InvestorMatchingSection';
import { PPPSection } from '../components/PPPSection';
import { CountyMapSection } from '../components/CountyMapSection';
import { TradePartnershipsSection } from '../components/TradePartnershipsSection';
import { InnovationSection } from '../components/InnovationSection';
import { DiasporaSection } from '../components/DiasporaSection';
import { ProposalTrackerSection } from '../components/ProposalTrackerSection';
import { PipelineDashboardSection } from '../components/PipelineDashboardSection';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { ProposalSubmissionModal } from '../components/ProposalSubmissionModal';
import { InvestorMatchingModal } from '../components/InvestorMatchingModal';
import { BilateralMeetingModal } from '../components/BilateralMeetingModal';
import { Footer } from '../components/Footer';

import { InvestmentProject, G2GCountry, TradeRequirement, PartnershipProposal } from '../types';
import { Currency } from '../utils/formatters';
import { INITIAL_PROPOSALS, G2G_PARTNERS } from '../data/mockData';
import { GlobePartner } from '../components/Globe3D';
import { ArrowLeft, Sprout, Sparkles, ArrowRight, ExternalLink } from 'lucide-react';
import { FaqSection, GlobalFaqDrawer } from '../components/Faq';

export default function InvestPortal() {
  const [activeSection, setActiveSection] = useState<string>('overview');
  const [currency, setCurrency] = useState<Currency>('USD');
  const [userRole, setUserRole] = useState<'public' | 'diplomat' | 'dfi' | 'county_officer' | 'admin'>('public');

  // Modals state
  const [selectedProject, setSelectedProject] = useState<InvestmentProject | null>(null);
  const [isProposalModalOpen, setIsProposalModalOpen] = useState<boolean>(false);
  const [proposalDefaultType, setProposalDefaultType] = useState<string>('International Partner');
  const [proposalDefaultData, setProposalDefaultData] = useState<any>(null);

  const [isMatchingModalOpen, setIsMatchingModalOpen] = useState<boolean>(false);
  const [selectedBilateralCountry, setSelectedBilateralCountry] = useState<G2GCountry | null>(null);

  // Dynamic proposal registry
  const [proposals, setProposals] = useState<PartnershipProposal[]>(INITIAL_PROPOSALS);

  // Handlers
  const handleOpenProposalModal = (type = 'International Agribusiness', data?: any) => {
    setProposalDefaultType(type);
    setProposalDefaultData(data || null);
    setIsProposalModalOpen(true);
  };

  const handleProposalSuccess = (newProposal: PartnershipProposal) => {
    setProposals((prev) => [newProposal, ...prev]);
  };

  const handleScrollTo = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleTradeOfferSubmit = (req: TradeRequirement) => {
    handleOpenProposalModal('Kenyan Supplier Export Offer', {
      projectName: `Export Supply Offer: ${req.commodity}`,
      sponsor: `Supply Offer to ${req.buyerCompany}`,
      country: req.country
    });
  };

  const handleGlobeViewDetails = (partner: GlobePartner) => {
    if (partner.id === 'kenya') {
      handleScrollTo('marketplace');
      return;
    }

    const g2gMatch = G2G_PARTNERS.find(
      (p) => p.country.toLowerCase().includes(partner.name.toLowerCase()) ||
             partner.name.toLowerCase().includes(p.country.toLowerCase())
    );

    if (g2gMatch) {
      setSelectedBilateralCountry(g2gMatch);
    } else {
      handleOpenProposalModal(`Bilateral Cooperation - ${partner.name}`, {
        country: partner.name,
        window: partner.partnershipType
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#030816] text-slate-100 selection:bg-sky-500 selection:text-white relative font-sans">
      {/* Return to Gateway Header Banner */}
      <div className="bg-[#051426] border-b border-sky-900/40 px-4 py-2.5 text-xs flex justify-between items-center text-slate-300 z-50 relative">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 font-semibold transition-colors"
        >
          <ArrowLeft size={14} />
          <span>Return to Kenya Agriculture Gateway Home</span>
        </Link>
        <div className="flex items-center gap-3 text-slate-400">
          <span className="flex items-center gap-1.5 text-sky-400 font-medium">
            <Sprout size={14} /> Global Agricultural Investment &amp; G2G Hub
          </span>
        </div>
      </div>

      {/* Cinematic 3D Navigation */}
      <Cinematic3DNavigation
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        currency={currency}
        setCurrency={setCurrency}
        userRole={userRole}
        setUserRole={setUserRole}
        onOpenProposalModal={handleOpenProposalModal}
        onOpenMatchingModal={() => setIsMatchingModalOpen(true)}
      />

      {/* Main Content Area */}
      <main>
        {/* Cinematic Hero with 3D Globe */}
        <HeroSection
          currency={currency}
          onExploreMarketplace={() => handleScrollTo('marketplace')}
          onPartnerGovernment={() => handleScrollTo('g2g')}
          onOpenProposalModal={handleOpenProposalModal}
          onOpenMatchingModal={() => setIsMatchingModalOpen(true)}
        />

        {/* Section A: G2G International Government Partnerships */}
        <G2GSection
          onOpenProposalModal={handleOpenProposalModal}
          onRequestBilateralMeeting={(country) => setSelectedBilateralCountry(country)}
        />

        {/* Section B: Global Agricultural Investment Marketplace (14 Sectors) */}
        <MarketplaceSection
          currency={currency}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenProposalModal={handleOpenProposalModal}
        />

        {/* Futuristic Quantum Matchmaker Interactive Hub Callout */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#031e36] via-[#021327] to-[#010914] border border-sky-500/40 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
            <div className="flex items-center gap-4 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-emerald-400 p-0.5 flex-shrink-0 shadow-lg shadow-sky-500/30">
                <div className="w-full h-full bg-[#020d1c] rounded-[14px] flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-amber-300" />
                </div>
              </div>
              <div>
                <span className="text-[10.5px] font-mono font-bold uppercase text-emerald-400 tracking-wider">
                  NEW INTERACTIVE TOOL
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white font-['Space_Grotesk']">
                  AI Investment Matchmaker 3.0
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                  Simulate your agricultural capital allocation across 10 value chains, 47 counties, and live pipeline opportunities with automated AI thesis underwriting.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10">
              <button
                onClick={() => setIsMatchingModalOpen(true)}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 hover:from-sky-400 hover:to-emerald-400 text-white font-extrabold text-xs flex items-center gap-2 shadow-lg shadow-sky-500/25 transition-transform hover:scale-[1.03]"
              >
                <span>Launch Interactive Tool</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <Link
                href="/matchmaker"
                className="px-4 py-2.5 rounded-xl bg-slate-900 border border-sky-800/60 text-slate-300 hover:text-white font-bold text-xs flex items-center gap-1.5"
              >
                <span>Dedicated Hub</span>
                <ExternalLink className="w-3.5 h-3.5 text-sky-400" />
              </Link>
            </div>
          </div>
        </div>

        {/* Section C: International Investors & DFI Matching Engine */}
        <InvestorMatchingSection
          currency={currency}
          onSelectProject={(project) => setSelectedProject(project)}
          onOpenProposalModal={handleOpenProposalModal}
        />

        {/* Section D: Agricultural Public-Private Partnerships (PPP Act 2021) */}
        <PPPSection
          currency={currency}
          onOpenProposalModal={handleOpenProposalModal}
        />

        {/* Section E: County-Level Agricultural Investment (47 Counties Map) */}
        <CountyMapSection
          onOpenProposalModal={handleOpenProposalModal}
        />

        {/* Section F: International Trade & Market Access (Buyers Board & KEPHIS) */}
        <TradePartnershipsSection
          onOpenProposalModal={handleOpenProposalModal}
          onSubmitTradeOffer={handleTradeOfferSubmit}
        />

        {/* Section G: Research, Technology Transfer & Innovation Exchange */}
        <InnovationSection
          currency={currency}
          onOpenProposalModal={handleOpenProposalModal}
        />

        {/* Section H: Diaspora Agricultural Investment Desk */}
        <DiasporaSection
          currency={currency}
          onOpenProposalModal={handleOpenProposalModal}
        />

        {/* Section I: Partnership Proposal Portal & 9-Stage Status Tracker */}
        <ProposalTrackerSection
          proposals={proposals}
          onOpenProposalModal={handleOpenProposalModal}
          currency={currency}
          isAdmin={userRole === 'admin'}
        />

        {/* Section J: Public Transparency & Verified Pipeline Dashboard */}
        <PipelineDashboardSection
          currency={currency}
        />

        {/* Section K: Frequently Asked Questions on Kenya Agribusiness Investment */}
        <section id="faq" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-slate-900/60 rounded-2xl border border-emerald-800/30 my-16">
          <FaqSection
            eyebrow="GLOBAL INVESTOR DUE DILIGENCE &amp; COMPLIANCE"
            title="Frequently Asked Questions on Kenyan Agribusiness"
            description="Authoritative regulatory guidance on 99-year land leaseholds under the Land Control Act, Special Economic Zone (SEZ) tax holidays, phytosanitary export protocols with KEPHIS, and concessional financing."
          />
        </section>
      </main>

      {/* Institutional Footer */}
      <Footer onNavigate={handleScrollTo} />
      <GlobalFaqDrawer />

      {/* Interactive Modals */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        currency={currency}
        onOpenProposalModal={handleOpenProposalModal}
      />

      <ProposalSubmissionModal
        isOpen={isProposalModalOpen}
        onClose={() => setIsProposalModalOpen(false)}
        defaultType={proposalDefaultType}
        defaultData={proposalDefaultData}
        onSubmitSuccess={handleProposalSuccess}
      />

      <InvestorMatchingModal
        isOpen={isMatchingModalOpen}
        onClose={() => setIsMatchingModalOpen(false)}
        currency={currency}
        onSelectProject={(project) => setSelectedProject(project)}
      />

      <BilateralMeetingModal
        country={selectedBilateralCountry}
        onClose={() => setSelectedBilateralCountry(null)}
      />
    </div>
  );
}
