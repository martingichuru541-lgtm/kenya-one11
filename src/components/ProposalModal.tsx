import React, { useState } from 'react';
import { X, Lightbulb, Sparkles, Send, Loader2 } from 'lucide-react';

interface ProposalModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitted?: () => void;
}

export const ProposalModal: React.FC<ProposalModalProps> = ({ isOpen, onClose, onSubmitted }) => {
  const [title, setTitle] = useState('');
  const [submitter, setSubmitter] = useState('');
  const [sector, setSector] = useState('Agriculture');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim() || loading) return;

    setLoading(true);
    try {
      const res = await fetch('/api/proposals', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, submitter, sector, description })
      });
      const data = await res.json();
      if (data.success) {
        if (onSubmitted) onSubmitted();
        onClose();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-emerald-500/30 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden flex flex-col">
        
        <div className="px-6 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Lightbulb className="w-5 h-5 text-yellow-400" />
            <h3 className="text-base font-bold text-white">Submit Feature Proposal to KenyaOne AI</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Proposal Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Smart Irrigation IoT Sensor Integration for Counties"
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">Your Name / Title</label>
              <input
                type="text"
                value={submitter}
                onChange={(e) => setSubmitter(e.target.value)}
                placeholder="e.g. Jane Otieno (Kisumu)"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-slate-300">Ecosystem Sector</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-emerald-500 cursor-pointer"
              >
                <option value="Agriculture">Agriculture</option>
                <option value="Government">Government & eCitizen</option>
                <option value="Travel">Travel & Tourism</option>
                <option value="Marketplace">Marketplace & Commerce</option>
                <option value="Business">Business & Investment</option>
                <option value="Community">Community & Social</option>
                <option value="Transport">Transport & Mobility</option>
              </select>
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-300">Detailed Description & Benefits</label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe how this feature will benefit Kenyan citizens, businesses, or visitors..."
              className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-emerald-500 resize-none"
              required
            />
          </div>

          <div className="bg-emerald-950/40 border border-emerald-800/50 p-3 rounded-xl flex items-center space-x-3 text-xs text-emerald-300">
            <Sparkles className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <span>Submitted proposals are automatically parsed by KenyaOne AI and placed into the Super Admin review queue.</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-bold text-sm shadow-lg shadow-emerald-600/30 flex items-center justify-center space-x-2 transition"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>Submit Proposal to Admin</span>
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>
    </div>
  );
};
