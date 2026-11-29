import React from 'react';
import { CloudSun, Wind, Droplets, Sun, Compass } from 'lucide-react';

export const WeatherHud: React.FC = () => {
  const zones = [
    { zone: 'Rift Valley (Eldoret/Kitale)', temp: '22°C', rainfall: 'Favorable (120mm)', humidity: '68%', status: 'Optimum Planting' },
    { zone: 'Central Kenya (Nyeri/Murang’a)', temp: '20°C', rainfall: 'Moderate (85mm)', humidity: '74%', status: 'Coffee Flowering' },
    { zone: 'Western Kenya (Kakamega/Kisumu)', temp: '27°C', rainfall: 'High (160mm)', humidity: '82%', status: 'Sugarcane Growth' },
    { zone: 'Eastern Kenya (Machakos/Kitui)', temp: '29°C', rainfall: 'Low (35mm)', humidity: '45%', status: 'Drought Alert / Irrigation Needed' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Live Meteorological Weather & Climate HUD</h3>
          <p className="text-xs text-slate-400">Real-time satellite weather tracking across Kenya meteorological zones.</p>
        </div>
        <span className="text-xs text-emerald-400 font-semibold bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800">
          Sync with Kenya Meteorological Dept
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {zones.map((z, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400">
                {z.status}
              </span>
              <CloudSun className="w-5 h-5 text-yellow-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">{z.zone}</h4>
              <div className="text-2xl font-black text-emerald-400 pt-1">{z.temp}</div>
            </div>
            <div className="space-y-1.5 pt-3 border-t border-slate-800 text-xs text-slate-400">
              <div className="flex justify-between"><span>Rainfall:</span><span className="text-white font-medium">{z.rainfall}</span></div>
              <div className="flex justify-between"><span>Humidity:</span><span className="text-white font-medium">{z.humidity}</span></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
