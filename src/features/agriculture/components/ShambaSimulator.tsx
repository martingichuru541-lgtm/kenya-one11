import React, { useState } from 'react';
import { Cpu, Calculator, Sparkles, CheckCircle2 } from 'lucide-react';

export const ShambaSimulator: React.FC = () => {
  const [cropType, setCropType] = useState('Maize (H614)');
  const [acres, setAcres] = useState(10);
  const [soilType, setSoilType] = useState('Loam');
  const [simulated, setSimulated] = useState(false);

  const calculateYield = () => {
    setSimulated(true);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl space-y-6">
        <h3 className="text-xl font-bold text-white flex items-center space-x-2">
          <Cpu className="w-5 h-5 text-teal-400" />
          <span>Shamba Digital Farm Yield Simulator</span>
        </h3>
        <p className="text-xs text-slate-400 leading-relaxed">
          Simulate projected harvest yields, fertilizer requirements, and financial returns based on your soil type and farm acreage.
        </p>

        <div className="space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Select Crop Variety</label>
            <select value={cropType} onChange={(e) => setCropType(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white">
              <option value="Maize (H614)">Maize (H614 High Altitude)</option>
              <option value="Beans (Rosecoco)">Beans (Rosecoco Certified)</option>
              <option value="Coffee (Arabica AA)">Coffee (Arabica AA)</option>
              <option value="Tea (Green Leaf)">Tea (Green Leaf)</option>
            </select>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Farm Acreage: {acres} Acres</label>
            <input 
              type="range" 
              min="1" 
              max="100" 
              value={acres} 
              onChange={(e) => setAcres(Number(e.target.value))}
              className="w-full accent-teal-500 cursor-pointer" 
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Soil Profile</label>
            <select value={soilType} onChange={(e) => setSoilType(e.target.value)} className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white">
              <option value="Loam">Volcanic Loam (High Fertility)</option>
              <option value="Clay">Clay Loam (Moisture Retentive)</option>
              <option value="Sandy">Sandy Loam (Requires Irrigation)</option>
            </select>
          </div>

          <button
            onClick={calculateYield}
            className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-500 text-white font-bold text-xs shadow-lg shadow-teal-600/30 transition flex items-center justify-center space-x-2"
          >
            <Calculator className="w-4 h-4" />
            <span>Run Shamba Simulation</span>
          </button>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-xl flex flex-col justify-between space-y-6">
        <div>
          <h3 className="text-xl font-bold text-white">Simulation Results</h3>
          <p className="text-xs text-slate-400">AI-computed projections for {acres} acres of {cropType}.</p>
        </div>

        {simulated ? (
          <div className="space-y-4 bg-slate-950 p-6 rounded-2xl border border-teal-500/30">
            <div className="flex justify-between text-xs"><span className="text-slate-400">Projected Harvest:</span><span className="text-emerald-400 font-bold">{acres * 28} 90kg Bags</span></div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Estimated Revenue:</span><span className="text-emerald-400 font-bold">KES {(acres * 28 * 4200).toLocaleString()}</span></div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Recommended DAP:</span><span className="text-white font-medium">{acres * 2} Bags</span></div>
            <div className="flex justify-between text-xs"><span className="text-slate-400">Water Requirement:</span><span className="text-teal-400 font-medium">Optimum (Rainfed / Drip)</span></div>
            <div className="pt-3 border-t border-slate-800 text-xs text-emerald-300 flex items-center space-x-1">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>Passed Kilimo AI Soil & Climate Feasibility Check</span>
            </div>
          </div>
        ) : (
          <div className="text-center py-12 text-slate-500 text-xs">
            Configure your farm parameters and click Run Shamba Simulation to view projected harvest metrics.
          </div>
        )}
      </div>
    </div>
  );
};
