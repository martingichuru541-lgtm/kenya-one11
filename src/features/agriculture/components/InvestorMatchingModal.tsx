import React from 'react';
import { X } from 'lucide-react';
import { InvestmentProject } from '../types';
import { Currency } from '../utils/formatters';
import { FuturisticInvestmentMatchmaker } from './FuturisticInvestmentMatchmaker';

interface InvestorMatchingModalProps {
  isOpen: boolean;
  onClose: () => void;
  currency: Currency;
  onSelectProject: (p: InvestmentProject) => void;
}

export const InvestorMatchingModal: React.FC<InvestorMatchingModalProps> = ({
  isOpen,
  onClose,
  currency,
  onSelectProject
}) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-y-auto bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-900/90 text-slate-400 hover:text-white border border-sky-800/60 shadow-lg"
          aria-label="Close matchmaker modal"
        >
          <X className="w-5 h-5" />
        </button>

        <FuturisticInvestmentMatchmaker
          currency={currency}
          onSelectProject={(proj) => {
            onSelectProject(proj);
            onClose();
          }}
        />
      </div>
    </div>
  );
};
