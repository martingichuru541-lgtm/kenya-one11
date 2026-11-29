import React from 'react';
import { TrendingUp, ArrowUpRight, ArrowDownRight, MapPin } from 'lucide-react';
import { Commodity } from '../../../types';

interface CommodityPricesProps {
  commodities: Commodity[];
}

export const CommodityPrices: React.FC<CommodityPricesProps> = ({ commodities }) => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-xl font-bold text-white">National Commodity Exchange & Market Prices</h3>
          <p className="text-xs text-slate-400">Live prices monitored across NCPB depots, EAGC, and municipal produce markets.</p>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs text-emerald-400">
          <TrendingUp className="w-4 h-4" />
          <span>Updated Live (Nairobi & Eldoret Exchange)</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {commodities.map((c, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 hover:border-teal-500/40 transition">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full bg-teal-500/10 text-teal-400 flex items-center space-x-1">
                <MapPin className="w-3 h-3" />
                <span>{c.market}</span>
              </span>
              <span className={`text-xs font-bold flex items-center space-x-0.5 ${c.change.startsWith('+') ? 'text-emerald-400' : 'text-red-400'}`}>
                {c.change.startsWith('+') ? <ArrowUpRight className="w-3.5 h-3.5" /> : <ArrowDownRight className="w-3.5 h-3.5" />}
                <span>{c.change}</span>
              </span>
            </div>
            <div>
              <h4 className="text-base font-bold text-white">{c.name}</h4>
              <div className="text-2xl font-black text-emerald-400 pt-1">{c.price}</div>
            </div>
            <div className="pt-3 border-t border-slate-800 flex justify-between text-xs text-slate-400">
              <span>Quality Grade: Export Standard</span>
              <span className="text-teal-400 font-medium">Verified Batch</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
