import React from 'react';

export const IntegrityView: React.FC = () => {
  return (
    <div className="w-full h-[calc(100vh-80px)] bg-slate-950 flex flex-col relative overflow-hidden">
      <iframe
        src="/assets/aistudio/Paste_November_24__2026_-_10_49PM_0fb2ecbc"
        title="KenyaOne Integrity Platform"
        className="w-full h-full border-0 bg-slate-950"
        sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-modals"
      />
    </div>
  );
};
