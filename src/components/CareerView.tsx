import React from 'react';
import JobsApp from '../features/jobs/App';
import { GlassPanel } from './GlassPanel';

export const CareerView: React.FC = () => {
  return (
    <div className="w-full min-h-[calc(100vh-80px)] glass-dashboard-bg text-white p-4 sm:p-8">
      <GlassPanel className="overflow-hidden">
        <JobsApp />
      </GlassPanel>
    </div>
  );
};
