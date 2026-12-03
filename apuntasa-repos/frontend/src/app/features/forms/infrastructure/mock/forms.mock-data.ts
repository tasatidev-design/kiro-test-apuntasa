import type {
  FormDetail,
  FormEditorCatalog,
  UnitOption,
  FormFilterContext,
  FormStatus,
  NumericRange,
  Option,
  QuestionDefinition,
  SiteOverride,
} from '../../domain/models/form.model';

/**
 * Datos ilustrativos derivados del catálogo y de los Formularios del demo HTML36. Se reemplazan por
 * el backend cuando exista. Incluyen casos para ejercitar cada resultado de la reactivación:
 * superposición por Sede (RN-038), nombre duplicado y estructura inválida (RN-045).
 */
const slug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const FORM_TYPES: readonly Option[] = [
  { id: 'CTP', label: 'CTP' },
  { id: 'CTQ', label: 'CTQ' },
  { id: 'PRUEBAS', label: 'Pruebas' },
  { id: 'REG_PROD', label: 'Reg. PROD.' },
];

type Chain = Record<string, string[]>; // Proceso → Equipos
type Catalog = Record<string, Record<string, Record<string, Chain>>>; // Negocio → Sede → Categoría

/** Catálogo del demo: Negocio → Sede → Categoría → Proceso → Equipos. */
const CATALOG: Catalog = {
  HyAP: {
    Callao: {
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
    Chimbote: {
      Harina: {
        Descarga: ['Tolva 01'],
        'Cocina - Prensa': ['Cocina', 'Prensa'],
        Secado: ['Secador 01'],
      },
      Aceite: { 'Planta de Aceite': ['Equipo 01'] },
      Agua: { PAMA: ['Equipo PAMA'] },
    },
    Pisco: {
      Harina: { Descarga: ['Tolva 01'], Secado: ['Secador 01'], Ensaque: ['Ensaque 01'] },
      Aceite: { 'Planta de Aceite': ['Equipo 01'] },
      Otros: { 'Servicios Auxiliares': ['Equipo 01'] },
    },
    Supe: {
      Harina: { Descarga: ['Tolva 01'], 'Cocina - Prensa': ['Cocina'], Enfriado: ['Enfriador 01'] },
      Agua: { PAMA: ['Equipo PAMA'] },
      Otros: { 'Servicios Auxiliares': ['Equipo 01'] },
    },
  },
  Omega: { Pucusana: { Omega: { 'Proceso Omega': ['Equipo Omega 01'] } } },
};

/** Un Equipo (Negocio → Categoría → Proceso → Equipo) y las Sedes donde existe. */
interface EquipmentEntry {
  readonly business: Option;
  readonly category: Option;
  readonly process: Option;
  readonly equipment: Option;
  readonly sites: Option[];
}

function buildEquipment(): EquipmentEntry[] {
  const entries = new Map<string, EquipmentEntry>();
  for (const [businessLabel, sites] of Object.entries(CATALOG)) {
    const business: Option = { id: slug(businessLabel), label: businessLabel };
    for (const [siteLabel, categories] of Object.entries(sites)) {
      const site: Option = { id: slug(siteLabel), label: siteLabel };
      for (const [categoryLabel, processes] of Object.entries(categories)) {
        const category: Option = { id: slug(categoryLabel), label: categoryLabel };
        for (const [processLabel, equipmentList] of Object.entries(processes)) {
          const process: Option = {
            id: `${category.id}-${slug(processLabel)}`,
            label: processLabel,
          };
          for (const equipmentLabel of equipmentList) {
            const equipment: Option = {
              id: `${process.id}-${slug(equipmentLabel)}`,
              label: equipmentLabel,
            };
            const entry = entries.get(equipment.id);
            if (entry) entry.sites.push(site);
            else
              entries.set(equipment.id, { business, category, process, equipment, sites: [site] });
          }
        }
      }
    }
  }
  return [...entries.values()];
}

export const EQUIPMENT: readonly EquipmentEntry[] = buildEquipment();

/** Combinaciones del alcance: cada Equipo en cada una de sus Sedes, con los cuatro Tipos. */
export const MOCK_CONTEXTS: readonly FormFilterContext[] = EQUIPMENT.flatMap((e) =>
  e.sites.flatMap((site) =>
    FORM_TYPES.map((formType) => ({
      business: e.business,
      site,
      category: e.category,
      process: e.process,
      equipment: e.equipment,
      formType,
    })),
  ),
);

// ---------- Constructores de Preguntas ----------

type QuestionSeed = Omit<QuestionDefinition, 'id' | 'order'>;

interface NumOptions {
  readonly decimals?: 0 | 1 | 2;
  readonly spec?: NumericRange;
  readonly required?: boolean;
  readonly overrides?: readonly SiteOverride[];
}

const num = (
  text: string,
  unit: string,
  min: number,
  max: number,
  o: NumOptions = {},
): QuestionSeed => ({
  text,
  kind: 'NUMERIC',
  required: o.required ?? true,
  unit,
  decimals: o.decimals ?? 1,
  value: { min, max },
  spec: o.spec ?? null,
  options: [],
  overrides: o.overrides ?? [],
  hasResponses: false,
});

const txt = (text: string, required = false): QuestionSeed => ({
  text,
  kind: 'TEXT',
  required,
  unit: null,
  decimals: 0,
  value: null,
  spec: null,
  options: [],
  overrides: [],
  hasResponses: false,
});

const choice = (text: string, labels: readonly string[], required = true): QuestionSeed => ({
  text,
  kind: 'CHOICE',
  required,
  unit: null,
  decimals: 0,
  value: null,
  spec: null,
  options: labels.map((label, index) => ({
    id: `o${index + 1}`,
    label,
    order: index + 1,
    hasResponses: false,
  })),
  overrides: [],
  hasResponses: false,
});

const title = (text: string): QuestionSeed => ({
  text,
  kind: 'TITLE',
  required: false,
  unit: null,
  decimals: 0,
  value: null,
  spec: null,
  options: [],
  overrides: [],
  hasResponses: false,
});

const hide = (siteId: string): SiteOverride => ({ siteId, hidden: true, spec: null });
const respec = (siteId: string, min: number, max: number): SiteOverride => ({
  siteId,
  hidden: false,
  spec: { min, max },
});

// ---------- Formularios ----------

interface Seed {
  readonly name: string;
  readonly business: string;
  readonly process: string;
  readonly equipment: string;
  readonly typeId: string;
  readonly sites: readonly string[];
  readonly status: FormStatus;
  readonly updatedBy: string;
  readonly updatedAt: string;
  readonly questions: readonly QuestionSeed[];
  readonly hasResults?: boolean;
}

function findEquipment(business: string, process: string, equipment: string): EquipmentEntry {
  const found = EQUIPMENT.find(
    (e) =>
      e.business.label === business &&
      e.process.label === process &&
      e.equipment.label === equipment,
  );
  if (!found) throw new Error(`Equipo fuera del catálogo: ${business}/${process}/${equipment}`);
  return found;
}

/** Con Resultados, las Preguntas obligatorias (y sus opciones) ya tienen Respuestas registradas. */
function withResponses(seed: Seed, q: QuestionSeed, formId: string, i: number): QuestionDefinition {
  const answered = !!seed.hasResults && q.required && q.kind !== 'TITLE';
  return {
    ...q,
    id: `${formId}-q${i + 1}`,
    order: i + 1,
    hasResponses: answered,
    options: q.options.map((o) => ({ ...o, hasResponses: answered })),
  };
}

function toDetail(seed: Seed, index: number): FormDetail {
  const entry = findEquipment(seed.business, seed.process, seed.equipment);
  const formType = FORM_TYPES.find((t) => t.id === seed.typeId);
  if (!formType) throw new Error(`Tipo desconocido: ${seed.typeId}`);
  const id = `f${String(index + 1).padStart(3, '0')}`;
  const sites = seed.sites.map((label) => {
    const site = entry.sites.find((s) => s.label === label);
    if (!site) throw new Error(`Sede fuera del catálogo: ${label} (${seed.equipment})`);
    return site;
  });
  return {
    id,
    name: seed.name,
    business: entry.business,
    category: entry.category,
    process: entry.process,
    equipment: entry.equipment,
    formType,
    sites,
    updatedBy: seed.updatedBy,
    updatedAt: seed.updatedAt,
    status: seed.status,
    hasResults: seed.hasResults ?? false,
    questions: seed.questions.map((q, i) => withResponses(seed, q, id, i)),
  };
}

const USERS = ['Karem Dextre', 'Sergio R.', 'Renzo M.', 'Lucía Paredes'] as const;

/** Formularios del demo y casos de reactivación. */
const DEMO_SEEDS: readonly Seed[] = [
  {
    name: 'Control de Temperatura Secado',
    business: 'HyAP',
    process: 'Secado',
    equipment: 'Secador 01',
    typeId: 'CTP',
    sites: ['Callao'],
    status: 'ACTIVE',
    updatedBy: 'Karem Dextre',
    updatedAt: '2026-09-08',
    hasResults: true,
    questions: [
      num('Temperatura de salida', '°C', 0, 150, { spec: { min: 90, max: 95 } }),
      num('Presión de aire', 'kPa', 0, 10),
      txt('Observaciones del turno'),
    ],
  },
  {
    name: 'Calidad de Queque',
    business: 'HyAP',
    process: 'Cocina - Prensa',
    equipment: 'Prensa',
    typeId: 'CTQ',
    sites: ['Callao', 'Chimbote'],
    status: 'ACTIVE',
    updatedBy: 'Sergio R.',
    updatedAt: '2026-09-07',
    hasResults: true,
    questions: [
      num('Grasa de queque', '%', 0, 100),
      num('Humedad', '%', 0, 100, {
        spec: { min: 48, max: 52 },
        overrides: [respec('chimbote', 50, 54)],
      }),
      num('Temperatura', '°C', 0, 150),
      num('Presión', 'kPa', 0, 20, { required: false, overrides: [hide('chimbote')] }),
      num('RPM', 'rpm', 0, 500, { decimals: 0 }),
      num('Densidad', 'kg/m³', 0, 5, { required: false }),
    ],
  },
  {
    name: 'Control PAMA',
    business: 'HyAP',
    process: 'PAMA',
    equipment: 'Equipo PAMA',
    typeId: 'CTQ',
    sites: ['Chimbote'],
    status: 'ACTIVE',
    updatedBy: 'Renzo M.',
    updatedAt: '2026-09-05',
    questions: [num('Sólidos suspendidos totales', 'kg', 0, 500), num('pH', 'pH', 0, 14)],
  },
  {
    name: 'Prueba Tratamiento Agua',
    business: 'HyAP',
    process: 'Tratamiento de Agua de Limpieza',
    equipment: 'Equipo 01',
    typeId: 'PRUEBAS',
    sites: ['Callao'],
    status: 'ACTIVE',
    updatedBy: 'Karem Dextre',
    updatedAt: '2026-09-03',
    questions: [
      txt('Resultado de prueba', true),
      choice('Condición observada', ['Conforme', 'Observado', 'No conforme']),
    ],
  },
  {
    name: 'Control Secado de Lodos',
    business: 'HyAP',
    process: 'Secado de Lodos',
    equipment: 'Equipo 01',
    typeId: 'CTP',
    sites: ['Callao'],
    status: 'INACTIVE',
    updatedBy: 'Sergio R.',
    updatedAt: '2026-09-01',
    questions: [num('Temperatura de salida', '°C', 0, 150)],
  },
  {
    name: 'Control Omega',
    business: 'Omega',
    process: 'Proceso Omega',
    equipment: 'Equipo Omega 01',
    typeId: 'CTP',
    sites: ['Pucusana'],
    status: 'ACTIVE',
    updatedBy: 'Karem Dextre',
    updatedAt: '2026-08-29',
    questions: [num('Peróxidos', '%', 0, 20)],
  },
  // Reactivarlo choca con el Formulario ACTIVO vigente del mismo Equipo, Tipo y Sede (MSG-015).
  {
    name: 'Control de Temperatura Secado (anterior)',
    business: 'HyAP',
    process: 'Secado',
    equipment: 'Secador 01',
    typeId: 'CTP',
    sites: ['Callao'],
    status: 'INACTIVE',
    updatedBy: 'Renzo M.',
    updatedAt: '2026-06-20',
    questions: [num('Temperatura de salida', '°C', 0, 150)],
  },
  {
    name: 'Control de Cocina',
    business: 'HyAP',
    process: 'Cocina - Prensa',
    equipment: 'Cocina',
    typeId: 'CTP',
    sites: ['Callao'],
    status: 'ACTIVE',
    updatedBy: 'Sergio R.',
    updatedAt: '2026-08-27',
    questions: [num('Temperatura de cocción', '°C', 0, 150), num('Presión de vapor', 'kPa', 0, 20)],
  },
  // Sedes disjuntas, pero con el mismo Nombre que uno ACTIVO del mismo Equipo y Tipo (MSG-005).
  {
    name: 'Control de Cocina',
    business: 'HyAP',
    process: 'Cocina - Prensa',
    equipment: 'Cocina',
    typeId: 'CTP',
    sites: ['Chimbote', 'Supe'],
    status: 'INACTIVE',
    updatedBy: 'Lucía Paredes',
    updatedAt: '2026-07-14',
    questions: [num('Temperatura de cocción', '°C', 0, 150)],
  },
  // Solo un Título/División: no cumple la estructura mínima (RN-045, MSG-080).
  {
    name: 'Registro de Ensaque',
    business: 'HyAP',
    process: 'Ensaque',
    equipment: 'Ensaque 01',
    typeId: 'REG_PROD',
    sites: ['Pisco'],
    status: 'INACTIVE',
    updatedBy: 'Lucía Paredes',
    updatedAt: '2026-07-02',
    questions: [title('Registro de ensaque')],
  },
];

const TYPE_NAMES: Record<string, string> = {
  CTP: 'Control de Proceso',
  CTQ: 'Control de Calidad',
  PRUEBAS: 'Prueba',
  REG_PROD: 'Registro de Producción',
};

function questionsFor(typeId: string): QuestionSeed[] {
  switch (typeId) {
    case 'CTP':
      return [
        num('Temperatura', '°C', 0, 150, { spec: { min: 80, max: 95 } }),
        num('Presión', 'kPa', 0, 10),
        txt('Observaciones'),
      ];
    case 'CTQ':
      return [
        num('Humedad', '%', 0, 100, { spec: { min: 8, max: 10 } }),
        num('Grasa', '%', 0, 100, { required: false }),
      ];
    case 'PRUEBAS':
      return [
        txt('Resultado de prueba', true),
        choice('Condición observada', ['Conforme', 'Observado', 'No conforme']),
      ];
    default:
      return [
        title('Registro de producción'),
        num('Producción', 'kg/h', 0, 500, { decimals: 0 }),
        txt('Observaciones'),
      ];
  }
}

/** Un Formulario por combinación Equipo/Tipo en días alternos, sin repetir las del demo. */
function generatedSeeds(): Seed[] {
  const taken = new Set(DEMO_SEEDS.map((s) => `${s.process}|${s.equipment}|${s.typeId}`));
  const seeds: Seed[] = [];
  EQUIPMENT.forEach((entry, i) => {
    FORM_TYPES.forEach((type, j) => {
      if ((i + j) % 2 !== 0) return;
      if (taken.has(`${entry.process.label}|${entry.equipment.label}|${type.id}`)) return;
      const sites = entry.sites.length > 1 && i % 2 === 0 ? entry.sites.slice(0, 1) : entry.sites;
      const day = 1 + ((i * 7 + j * 3) % 28);
      seeds.push({
        name: `${TYPE_NAMES[type.id]} · ${entry.equipment.label}`,
        business: entry.business.label,
        process: entry.process.label,
        equipment: entry.equipment.label,
        typeId: type.id,
        sites: sites.map((s) => s.label),
        status: (i + j) % 6 === 0 ? 'INACTIVE' : 'ACTIVE',
        updatedBy: USERS[(i + j) % USERS.length] ?? 'Karem Dextre',
        updatedAt: `2026-08-${String(day).padStart(2, '0')}`,
        hasResults: (i + j) % 4 === 0,
        questions: questionsFor(type.id),
      });
    });
  });
  return seeds;
}

/** Copia nueva en cada llamada: el adaptador la modifica al cambiar estados. */
export function buildMockForms(): FormDetail[] {
  return [...DEMO_SEEDS, ...generatedSeeds()].map(toDetail);
}

// ---------- Catálogos del editor ----------

/** Catálogo provisional del demo (reemplazar por el validado por el negocio). */
export const UNITS: readonly UnitOption[] = [
  { symbol: '°C', name: 'Grado Celsius', group: 'SI' },
  { symbol: 'K', name: 'Kelvin', group: 'SI' },
  { symbol: 'kg', name: 'Kilogramo', group: 'SI' },
  { symbol: 'g', name: 'Gramo', group: 'SI' },
  { symbol: 'm', name: 'Metro', group: 'SI' },
  { symbol: 'mm', name: 'Milímetro', group: 'SI' },
  { symbol: 'm³', name: 'Metro cúbico', group: 'SI' },
  { symbol: 'Pa', name: 'Pascal', group: 'SI' },
  { symbol: 'kPa', name: 'Kilopascal', group: 'SI' },
  { symbol: 'kg/m³', name: 'Kilogramo por metro cúbico', group: 'SI' },
  { symbol: 'm³/h', name: 'Metro cúbico por hora', group: 'Uso operativo' },
  { symbol: 'kg/h', name: 'Kilogramo por hora', group: 'Uso operativo' },
  { symbol: 'L', name: 'Litro', group: 'Aceptada con SI' },
  { symbol: '%', name: 'Porcentaje', group: 'Adimensional' },
  { symbol: 'rpm', name: 'Revoluciones por minuto', group: 'Uso operativo' },
  { symbol: 'pH', name: 'Índice de acidez (adimensional)', group: 'Adimensional' },
];

export function buildEditorCatalog(): FormEditorCatalog {
  const sitesByBusiness: Record<string, Option[]> = {};
  for (const [businessLabel, sites] of Object.entries(CATALOG)) {
    sitesByBusiness[slug(businessLabel)] = Object.keys(sites).map((label) => ({
      id: slug(label),
      label,
    }));
  }
  return {
    equipment: EQUIPMENT.map(({ business, category, process, equipment }) => ({
      business,
      category,
      process,
      equipment,
    })),
    sitesByBusiness,
    formTypes: FORM_TYPES,
    units: UNITS,
  };
}
