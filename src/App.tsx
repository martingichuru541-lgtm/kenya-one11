import React, { useState, useEffect } from 'react';
import { NavigationTab } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { PublicHome } from './components/PublicHome';
import { ExploreView } from './components/ExploreView';
import { GovernmentView } from './components/GovernmentView';
import { TravelView } from './components/TravelView';
import { AgricultureView } from './components/AgricultureView';
import { MarketplaceView } from './components/MarketplaceView';
import { BusinessView } from './components/BusinessView';
import { CommunityView } from './components/CommunityView';
import { UserWorkspace } from './components/UserWorkspace';
import { SuperAdminView } from './components/SuperAdminView';
import { CreatesView } from './components/CreatesView';
import { LostFoundView } from './components/LostFoundView';
import { KenyaOneShopView } from './components/KenyaOneShopView';
import { PulseView } from './components/PulseView';
import { CareerView } from './components/CareerView';
import { VehiclesView } from './components/VehiclesView';
import { PropertiesView } from './components/PropertiesView';
import { ElectionView } from './components/ElectionView';
import { AntifraudView } from './components/AntifraudView';
import { PublicSafetyView } from './components/PublicSafetyView';
import { HealthView } from './components/HealthView';
import { IntegrityView } from './components/IntegrityView';
import { AIModal } from './components/AIModal';
import { MigrationAuditModal } from './components/MigrationAuditModal';
import { PaymentModal } from './components/PaymentModal';
import { ProposalModal } from './components/ProposalModal';
import { AccountSettingsModal } from './components/AccountSettingsModal';

export default function App() {
  const [currentTab, setCurrentTab] = useState<NavigationTab>('agriculture');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [settingsModalOpen, setSettingsModalOpen] = useState(false);
  const [paymentModalOpen, setPaymentModalOpen] = useState(false);
  const [proposalModalOpen, setProposalModalOpen] = useState(false);
  const [paymentService, setPaymentService] = useState('KenyaOne Service Payment');
  const [paymentAmount, setPaymentAmount] = useState('KES 1,000');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentTab]);

  const handleOpenPayment = (service: string, amount: string) => {
    setPaymentService(service);
    setPaymentAmount(amount);
    setPaymentModalOpen(true);
  };

  const handleToggleLogin = () => {
    setIsLoggedIn(!isLoggedIn);
  };

  return (
    <div className="min-h-screen bg-[#060913] text-white flex flex-col font-sans selection:bg-cyan-500 selection:text-black">
      {/* Global Unified Navbar */}
      <Navbar
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        onOpenAudit={() => setAuditModalOpen(true)}
        onOpenPayment={() => handleOpenPayment('KenyaOne Wallet Top-up', 'KES 5,000')}
        onOpenSettings={() => setSettingsModalOpen(true)}
        isLoggedIn={isLoggedIn}
        onToggleLogin={handleToggleLogin}
      />

      {/* Main View Router */}
      <main className="flex-1">
        {currentTab === 'home' && (
          <PublicHome
            onSelectTab={setCurrentTab}
            onOpenAI={() => setAiModalOpen(true)}
            onOpenAudit={() => setAuditModalOpen(true)}
            onOpenProposal={() => setProposalModalOpen(true)}
          />
        )}
        {currentTab === 'explore' && <ExploreView onSelectTab={setCurrentTab} />}
        {currentTab === 'government' && <GovernmentView onOpenPayment={handleOpenPayment} />}
        {currentTab === 'travel' && <TravelView onOpenPayment={handleOpenPayment} />}
        {currentTab === 'agriculture' && <AgricultureView onOpenPayment={handleOpenPayment} onOpenAI={() => setAiModalOpen(true)} />}
        {currentTab === 'marketplace' && <MarketplaceView onOpenPayment={handleOpenPayment} />}
        {currentTab === 'business' && <BusinessView onOpenPayment={handleOpenPayment} />}
        {currentTab === 'community' && <CommunityView onOpenPayment={handleOpenPayment} onOpenAI={() => setAiModalOpen(true)} />}
        {currentTab === 'creates' && <CreatesView />}
        {currentTab === 'pulse' && <PulseView />}
        {currentTab === 'properties' && <PropertiesView />}
        {currentTab === 'vehicles' && <VehiclesView />}
        {currentTab === 'election' && <ElectionView />}
        {currentTab === 'antifraud' && <AntifraudView />}
        {currentTab === 'publicsafety' && <PublicSafetyView />}
        {currentTab === 'health' && <HealthView />}
        {currentTab === 'integrity' && <IntegrityView />}
        {currentTab === 'lostfound' && <LostFoundView />}
        {currentTab === 'career' && <CareerView />}
        {currentTab === 'kenyaoneshop' && <KenyaOneShopView />}
        {currentTab === 'workspace' && <UserWorkspace />}
        {currentTab === 'admin' && <SuperAdminView />}
      </main>

      {/* Footer */}
      <Footer />

      {/* Modals & Account Centre */}
      <AIModal isOpen={aiModalOpen} onClose={() => setAiModalOpen(false)} />
      <MigrationAuditModal isOpen={auditModalOpen} onClose={() => setAuditModalOpen(false)} />
      <PaymentModal
        isOpen={paymentModalOpen}
        onClose={() => setPaymentModalOpen(false)}
        serviceName={paymentService}
        amount={paymentAmount}
      />
      <ProposalModal isOpen={proposalModalOpen} onClose={() => setProposalModalOpen(false)} />
      <AccountSettingsModal
        isOpen={settingsModalOpen}
        onClose={() => setSettingsModalOpen(false)}
        walletBalance="KES 24,500"
        onOpenAdmin={() => setCurrentTab('admin')}
        onOpenAudit={() => setAuditModalOpen(true)}
      />
    </div>
  );
}
