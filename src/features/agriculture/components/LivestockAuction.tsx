import React from 'react';
import { Activity } from 'lucide-react';

interface LivestockAuctionProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
}

export const LivestockAuction: React.FC<LivestockAuctionProps> = ({ onOpenPayment }) => {
  const livestockAuctions = [
    { id: 'live-1', animal: 'Boran Bull (Breeding Grade)', weight: '480 kg', location: 'Garissa Livestock Market', price: 'KES 85,000' },
    { id: 'live-2', animal: 'Galla Goat (Mature Buck)', weight: '55 kg', location: 'Kajiado County Auction', price: 'KES 18,500' },
    { id: 'live-3', animal: 'Friesian Dairy Cow (In-calf Heifer)', weight: '520 kg', location: 'Eldoret High-Altitude Farm', price: 'KES 140,000' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Livestock Auctions & Veterinary Registry</h3>
          <p className="text-xs text-slate-400">Certified livestock trading across pastoralist and dairy counties with veterinary health certificates.</p>
        </div>
        <span className="text-xs text-emerald-400 font-semibold">Inspected by Veterinary Directorate</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {livestockAuctions.map((l) => (
          <div key={l.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400">
                {l.location}
              </span>
              <h4 className="text-lg font-bold text-white">{l.animal}</h4>
              <div className="text-xs text-slate-400">Live Weight: <span className="text-white font-medium">{l.weight}</span></div>
              <div className="text-xl font-black text-emerald-400">{l.price}</div>
            </div>

            <button
              onClick={() => onOpenPayment(`Livestock Purchase: ${l.animal}`, l.price)}
              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-lg shadow-teal-600/30 transition"
            >
              Secure Livestock Purchase
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
