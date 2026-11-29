import React, { useEffect, useState } from 'react';
import { ShoppingBag, Star, ShieldCheck, ArrowRight, Truck, Store, Wrench, ShoppingCart, Briefcase } from 'lucide-react';
import { Product } from '../types';
import { KenyaOneShopView } from './KenyaOneShopView';

interface MarketplaceViewProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
}

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({ onOpenPayment }) => {
  const [subTab, setSubTab] = useState<'marketplace' | 'services' | 'shop' | 'business'>('marketplace');
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/marketplace')
      .then(res => res.json())
      .then(data => {
        setProducts(data.products || []);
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
      <div className="bg-gradient-to-r from-red-950/40 via-slate-900 to-slate-950 border border-red-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-semibold">
              <ShoppingBag className="w-4 h-4" />
              <span>Multi-Vendor Global Commerce</span>
            </div>
            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">Kenyan Products, Craft & Global Export</h1>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              Shop authentic Kenyan AA coffee, Maasai artisan crafts, and Kisii soapstone sculptures with secure M-Pesa and Paystack multi-currency checkout.
            </p>
          </div>
        </div>

        {/* Secondary Navigation (Strictly Marketplace, Services, KenyaOne Shop, Business) */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 no-scrollbar pt-2 border-t border-slate-800">
          {[
            { id: 'marketplace', label: 'Marketplace', icon: <Store className="w-4 h-4" /> },
            { id: 'services', label: 'Services', icon: <Wrench className="w-4 h-4" /> },
            { id: 'shop', label: 'KenyaOne Shop', icon: <ShoppingCart className="w-4 h-4" /> },
            { id: 'business', label: 'Business', icon: <Briefcase className="w-4 h-4" /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSubTab(tab.id as any)}
              className={`px-4 py-2.5 rounded-xl text-xs font-bold transition flex items-center space-x-2 whitespace-nowrap ${
                subTab === tab.id
                  ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
                  : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      {subTab === 'shop' ? (
        <div className="-mt-6 -mx-4 sm:-mx-6 lg:-mx-8">
          <KenyaOneShopView />
        </div>
      ) : (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white">
              {subTab === 'marketplace' && 'Featured Kenyan Artisans & Exporters'}
              {subTab === 'services' && 'Professional & Commercial Services'}
              {subTab === 'business' && 'Verified Business Listings'}
            </h3>
            <span className="text-xs text-emerald-400 font-semibold flex items-center space-x-1"><Truck className="w-3.5 h-3.5" /><span>Nationwide & Global Delivery</span></span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.map((p) => (
              <div key={p.id} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-xl flex flex-col justify-between group">
                <div className="relative h-56 overflow-hidden">
                  <img 
                    src={p.image} 
                    alt={p.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-slate-950/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-emerald-400 border border-slate-700">
                    {p.category}
                  </div>
                </div>

                <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400 font-medium">{p.vendor}</span>
                      <span className="text-xs font-bold text-yellow-400 flex items-center space-x-1">
                        <Star className="w-3.5 h-3.5 fill-yellow-400" />
                        <span>{p.rating}</span>
                      </span>
                    </div>
                    <h4 className="text-base font-bold text-white">{p.name}</h4>
                    <div className="text-xl font-black text-emerald-400">{p.price}</div>
                  </div>

                  <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                    <span className="text-xs text-slate-500 flex items-center space-x-1"><ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /><span>Escrow Protected</span></span>
                    <button
                      onClick={() => onOpenPayment(p.name, p.price)}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-lg shadow-red-600/35 transition"
                    >
                      Buy Securely
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
