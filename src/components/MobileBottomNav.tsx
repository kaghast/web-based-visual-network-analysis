import React from 'react';
import { ActiveTab } from '../types';
import { Network, BarChart3, Grid3X3, Table } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  setActiveTab,
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-2 flex items-center justify-around text-slate-400 shadow-2xl">
      <button
        onClick={() => setActiveTab('graph')}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
          activeTab === 'graph' ? 'text-indigo-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <Network className="w-5 h-5" />
        <span className="text-[10px]">Ağ Grafiği</span>
      </button>

      <button
        onClick={() => setActiveTab('stats')}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
          activeTab === 'stats' ? 'text-indigo-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <BarChart3 className="w-5 h-5" />
        <span className="text-[10px]">İstatistik</span>
      </button>

      <button
        onClick={() => setActiveTab('matrix')}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
          activeTab === 'matrix' ? 'text-indigo-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <Grid3X3 className="w-5 h-5" />
        <span className="text-[10px]">Matris</span>
      </button>

      <button
        onClick={() => setActiveTab('table')}
        className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
          activeTab === 'table' ? 'text-indigo-400 font-bold' : 'hover:text-slate-200'
        }`}
      >
        <Table className="w-5 h-5" />
        <span className="text-[10px]">Tablo</span>
      </button>
    </div>
  );
};
