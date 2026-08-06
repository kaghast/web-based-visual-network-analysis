export type AcademicTitle =
  | 'PROFESÖR'
  | 'DOÇENT'
  | 'DOKTOR ÖĞRETİM ÜYESİ'
  | 'ÖĞRETİM GÖREVLİSİ'
  | 'ARAŞTIRMA GÖREVLİSİ';

export type DegreeLevel = 'doktora' | 'yuksek_lisans' | 'lisans' | 'calistigi_kurum';

export interface AcademicRecord {
  id: string;
  university: string;
  title: AcademicTitle | string;
  name: string;
  phd: string;
  master: string;
  bachelor: string;
  bachelorDept: string;
  normalizedPhd: string;
  normalizedMaster: string;
  normalizedBachelor: string;
  normalizedUniversity: string;
  isAlmaMaterStaff: boolean; // True if works at the same university where studied
  hasOverseasDegree: boolean;
}

export type NetworkMode = 'bipartite' | 'coeducation' | 'university_flow';

export interface NetworkNode {
  id: string;
  name: string;
  type: 'academic' | 'university';
  title?: string;
  university?: string;
  bachelorDept?: string;
  phd?: string;
  master?: string;
  bachelor?: string;
  academicRecord?: AcademicRecord;
  val: number; // Node size/weight
  color: string;
  // D3 force simulation properties
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  fx?: number | null;
  fy?: number | null;
  connectionCount?: number;
}

export interface NetworkLink {
  id: string;
  source: string | NetworkNode;
  target: string | NetworkNode;
  degreeType?: DegreeLevel; // 'doktora' | 'yuksek_lisans' | 'lisans'
  sharedDegrees?: DegreeLevel[];
  degreeTypes?: DegreeLevel[];
  weight: number;
  color: string;
  label?: string;
}

export interface FilterState {
  searchQuery: string;
  titles: string[];
  currentUniversities: string[];
  educationUniversities: string[];
  degreeLevels: DegreeLevel[];
  onlyAlmaMater: boolean;
  onlyOverseas: boolean;
}

export interface GraphPhysicsConfig {
  chargeStrength: number;
  linkDistance: number;
  collideRadius: number;
  centerStrength: number;
}

export type ActiveTab = 'graph' | 'stats' | 'matrix' | 'table';
