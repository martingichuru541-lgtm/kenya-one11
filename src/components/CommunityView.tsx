import React, { useEffect, useState } from 'react';
import { Users, Utensils, Activity, Calendar, QrCode, Sparkles } from 'lucide-react';
import { Recipe, Workout, EventItem } from '../types';
import { FrontChefView } from './FrontChefView';

interface CommunityViewProps {
  onOpenPayment: (serviceName: string, amount: string) => void;
  onOpenAI: () => void;
}

export const CommunityView: React.FC<CommunityViewProps> = ({ onOpenPayment, onOpenAI }) => {
  const [activeTab, setActiveTab] = useState<'recipes' | 'fitness' | 'events'>('recipes');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [fitness, setFitness] = useState<{ workouts: Workout[]; nutritionLog: any[] }>({ workouts: [], nutritionLog: [] });
  const [events, setEvents] = useState<EventItem[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<EventItem | null>(null);

  useEffect(() => {
    fetch('/api/recipes').then(res => res.json()).then(data => setRecipes(data)).catch(err => console.error(err));
    fetch('/api/fitness').then(res => res.json()).then(data => setFitness(data)).catch(err => console.error(err));
    fetch('/api/community').then(res => res.json()).then(data => setEvents(data.events || [])).catch(err => console.error(err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-950/40 via-slate-900 to-slate-950 border border-purple-500/20 rounded-3xl p-8 sm:p-12 shadow-2xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-xs font-semibold">
          <Users className="w-4 h-4" />
          <span>Community, Food & Fitness Hub</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight">FostChef Recipes, Iten Fitness & Events</h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          Integrated FostChef culinary recipes, High-Altitude fitness routines, local nutrition tracking, and community event ticketing with QR codes.
        </p>

        {/* Sub Navigation */}
        <div className="flex items-center space-x-3 pt-4">
          <button
            onClick={() => setActiveTab('recipes')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition flex items-center space-x-2 ${
              activeTab === 'recipes' 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Utensils className="w-4 h-4" />
            <span>FostChef Recipes</span>
          </button>

          <button
            onClick={() => setActiveTab('fitness')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition flex items-center space-x-2 ${
              activeTab === 'fitness' 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Activity className="w-4 h-4" />
            <span>Fitness & Iten Wellness</span>
          </button>

          <button
            onClick={() => setActiveTab('events')}
            className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition flex items-center space-x-2 ${
              activeTab === 'events' 
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30' 
                : 'bg-slate-900 text-slate-300 border border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Calendar className="w-4 h-4" />
            <span>Events & QR Tickets</span>
          </button>
        </div>
      </div>

      {activeTab === 'recipes' && (
        <div className="-mt-6 -mx-4 sm:-mx-6 lg:-mx-8">
          <FrontChefView />
        </div>
      )}

      {/* Tab 2: Fitness & Wellness */}
      {activeTab === 'fitness' && (
        <div className="space-y-8">
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-white">Iten High-Altitude & Swahili Wellness Routines</h3>
            <p className="text-xs text-slate-400">Train like a Kenyan champion with expert stamina routines and local nutrition logging.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {fitness.workouts.map((w, idx) => (
              <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400">
                      {w.level}
                    </span>
                    <span className="text-xs text-emerald-400 font-bold">{w.calories}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">{w.title}</h4>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div>Duration: <span className="text-white font-medium">{w.duration}</span></div>
                    <div>Focus: <span className="text-white font-medium">{w.focus}</span></div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenPayment(`Fitness Program: ${w.title}`, 'KES 800')}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold shadow-lg shadow-purple-600/30 transition"
                >
                  Start Workout Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Events & QR Tickets */}
      {activeTab === 'events' && (
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Upcoming Events & Instant QR Code Ticketing</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((e) => (
              <div key={e.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-400">
                      {e.category}
                    </span>
                    <span className="text-xs font-bold text-emerald-400">{e.price}</span>
                  </div>
                  <h4 className="text-lg font-bold text-white">{e.name}</h4>
                  <div className="text-xs text-slate-400 space-y-1">
                    <div>Date: <span className="text-white font-medium">{e.date}</span></div>
                    <div>Venue: <span className="text-white font-medium">{e.venue}</span></div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedEvent(e);
                    onOpenPayment(`Ticket: ${e.name}`, e.price);
                  }}
                  className="w-full py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold flex items-center justify-center space-x-2 shadow-lg shadow-purple-600/30 transition"
                >
                  <QrCode className="w-4 h-4" />
                  <span>Buy Ticket & Get QR Code</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
