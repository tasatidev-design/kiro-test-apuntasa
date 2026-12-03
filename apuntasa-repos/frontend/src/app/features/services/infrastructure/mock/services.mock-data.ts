import { TRANSVERSAL_FORM_TYPES } from '../../domain/form-types';
import type {
  AuditEntry,
  CorporateBusiness,
  Level,
  NodeStatus,
  Option,
  StructureNode,
} from '../../domain/models/services.model';

/**
 * Datos ilustrativos derivados del catálogo del demo HTML36. Se reemplazan por el backend cuando
 * exista. Incluyen un Negocio sin Categorías (Congelado), elementos inactivos y uno ACTIVO bajo un
 * padre inactivo, para ejercitar los estados del Catálogo Consolidado.
 */
export const FORM_TYPES: readonly Option[] = TRANSVERSAL_FORM_TYPES;

/** Catálogo corporativo (API de Negocios): los tres iniciales y otros aún no incorporados. */
export const CORPORATE_BUSINESSES: readonly CorporateBusiness[] = [
  { originId: 'corp-hyap', name: 'HyAP' },
  { originId: 'corp-omega', name: 'Omega' },
  { originId: 'corp-congelado', name: 'Congelado' },
  { originId: 'corp-chd', name: 'CHD' },
  { originId: 'corp-pota', name: 'Pota' },
];

type Tree = Record<string, Record<string, Record<string, string[]>>>;

const TREE: Tree = {
  HyAP: {
    Harina: {
      Descarga: ['Tolva 01'],
      'Almacenamiento MP': ['Poza 01'],
      'Cocina - Prensa': ['Cocina', 'Prensa', 'Prestrainer'],
      Secado: ['Secador 01'],
      Enfriado: ['Enfriador 01'],
      Ensaque: ['Ensaque 01'],
    },
    Agua: { PAMA: ['Equipo PAMA'], 'Tratamiento de Agua de Limpieza': ['Equipo 01'] },
    Aceite: {
      'Planta de Aceite': ['Equipo 01'],
      'Planta Evaporadora': ['Equipo 01'],
      'PAMA II': ['Equipo 01'],
    },
    Otros: {
      'Secado de Lodos': ['Equipo 01', 'Equipo 02'],
      'Servicios Auxiliares': ['Equipo 01'],
      Pesca: ['Equipo 01'],
    },
  },
  Omega: { Omega: { 'Proceso Omega': ['Equipo Omega 01'] } },
  Congelado: {},
};

/** Elementos que parten inactivos, por su ruta. */
const INACTIVE_PATHS = new Set(['HyAP/Otros/Secado de Lodos/Equipo 02', 'HyAP/Otros/Pesca']);

const PREFIX: Record<Level, string> = {
  BUSINESS: 'neg',
  CATEGORY: 'cat',
  PROCESS: 'pro',
  EQUIPMENT: 'equ',
};

/** Identidad local con prefijo por nivel (`neg-001`). */
export const formatId = (level: Level, n: number): string =>
  `${PREFIX[level]}-${String(n).padStart(3, '0')}`;

interface Built {
  readonly nodes: StructureNode[];
  readonly counters: Record<Level, number>;
  readonly typesByEquipment: Record<string, Option[]>;
}

const TYPE_SEEDS: Readonly<Record<string, readonly string[]>> = {
  'HyAP/Harina/Secado/Secador 01': ['CTP'],
  'HyAP/Harina/Cocina - Prensa/Prensa': ['CTQ'],
  'HyAP/Harina/Cocina - Prensa/Cocina': ['CTP'],
  'HyAP/Agua/PAMA/Equipo PAMA': ['CTQ'],
  'HyAP/Agua/Tratamiento de Agua de Limpieza/Equipo 01': ['PRUEBAS'],
  'HyAP/Otros/Secado de Lodos/Equipo 01': ['CTP'],
  'Omega/Omega/Proceso Omega/Equipo Omega 01': ['CTP'],
};

export function buildMockStructure(): Built {
  const counters: Record<Level, number> = { BUSINESS: 0, CATEGORY: 0, PROCESS: 0, EQUIPMENT: 0 };
  const nodes: StructureNode[] = [];
  const typesByEquipment: Record<string, Option[]> = {};
  let equipmentIndex = 0;
  const add = (
    level: Level,
    parentId: string | null,
    name: string,
    path: string,
    originId: string | null = null,
  ): string => {
    const id = formatId(level, ++counters[level]);
    const status: NodeStatus = INACTIVE_PATHS.has(path) ? 'INACTIVE' : 'ACTIVE';
    nodes.push({ id, level, parentId, name, status, originId });
    return id;
  };
  for (const [business, categories] of Object.entries(TREE)) {
    const origin = CORPORATE_BUSINESSES.find((c) => c.name === business)?.originId ?? null;
    const businessId = add('BUSINESS', null, business, business, origin);
    for (const [category, processes] of Object.entries(categories)) {
      const categoryId = add('CATEGORY', businessId, category, `${business}/${category}`);
      for (const [process, equipment] of Object.entries(processes)) {
        const processId = add('PROCESS', categoryId, process, `${business}/${category}/${process}`);
        for (const name of equipment) {
          const path = `${business}/${category}/${process}/${name}`;
          const id = add('EQUIPMENT', processId, name, path);
          const seeded = TYPE_SEEDS[path];
          const ids =
            seeded ??
            (equipmentIndex % 3 === 0 ? [] : [FORM_TYPES[equipmentIndex % 4]?.id ?? 'CTP']);
          typesByEquipment[id] = FORM_TYPES.filter((t) => ids.includes(t.id));
          equipmentIndex++;
        }
      }
    }
  }
  return { nodes, counters, typesByEquipment };
}

const ACTORS = ['Karem Dextre', 'Sergio R.', 'Renzo M.'] as const;

/** Historial de cambios de maestros anteriores a la sesión (más reciente primero). */
export function buildMockAudit(nodes: readonly StructureNode[]): AuditEntry[] {
  const renameable = nodes.filter((n) => n.level !== 'BUSINESS');
  const entries: AuditEntry[] = [];
  for (let i = 0; i < 26; i++) {
    const node = renameable[(i * 5) % renameable.length];
    if (!node) continue;
    const day = String(1 + ((i * 3) % 28)).padStart(2, '0');
    const month = i % 2 === 0 ? '08' : '07';
    const hour = String(7 + (i % 12)).padStart(2, '0');
    const actor = ACTORS[i % ACTORS.length] ?? 'Karem Dextre';
    const rename = i % 3 !== 0;
    entries.push({
      id: `aud-${String(100 + i)}`,
      timestamp: `2026-${month}-${day} ${hour}:${String((i * 7) % 60).padStart(2, '0')}`,
      actor,
      action: rename ? 'Cambio de nombre' : 'Inactivación',
      events: rename
        ? [
            {
              entity: node.level,
              objectId: node.id,
              objectName: node.name,
              field: 'Nombre',
              previous: `${node.name} (anterior)`,
              next: node.name,
            },
          ]
        : [
            {
              entity: node.level,
              objectId: node.id,
              objectName: node.name,
              field: 'Estado',
              previous: 'Activo',
              next: 'Inactivo',
            },
            {
              entity: node.level,
              objectId: node.id,
              objectName: node.name,
              field: 'Estado',
              previous: 'Inactivo',
              next: 'Activo',
            },
          ],
    });
  }
  return entries.sort((a, b) => b.timestamp.localeCompare(a.timestamp));
}
