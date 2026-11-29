import React from 'react';

export const HealthView: React.FC = () => {
  return (
    <div className="w-full h-[calc(100vh-80px)] bg-slate-950 flex flex-col relative overflow-hidden">
      <iframe
        src="/assets/aistudio/Paste_November_24__2026_-_10_04PM_7c119fdb"
        title="KENYAONE HEALTH Platform"
        className="w-full h-full border-0 bg-slate-950"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
      />
    </div>
  );
};
