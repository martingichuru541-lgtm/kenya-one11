import React from 'react';
import { ShoppingBag, ShieldCheck, Truck } from 'lucide-react';

interface FarmersMarketplaceProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
}

export const FarmersMarketplace: React.FC<FarmersMarketplaceProps> = ({ onOpenPayment }) => {
  const marketplaceItems = [
    { id: 'prod-1', name: 'Certified Hybrid Maize Seed (DH04 - 10kg)', price: 'KES 3,800', supplier: 'Kenya Seed Company', stock: '450 bags' },
    { id: 'prod-2', name: 'DAP Fertilizer (50kg bag - Subsidized)', price: 'KES 2,500', supplier: 'NCPB National Depot', stock: '1,200 bags' },
    { id: 'prod-3', name: 'Solar-Powered Irrigation Water Pump (5HP)', price: 'KES 45,000', supplier: 'Future AgriTech EA', stock: '28 units' },
    { id: 'prod-4', name: 'Grade A Dairy Meal Feeds (50kg)', price: 'KES 2,850', supplier: 'Unga Farm Care', stock: '320 bags' }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-white">Farmers Marketplace & Inputs B2B Exchange</h3>
          <p className="text-xs text-slate-400">Direct procurement of certified seeds, subsidized fertilizers, and farm machinery.</p>
        </div>
        <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1">
          <Truck className="w-4 h-4" />
          <span>Nationwide County Delivery</span>
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {marketplaceItems.map((item) => (
          <div key={item.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-teal-500/10 text-teal-400">
                {item.supplier}
              </span>
              <h4 className="text-base font-bold text-white">{item.name}</h4>
              <div className="text-xl font-black text-emerald-400">{item.price}</div>
              <div className="text-xs text-slate-500">Available Stock: {item.stock}</div>
            </div>

            <button
              onClick={() => onOpenPayment(item.name, item.price)}
              className="w-full py-2.5 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-lg shadow-teal-600/30 transition"
            >
              Order & Pay via M-Pesa
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
