import React, { useEffect, useState } from 'react';
import { Briefcase, Building2, ShieldCheck, MapPin, ExternalLink, ArrowRight } from 'lucide-react';
import { Business } from '../types';

interface BusinessViewProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
}

export const BusinessView: React.FC<BusinessViewProps> = ({ onOpenPayment }) => {
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/business')
      .then(res => res.json())
      .then(data => {
        setBusinesses(data.businesses || []);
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
      <div className="bg-gradient-to-r from-blue-950/40 via-slate-900 to-slate-950 border border-blue-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs font-semibold">
          <Briefcase className="w-4 h-4" />
          <span>KenInvest & Enterprise Directory</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Business Registration, Profiles & Investment</h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          Explore verified Kenyan enterprises, register new companies via BRS in 24 hours, and discover high-yield investment partnerships.
        </p>
      </div>

      {/* Directory Grid */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xl font-bold text-white">Verified Kenyan Enterprises</h3>
          <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1"><ShieldCheck className="w-4 h-4" /><span>KRA & BRS Verified</span></span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {businesses.map((b) => (
            <div key={b.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-blue-500/10 text-blue-400">
                    {b.sector}
                  </span>
                  <span className="text-xs text-emerald-400 font-semibold">Verified</span>
                </div>
                <h4 className="text-lg font-bold text-white">{b.name}</h4>
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>{b.location}</span>
                </div>
                <p className="text-xs text-slate-400">Employees: <span className="text-white font-medium">{b.employees} professionals</span></p>
              </div>

              <button
                onClick={() => onOpenPayment(`Partnership Inquiry: ${b.name}`, 'KES 5,000')}
                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition"
              >
                Connect with Enterprise
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
