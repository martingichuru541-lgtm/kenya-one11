import React, { useState } from 'react';
import {
  X,
  FileCheck2,
  CheckCircle2,
  Send,
  Building,
  Globe2,
  Upload,
  AlertCircle,
  Copy,
  Check
} from 'lucide-react';
import { AgriculturalSector, PartnershipProposal } from '../types';

interface ProposalSubmissionModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultType?: string;
  defaultData?: any;
  onSubmitSuccess: (newProposal: PartnershipProposal) => void;
}

export const ProposalSubmissionModal: React.FC<ProposalSubmissionModalProps> = ({
  isOpen,
  onClose,
  defaultType = 'International Agribusiness',
  defaultData,
  onSubmitSuccess
}) => {
  if (!isOpen) return null;

  const [orgName, setOrgName] = useState(defaultData?.sponsor || defaultData?.lead || '');
  const [country, setCountry] = useState(defaultData?.country || '');
  const [entityType, setEntityType] = useState<string>(
    defaultType.includes('Government') ? 'Foreign Government' :
    defaultType.includes('Investor') || defaultType.includes('DFI') ? 'Development Finance Institution' :
    defaultType.includes('County') ? 'County Government' :
    defaultType.includes('Youth') ? 'Youth-led Enterprise' :
    'Private Agribusiness'
  );
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [partnershipType, setPartnershipType] = useState(
    defaultData?.title || defaultData?.window || defaultData?.projectName || 'Strategic Agricultural Investment & Value Addition'
  );
  const [sector, setSector] = useState<AgriculturalSector>('Coffee Value Addition');
  const [description, setDescription] = useState('');
  const [estimatedFundingUSD, setEstimatedFundingUSD] = useState<number>(defaultData?.capex || 10000000);
  const [expectedOutcomes, setExpectedOutcomes] = useState('');
  const [preferredContact, setPreferredContact] = useState('Official Video Consultation & Virtual Data Room');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const sectors: AgriculturalSector[] = [
    'Dairy & Milk Processing',
    'Coffee Value Addition',
    'Tea Processing & Specialty',
    'Floriculture & Horticulture',
    'Irrigation & Commercial Farming',
    'Grain Storage & Silos',
    'Cold-Chain & Logistics',
    'Fertilizer & Animal Feeds',
    'Farm Machinery & Assembly',
    'Renewable Energy & Biogas',
    'Aquaculture & Livestock',
    'Agritech & AI Platforms',
    'Export Aggregation Hubs',
    'Research & Innovation Parks'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const prefix = entityType.includes('Government') ? 'G2G' :
                   entityType.includes('Youth') ? 'YTH' :
                   entityType.includes('Development') ? 'DFI' : 'INT';
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const refCode = `KAG-2026-${prefix}-${randomNum}`;

    const newProposal: PartnershipProposal = {
      referenceNumber: refCode,
      organizationName: orgName,
      country: country || 'Kenya',
      entityType: entityType as any,
      contactPerson,
      email,
      partnershipType,
      sector,
      projectDescription: description,
      estimatedFundingUSD,
      expectedOutcomes,
      submissionDate: new Date().toISOString().split('T')[0],
      status: 'SUBMITTED',
      statusHistory: [
        {
          status: 'SUBMITTED',
          date: new Date().toISOString().split('T')[0],
          remarks: 'Official digital proposal received via Kenya Agriculture Gateway portal. Inqueue for Secretariat compliance triage.'
        }
      ],
      assignedSpecialist: 'Agribusiness Advisory Secretariat (Triage)',
      nextMilestone: 'Compliance & preliminary eligibility review within 5 business days'
    };

    setSubmittedRef(refCode);
    onSubmitSuccess(newProposal);
  };

  const handleCopy = () => {
    if (submittedRef) {
      navigator.clipboard.writeText(submittedRef);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6">
      <div className="relative w-full max-w-3xl bg-[#06142a] border border-sky-500/40 rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-[#040d1f] border-b border-sky-800/60 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-900/60 border border-sky-600/40 flex items-center justify-center text-amber-300">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-['Space_Grotesk']">
                Submit Agricultural Partnership Proposal
              </h3>
              <p className="text-xs text-sky-300/80">
                Official Gateway Portal for Foreign Governments, DFIs, Investors &amp; Kenyan Sponsors
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-sky-900/40 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form or Confirmation */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 text-xs text-slate-300">
          {submittedRef ? (
            /* Success confirmation screen */
            <div className="py-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-blue-900/80 border-2 border-sky-400 flex items-center justify-center mx-auto text-sky-300">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="space-y-2">
                <h4 className="text-2xl font-bold text-white font-['Space_Grotesk']">
                  Proposal Submitted Successfully
                </h4>
                <p className="text-sm text-sky-200 max-w-lg mx-auto">
                  Your agricultural partnership proposal has been registered on the national gateway and assigned to the statutory diligence secretariat.
                </p>
              </div>

              {/* Reference Number Card */}
              <div className="max-w-md mx-auto p-4 rounded-xl bg-[#071833] border border-amber-400/50 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider text-left">
                    Your Tracking Reference Number
                  </div>
                  <div className="text-xl font-bold font-mono text-amber-300">
                    {submittedRef}
                  </div>
                </div>

                <button
                  onClick={handleCopy}
                  className="px-3 py-1.5 rounded-lg bg-blue-700 hover:bg-blue-600 text-white font-medium text-xs flex items-center gap-1.5 transition-colors"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-sky-300" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'Copied' : 'Copy Ref'}</span>
                </button>
              </div>

              <p className="text-xs text-slate-400 max-w-lg mx-auto leading-relaxed">
                You can track this application at any time using the 9-stage tracker in Section I. An official acknowledgement has been logged in the Gateway Secretariat registry.
              </p>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-blue-700 hover:bg-blue-600 shadow-md transition-all"
                >
                  Close &amp; View in Pipeline Tracker
                </button>
              </div>
            </div>
          ) : (
            /* Proposal Input Form */
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Organization / Entity Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={orgName}
                    onChange={(e) => setOrgName(e.target.value)}
                    placeholder="e.g. Ministry of Agriculture, Netherlands / AgDevco / KTDA"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Country of Incorporation / Mission *
                  </label>
                  <input
                    type="text"
                    required
                    value={country}
                    onChange={(e) => setCountry(e.target.value)}
                    placeholder="e.g. Germany, UAE, United States, Kenya"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Organization Category *
                  </label>
                  <select
                    value={entityType}
                    onChange={(e) => setEntityType(e.target.value)}
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 focus:outline-none focus:border-sky-400 cursor-pointer"
                  >
                    <option value="Foreign Government">Foreign Government / Bilateral</option>
                    <option value="Development Finance Institution">Development Finance Institution (DFI)</option>
                    <option value="Sovereign Wealth Fund">Sovereign Wealth Fund</option>
                    <option value="Private Agribusiness">Private Agribusiness Corporation</option>
                    <option value="Impact Fund">Impact Fund / Climate Capital</option>
                    <option value="County Government">Kenyan County Government</option>
                    <option value="Cooperative">Farmer Cooperative Union</option>
                    <option value="Youth-led Enterprise">Youth-led Agricultural Enterprise</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Contact Person Name &amp; Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Amb. Jane Smith / Investment Director"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Official Email *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="official@entity.gov / .org / .com"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Proposed Partnership Initiative Title *
                  </label>
                  <input
                    type="text"
                    required
                    value={partnershipType}
                    onChange={(e) => setPartnershipType(e.target.value)}
                    placeholder="e.g. Modern Dairy Cold-Chain Facility Concession"
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Target Agricultural Sector *
                  </label>
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value as any)}
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 focus:outline-none focus:border-sky-400 cursor-pointer"
                  >
                    {sectors.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Estimated Investment / Funding Range (USD) *
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    required
                    min={50000}
                    step={100000}
                    value={estimatedFundingUSD}
                    onChange={(e) => setEstimatedFundingUSD(Number(e.target.value))}
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 focus:outline-none focus:border-sky-400"
                  />
                  <span className="text-amber-300 font-bold shrink-0">
                    ${(estimatedFundingUSD / 1000000).toFixed(2)}M USD
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Project Description &amp; Technical Scope *
                </label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Summarize the core technical model, land/infrastructure footprint, and counterpart expectations..."
                  className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  Expected Economic, Export &amp; Smallholder Outcomes *
                </label>
                <textarea
                  required
                  rows={2}
                  value={expectedOutcomes}
                  onChange={(e) => setExpectedOutcomes(e.target.value)}
                  placeholder="Anticipated direct employment, youth participation, export volume or carbon mitigation..."
                  className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 placeholder-sky-700 focus:outline-none focus:border-sky-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Preferred Consultation Format
                  </label>
                  <select
                    value={preferredContact}
                    onChange={(e) => setPreferredContact(e.target.value)}
                    className="w-full px-3 py-2 bg-[#040d1f] border border-sky-800 rounded-lg text-sky-100 focus:outline-none focus:border-sky-400 cursor-pointer"
                  >
                    <option value="Official Video Consultation & Virtual Data Room">Virtual Video Consultation &amp; Data Room</option>
                    <option value="Diplomatic Mission In-Person Nairobi">Diplomatic Embassy Liaison in Nairobi</option>
                    <option value="County Field Delegation Visit">County Government On-Site Inspection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    Supporting Documents / Concept Note
                  </label>
                  <div className="border border-dashed border-sky-800 rounded-lg p-2.5 text-center text-slate-400 hover:border-sky-500 cursor-pointer transition-colors flex items-center justify-center gap-2">
                    <Upload className="w-4 h-4 text-sky-400" />
                    <span>Attach Concept Note / PIM (PDF / Word)</span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-sky-800/60 flex items-center justify-between gap-4">
                <span className="text-[11px] text-slate-400">
                  Submissions are reviewed under official civil service confidentiality protocols.
                </span>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-sky-600 to-blue-700 hover:from-sky-500 hover:to-blue-600 shadow-lg shadow-sky-950/60 flex items-center gap-2 transition-all"
                >
                  <Send className="w-4 h-4 text-amber-300" />
                  <span>Submit to Gateway Secretariat</span>
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
