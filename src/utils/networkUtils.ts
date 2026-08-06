import { AcademicRecord, FilterState, NetworkNode, NetworkLink, NetworkMode, DegreeLevel } from '../types';
import { TITLE_COLORS } from '../data/academicsData';

export function filterRecords(records: AcademicRecord[], filters: FilterState): AcademicRecord[] {
  return records.filter(record => {
    // Search query
    if (filters.searchQuery.trim()) {
      const q = filters.searchQuery.toLowerCase().trim();
      const matchName = record.name.toLowerCase().includes(q);
      const matchUni = record.university.toLowerCase().includes(q);
      const matchPhd = record.phd.toLowerCase().includes(q);
      const matchMaster = record.master.toLowerCase().includes(q);
      const matchBachelor = record.bachelor.toLowerCase().includes(q);
      const matchDept = record.bachelorDept.toLowerCase().includes(q);
      if (!matchName && !matchUni && !matchPhd && !matchMaster && !matchBachelor && !matchDept) {
        return false;
      }
    }

    // Title filter
    if (filters.titles.length > 0) {
      if (!filters.titles.includes(record.title)) {
        return false;
      }
    }

    // Current Working University filter
    if (filters.currentUniversities.length > 0) {
      if (!filters.currentUniversities.includes(record.normalizedUniversity)) {
        return false;
      }
    }

    // Education Universities filter (if studied at selected unis)
    if (filters.educationUniversities.length > 0) {
      const studiedAt = [record.normalizedBachelor, record.normalizedMaster, record.normalizedPhd];
      const matchesAny = filters.educationUniversities.some(u => studiedAt.includes(u));
      if (!matchesAny) return false;
    }

    // Alma Mater flag
    if (filters.onlyAlmaMater && !record.isAlmaMaterStaff) {
      return false;
    }

    // Overseas flag
    if (filters.onlyOverseas && !record.hasOverseasDegree) {
      return false;
    }

    return true;
  });
}

export function buildGraphData(
  records: AcademicRecord[],
  mode: NetworkMode,
  filters: FilterState
): { nodes: NetworkNode[]; links: NetworkLink[] } {
  if (mode === 'bipartite') {
    return buildBipartiteGraph(records, filters);
  } else if (mode === 'coeducation') {
    return buildCoeducationGraph(records, filters);
  } else {
    return buildUniversityFlowGraph(records);
  }
}

function buildBipartiteGraph(records: AcademicRecord[], filters: FilterState) {
  const nodesMap = new Map<string, NetworkNode>();
  const links: NetworkLink[] = [];

  // Add academic nodes
  records.forEach(rec => {
    const color = TITLE_COLORS[rec.title] || '#64748B';
    nodesMap.set(rec.id, {
      id: rec.id,
      name: rec.name,
      type: 'academic',
      title: rec.title,
      university: rec.university,
      bachelorDept: rec.bachelorDept,
      phd: rec.phd,
      master: rec.master,
      bachelor: rec.bachelor,
      academicRecord: rec,
      val: 14,
      color,
      connectionCount: 0,
    });
  });

  // Track university connections
  const uniConnections = new Map<string, number>();

  records.forEach(rec => {
    const degrees: { level: DegreeLevel; uni: string; raw: string }[] = [];
    
    if (filters.degreeLevels.includes('doktora') && rec.normalizedPhd) {
      degrees.push({ level: 'doktora', uni: rec.normalizedPhd, raw: rec.phd });
    }
    if (filters.degreeLevels.includes('yuksek_lisans') && rec.normalizedMaster) {
      degrees.push({ level: 'yuksek_lisans', uni: rec.normalizedMaster, raw: rec.master });
    }
    if (filters.degreeLevels.includes('lisans') && rec.normalizedBachelor) {
      degrees.push({ level: 'lisans', uni: rec.normalizedBachelor, raw: rec.bachelor });
    }
    if (filters.degreeLevels.includes('calistigi_kurum') && rec.normalizedUniversity) {
      degrees.push({ level: 'calistigi_kurum', uni: rec.normalizedUniversity, raw: rec.university });
    }

    degrees.forEach(({ level, uni, raw }) => {
      const uniNodeId = `uni-${uni}`;
      if (!nodesMap.has(uniNodeId)) {
        nodesMap.set(uniNodeId, {
          id: uniNodeId,
          name: uni,
          type: 'university',
          val: 18,
          color: '#475569', // Cool slate
          connectionCount: 0,
        });
      }

      uniConnections.set(uniNodeId, (uniConnections.get(uniNodeId) || 0) + 1);

      let linkColor = '#8B5CF6'; // phd
      if (level === 'yuksek_lisans') linkColor = '#0D9488';
      if (level === 'lisans') linkColor = '#F97316';
      if (level === 'calistigi_kurum') linkColor = '#3B82F6';

      let label = 'Doktora';
      if (level === 'yuksek_lisans') label = 'Yüksek Lisans';
      if (level === 'lisans') label = 'Lisans';
      if (level === 'calistigi_kurum') label = 'Çalıştığı Kurum';

      links.push({
        id: `link-${rec.id}-${uniNodeId}-${level}`,
        source: rec.id,
        target: uniNodeId,
        degreeType: level,
        weight: 1,
        color: linkColor,
        label,
      });
    });
  });

  // Dynamic node sizing based on connection count
  const nodesArray = Array.from(nodesMap.values());
  nodesArray.forEach(node => {
    if (node.type === 'university') {
      const count = uniConnections.get(node.id) || 1;
      node.connectionCount = count;
      node.val = Math.min(32, 16 + Math.sqrt(count) * 4);
    } else {
      const degreeLinks = links.filter(l => l.source === node.id || l.target === node.id);
      node.connectionCount = degreeLinks.length;
    }
  });

  return { nodes: nodesArray, links };
}

function buildCoeducationGraph(records: AcademicRecord[], filters: FilterState) {
  const nodes: NetworkNode[] = records.map(rec => ({
    id: rec.id,
    name: rec.name,
    type: 'academic',
    title: rec.title,
    university: rec.university,
    bachelorDept: rec.bachelorDept,
    phd: rec.phd,
    master: rec.master,
    bachelor: rec.bachelor,
    academicRecord: rec,
    val: 14,
    color: TITLE_COLORS[rec.title] || '#64748B',
    connectionCount: 0,
  }));

  const links: NetworkLink[] = [];
  const activeLevels = filters.degreeLevels;

  for (let i = 0; i < records.length; i++) {
    for (let j = i + 1; j < records.length; j++) {
      const recA = records[i];
      const recB = records[j];

      const shared: DegreeLevel[] = [];

      if (activeLevels.includes('doktora') && recA.normalizedPhd === recB.normalizedPhd && recA.normalizedPhd) {
        shared.push('doktora');
      }
      if (activeLevels.includes('yuksek_lisans') && recA.normalizedMaster === recB.normalizedMaster && recA.normalizedMaster) {
        shared.push('yuksek_lisans');
      }
      if (activeLevels.includes('lisans') && recA.normalizedBachelor === recB.normalizedBachelor && recA.normalizedBachelor) {
        shared.push('lisans');
      }
      if (activeLevels.includes('calistigi_kurum') && recA.normalizedUniversity === recB.normalizedUniversity && recA.normalizedUniversity) {
        shared.push('calistigi_kurum');
      }

      if (shared.length > 0) {
        let color = '#8B5CF6';
        if (shared.includes('calistigi_kurum')) color = '#3B82F6';
        else if (shared.includes('doktora') && shared.includes('lisans')) color = '#EC4899';
        else if (shared.includes('doktora')) color = '#8B5CF6';
        else if (shared.includes('yuksek_lisans')) color = '#0D9488';
        else if (shared.includes('lisans')) color = '#F97316';

        links.push({
          id: `co-link-${recA.id}-${recB.id}`,
          source: recA.id,
          target: recB.id,
          sharedDegrees: shared,
          degreeTypes: shared,
          weight: shared.length,
          color,
          label: shared.map(s => s === 'doktora' ? 'PhD' : s === 'yuksek_lisans' ? 'YL' : s === 'lisans' ? 'Lisans' : 'Çalıştığı Kurum').join(', '),
        });
      }
    }
  }

  nodes.forEach(node => {
    const conn = links.filter(l => l.source === node.id || l.target === node.id);
    node.connectionCount = conn.length;
    node.val = Math.min(28, 12 + Math.sqrt(conn.length) * 3);
  });

  return { nodes, links };
}

function buildUniversityFlowGraph(records: AcademicRecord[]) {
  const uniFlowMap = new Map<string, number>();
  const unisSet = new Set<string>();

  records.forEach(rec => {
    const targetUni = rec.normalizedUniversity;
    unisSet.add(targetUni);

    [rec.normalizedPhd, rec.normalizedMaster, rec.normalizedBachelor].forEach(srcUni => {
      if (srcUni && srcUni !== targetUni) {
        unisSet.add(srcUni);
        const key = `${srcUni}--->${targetUni}`;
        uniFlowMap.set(key, (uniFlowMap.get(key) || 0) + 1);
      }
    });
  });

  const nodes: NetworkNode[] = Array.from(unisSet).map(uni => ({
    id: `flow-uni-${uni}`,
    name: uni,
    type: 'university',
    val: 18,
    color: '#0EA5E9',
    connectionCount: 0,
  }));

  const links: NetworkLink[] = [];
  uniFlowMap.forEach((count, key) => {
    const [src, tgt] = key.split('--->');
    links.push({
      id: `flow-link-${src}-${tgt}`,
      source: `flow-uni-${src}`,
      target: `flow-uni-${tgt}`,
      weight: count,
      color: '#38BDF8',
      label: `${count} akademisyen`,
    });
  });

  nodes.forEach(node => {
    const count = links.reduce((acc, l) => {
      const s = typeof l.source === 'string' ? l.source : l.source.id;
      const t = typeof l.target === 'string' ? l.target : l.target.id;
      if (s === node.id || t === node.id) return acc + l.weight;
      return acc;
    }, 0);
    node.connectionCount = count;
    node.val = Math.min(36, 14 + Math.sqrt(count) * 4);
  });

  return { nodes, links };
}
