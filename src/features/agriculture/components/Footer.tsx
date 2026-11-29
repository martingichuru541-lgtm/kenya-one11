import React from 'react';
import {
  Globe2,
  ShieldCheck,
  Building,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Lock,
  ArrowUp
} from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#020612] border-t border-sky-900/60 text-xs text-slate-400">
      {/* Institutional Stakeholders Bar */}
      <div className="border-b border-sky-950/80 py-8 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-[11px] font-semibold uppercase tracking-wider text-sky-400 mb-4 text-center sm:text-left">
          Institutional Partners &amp; Regulatory Counterparts
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-[11px] text-slate-300">
          <div className="p-3 rounded-lg bg-[#071833] border border-sky-900/40">
            <div className="font-bold text-white">Ministry of Agriculture</div>
            <div className="text-[10px] text-slate-400">State Dept for Crop &amp; Livestock</div>
          </div>

          <div className="p-3 rounded-lg bg-[#071833] border border-sky-900/40">
            <div className="font-bold text-white">KenInvest</div>
            <div className="text-[10px] text-slate-400">Kenya Investment Authority</div>
          </div>

          <div className="p-3 rounded-lg bg-[#071833] border border-sky-900/40">
            <div className="font-bold text-white">AFA Kenya</div>
            <div className="text-[10px] text-slate-400">Agriculture &amp; Food Authority</div>
          </div>

          <div className="p-3 rounded-lg bg-[#071833] border border-sky-900/40">
            <div className="font-bold text-white">KALRO</div>
            <div className="text-[10px] text-slate-400">Agri &amp; Livestock Research</div>
          </div>

          <div className="p-3 rounded-lg bg-[#071833] border border-sky-900/40">
            <div className="font-bold text-white">KEPHIS</div>
            <div className="text-[10px] text-slate-400">Plant Health Inspectorate</div>
          </div>

          <div className="p-3 rounded-lg bg-[#071833] border border-sky-900/40">
            <div className="font-bold text-white">Council of Governors</div>
            <div className="text-[10px] text-slate-400">47 County Governments</div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-950 border border-amber-400/40 flex items-center justify-center shadow-lg shadow-sky-950/80">
              <Globe2 className="w-6 h-6 text-amber-300" />
            </div>
            <div>
              <div className="text-base font-bold text-white font-['Space_Grotesk'] tracking-tight">
                KENYA AGRICULTURE GATEWAY
              </div>
              <p className="text-[11px] text-amber-300 font-medium">
                Invest in Kenya Agriculture
              </p>
            </div>
          </div>

          <p className="text-slate-300 text-xs leading-relaxed max-w-sm">
            From Kenya's Farms to Global Opportunity. Connecting sovereign wealth funds, development finance institutions, international agribusinesses, and foreign governments with high-yield Kenyan agriculture.
          </p>

          <div className="space-y-1.5 text-[11px]">
            <div className="flex items-center gap-2 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>Kilimo House, Cathedral Road, P.O. Box 30028-00100, Nairobi, Kenya</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Mail className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>investments@kilimo.go.ke / partnerships@kenyagateway.go.ke</span>
            </div>
            <div className="flex items-center gap-2 text-slate-300">
              <Phone className="w-3.5 h-3.5 text-sky-400 shrink-0" />
              <span>+254 (0) 20 271 8870 / Diplomatic Desk: +254 (0) 20 271 9912</span>
            </div>
          </div>
        </div>

        {/* Column 2: Portals */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Investment Portals</h4>
          <ul className="space-y-1.5">
            <li>
              <button onClick={() => onNavigate('marketplace')} className="hover:text-sky-300 transition-colors">
                14-Sector Opportunities
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('g2g')} className="hover:text-sky-300 transition-colors">
                G2G Diplomatic Cooperation
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('investors')} className="hover:text-sky-300 transition-colors">
                DFI &amp; Investor Matching
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('ppp')} className="hover:text-sky-300 transition-colors">
                Strategic PPP Concessions
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('counties')} className="hover:text-sky-300 transition-colors">
                47 Counties Investment Map
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Trade & Innovation */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Trade &amp; Innovation</h4>
          <ul className="space-y-1.5">
            <li>
              <button onClick={() => onNavigate('trade')} className="hover:text-sky-300 transition-colors">
                Buyer Sourcing Requirements
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('trade')} className="hover:text-sky-300 transition-colors">
                KEPHIS Export Standards
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('innovation')} className="hover:text-sky-300 transition-colors">
                KALRO Technology Transfer
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('innovation')} className="hover:text-sky-300 transition-colors">
                Youth Agritech Challenge
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('diaspora')} className="hover:text-sky-300 transition-colors">
                Diaspora Agribusiness Desk
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Governance & Legal */}
        <div className="space-y-2.5">
          <h4 className="text-xs font-bold uppercase tracking-wider text-white">Governance &amp; Pipeline</h4>
          <ul className="space-y-1.5">
            <li>
              <button onClick={() => onNavigate('tracker')} className="hover:text-sky-300 transition-colors">
                Proposal Status Tracker (9-Stage)
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('dashboard')} className="hover:text-sky-300 transition-colors">
                Verified Capital Pipeline
              </button>
            </li>
            <li>
              <a href="https://ppp.treasury.go.ke" target="_blank" rel="noopener noreferrer" className="hover:text-sky-300 transition-colors flex items-center gap-1">
                <span>Kenya PPP Directorate</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              <a href="https://www.investkenya.go.ke" target="_blank" rel="noopener noreferrer" className="hover:text-sky-300 transition-colors flex items-center gap-1">
                <span>KenInvest Official Site</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </li>
            <li>
              <span className="text-amber-400 font-medium">Nairobi Dispute Arbitration (NCIA)</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Statutory Legal Disclaimer Notice as required */}
      <div className="border-t border-sky-950/90 py-6 px-4 sm:px-6 lg:px-8 bg-[#01040a]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div className="max-w-3xl leading-relaxed text-center md:text-left">
            <strong className="text-sky-200">Legal &amp; Regulatory Disclaimer:</strong> Kenya Agriculture Gateway serves as an institutional coordination portal connecting international investors with certified Kenyan agricultural assets. Indicative financial metrics (IRRs, payback periods, EBITDA) are model projections and do not constitute guaranteed commercial returns. No foreign sovereign partnership is presented as binding until official bilateral treaties or agreements have been duly gazetted under the Laws of Kenya.
          </div>

          <button
            onClick={scrollToTop}
            className="px-3 py-1.5 rounded-lg bg-[#071833] hover:bg-[#0a2042] text-sky-300 hover:text-white flex items-center gap-1.5 border border-sky-800 transition-colors shrink-0"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="max-w-7xl mx-auto mt-4 pt-4 border-t border-sky-950 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] text-slate-400">
          <div>
            © 2026 Kenya Agriculture Gateway · Ministry of Agriculture and Livestock Development, Government of Kenya. All Rights Reserved.
          </div>
          <div className="flex gap-4">
            <span className="hover:underline cursor-pointer">Statutory Privacy Policy</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Bilateral Information Security</span>
            <span>·</span>
            <span className="hover:underline cursor-pointer">Terms of International Access</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
