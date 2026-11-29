import React, { useEffect, useState } from 'react';
import { ShieldAlert, Users, Server, DollarSign, FileSpreadsheet, CheckCircle, Clock, Lightbulb, Trash2 } from 'lucide-react';

export const SuperAdminView: React.FC = () => {
  const [adminData, setAdminData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/admin/dashboard')
      .then(res => res.json())
      .then(data => {
        setAdminData(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-red-950/60 via-slate-900 to-slate-950 border border-red-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold">
            <ShieldAlert className="w-4 h-4" />
            <span>Super Admin Control Room</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">Platform Operations & RBAC Governance</h1>
          <p className="text-sm text-slate-300">Secure management of applications, integrations, payment ledgers, and citizen feature proposals.</p>
        </div>

        <div className="bg-slate-950 border border-red-500/30 px-6 py-4 rounded-3xl shadow-xl">
          <span className="text-xs text-slate-400">System Status</span>
          <div className="text-sm font-bold text-emerald-400 flex items-center space-x-2 pt-1">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
            <span>99.98% Operational (Nairobi DC)</span>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      {adminData?.metrics && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Total Citizens</span>
            <div className="text-2xl font-black text-white">{adminData.metrics.totalUsers}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Active Services</span>
            <div className="text-2xl font-black text-white">{adminData.metrics.activeServices}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Daily Transactions</span>
            <div className="text-2xl font-black text-emerald-400">{adminData.metrics.dailyTransactions}</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl shadow-xl space-y-1">
            <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Infrastructure</span>
            <div className="text-sm font-bold text-white pt-2">{adminData.metrics.systemHealth}</div>
          </div>
        </div>
      )}

      {/* Feature Proposals Review Queue */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            <span>Citizen Feature Proposals Queue</span>
          </h3>
          <span className="px-3 py-1 bg-yellow-500/20 text-yellow-400 text-xs font-bold rounded-full">
            {adminData?.proposals?.length || 0} Submitted
          </span>
        </div>

        <div className="space-y-4">
          {adminData?.proposals?.map((p: any) => (
            <div key={p.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center space-x-2">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
                    {p.sector}
                  </span>
                  <span className="text-xs text-slate-400">By {p.submitter} on {p.date}</span>
                </div>
                <h4 className="text-base font-bold text-white">{p.title}</h4>
                {p.description && <p className="text-xs text-slate-400">{p.description}</p>}
              </div>

              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
                  {p.status}
                </span>
                <button className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md transition">
                  Approve Project
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Migration Inventory Status */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
          <FileSpreadsheet className="w-5 h-5 text-emerald-400" />
          <span>Migration Inventory & Module Status</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {adminData?.inventory?.map((item: any) => (
            <div key={item.id} className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white">{item.name}</h4>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400">
                  {item.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">{item.destination}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
