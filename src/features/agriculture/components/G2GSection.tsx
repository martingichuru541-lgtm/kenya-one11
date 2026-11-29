import React, { useState } from 'react';
import {
  Globe2,
  Building,
  CheckCircle2,
  FileText,
  Calendar,
  Send,
  ExternalLink,
  ShieldAlert,
  ChevronRight,
  Search,
  Filter,
  Users,
  Briefcase
} from 'lucide-react';
import { G2G_PARTNERS } from '../data/mockData';
import { G2GCountry } from '../types';

interface G2GSectionProps {
  onOpenProposalModal: (type?: string, defaultData?: any) => void;
  onRequestBilateralMeeting: (country: G2GCountry) => void;
}

export const G2GSection: React.FC<G2GSectionProps> = ({
  onOpenProposalModal,
  onRequestBilateralMeeting
}) => {
  const [selectedFocus, setSelectedFocus] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCountry, setSelectedCountry] = useState<G2GCountry | null>(G2G_PARTNERS[0]);

  const priorityFocusAreas = [
    'Food security and national food reserves',
    'Dairy development and livestock genetics',
    'Coffee and tea value addition',
    'Flower and horticultural exports',
    'Irrigation and water-efficient agriculture',
    'Agricultural mechanization',
    'Modern greenhouses and precision farming',
    'Agricultural research and technology transfer',
    'Cold-chain infrastructure and food storage',
    'Agricultural processing and manufacturing',
    'Fertilizer production and sustainable soil management',
    'Agricultural training and youth employment',
    'Climate-smart agriculture and renewable energy',
    'Agricultural exports and market access',
    'Digital agriculture and artificial intelligence'
  ];

  const filteredCountries = G2G_PARTNERS.filter((partner) => {
    const matchesSearch =
      partner.country.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.ministry.toLowerCase().includes(searchQuery.toLowerCase()) ||
      partner.agency.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFocus =
      selectedFocus === 'All' ||
      partner.cooperationFocus.some((focus) => focus.toLowerCase().includes(selectedFocus.toLowerCase()));

    return matchesSearch && matchesFocus;
  });

  return (
    <section id="g2g" className="py-20 bg-[#040c1e] border-t border-sky-900/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-sky-900/30">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
              <Globe2 className="w-4 h-4" />
              <span>Section A · International Government Partnerships</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
              Government-to-Government (G2G) Agricultural Cooperation
            </h2>
            <p className="mt-2 text-base text-sky-200/80 max-w-3xl">
              A sovereign diplomatic channel enabling authorized foreign government ministries, bilateral development agencies, and Kenyan state institutions to structure bilateral agricultural treaties, research exchanges, and food security programmes.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => onOpenProposalModal('Foreign Government Ministry')}
              className="px-4 py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 border border-sky-400/40 shadow-lg shadow-sky-950/60 transition-all flex items-center gap-2"
            >
              <Send className="w-3.5 h-3.5 text-amber-300" />
              <span>Submit G2G Proposal</span>
            </button>
          </div>
        </div>

        {/* Strategic Focus Grid (15 Areas) */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
              15 Priority Agricultural Cooperation Areas
            </h3>
            <span className="text-xs text-slate-400">Click to filter bilateral directory</span>
          </div>

          <div className="flex flex-wrap gap-1.5 pb-2">
            <button
              onClick={() => setSelectedFocus('All')}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedFocus === 'All'
                  ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50 shadow-sm'
                  : 'bg-[#071833] text-sky-300/80 hover:text-white hover:bg-sky-900/50 border border-sky-900/50'
              }`}
            >
              All Cooperation Areas
            </button>
            {priorityFocusAreas.map((area, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedFocus(area)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  selectedFocus === area
                    ? 'bg-amber-400/20 text-amber-300 border border-amber-400/50 shadow-sm'
                    : 'bg-[#071833] text-sky-300/80 hover:text-white hover:bg-sky-900/50 border border-sky-900/50'
                }`}
              >
                {area}
              </button>
            ))}
          </div>
        </div>

        {/* Directory & Interactive Dossier */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Countries List */}
          <div className="lg:col-span-5 space-y-3">
            <div className="relative">
              <Search className="w-4 h-4 text-sky-400 absolute left-3 top-3" />
              <input
                type="text"
                placeholder="Search partner country, ministry, or agency..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#091f3e]/80 border border-sky-800/60 rounded-lg text-xs text-sky-100 placeholder-sky-600 focus:outline-none focus:border-sky-400"
              />
            </div>

            <div className="space-y-2.5 max-h-[520px] overflow-y-auto pr-1">
              {filteredCountries.map((partner) => {
                const isSelected = selectedCountry?.id === partner.id;
                return (
                  <div
                    key={partner.id}
                    onClick={() => setSelectedCountry(partner)}
                    className={`p-4 rounded-xl cursor-pointer transition-all border ${
                      isSelected
                        ? 'bg-[#0d274f] border-amber-400/60 shadow-lg shadow-sky-950/80'
                        : 'bg-[#071833]/80 border-sky-900/60 hover:bg-[#0a2042] hover:border-sky-700/50'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <span className="text-2xl">{partner.flagEmoji}</span>
                        <div>
                          <h4 className="text-sm font-bold text-white">{partner.country}</h4>
                          <p className="text-[11px] text-sky-300/80">{partner.ministry}</p>
                        </div>
                      </div>
                      <span className="text-[11px] font-semibold text-amber-300">
                        {partner.activeProgrammes.length} Active
                      </span>
                    </div>

                    <div className="mt-3 flex flex-wrap gap-1 text-[11px] text-sky-400/80">
                      {partner.cooperationFocus.slice(0, 2).map((item, i) => (
                        <span key={i} className="text-[10px] text-slate-300">
                          {item} {i < 1 ? '·' : ''}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}

              {filteredCountries.length === 0 && (
                <div className="p-6 text-center text-xs text-slate-400 bg-sky-950/30 rounded-xl border border-sky-900">
                  No participating countries match the selected criteria.
                </div>
              )}
            </div>
          </div>

          {/* Detailed Sovereign Partner Dossier */}
          {selectedCountry && (
            <div className="lg:col-span-7 bg-[#0a1e3f] border border-sky-600/30 rounded-2xl p-6 sm:p-8 shadow-2xl relative">
              {/* Sovereign Partner Top Banner */}
              <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-sky-800/40">
                <div className="flex items-center gap-3">
                  <span className="text-4xl">{selectedCountry.flagEmoji}</span>
                  <div>
                    <h3 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                      {selectedCountry.country}
                    </h3>
                    <p className="text-xs text-amber-300 font-medium">{selectedCountry.ministry}</p>
                    <p className="text-xs text-sky-300/80">Lead Implementation: {selectedCountry.agency}</p>
                  </div>
                </div>

                <div className="flex flex-col items-end">
                  <div className="text-xs text-slate-400">Bilateral Pacts</div>
                  <div className="text-lg font-bold text-sky-300">
                    {selectedCountry.bilateralAgreementsCount} Formally Ratified
                  </div>
                </div>
              </div>

              {/* Verified Bilateral Programmes */}
              <div className="mt-6 space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Formally Ratified Cooperation Programmes
                </h4>

                <div className="space-y-3">
                  {selectedCountry.activeProgrammes.map((prog, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-[#071732] border border-sky-800/50 space-y-2"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-semibold text-sm text-white">{prog.name}</div>
                        <span className="text-xs font-bold text-amber-300">{prog.budgetUSD}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">{prog.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-[11px] text-sky-400 pt-1">
                        <span>Kenyan Counterpart: <strong className="text-sky-200">{prog.counterpart}</strong></span>
                        <span>·</span>
                        <span>Signed Year: <strong className="text-sky-200">{prog.signedYear}</strong></span>
                        <span>·</span>
                        <span className="text-sky-300 font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-sky-400" /> Status: {prog.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Open Cooperation Windows */}
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-2">
                  Open Bilateral Cooperation Windows &amp; Calls
                </h4>
                <div className="space-y-2">
                  {selectedCountry.openCooperationWindows.map((windowText, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between p-3 rounded-lg bg-[#06142a] border border-amber-500/20 text-xs text-sky-200"
                    >
                      <span>{windowText}</span>
                      <button
                        onClick={() => onOpenProposalModal('G2G Cooperation Window', { country: selectedCountry.country, window: windowText })}
                        className="text-amber-300 hover:text-amber-200 font-semibold text-[11px] flex items-center gap-1 hover:underline ml-2"
                      >
                        Apply / Inquire <ChevronRight className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Diplomatic Contact & Bilateral Meeting Request */}
              <div className="mt-8 pt-6 border-t border-sky-800/40 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-300">
                  <span className="text-slate-400">Accredited Diplomatic Desk: </span>
                  <span className="text-sky-200 font-medium">{selectedCountry.leadDiplomatContact}</span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => onRequestBilateralMeeting(selectedCountry)}
                    className="w-full sm:w-auto px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 border border-sky-500/30 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Calendar className="w-3.5 h-3.5 text-amber-300" />
                    <span>Request Bilateral Meeting</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Legal Disclaimer Rule as instructed */}
        <div className="mt-8 p-3 rounded-xl bg-[#030914] border border-sky-900/60 text-[11px] text-slate-400 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            <strong>Diplomatic Protocol Assurance:</strong> The platform does not imply that any foreign government has agreed to a partnership unless an official bilateral agreement or treaty has been formally ratified and gazetted.
          </span>
        </div>
      </div>
    </section>
  );
};
