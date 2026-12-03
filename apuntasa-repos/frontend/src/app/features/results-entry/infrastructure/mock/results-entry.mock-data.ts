import type {
  AccessScope,
  FormQuestion,
  NumericLimits,
  Option,
  ProcessGroup,
} from '../../domain/models/results-entry.model';

/**
 * Datos ilustrativos derivados del demo HTML36 y ampliados para ejercitar los casos de la spec
 * (Formulario inactivo, ambiguo o inexistente; preguntas de texto, opción y título).
 * Se reemplazan por el backend cuando exista.
 */

export const slug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

export const FORM_TYPES: readonly Option[] = [
  { id: 'CTP', label: 'CTP' },
  { id: 'CTQ', label: 'CTQ' },
  { id: 'PRUEBAS', label: 'PRUEBAS' },
  { id: 'REG_PROD', label: 'REG. PROD.' },
];

const ALL_TYPES = ['CTP', 'CTQ', 'PRUEBAS', 'REG_PROD'];

/** Alcance del usuario: Negocio + Sede + Tipo (BC04). */
export const MOCK_SCOPE: AccessScope = {
  businesses: [
    {
      id: 'hyap',
      label: 'HyAP',
      sites: [
        { id: 'callao', label: 'Callao', formTypeIds: ALL_TYPES },
        { id: 'chimbote', label: 'Chimbote', formTypeIds: ['CTQ', 'PRUEBAS'] },
        { id: 'pisco', label: 'Pisco', formTypeIds: ALL_TYPES },
        { id: 'supe', label: 'Supe', formTypeIds: ['CTP', 'CTQ', 'PRUEBAS'] },
      ],
    },
    {
      id: 'omega',
      label: 'Omega',
      sites: [{ id: 'pucusana', label: 'Pucusana', formTypeIds: ['CTQ', 'PRUEBAS', 'REG_PROD'] }],
    },
  ],
};

const group = (category: string, processes: string[]): ProcessGroup => ({
  category: { id: slug(category), label: category },
  processes: processes.map((label) => ({ id: slug(label), label })),
});

/** Categorías y Procesos disponibles por `negocio|sede`. */
export const MOCK_PROCESSES: Readonly<Record<string, readonly ProcessGroup[]>> = {
  'hyap|callao': [
    group('Harina', [
      'Descarga',
      'Almacenamiento MP',
      'Cocina - Prensa',
      'Secado',
      'Enfriado',
      'Ensaque',
    ]),
    group('Agua', ['PAMA', 'Tratamiento de Agua de Limpieza']),
    group('Aceite', ['Planta de Aceite', 'Planta Evaporadora', 'PAMA II']),
    group('Otros', ['Secado de Lodos', 'Servicios Auxiliares', 'Pesca']),
  ],
  'hyap|chimbote': [
    group('Harina', ['Descarga', 'Cocina - Prensa', 'Secado']),
    group('Aceite', ['Planta de Aceite', 'Planta Evaporadora']),
    group('Agua', ['PAMA', 'Tratamiento de Agua de Limpieza']),
  ],
  'hyap|pisco': [
    group('Harina', ['Descarga', 'Secado', 'Ensaque']),
    group('Aceite', ['Planta de Aceite']),
    group('Otros', ['Servicios Auxiliares']),
  ],
  'hyap|supe': [
    group('Harina', ['Descarga', 'Cocina - Prensa', 'Enfriado']),
    group('Agua', ['PAMA']),
    group('Otros', ['Servicios Auxiliares']),
  ],
  'omega|pucusana': [group('Omega', ['Proceso Omega'])],
};

/** Tipos de Formulario configurados por `negocio|sede|proceso` (antes de aplicar el alcance). */
export const MOCK_PROCESS_TYPES: Readonly<Record<string, readonly string[]>> = {
  'hyap|callao|descarga': ['CTP', 'CTQ'],
  'hyap|callao|almacenamiento-mp': ['CTQ'],
  'hyap|callao|cocina-prensa': ['CTP', 'CTQ'],
  'hyap|callao|secado': ['CTQ', 'PRUEBAS', 'REG_PROD'],
  'hyap|callao|enfriado': ['CTQ'],
  'hyap|callao|ensaque': ['CTP', 'CTQ'],
  'hyap|callao|pama': ['CTQ', 'PRUEBAS'],
  'hyap|callao|tratamiento-de-agua-de-limpieza': ['PRUEBAS', 'CTQ'],
  'hyap|callao|planta-de-aceite': ['CTP', 'CTQ'],
  'hyap|callao|planta-evaporadora': ['CTQ'],
  'hyap|callao|pama-ii': ['CTQ'],
  'hyap|callao|secado-de-lodos': ['CTP'],
  'hyap|callao|servicios-auxiliares': ['CTQ'],
  'hyap|callao|pesca': ['REG_PROD'],
  'hyap|chimbote|descarga': ['CTP', 'CTQ'],
  'hyap|chimbote|cocina-prensa': ['CTQ'],
  'hyap|chimbote|secado': ['CTQ', 'PRUEBAS'],
  'hyap|chimbote|planta-de-aceite': ['CTP', 'CTQ'],
  'hyap|chimbote|planta-evaporadora': ['CTQ'],
  'hyap|chimbote|pama': ['PRUEBAS'],
  'hyap|chimbote|tratamiento-de-agua-de-limpieza': ['CTQ'],
  'hyap|pisco|descarga': ['CTP'],
  'hyap|pisco|secado': ['CTQ', 'PRUEBAS', 'REG_PROD'],
  'hyap|pisco|ensaque': ['CTQ'],
  'hyap|pisco|planta-de-aceite': ['CTP', 'CTQ'],
  'hyap|pisco|servicios-auxiliares': ['CTQ'],
  'hyap|supe|descarga': ['CTP', 'CTQ'],
  'hyap|supe|cocina-prensa': ['CTQ'],
  'hyap|supe|enfriado': ['CTQ'],
  'hyap|supe|pama': ['PRUEBAS'],
  'hyap|supe|servicios-auxiliares': ['CTQ'],
  'omega|pucusana|proceso-omega': ['CTQ', 'PRUEBAS', 'REG_PROD'],
};

export function equipmentFor(processId: string): Option[] {
  const labels =
    processId === 'cocina-prensa'
      ? ['Cocina', 'Prensa', 'Prestrainer']
      : ['Equipo 01', 'Equipo 02', 'Equipo 03'];
  return labels.map((label) => ({ id: slug(label), label }));
}

/**
 * Escenarios de Formulario para ejercitar los flujos de excepción (CA-CD-03-011/012, CA-CD-04-002).
 * Clave `negocio|sede|proceso|Tipo`.
 */
export const MOCK_FORM_SCENARIOS: Readonly<Record<string, 'inactive' | 'ambiguous' | 'none'>> = {
  'hyap|callao|enfriado|CTQ': 'inactive',
  'hyap|pisco|ensaque|CTQ': 'ambiguous',
  'hyap|supe|pama|PRUEBAS': 'none',
};

// ---------- Plantillas de Preguntas por Tipo de Formulario ----------

const limits = (
  valueMin: number | null,
  valueMax: number | null,
  specMin: number | null = null,
  specMax: number | null = null,
): NumericLimits => ({ valueMin, valueMax, specMin, specMax });

const NO_LIMITS = limits(null, null);

const base = {
  required: false,
  unit: null,
  decimals: 1,
  limits: NO_LIMITS,
  outOfRangeMessage: null,
  options: [],
  maxLength: 1000,
} as const;

const title = (id: string, name: string): FormQuestion => ({ ...base, id, name, kind: 'TITLE' });

const numeric = (
  id: string,
  name: string,
  unit: string,
  decimals: 0 | 1 | 2,
  range: NumericLimits,
  options: { required?: boolean; message?: string } = {},
): FormQuestion => ({
  ...base,
  id,
  name,
  kind: 'NUMERIC',
  unit,
  decimals,
  limits: range,
  required: options.required ?? false,
  outOfRangeMessage: options.message ?? null,
});

const text = (id: string, name: string): FormQuestion => ({ ...base, id, name, kind: 'TEXT' });

const choice = (id: string, name: string, labels: string[], required = false): FormQuestion => ({
  ...base,
  id,
  name,
  kind: 'CHOICE',
  required,
  options: labels.map((label) => ({ id: slug(label), label })),
});

export const MOCK_QUESTIONS: Readonly<Record<string, readonly FormQuestion[]>> = {
  CTP: [
    title('t-coccion', 'Parámetros de cocción'),
    numeric('rpm', 'Velocidad cocina 1', 'RPM', 1, limits(0, 10, 3, 4.5), { required: true }),
    numeric('temp', 'Temperatura cocina', '°C', 1, limits(0, 150, 90, 95), {
      required: true,
      message: 'Revisar el suministro de vapor.',
    }),
    numeric('pressure', 'Presión de vapor', 'bar', 2, limits(0, 10, 3.5, 5)),
    numeric('flow', 'Flujo de alimentación', 'TM/h', 0, limits(0, 60, 25, 35)),
    numeric('humidity', 'Humedad', '%', 1, limits(0, 100, 6, 8)),
    choice('estado', 'Estado del equipo', ['Operativo', 'En mantenimiento', 'Detenido'], true),
    text('obs', 'Observaciones'),
  ],
  CTQ: [
    numeric('q1', 'Proteína', '%', 1, limits(0, 100, 66, 68), { required: true }),
    numeric('q2', 'Grasa', '%', 1, limits(0, 100, 9, 10)),
    numeric('q3', 'Ceniza', '%', 1, limits(0, 100, 16, 17)),
    text('obs', 'Observaciones'),
  ],
  PRUEBAS: [
    numeric('p1', 'Variable de prueba 1', 'u', 2, limits(0, 10, 4.5, 5.5), { required: true }),
    numeric('p2', 'Variable de prueba 2', 'u', 1, limits(0, 20, 7.5, 8.5)),
  ],
  REG_PROD: [
    numeric('r1', 'Producción registrada', 'TM', 0, limits(0, 1000), { required: true }),
    numeric('r2', 'Producción acumulada', 'kg', 0, limits(0, 100000)),
  ],
};
