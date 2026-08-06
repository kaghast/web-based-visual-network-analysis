import React, { useState } from 'react';
import { AcademicRecord } from '../types';
import { TITLE_COLORS } from '../data/academicsData';
import { Download, Search, ShieldCheck, Globe, GraduationCap, Building2 } from 'lucide-react';

interface TableViewProps {
  records: AcademicRecord[];
}

export const TableView: React.FC<TableViewProps> = ({ records }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filtered = records.filter(r => {
    if (!searchTerm.trim()) return true;
    const q = searchTerm.toLowerCase();
    return (
      r.name.toLowerCase().includes(q) ||
      r.university.toLowerCase().includes(q) ||
      r.title.toLowerCase().includes(q) ||
      r.phd.toLowerCase().includes(q) ||
      r.master.toLowerCase().includes(q) ||
      r.bachelor.toLowerCase().includes(q) ||
      r.bachelorDept.toLowerCase().includes(q)
    );
  });

  const downloadCSV = () => {
    const headers = ['Üniversite', 'Unvan', 'Ad Soyad', 'Doktora', 'Yuksek Lisans', 'Lisans', 'Lisans Bolum'];
    const rows = filtered.map(r => [
      `"${r.university}"`,
      `"${r.title}"`,
      `"${r.name}"`,
      `"${r.phd}"`,
      `"${r.master}"`,
      `"${r.bachelor}"`,
      `"${r.bachelorDept}"`
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'akademik_ag_verileri.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 text-slate-100 space-y-4">
      {/* Header & Controls */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Tabloda ara (Ad, üniversite, bölüm)..."
            className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-indigo-500 transition-colors"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          <div className="text-xs text-slate-400">
            Toplam <span className="font-bold text-indigo-400">{filtered.length}</span> Kayıt
          </div>

          <button
            onClick={downloadCSV}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shadow-md transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            CSV İndir
          </button>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-xs text-left border-collapse">
            <thead>
              <tr className="bg-slate-950/80 border-b border-slate-800 text-slate-300 font-semibold uppercase tracking-wider text-[11px]">
                <th className="p-3">Ad Soyad</th>
                <th className="p-3">Ünvan</th>
                <th className="p-3">Mevcut Kurum</th>
                <th className="p-3">Doktora (PhD)</th>
                <th className="p-3">Yüksek Lisans (MSc)</th>
                <th className="p-3">Lisans (BSc)</th>
                <th className="p-3">Lisans Bölümü</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {filtered.map(r => (
                <tr key={r.id} className="hover:bg-slate-800/40 transition-colors">
                  <td className="p-3 font-semibold text-slate-100 whitespace-nowrap flex items-center gap-1.5">
                    {r.name}
                    {r.isAlmaMaterStaff && (
                      <span title="Kendi Mezun Olduğu Okulda Görev Yapıyor">
                        <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
                      </span>
                    )}
                    {r.hasOverseasDegree && (
                      <span title="Yurtdışı Eğitimi Var">
                        <Globe className="w-3.5 h-3.5 text-teal-400" />
                      </span>
                    )}
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <span
                      className="px-2 py-0.5 rounded text-[10px] font-bold text-white"
                      style={{ backgroundColor: TITLE_COLORS[r.title] || '#64748B' }}
                    >
                      {r.title}
                    </span>
                  </td>
                  <td className="p-3 font-medium text-slate-300 whitespace-nowrap">
                    {r.university}
                  </td>
                  <td className="p-3 text-slate-300 whitespace-nowrap">{r.phd}</td>
                  <td className="p-3 text-slate-300 whitespace-nowrap">{r.master}</td>
                  <td className="p-3 text-slate-300 whitespace-nowrap">{r.bachelor}</td>
                  <td className="p-3 text-slate-400 max-w-xs truncate" title={r.bachelorDept}>
                    {r.bachelorDept}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
