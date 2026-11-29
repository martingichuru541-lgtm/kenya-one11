import React, { useEffect, useState } from 'react';
import { X, CheckCircle2, FileSpreadsheet, Server, Layers } from 'lucide-react';

interface MigrationAuditModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MigrationAuditModal: React.FC<MigrationAuditModalProps> = ({ isOpen, onClose }) => {
  const [inventory, setInventory] = useState<any[]>([]);

  useEffect(() => {
    if (isOpen) {
      fetch('/api/audit-inventory')
        .then(res => res.json())
        .then(data => setInventory(data.inventory || []))
        .catch(err => console.error(err));
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-emerald-500/30 w-full max-w-4xl rounded-3xl shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Phase 1 — Application Migration Inventory & Audit</h3>
              <p className="text-xs text-slate-400">Complete audit of legacy AI Studio applications incorporated into KenyaOne</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Table */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 gap-4">
            {inventory.map((item) => (
              <div key={item.id} className="bg-slate-950/60 border border-slate-800 rounded-2xl p-5 space-y-3 hover:border-emerald-500/40 transition">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <h4 className="text-base font-bold text-white flex items-center space-x-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span>{item.name}</span>
                  </h4>
                  <span className="px-3 py-1 text-xs font-semibold bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20 w-fit">
                    {item.status}
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed">
                  <span className="font-semibold text-slate-400">Original Functionality:</span> {item.originalFunctionality}
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-slate-900 text-xs">
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Server className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                    <span><strong className="text-slate-300">Database & State:</strong> {item.dbRequirements}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-400">
                    <Layers className="w-4 h-4 text-teal-400 flex-shrink-0" />
                    <span><strong className="text-slate-300">Destination:</strong> {item.destination}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between">
          <p className="text-xs text-slate-400">Audit Status: All core applications successfully migrated into native KenyaOne architecture.</p>
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition shadow-lg shadow-emerald-600/30"
          >
            Close Audit Report
          </button>
        </div>

      </div>
    </div>
  );
};
