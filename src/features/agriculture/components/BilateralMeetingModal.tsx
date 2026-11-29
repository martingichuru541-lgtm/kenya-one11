import React, { useState } from 'react';
import { X, Calendar, CheckCircle2, Globe2, Building } from 'lucide-react';
import { G2GCountry } from '../types';

interface BilateralMeetingModalProps {
  country: G2GCountry | null;
  onClose: () => void;
}

export const BilateralMeetingModal: React.FC<BilateralMeetingModalProps> = ({
  country,
  onClose
}) => {
  if (!country) return null;

  const [delegationLead, setDelegationLead] = useState('');
  const [delegationTitle, setDelegationTitle] = useState('');
  const [officialEmail, setOfficialEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [agenda, setAgenda] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-xl bg-[#06142a] border border-sky-500/40 rounded-2xl shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="px-6 py-4 bg-[#030d1e] border-b border-sky-800/60 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">{country.flagEmoji}</span>
            <div>
              <h3 className="text-base font-bold text-white font-['Space_Grotesk']">
                Schedule Bilateral Agricultural Consultation
              </h3>
              <p className="text-xs text-amber-300">{country.country} · {country.ministry}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-xs text-slate-300">
          {submitted ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-12 h-12 rounded-full bg-sky-950 border border-sky-400 flex items-center justify-center mx-auto text-sky-300">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-white">Bilateral Consultation Requested</h4>
              <p className="text-xs text-slate-300 max-w-sm mx-auto">
                Your diplomatic delegation request has been registered with the International Agricultural Cooperation Desk at the Ministry of Agriculture and Livestock Development, Nairobi.
              </p>
              <div className="pt-2">
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-semibold"
                >
                  Return to Gateway
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Delegation Head / Representative Name *
                </label>
                <input
                  type="text"
                  required
                  value={delegationLead}
                  onChange={(e) => setDelegationLead(e.target.value)}
                  placeholder="e.g. Counsellor / Agricultural Attache"
                  className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Official Diplomatic Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={delegationTitle}
                    onChange={(e) => setDelegationTitle(e.target.value)}
                    placeholder="e.g. First Secretary, Economic Affairs"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Diplomatic Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={officialEmail}
                    onChange={(e) => setOfficialEmail(e.target.value)}
                    placeholder="embassy@min.gov"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Proposed Consultation Date
                </label>
                <input
                  type="date"
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Proposed Bilateral Agenda / Strategic Focus *
                </label>
                <textarea
                  required
                  rows={3}
                  value={agenda}
                  onChange={(e) => setAgenda(e.target.value)}
                  placeholder="Specify mutual cooperation focus (e.g. Cold-Chain Sea Freight protocol, Seed genetics transfer, Joint Agri-Innovation grant)..."
                  className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-slate-500 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-lg bg-[#040d1f] text-slate-300 hover:text-white border border-sky-900/40"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold shadow-md shadow-sky-950/50"
                >
                  Submit Meeting Request
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
