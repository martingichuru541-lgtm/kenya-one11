import React, { useEffect, useState } from 'react';
import { UserCheck, CreditCard, Sprout, Utensils, Activity, Bell, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const UserWorkspace: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'farm' | 'fitness'>('overview');
  const [adminData, setAdminData] = useState<any>(null);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(res => res.json())
      .then(data => setAdminData(data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-950 border border-emerald-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <UserCheck className="w-4 h-4" />
            <span>Personalized User Workspace</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Karibu, Martin Gichuru</h1>
          <p className="text-sm text-slate-300">Citizen ID: 34892019 • Nairobi County • Verified Account</p>
        </div>

        <div className="bg-slate-950 border border-emerald-500/30 p-6 rounded-3xl shadow-xl flex items-center space-x-6">
          <div>
            <span className="text-xs text-slate-400">KenyaOne Wallet Balance</span>
            <div className="text-2xl font-black text-emerald-400">KES 24,500</div>
          </div>
          <button className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-lg shadow-emerald-600/30 transition">
            Top Up M-Pesa
          </button>
        </div>
      </div>

      {/* Subnav Tabs */}
      <div className="flex items-center space-x-3 border-b border-slate-800 pb-4">
        <button
          onClick={() => setActiveTab('overview')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'overview' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
        >
          Dashboard Overview
        </button>
        <button
          onClick={() => setActiveTab('transactions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'transactions' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
        >
          Transaction History
        </button>
        <button
          onClick={() => setActiveTab('farm')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'farm' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
        >
          My Farm & Subsidies
        </button>
        <button
          onClick={() => setActiveTab('fitness')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition ${activeTab === 'fitness' ? 'bg-emerald-600 text-white' : 'bg-slate-900 text-slate-300 border border-slate-800'}`}
        >
          Fitness & Nutrition
        </button>
      </div>

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <Sprout className="w-4 h-4 text-teal-400" />
              <span>Active Farm Subsidies</span>
            </h4>
            <div className="text-2xl font-black text-white">2 Bags Available</div>
            <p className="text-xs text-slate-400">Redeemable at Nakuru NCPB Depot using national ID.</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <Utensils className="w-4 h-4 text-purple-400" />
              <span>Saved FostChef Recipes</span>
            </h4>
            <div className="text-2xl font-black text-white">14 Recipes</div>
            <p className="text-xs text-slate-400">Traditional Swahili & Nyama Choma masterclasses.</p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3">
            <h4 className="text-sm font-bold text-white flex items-center space-x-2">
              <Activity className="w-4 h-4 text-emerald-400" />
              <span>Iten Fitness Streak</span>
            </h4>
            <div className="text-2xl font-black text-emerald-400">12 Days Active</div>
            <p className="text-xs text-slate-400">High-altitude endurance & core training completed.</p>
          </div>
        </div>
      )}

      {/* Transactions Tab */}
      {activeTab === 'transactions' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white">Recent Secure Transactions</h3>
          <div className="space-y-3">
            {adminData?.transactions?.map((tx: any) => (
              <div key={tx.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div className="space-y-1">
                  <div className="font-bold text-white text-sm">{tx.service}</div>
                  <div className="text-slate-400">ID: {tx.id} • {tx.method}</div>
                </div>
                <div className="text-right space-y-1">
                  <div className="font-black text-emerald-400 text-sm">{tx.amount}</div>
                  <div className="text-slate-400">{tx.timestamp}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Farm Tab */}
      {activeTab === 'farm' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white">Agriculture Gateway & Subsidies</h3>
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-400">Registered Farmland: <strong className="text-white">6 Acres (Eldoret, Uasin Gishu)</strong></span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 text-xs font-bold rounded-full">Verified Farmer</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-white">DAP Fertilizer Subsidy</div>
                <p className="text-slate-400">2 bags remaining for planting season. Price: KES 2,500/bag.</p>
              </div>
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <div className="font-bold text-white">Soil Testing Kit Delivery</div>
                <p className="text-slate-400">Kit requested via Kilimo Digital. Estimated arrival: 24 hours.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Fitness Tab */}
      {activeTab === 'fitness' && (
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <h3 className="text-lg font-bold text-white">Fitness & Local Nutrition Log</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="text-sm font-bold text-white">Today Workout Routine</h4>
              <p className="text-xs text-slate-400">Iten High-Altitude Endurance Run (45 mins) — 550 kcal burned.</p>
              <div className="text-xs text-emerald-400 font-bold flex items-center space-x-1"><CheckCircle2 className="w-4 h-4" /><span>Completed at 06:30 AM</span></div>
            </div>
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="text-sm font-bold text-white">Nutrition Log (Kenyan Diet)</h4>
              <p className="text-xs text-slate-400">Ugali na Sukuma Wiki + Maziwa Mala. Total: 640 kcal.</p>
              <div className="text-xs text-purple-400 font-bold">Protein: 28g • Carbs: 85g</div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
