import React from 'react';
import AgricultureApp from '../features/agriculture/App';

interface AgricultureViewProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
  onOpenAI: () => void;
}

export const AgricultureView: React.FC<AgricultureViewProps> = ({ onOpenPayment, onOpenAI }) => {
  return (
    <div className="w-full min-h-screen bg-[#1B2E43] text-white">
      <AgricultureApp />
    </div>
  );
};
