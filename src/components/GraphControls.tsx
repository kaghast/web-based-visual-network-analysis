import React, { useState } from 'react';
import { FilterState, GraphPhysicsConfig, NetworkMode, DegreeLevel } from '../types';
import { DEGREE_LEVEL_COLORS, TITLE_COLORS } from '../data/academicsData';
import { Search, Filter, Sliders, RotateCcw, ChevronDown, ChevronUp, GraduationCap, Building2, UserCheck, ShieldCheck, Globe } from 'lucide-react';

interface GraphControlsProps {
  filters: FilterState;
  setFilters: React.Dispatch<React.SetStateAction<FilterState>>;
  physics: GraphPhysicsConfig;
  setPhysics: React.Dispatch<React.SetStateAction<GraphPhysicsConfig>>;
  networkMode: NetworkMode;
  setNetworkMode: (mode: NetworkMode) => void;
  availableUniversities: string[];
  allTitles: string[];
  onResetFilters: () => void;
  className?: string;
}

export const GraphControls: React.FC<GraphControlsProps> = ({
  filters,
  setFilters,
  physics,
  setPhysics,
  networkMode,
  setNetworkMode,
  availableUniversities,
  allTitles,
  onResetFilters,
  className = '',
}) => {
  const [showPhysics, setShowPhysics] = useState(false);
  const [showUnis, setShowUnis] = useState(false);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFilters(prev => ({ ...prev, searchQuery: e.target.value }));
  };

  const toggleTitle = (title: string) => {
    setFilters(prev => {
      const exists = prev.titles.includes(title);
      return {
        ...prev,
        titles: exists ? prev.titles.filter(t => t !== title) : [...prev.titles, title],
      };
    });
  };

  const toggleUniversity = (uni: string) => {
    setFilters(prev => {
      const exists = prev.currentUniversities.includes(uni);
      return {
        ...prev,
        currentUniversities: exists
          ? prev.currentUniversities.filter(u => u !== uni)
          : [...prev.currentUniversities, uni],
      };
    });
  };

  const toggleDegreeLevel = (level: DegreeLevel) => {
    setFilters(prev => {
      const exists = prev.degreeLevels.includes(level);
      if (exists && prev.degreeLevels.length === 1) return prev; // Keep at least one level selected
      return {
        ...prev,
        degreeLevels: exists
          ? prev.degreeLevels.filter(d => d !== level)
          : [...prev.degreeLevels, level],
      };
    });
  };

  return (
    <div className={`bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-2xl p-4 text-slate-200 shadow-xl space-y-4 flex flex-col max-h-[85vh] overflow-y-auto custom-scrollbar ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-indigo-400" />
          <h2 className="text-sm font-semibold text-slate-100">Filtreleme & Kontroller</h2>
        </div>
        <button
          onClick={onResetFilters}
          className="text-xs text-slate-400 hover:text-indigo-400 flex items-center gap-1 transition-colors"
          title="Filtreleri Sıfırla"
        >
          <RotateCcw className="w-3 h-3" />
          Sıfırla
        </button>
      </div>

      {/* Network Mode Selection on Mobile/Small screens */}
      <div className="lg:hidden space-y-1">
        <label className="text-[11px] font-medium text-slate-400 uppercase tracking-wider block">
          Ağ Modu
        </label>
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
          <button
            onClick={() => setNetworkMode('bipartite')}
            className={`py-1.5 px-2 text-[11px] font-medium rounded-lg transition-all ${
              networkMode === 'bipartite' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400'
            }`}
          >
            Kişi - Üni
          </button>
          <button
            onClick={() => setNetworkMode('coeducation')}
            className={`py-1.5 px-2 text-[11px] font-medium rounded-lg transition-all ${
              networkMode === 'coeducation' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400'
            }`}
          >
            Ortak Mezun
          </button>
          <button
            onClick={() => setNetworkMode('university_flow')}
            className={`py-1.5 px-2 text-[11px] font-medium rounded-lg transition-all ${
              networkMode === 'university_flow' ? 'bg-indigo-600 text-white shadow' : 'text-slate-400'
            }`}
          >
            Akademik Akış
          </button>
        </div>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={filters.searchQuery}
          onChange={handleSearchChange}
          placeholder="İsim, üniversite veya bölüm ara..."
          className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
        />
      </div>

      {/* Degree Level Category Filter (Colorful Pastel Badges) */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
          Eğitim & Kurum Bağlantı Türleri (Bağ Rengi)
        </label>
        <div className="flex flex-wrap gap-1.5">
          {(['doktora', 'yuksek_lisans', 'lisans', 'calistigi_kurum'] as DegreeLevel[]).map(level => {
            const meta = DEGREE_LEVEL_COLORS[level];
            const isSelected = filters.degreeLevels.includes(level);
            return (
              <button
                key={level}
                onClick={() => toggleDegreeLevel(level)}
                className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  isSelected
                    ? 'border-transparent text-white shadow-sm'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
                style={{
                  backgroundColor: isSelected ? meta.color : undefined,
                }}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: meta.color }}
                />
                {meta.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Academic Title Filter */}
      <div className="space-y-2">
        <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
          <UserCheck className="w-3.5 h-3.5 text-sky-400" />
          Akademik Ünvanlar
        </label>
        <div className="flex flex-wrap gap-1.5">
          {allTitles.map(title => {
            const isSelected = filters.titles.includes(title);
            const titleColor = TITLE_COLORS[title] || '#64748B';
            return (
              <button
                key={title}
                onClick={() => toggleTitle(title)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-slate-800 text-slate-100 border-indigo-500/50 shadow-sm'
                    : 'bg-slate-950/50 border-slate-800/80 text-slate-400 hover:text-slate-300'
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: titleColor }}
                />
                {title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Quick Toggles (Alma Mater / Overseas) */}
      <div className="space-y-2 pt-1 border-t border-slate-800/80">
        <label className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
          Özel Kriterler
        </label>
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() =>
              setFilters(prev => ({ ...prev, onlyAlmaMater: !prev.onlyAlmaMater }))
            }
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all ${
              filters.onlyAlmaMater
                ? 'bg-indigo-950/80 border-indigo-500/60 text-indigo-200'
                : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            Kendi Okulu (Inbreeding)
          </button>

          <button
            onClick={() =>
              setFilters(prev => ({ ...prev, onlyOverseas: !prev.onlyOverseas }))
            }
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-medium transition-all ${
              filters.onlyOverseas
                ? 'bg-teal-950/80 border-teal-500/60 text-teal-200'
                : 'bg-slate-950/50 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Globe className="w-3.5 h-3.5 text-teal-400" />
            Yurtdışı Mezuniyeti
          </button>
        </div>
      </div>

      {/* Working University Collapsible Section */}
      <div className="border-t border-slate-800/80 pt-2">
        <button
          onClick={() => setShowUnis(!showUnis)}
          className="w-full flex items-center justify-between text-xs font-semibold text-slate-300 hover:text-white py-1"
        >
          <span className="flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5 text-emerald-400" />
            Çalışılan Üniversiteler ({filters.currentUniversities.length || 'Tümü'})
          </span>
          {showUnis ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showUnis && (
          <div className="mt-2 space-y-1 max-h-40 overflow-y-auto custom-scrollbar p-1 bg-slate-950/80 rounded-xl border border-slate-800">
            {availableUniversities.map(uni => {
              const isChecked = filters.currentUniversities.includes(uni);
              return (
                <label
                  key={uni}
                  className="flex items-center gap-2 px-2 py-1 hover:bg-slate-800/50 rounded text-xs text-slate-300 cursor-pointer select-none"
                >
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleUniversity(uni)}
                    className="rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-0 w-3.5 h-3.5"
                  />
                  <span className="truncate">{uni}</span>
                </label>
              );
            })}
          </div>
        )}
      </div>

      {/* Physics Controls Collapsible */}
      <div className="border-t border-slate-800/80 pt-2">
        <button
          onClick={() => setShowPhysics(!showPhysics)}
          className="w-full flex items-center justify-between text-xs font-semibold text-slate-300 hover:text-white py-1"
        >
          <span className="flex items-center gap-1.5">
            <Sliders className="w-3.5 h-3.5 text-purple-400" />
            Fizik & Simülasyon Ayarları
          </span>
          {showPhysics ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
        </button>

        {showPhysics && (
          <div className="mt-2 space-y-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs">
            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Düğüm İtme Gücü (Repulsion)</span>
                <span>{physics.chargeStrength}</span>
              </div>
              <input
                type="range"
                min="-600"
                max="-50"
                step="20"
                value={physics.chargeStrength}
                onChange={e =>
                  setPhysics(prev => ({ ...prev, chargeStrength: Number(e.target.value) }))
                }
                className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Bağ Uzaklığı (Link Distance)</span>
                <span>{physics.linkDistance}px</span>
              </div>
              <input
                type="range"
                min="30"
                max="250"
                step="10"
                value={physics.linkDistance}
                onChange={e =>
                  setPhysics(prev => ({ ...prev, linkDistance: Number(e.target.value) }))
                }
                className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded"
              />
            </div>

            <div>
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Çarpışma Yarıçapı (Collision)</span>
                <span>{physics.collideRadius}px</span>
              </div>
              <input
                type="range"
                min="10"
                max="50"
                step="2"
                value={physics.collideRadius}
                onChange={e =>
                  setPhysics(prev => ({ ...prev, collideRadius: Number(e.target.value) }))
                }
                className="w-full accent-indigo-500 h-1.5 bg-slate-800 rounded"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
