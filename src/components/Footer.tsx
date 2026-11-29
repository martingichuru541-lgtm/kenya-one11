import React from 'react';
import { ShieldCheck, Heart, Sparkles, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0b1a2e] text-slate-300 border-t border-white/15 pt-16 pb-12 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-[#0f243d]/40 via-transparent to-transparent pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1: Brand */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-teal-600 to-emerald-600 p-0.5 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <span className="text-lg font-black text-cyan-400">K1</span>
                </div>
              </div>
              <span className="text-xl font-black text-white tracking-tight">KENYAONE</span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Everything Kenya. One Platform. One AI. The complete digital front door uniting government services, agriculture, travel, hospitality, marketplace, and enterprise infrastructure.
            </p>
            <div className="flex items-center space-x-4 pt-2">
              <span className="inline-flex items-center space-x-1 text-xs text-cyan-300 bg-cyan-950/60 px-3 py-1 rounded-full border border-cyan-500/30">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Secure Daraja & Paystack Integration</span>
              </span>
            </div>
          </div>

          {/* Col 2: Government & Services */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Government</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="https://ecitizen.go.ke" target="_blank" rel="noreferrer" className="hover:text-cyan-400 flex items-center space-x-1 transition"><span>eCitizen Portal</span><ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://itax.kra.go.ke" target="_blank" rel="noreferrer" className="hover:text-cyan-400 flex items-center space-x-1 transition"><span>KRA iTax Services</span><ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://tims.ntsa.go.ke" target="_blank" rel="noreferrer" className="hover:text-cyan-400 flex items-center space-x-1 transition"><span>NTSA TIMS Transport</span><ExternalLink className="w-3 h-3" /></a></li>
              <li><a href="https://brs.go.ke" target="_blank" rel="noreferrer" className="hover:text-cyan-400 flex items-center space-x-1 transition"><span>Business Registry</span><ExternalLink className="w-3 h-3" /></a></li>
            </ul>
          </div>

          {/* Col 3: Ecosystem & Sectors */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Ecosystem</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Agriculture Gateway</span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">FostChef Food & Recipes</span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Fitness & Wellness Hub</span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Magical Kenya Travel</span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Multi-Vendor Marketplace</span></li>
            </ul>
          </div>

          {/* Col 4: KenyaOne AI & Support */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Intelligence</h4>
            <ul className="space-y-2 text-xs">
              <li><span className="hover:text-cyan-400 cursor-pointer flex items-center space-x-1 transition"><Sparkles className="w-3.5 h-3.5 text-amber-400" /><span>KenyaOne AI Assistant</span></span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Swahili & Sheng Support</span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Feature Proposal Portal</span></li>
              <li><span className="hover:text-cyan-400 cursor-pointer transition">Super Admin Control Room</span></li>
            </ul>
          </div>

        </div>

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-4 md:space-y-0">
          <p>© {new Date().getFullYear()} KenyaOne Ecosystem. Built with Google AI Studio & Gemini 2.5.</p>
          <div className="flex items-center space-x-1">
            <span>Proudly crafted for Kenya with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
            <span>by Senior Engineers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
