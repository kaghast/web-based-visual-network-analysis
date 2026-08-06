import React, { useState, useMemo, useRef } from 'react';
import { ACADEMIC_RECORDS } from './data/academicsData';
import { ActiveTab, FilterState, GraphPhysicsConfig, NetworkMode, NetworkNode } from './types';
import { filterRecords, buildGraphData } from './utils/networkUtils';
import { Navbar } from './components/Navbar';
import { GraphControls } from './components/GraphControls';
import { NetworkGraph, NetworkGraphHandle } from './components/NetworkGraph';
import { NodeDetailDrawer } from './components/NodeDetailDrawer';
import { StatisticsView } from './components/StatisticsView';
import { MatrixView } from './components/MatrixView';
import { TableView } from './components/TableView';
import { MobileBottomNav } from './components/MobileBottomNav';
import { Filter, SlidersHorizontal, Layers, RotateCcw } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('graph');
  const [networkMode, setNetworkMode] = useState<NetworkMode>('bipartite');
  const [selectedNode, setSelectedNode] = useState<NetworkNode | null>(null);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);

  const graphRef = useRef<NetworkGraphHandle>(null);

  // Default Filter State
  const initialFilters: FilterState = {
    searchQuery: '',
    titles: [],
    currentUniversities: [],
    educationUniversities: [],
    degreeLevels: ['doktora', 'yuksek_lisans', 'lisans', 'calistigi_kurum'],
    onlyAlmaMater: false,
    onlyOverseas: false,
  };

  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // Default Graph Physics
  const [physics, setPhysics] = useState<GraphPhysicsConfig>({
    chargeStrength: -220,
    linkDistance: 110,
    collideRadius: 22,
    centerStrength: 0.8,
  });

  // Extract distinct working universities and titles for dropdowns
  const availableUniversities = useMemo(() => {
    const set = new Set<string>();
    ACADEMIC_RECORDS.forEach(r => set.add(r.normalizedUniversity));
    return Array.from(set).sort();
  }, []);

  const allTitles = useMemo(() => {
    const set = new Set<string>();
    ACADEMIC_RECORDS.forEach(r => set.add(r.title));
    return Array.from(set);
  }, []);

  // Filtered dataset
  const filteredRecords = useMemo(() => {
    return filterRecords(ACADEMIC_RECORDS, filters);
  }, [filters]);

  // Network graph calculation
  const graphData = useMemo(() => {
    return buildGraphData(filteredRecords, networkMode, filters);
  }, [filteredRecords, networkMode, filters]);

  const handleResetFilters = () => {
    setFilters(initialFilters);
    setSelectedNode(null);
  };

  const handleExportPNG = () => {
    graphRef.current?.exportPNG();
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col antialiased selection:bg-indigo-500 selection:text-white pb-16 md:pb-0">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        networkMode={networkMode}
        setNetworkMode={setNetworkMode}
        totalAcademics={ACADEMIC_RECORDS.length}
        filteredCount={filteredRecords.length}
        onExportPNG={handleExportPNG}
        onResetFilters={handleResetFilters}
      />

      {/* Main View Area */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {activeTab === 'graph' && (
          <div className="flex-1 relative flex flex-col lg:flex-row h-[calc(100vh-61px)]">
            {/* Sidebar Controls (Desktop) */}
            <aside className="hidden lg:block w-80 p-4 border-r border-slate-800/80 bg-slate-950/80 z-20 overflow-y-auto custom-scrollbar flex-shrink-0">
              <GraphControls
                filters={filters}
                setFilters={setFilters}
                physics={physics}
                setPhysics={setPhysics}
                networkMode={networkMode}
                setNetworkMode={setNetworkMode}
                availableUniversities={availableUniversities}
                allTitles={allTitles}
                onResetFilters={handleResetFilters}
              />
            </aside>

            {/* Mobile Filter Toggle Button */}
            <div className="lg:hidden p-2 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs z-20">
              <button
                onClick={() => setShowMobileSidebar(!showMobileSidebar)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 text-white font-medium shadow"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filtrele & Ayarlar
              </button>

              <div className="text-slate-400">
                {filteredRecords.length} / {ACADEMIC_RECORDS.length} Akademisyen
              </div>
            </div>

            {/* Mobile Filter Slide-over Drawer */}
            {showMobileSidebar && (
              <div className="lg:hidden fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm p-4 overflow-y-auto">
                <div className="flex justify-end mb-2">
                  <button
                    onClick={() => setShowMobileSidebar(false)}
                    className="p-2 bg-slate-800 text-slate-300 rounded-xl font-bold"
                  >
                    Kapat ✕
                  </button>
                </div>
                <GraphControls
                  filters={filters}
                  setFilters={setFilters}
                  physics={physics}
                  setPhysics={setPhysics}
                  networkMode={networkMode}
                  setNetworkMode={setNetworkMode}
                  availableUniversities={availableUniversities}
                  allTitles={allTitles}
                  onResetFilters={handleResetFilters}
                />
              </div>
            )}

            {/* Network Canvas */}
            <div className="flex-1 relative w-full h-full bg-slate-950 overflow-hidden">
              <NetworkGraph
                ref={graphRef}
                nodes={graphData.nodes}
                links={graphData.links}
                physics={physics}
                networkMode={networkMode}
                selectedNode={selectedNode}
                onSelectNode={setSelectedNode}
              />

              {/* Node Detail Drawer */}
              <NodeDetailDrawer
                node={selectedNode}
                allNodes={graphData.nodes}
                onClose={() => setSelectedNode(null)}
                onSelectNode={setSelectedNode}
              />
            </div>
          </div>
        )}

        {activeTab === 'stats' && <StatisticsView records={filteredRecords} />}
        {activeTab === 'matrix' && <MatrixView records={filteredRecords} />}
        {activeTab === 'table' && <TableView records={filteredRecords} />}
      </main>

      {/* Mobile Navigation Bar at bottom */}
      <MobileBottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
