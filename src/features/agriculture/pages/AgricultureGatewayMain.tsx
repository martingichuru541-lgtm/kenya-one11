import React, { useEffect, useState } from 'react';
import { 
  Sprout, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Layers, 
  Activity, 
  Sparkles, 
  CloudSun,
  Cpu
} from 'lucide-react';
import { Commodity, AgriService } from '../../../types';
import { CommodityPrices } from '../components/CommodityPrices';
import { AgriInvestments } from '../components/AgriInvestments';
import { FarmersMarketplace } from '../components/FarmersMarketplace';
import { SoilLabAndSubsidy } from '../components/SoilLabAndSubsidy';
import { LivestockAuction } from '../components/LivestockAuction';
import { WeatherHud } from '../components/WeatherHud';
import { ShambaSimulator } from '../components/ShambaSimulator';

interface AgricultureGatewayMainProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
  onOpenAI: () => void;
}

export const AgricultureGatewayMain: React.FC<AgricultureGatewayMainProps> = ({ onOpenPayment, onOpenAI }) => {
  const [subTab, setSubTab] = useState<'market' | 'investment' | 'marketplace' | 'soil' | 'livestock' | 'weather' | 'simulator' | 'ai'>('market');
  const [commodities, setCommodities] = useState<Commodity[]>([]);
  const [services, setServices] = useState<AgriService[]>([]);

  useEffect(() => {
    fetch('/api/agriculture')
      .then(res => res.json())
      .then(data => {
        setCommodities(data.commodities || []);
        setServices(data.services || []);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-teal-950/80 via-slate-900 to-slate-950 border border-teal-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-400 text-xs font-semibold">
              <Sprout className="w-4 h-4" />
              <span>GitHub Repository Migration v3.0</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Kenya Agriculture & Agribusiness Command Center</h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Complete migration of the Kenya Agriculture Gateway repository: live commodity exchange, investment funds, farmers marketplace, soil lab, livestock auction, Shamba Simulator, Weather HUD, and AI agronomist.
            </p>
          </div>
          <div className="bg-slate-950 p-4 rounded-2xl border border-teal-500/20 text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400">Weather & Climate Intelligence</span>
            <div className="text-base font-black text-emerald-400 flex items-center justify-end space-x-1 pt-1">
              <CloudSun className="w-4 h-4 text-yellow-400" />
              <span>Nairobi: 24°C • Favorable Rains</span>
            </div>
          </div>
        </div>

        {/* Secondary Navigation */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar pt-2 border-t border-slate-800">
          {[
            { id: 'market', label: 'Market & Commodities', icon: <TrendingUp className="w-4 h-4" /> },
            { id: 'investment', label: 'Agri-Investment & Funds', icon: <DollarSign className="w-4 h-4" /> },
            { id: 'marketplace', label: 'Farmers Marketplace', icon: <ShoppingBag className="w-4 h-4" /> },
            { id: 'soil', label: 'Soil Testing & Subsidies', icon: <Layers className="w-4 h-4" /> },
            { id: 'livestock', label: 'Livestock & Dairy Hub', icon: <Activity className="w-4 h-4" /> },
            { id: 'weather', label: 'Live Weather HUD', icon: <CloudSun className="w-4 h-4 text-yellow-400" /> },
            { id: 'simulator', label: 'Shamba Simulator', icon: <Cpu className="w-4 h-4 text-teal-400" /> },
            { id: 'ai', label: 'AI Agronomist', icon: <Sparkles className="w-4 h-4 text-yellow-300" /> }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap ${
                subTab === tab.id
                  ? 'bg-teal-600 text-white shadow-lg shadow-teal-600/30'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Render Subtab Views */}
      {subTab === 'market' && <CommodityPrices commodities={commodities} />}
      {subTab === 'investment' && <AgriInvestments onOpenPayment={onOpenPayment} />}
      {subTab === 'marketplace' && <FarmersMarketplace onOpenPayment={onOpenPayment} />}
      {subTab === 'soil' && <SoilLabAndSubsidy services={services} />}
      {subTab === 'livestock' && <LivestockAuction onOpenPayment={onOpenPayment} />}
      {subTab === 'weather' && <WeatherHud />}
      {subTab === 'simulator' && <ShambaSimulator />}
      {subTab === 'ai' && (
        <div className="bg-gradient-to-r from-teal-950/80 via-slate-900 to-emerald-950/80 border border-teal-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <div className="inline-flex items-center space-x-2 text-xs font-bold text-teal-400">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Gemini 2.5 Flash AI Agronomist</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-black text-white">Expert Crop Doctor & Weather Advisory</h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Ask our AI Agronomist about fall armyworm control, maize lethal necrosis diagnosis, drip irrigation installation, or fertilizer mixing ratios in English, Kiswahili, or Sheng.
            </p>
          </div>
          <button
            onClick={onOpenAI}
            className="px-8 py-4 rounded-2xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-sm shadow-lg shadow-teal-600/30 whitespace-nowrap transition transform hover:scale-105"
          >
            Launch AI Agronomist Chat
          </button>
        </div>
      )}

    </div>
  );
};
