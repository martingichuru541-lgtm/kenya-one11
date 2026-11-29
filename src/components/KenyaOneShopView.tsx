import React from 'react';
import KenyaOneShopApp from '../features/kenyaoneshop/App';
import { GlassPanel } from './GlassPanel';

export const KenyaOneShopView: React.FC = () => {
  return (
    <div className="w-full min-h-[calc(100vh-80px)] glass-dashboard-bg text-white p-4 sm:p-8">
      <GlassPanel className="overflow-hidden">
        <KenyaOneShopApp />
      </GlassPanel>
    </div>
  );
};
