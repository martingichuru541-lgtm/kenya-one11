import React from 'react';
import { DollarSign, ShieldCheck, ArrowRight, TrendingUp } from 'lucide-react';

interface AgriInvestmentsProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
}

export const AgriInvestments: React.FC<AgriInvestmentsProps> = ({ onOpenPayment }) => {
  const investments = [
    { id: 'inv-1', title: 'Rift Valley Maize & Wheat Mechanization Fund', target: 'KES 45M', roi: '18.5% p.a.', duration: '12 Months', risk: 'Low (Insured)', desc: 'Financing large-scale combine harvesters and tractor leasing for Uasin Gishu farmers.' },
    { id: 'inv-2', title: 'Central Kenya Coffee Export & Milling Syndicate', target: 'KES 28M', roi: '22.0% p.a.', duration: '18 Months', risk: 'Medium', desc: 'Direct funding for Nyeri and Murang’a cooperative washing stations targeting specialty Grade AA export.' },
    { id: 'inv-3', title: 'Coast Cashew & Coconut Agribusiness Expansion', target: 'KES 15M', roi: '19.4% p.a.', duration: '12 Months', risk: 'Low', desc: 'Processing plant upgrades in Kilifi for value-addition and global market distribution.' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white">Global Agricultural Investment & Diaspora Bonds</h3>
          <p className="text-xs text-slate-400">Secure high-yield agricultural syndicates backed by crop insurance and government partnerships.</p>
        </div>
        <div className="bg-slate-900 p-4 rounded-2xl border border-slate-800 flex items-center space-x-4">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Active Agro-Fund Pool</span>
            <div className="text-lg font-black text-emerald-400">KES 88.2 Million</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {investments.map((inv) => (
          <div key={inv.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400">
                  {inv.risk}
                </span>
                <span className="text-xs font-bold text-yellow-400 flex items-center space-x-1">
                  <TrendingUp className="w-3.5 h-3.5" />
                  <span>ROI: {inv.roi}</span>
                </span>
              </div>
              <h4 className="text-lg font-bold text-white">{inv.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{inv.desc}</p>
              <div className="text-xs text-slate-400 space-y-1 pt-2 border-t border-slate-800">
                <div>Target Pool: <span className="text-white font-medium">{inv.target}</span></div>
                <div>Duration: <span className="text-white font-medium">{inv.duration}</span></div>
              </div>
            </div>

            <button
              onClick={() => onOpenPayment(`Agri Investment: ${inv.title}`, 'KES 50,000')}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-lg shadow-teal-600/35 transition flex items-center justify-center space-x-2"
            >
              <span>Invest KES 50,000</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
