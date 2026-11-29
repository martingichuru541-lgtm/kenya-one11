import React, { useState } from 'react';
import { CheckCircle2, Layers } from 'lucide-react';
import { AgriService } from '../../../types';

interface SoilLabAndSubsidyProps {
  services: AgriService[];
}

export const SoilLabAndSubsidy: React.FC<SoilLabAndSubsidyProps> = ({ services }) => {
  const [soilRequested, setSoilRequested] = useState(false);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
          <Layers className="w-5 h-5 text-teal-400" />
          <span>Kilimo Digital Soil Testing Laboratory</span>
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Request mobile soil testing kit delivery to your farm in 48 hours. Receive detailed NPK, pH level, and organic carbon analysis reports directly on your phone.
        </p>

        {soilRequested ? (
          <div className="bg-emerald-950/60 p-4 rounded-2xl border border-emerald-500/40 text-emerald-300 text-xs space-y-2">
            <div className="font-bold flex items-center space-x-2"><CheckCircle2 className="w-4 h-4 text-emerald-400" /><span>Soil Testing Kit Dispatched!</span></div>
            <p>Tracking ID: #KILIMO-8821. Courier delivery to your farm location in progress.</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">County & Sub-County</label>
              <input type="text" defaultValue="Nakuru County, Njoro Sub-County" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">Farm Size</label>
              <input type="text" defaultValue="5 Acres" className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white" />
            </div>
            <button
              onClick={() => setSoilRequested(true)}
              className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-600/30 transition"
            >
              Request Soil Testing Kit (KES 1,500)
            </button>
          </div>
        )}
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        <h3 className="text-xl font-bold text-white">Government Fertilizer Subsidy Redemption</h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Redeem subsidized DAP and CAN fertilizers at your nearest NCPB depot using your registered National ID.
        </p>
        <div className="space-y-3">
          {services.map((s, idx) => (
            <div key={idx} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <span className="font-bold text-white text-sm">{s.title}</span>
                <span className="text-xs text-emerald-400 font-semibold">{s.status}</span>
              </div>
              <p className="text-xs text-slate-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
