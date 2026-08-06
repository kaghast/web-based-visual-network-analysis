import React, { useMemo } from 'react';
import { AcademicRecord } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { GraduationCap, Award, Building2, Globe, ShieldCheck, TrendingUp } from 'lucide-react';

interface StatisticsViewProps {
  records: AcademicRecord[];
}

export const StatisticsView: React.FC<StatisticsViewProps> = ({ records }) => {
  // Top PhD Origins
  const topPhdOrigins = useMemo(() => {
    const map = new Map<string, number>();
    records.forEach(r => {
      const u = r.normalizedPhd || 'Bilinmiyor';
      map.set(u, (map.get(u) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [records]);

  // Top Bachelor Origins
  const topBachelorOrigins = useMemo(() => {
    const map = new Map<string, number>();
    records.forEach(r => {
      const u = r.normalizedBachelor || 'Bilinmiyor';
      map.set(u, (map.get(u) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 8);
  }, [records]);

  // Title Distribution
  const titleData = useMemo(() => {
    const map = new Map<string, number>();
    records.forEach(r => {
      map.set(r.title, (map.get(r.title) || 0) + 1);
    });
    return Array.from(map.entries()).map(([name, value]) => ({ name, value }));
  }, [records]);

  // Working University Distribution
  const currentUniData = useMemo(() => {
    const map = new Map<string, number>();
    records.forEach(r => {
      map.set(r.normalizedUniversity, (map.get(r.normalizedUniversity) || 0) + 1);
    });
    return Array.from(map.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count);
  }, [records]);

  // Retention & Overseas Stats
  const statsSummary = useMemo(() => {
    const total = records.length;
    if (total === 0) return { almaMaterRate: 0, overseasRate: 0, total: 0 };

    const almaMaterCount = records.filter(r => r.isAlmaMaterStaff).length;
    const overseasCount = records.filter(r => r.hasOverseasDegree).length;

    return {
      total,
      almaMaterCount,
      almaMaterRate: Math.round((almaMaterCount / total) * 100),
      overseasCount,
      overseasRate: Math.round((overseasCount / total) * 100),
    };
  }, [records]);

  const PASTEL_COLORS = [
    '#6366F1', '#0EA5E9', '#8B5CF6', '#10B981', '#F43F5E',
    '#F59E0B', '#14B8A6', '#EC4899', '#38BDF8', '#A78BFA'
  ];

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 sm:p-6 text-slate-100">
      {/* Metric Cards Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-md flex items-center gap-3">
          <div className="p-3 bg-indigo-500/20 text-indigo-400 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">{statsSummary.total}</div>
            <div className="text-xs text-slate-400">Incelenen Akademisyen</div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-md flex items-center gap-3">
          <div className="p-3 bg-emerald-500/20 text-emerald-400 rounded-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">{currentUniData.length}</div>
            <div className="text-xs text-slate-400">Çalışılan Üniversite</div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-md flex items-center gap-3">
          <div className="p-3 bg-purple-500/20 text-purple-400 rounded-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">%{statsSummary.almaMaterRate}</div>
            <div className="text-xs text-slate-400">Kendi Mezun Olduğu Okulda</div>
          </div>
        </div>

        <div className="bg-slate-900/90 border border-slate-800 p-4 rounded-2xl shadow-md flex items-center gap-3">
          <div className="p-3 bg-teal-500/20 text-teal-400 rounded-xl">
            <Globe className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-100">%{statsSummary.overseasRate}</div>
            <div className="text-xs text-slate-400">Yurtdışı Dereceli Akademisyen</div>
          </div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top PhD Origin Universities */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-purple-400" />
              En Çok Doktora Mezuniyeti Veren Üniversiteler
            </h3>
            <span className="text-xs text-slate-400">Top 8 Source</span>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topPhdOrigins} layout="vertical" margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
                <XAxis type="number" stroke="#64748B" />
                <YAxis dataKey="name" type="category" stroke="#CBD5E1" width={140} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#F1F5F9' }}
                />
                <Bar dataKey="count" fill="#8B5CF6" radius={[0, 8, 8, 0]} name="Doktora Mezunu Sayısı" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Bachelor Origin Universities */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <GraduationCap className="w-4 h-4 text-orange-400" />
              En Çok Lisans Mezuniyeti Veren Üniversiteler
            </h3>
            <span className="text-xs text-slate-400">Top 8 Source</span>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topBachelorOrigins} layout="vertical" margin={{ left: 20, right: 20, top: 10, bottom: 10 }}>
                <XAxis type="number" stroke="#64748B" />
                <YAxis dataKey="name" type="category" stroke="#CBD5E1" width={140} tick={{ fontSize: 11 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                  itemStyle={{ color: '#F1F5F9' }}
                />
                <Bar dataKey="count" fill="#F97316" radius={[0, 8, 8, 0]} name="Lisans Mezunu Sayısı" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Academic Titles Distribution */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <Award className="w-4 h-4 text-sky-400" />
              Akademik Kadro Unvan Dağılımı
            </h3>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={titleData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (%${((percent || 0) * 100).toFixed(0)})`}
                >
                  {titleData.map((_, index) => (
                    <Cell key={`cell-${index}`} fill={PASTEL_COLORS[index % PASTEL_COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Staff Distribution by Working Universities */}
        <div className="bg-slate-900/90 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-3">
          <div className="border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-100 flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              Çalışılan Üniversitelerin Kadro Büyüklükleri
            </h3>
          </div>

          <div className="h-64 w-full text-xs">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={currentUniData} margin={{ left: 10, right: 10, top: 10, bottom: 40 }}>
                <XAxis dataKey="name" stroke="#CBD5E1" angle={-35} textAnchor="end" interval={0} height={50} tick={{ fontSize: 10 }} />
                <YAxis stroke="#64748B" />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: '#334155', borderRadius: '12px' }}
                />
                <Bar dataKey="count" fill="#10B981" radius={[6, 6, 0, 0]} name="Kadro Sayısı" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
