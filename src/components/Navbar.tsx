import React from 'react';
import { ActiveTab, NetworkMode } from '../types';
import { Network, BarChart3, Grid3X3, Table, Sparkles, Download, RefreshCw } from 'lucide-react';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  networkMode: NetworkMode;
  setNetworkMode: (mode: NetworkMode) => void;
  totalAcademics: number;
  filteredCount: number;
  onExportPNG: () => void;
  onResetFilters: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  networkMode,
  setNetworkMode,
  totalAcademics,
  filteredCount,
  onExportPNG,
  onResetFilters,
}) => {
  return (
    <header className="bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-slate-100 sticky top-0 z-40 px-4 py-3 shadow-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Brand & Stats */}
        <div className="flex items-center justify-between w-full md:w-auto">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl shadow-lg text-white">
              <Network className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-base font-bold text-slate-100 tracking-tight flex items-center gap-2">
                Akademik Ağ Analizi
                <span className="text-xs font-normal px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                  D3.js Network
                </span>
              </h1>
              <p className="text-xs text-slate-400">
                BÖTE & Eğitim Teknolojileri Akademisyen Ağ Görselleştirmesi
              </p>
            </div>
          </div>

          {/* Quick Counter badge on mobile */}
          <div className="md:hidden text-xs bg-slate-800 px-2.5 py-1 rounded-full text-slate-300 border border-slate-700">
            <span className="font-semibold text-indigo-400">{filteredCount}</span> / {totalAcademics} Kisi
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center bg-slate-800/80 p-1 rounded-xl border border-slate-700/60 overflow-x-auto max-w-full">
          <button
            onClick={() => setActiveTab('graph')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              activeTab === 'graph'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            <Network className="w-3.5 h-3.5" />
            Ağ Grafiği
          </button>

          <button
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              activeTab === 'stats'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            İstatistikler
          </button>

          <button
            onClick={() => setActiveTab('matrix')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              activeTab === 'matrix'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            <Grid3X3 className="w-3.5 h-3.5" />
            İlişki Matrisi
          </button>

          <button
            onClick={() => setActiveTab('table')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
              activeTab === 'table'
                ? 'bg-indigo-600 text-white shadow'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
            }`}
          >
            <Table className="w-3.5 h-3.5" />
            Veri Tablosu
          </button>
        </div>

        {/* Network Mode Sub-selector (Visible when Graph tab is active) */}
        {activeTab === 'graph' && (
          <div className="hidden lg:flex items-center gap-1 bg-slate-950/50 p-1 rounded-xl border border-slate-800">
            <span className="text-[11px] font-medium text-slate-400 px-2 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-indigo-400" />
              Mod:
            </span>
            <button
              onClick={() => setNetworkMode('bipartite')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                networkMode === 'bipartite'
                  ? 'bg-purple-600/90 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Kişi ve Üniversiteler Arası Bağlar"
            >
              Kişi - Üni Ağı
            </button>
            <button
              onClick={() => setNetworkMode('coeducation')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                networkMode === 'coeducation'
                  ? 'bg-purple-600/90 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Aynı Üniversitede Okuyan Akademisyenler"
            >
              Ortak Mezuniyet
            </button>
            <button
              onClick={() => setNetworkMode('university_flow')}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all ${
                networkMode === 'university_flow'
                  ? 'bg-purple-600/90 text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Üniversiteler Arası Akademik Akış"
            >
              Akademik Akış
            </button>
          </div>
        )}

        {/* Action Buttons */}
        <div className="hidden md:flex items-center gap-2">
          <div className="text-xs bg-slate-800/80 px-3 py-1.5 rounded-lg text-slate-300 border border-slate-700/60">
            <span className="font-bold text-indigo-400">{filteredCount}</span> / {totalAcademics} Akademisyen
          </div>

          <button
            onClick={onResetFilters}
            className="p-1.5 text-slate-400 hover:text-slate-200 bg-slate-800/60 hover:bg-slate-800 rounded-lg border border-slate-700/50 transition-colors"
            title="Filtreleri Sıfırla"
          >
            <RefreshCw className="w-4 h-4" />
          </button>

          {activeTab === 'graph' && (
            <button
              onClick={onExportPNG}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-medium transition-colors"
              title="Grafiği Görsel Olarak İndir"
            >
              <Download className="w-3.5 h-3.5 text-teal-400" />
              Görsel
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
