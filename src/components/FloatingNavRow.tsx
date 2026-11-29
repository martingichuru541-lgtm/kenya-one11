import React from 'react';
import { NavigationTab } from '../types';
import { 
  Sprout, 
  ShoppingBag, 
  Users, 
  Building2, 
  Palmtree, 
  Briefcase, 
  Landmark 
} from 'lucide-react';

interface FloatingNavRowProps {
  currentTab: NavigationTab;
  onSelectTab: (tab: NavigationTab) => void;
}

export const FloatingNavRow: React.FC<FloatingNavRowProps> = ({ currentTab, onSelectTab }) => {
  const pills = [
    { label: 'Services', icon: <Sprout className="w-3.5 h-3.5 text-emerald-400" />, tab: 'agriculture' as NavigationTab },
    { label: 'Marketplace', icon: <ShoppingBag className="w-3.5 h-3.5 text-rose-400" />, tab: 'kenyaoneshop' as NavigationTab },
    { label: 'Community & Food', icon: <Users className="w-3.5 h-3.5 text-purple-400" />, tab: 'community' as NavigationTab },
    { label: 'Governance', icon: <Building2 className="w-3.5 h-3.5 text-teal-400" />, tab: 'government' as NavigationTab },
    { label: 'Tourism', icon: <Palmtree className="w-3.5 h-3.5 text-amber-400" />, tab: 'travel' as NavigationTab },
    { label: 'Jobs', icon: <Briefcase className="w-3.5 h-3.5 text-teal-400" />, tab: 'career' as NavigationTab },
    { label: 'Real Estate', icon: <Building2 className="w-3.5 h-3.5 text-emerald-300" />, tab: 'properties' as NavigationTab },
    { label: 'Agriculture', icon: <Sprout className="w-3.5 h-3.5 text-lime-300" />, tab: 'agriculture' as NavigationTab },
    { label: 'eServices', icon: <Landmark className="w-3.5 h-3.5 text-rose-300" />, tab: 'government' as NavigationTab },
  ];

  return (
    <div className="w-full bg-[#07111f]/60 backdrop-blur-xl border-b border-white/5 py-2.5 px-5 flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar gap-2.5 z-40 sticky top-16">
      {pills.map((pill) => {
        const isActive = currentTab === pill.tab;
        return (
          <button
            key={pill.label + pill.tab}
            onClick={() => onSelectTab(pill.tab)}
            className={`px-4 py-2 rounded-full text-xs font-medium backdrop-blur-xl border transition whitespace-nowrap flex items-center gap-2 flex-shrink-0 ${
              isActive
                ? 'bg-yellow-400 text-black font-bold border-yellow-400 shadow-[0_0_25px_rgba(250,204,21,0.5)]'
                : 'bg-white/10 border-white/15 text-white hover:bg-white/25 shadow-[0_4px_20px_rgba(14,165,233,0.2)] hover:shadow-[0_4px_30px_rgba(14,165,233,0.4)]'
            }`}
          >
            {pill.icon}
            <span>{pill.label}</span>
          </button>
        );
      })}
    </div>
  );
};
