import React from 'react';
import { NetworkNode } from '../types';
import { DEGREE_LEVEL_COLORS, TITLE_COLORS } from '../data/academicsData';
import { X, GraduationCap, Building2, User, Award, Globe, BookOpen, Share2, Sparkles, ExternalLink } from 'lucide-react';

interface NodeDetailDrawerProps {
  node: NetworkNode | null;
  allNodes: NetworkNode[];
  onClose: () => void;
  onSelectNode: (node: NetworkNode) => void;
}

export const NodeDetailDrawer: React.FC<NodeDetailDrawerProps> = ({
  node,
  allNodes,
  onClose,
  onSelectNode,
}) => {
  if (!node) return null;

  const isAcademic = node.type === 'academic';
  const rec = node.academicRecord;

  // Find connected academics/universities if it's a university or academic
  let connectedPeers: NetworkNode[] = [];
  if (!isAcademic) {
    // University node -> Find academics who graduated or work at this university
    connectedPeers = allNodes.filter(n => {
      if (n.type !== 'academic' || !n.academicRecord) return false;
      const r = n.academicRecord;
      return (
        r.normalizedUniversity === node.name ||
        r.normalizedPhd === node.name ||
        r.normalizedMaster === node.name ||
        r.normalizedBachelor === node.name
      );
    });
  } else if (rec) {
    // Academic node -> Find peers who share any graduation university
    connectedPeers = allNodes.filter(n => {
      if (n.id === node.id || n.type !== 'academic' || !n.academicRecord) return false;
      const r = n.academicRecord;
      return (
        r.normalizedPhd === rec.normalizedPhd ||
        r.normalizedMaster === rec.normalizedMaster ||
        r.normalizedBachelor === rec.normalizedBachelor ||
        r.normalizedUniversity === rec.normalizedUniversity
      );
    });
  }

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full sm:w-96 bg-slate-900/95 border-l border-slate-800 shadow-2xl backdrop-blur-xl flex flex-col transition-all duration-300 transform translate-x-0">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-xl flex items-center justify-center font-bold text-white text-xs shadow-md"
            style={{ backgroundColor: node.color || '#6366F1' }}
          >
            {isAcademic ? <User className="w-4 h-4" /> : <Building2 className="w-4 h-4" />}
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 line-clamp-1">{node.name}</h3>
            <span className="text-xs text-slate-400">
              {isAcademic ? `${node.title} • ${node.university}` : 'Üniversite Kurum Node'}
            </span>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-1.5 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-5 text-xs text-slate-200">
        {isAcademic && rec ? (
          <>
            {/* Quick Badges */}
            <div className="flex flex-wrap gap-2">
              <span
                className="px-2.5 py-1 rounded-lg text-white font-medium shadow-sm flex items-center gap-1"
                style={{ backgroundColor: TITLE_COLORS[rec.title] || '#64748B' }}
              >
                <Award className="w-3 h-3" />
                {rec.title}
              </span>

              {rec.isAlmaMaterStaff && (
                <span className="px-2.5 py-1 rounded-lg bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-medium flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-indigo-400" />
                  Kendi Okulu Kadrosunda
                </span>
              )}

              {rec.hasOverseasDegree && (
                <span className="px-2.5 py-1 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30 font-medium flex items-center gap-1">
                  <Globe className="w-3 h-3 text-teal-400" />
                  Yurtdışı Eğitimi Var
                </span>
              )}
            </div>

            {/* Current Institution */}
            <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-1">
              <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-emerald-400" />
                Mevcut Görev Yaptığı Kurum
              </div>
              <div className="font-semibold text-slate-100 text-sm">{rec.university}</div>
            </div>

            {/* Degree Timeline / Breakdown */}
            <div className="space-y-3">
              <h4 className="font-semibold text-slate-300 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <GraduationCap className="w-3.5 h-3.5 text-purple-400" />
                Akademik Eğitim Özgeçmişi
              </h4>

              <div className="space-y-2 border-l-2 border-slate-800 pl-3">
                {/* PhD */}
                <div className="relative space-y-0.5">
                  <span
                    className="absolute -left-[17px] top-1 w-2 h-2 rounded-full"
                    style={{ backgroundColor: DEGREE_LEVEL_COLORS.doktora.color }}
                  />
                  <div className="text-[10px] uppercase font-bold text-purple-400">Doktora (PhD)</div>
                  <div className="font-semibold text-slate-100">{rec.phd}</div>
                </div>

                {/* Master */}
                <div className="relative space-y-0.5 pt-2">
                  <span
                    className="absolute -left-[17px] top-3 w-2 h-2 rounded-full"
                    style={{ backgroundColor: DEGREE_LEVEL_COLORS.yuksek_lisans.color }}
                  />
                  <div className="text-[10px] uppercase font-bold text-teal-400">Yüksek Lisans (MSc)</div>
                  <div className="font-semibold text-slate-100">{rec.master}</div>
                </div>

                {/* Bachelor */}
                <div className="relative space-y-0.5 pt-2">
                  <span
                    className="absolute -left-[17px] top-3 w-2 h-2 rounded-full"
                    style={{ backgroundColor: DEGREE_LEVEL_COLORS.lisans.color }}
                  />
                  <div className="text-[10px] uppercase font-bold text-orange-400">Lisans (BSc)</div>
                  <div className="font-semibold text-slate-100">{rec.bachelor}</div>
                  <div className="text-[11px] text-slate-400 flex items-center gap-1 pt-0.5">
                    <BookOpen className="w-3 h-3 text-slate-500" />
                    {rec.bachelorDept}
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          /* University Details */
          <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="font-bold text-slate-100 text-sm">{node.name}</div>
            <div className="text-slate-400 text-xs">
              Toplam {connectedPeers.length} akademisyen bu üniversite ile eğitim veya kadro bağı taşımaktadır.
            </div>
          </div>
        )}

        {/* Connected Peers / Shared Alumni List */}
        <div className="space-y-2.5 pt-3 border-t border-slate-800">
          <div className="flex items-center justify-between">
            <h4 className="font-semibold text-slate-300 text-[11px] uppercase tracking-wider flex items-center gap-1">
              <Share2 className="w-3.5 h-3.5 text-indigo-400" />
              Bağlantılı Akademisyenler ({connectedPeers.length})
            </h4>
          </div>

          {connectedPeers.length === 0 ? (
            <p className="text-slate-500 text-xs italic">Bağlantılı akademisyen bulunamadı.</p>
          ) : (
            <div className="space-y-1.5 max-h-60 overflow-y-auto custom-scrollbar pr-1">
              {connectedPeers.map(peer => (
                <button
                  key={peer.id}
                  onClick={() => onSelectNode(peer)}
                  className="w-full text-left p-2 rounded-xl bg-slate-950/60 hover:bg-slate-800 border border-slate-800/80 hover:border-slate-700 transition-all flex items-center justify-between group"
                >
                  <div>
                    <div className="font-medium text-slate-200 group-hover:text-indigo-300">
                      {peer.name}
                    </div>
                    <div className="text-[10px] text-slate-400">
                      {peer.title} • {peer.university}
                    </div>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 flex-shrink-0" />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
