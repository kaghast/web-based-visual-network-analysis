import React, { useState, useMemo } from 'react';
import { AcademicRecord } from '../types';
import { Grid3X3, ArrowRight, Info } from 'lucide-react';

interface MatrixViewProps {
  records: AcademicRecord[];
}

export const MatrixView: React.FC<MatrixViewProps> = ({ records }) => {
  const [degreeType, setDegreeType] = useState<'phd' | 'master' | 'bachelor'>('phd');

  // Distinct working universities (columns)
  const workingUnis = useMemo(() => {
    const set = new Set<string>();
    records.forEach(r => set.add(r.normalizedUniversity));
    return Array.from(set).sort();
  }, [records]);

  // Distinct degree origin universities (rows)
  const originUnis = useMemo(() => {
    const set = new Set<string>();
    records.forEach(r => {
      const origin = degreeType === 'phd' ? r.normalizedPhd : degreeType === 'master' ? r.normalizedMaster : r.normalizedBachelor;
      if (origin) set.add(origin);
    });
    return Array.from(set).sort();
  }, [records, degreeType]);

  // Compute cell counts: origin (row) x working (col)
  const matrixData = useMemo(() => {
    const counts: Record<string, Record<string, number>> = {};

    records.forEach(r => {
      const origin = degreeType === 'phd' ? r.normalizedPhd : degreeType === 'master' ? r.normalizedMaster : r.normalizedBachelor;
      const target = r.normalizedUniversity;

      if (!origin || !target) return;
      if (!counts[origin]) counts[origin] = {};
      counts[origin][target] = (counts[origin][target] || 0) + 1;
    });

    return counts;
  }, [records, degreeType]);

  // Max value for color scaling intensity
  const maxVal = useMemo(() => {
    let max = 1;
    Object.values(matrixData).forEach(row => {
      Object.values(row).forEach(val => {
        if (val > max) max = val;
      });
    });
    return max;
  }, [matrixData]);

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 text-slate-100 space-y-5">
      {/* Top Controller */}
      <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-lg flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-indigo-500/20 text-indigo-400 rounded-xl">
            <Grid3X3 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              Üniversiteler Arası Mezuniyet - Kadro Matrisi
            </h2>
            <p className="text-xs text-slate-400">
              Hangi üniversiteden mezun olan akademisyenlerin hangi kurumda kadrolu olduğunu gösteren geçiş matrisi.
            </p>
          </div>
        </div>

        {/* Degree selector buttons */}
        <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-medium">
          <button
            onClick={() => setDegreeType('phd')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              degreeType === 'phd' ? 'bg-purple-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Doktora Geçişi
          </button>
          <button
            onClick={() => setDegreeType('master')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              degreeType === 'master' ? 'bg-teal-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Yüksek Lisans
          </button>
          <button
            onClick={() => setDegreeType('bachelor')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              degreeType === 'bachelor' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Lisans Geçişi
          </button>
        </div>
      </div>

      {/* Info notice */}
      <div className="flex items-center gap-2 text-xs text-slate-400 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
        <Info className="w-4 h-4 text-indigo-400 flex-shrink-0" />
        <span>
          <strong>Satırlar:</strong> Mezun olunan üniversite (Kaynak) | <strong>Sütunlar:</strong> Şu an görev yapılan üniversite (Hedef)
        </span>
      </div>

      {/* Heatmap Matrix Table */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl overflow-x-auto custom-scrollbar p-4">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr>
              <th className="p-2.5 font-bold text-slate-300 border-b border-r border-slate-800 bg-slate-950/80 sticky left-0 z-20 min-w-[180px]">
                Mezun Olunan \ Kadro
              </th>
              {workingUnis.map(wUni => (
                <th
                  key={wUni}
                  className="p-2 font-semibold text-slate-300 border-b border-slate-800 bg-slate-950/60 text-center min-w-[100px] whitespace-normal leading-tight"
                >
                  {wUni}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {originUnis.map(oUni => (
              <tr key={oUni} className="hover:bg-slate-800/40 transition-colors">
                {/* Row Header */}
                <td className="p-2.5 font-semibold text-slate-200 border-r border-b border-slate-800 bg-slate-950/80 sticky left-0 z-10 truncate max-w-[200px]" title={oUni}>
                  {oUni}
                </td>

                {/* Matrix cells */}
                {workingUnis.map(wUni => {
                  const count = matrixData[oUni]?.[wUni] || 0;
                  const isSameUni = oUni === wUni;

                  // Intensity calculation
                  const opacity = count > 0 ? Math.max(0.2, count / maxVal) : 0;

                  return (
                    <td
                      key={wUni}
                      className={`p-2 text-center border border-slate-800/50 font-medium transition-all ${
                        isSameUni ? 'ring-1 ring-indigo-500/30' : ''
                      }`}
                      style={{
                        backgroundColor: count > 0
                          ? `rgba(99, 102, 241, ${opacity})`
                          : 'transparent',
                      }}
                    >
                      {count > 0 ? (
                        <span className="inline-block px-1.5 py-0.5 rounded font-bold text-slate-100 text-xs">
                          {count}
                        </span>
                      ) : (
                        <span className="text-slate-700">-</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
