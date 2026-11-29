import React from 'react';
import { App as LostFoundApp } from '../features/lostfound/App';

export const LostFoundView: React.FC = () => {
  return (
    <div className="w-full min-h-screen bg-slate-950 text-white relative">
      <LostFoundApp />
    </div>
  );
};
