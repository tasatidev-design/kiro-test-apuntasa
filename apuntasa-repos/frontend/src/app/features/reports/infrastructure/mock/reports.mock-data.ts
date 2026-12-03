import type { Option, ReportContext, ReportRow } from '../../domain/models/report.model';

/**
 * Datos ilustrativos derivados del catálogo del demo HTML36. Se reemplazan por el backend cuando
 * exista. Las combinaciones representan el alcance del usuario (Negocio/Sede/Tipo).
 */

const slug = (text: string): string =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

const option = (label: string): Option => ({ id: slug(label), label });

const FORM_TYPES: readonly Option[] = [
  { id: 'CTP', label: 'CTP' },
  { id: 'CTQ', label: 'CTQ' },
  { id: 'PRUEBAS', label: 'Pruebas' },
  { id: 'REG_PROD', label: 'Reg. PROD.' },
];
const typesOf = (...ids: string[]): Option[] => FORM_TYPES.filter((t) => ids.includes(t.id));

interface Chain {
  readonly business: string;
  readonly site: string;
  readonly category: string;
  readonly process: string;
  readonly equipment: string;
  readonly types: readonly Option[];
}

const ALL_TYPES = typesOf('CTP', 'CTQ', 'PRUEBAS', 'REG_PROD');
const CHAINS: readonly Chain[] = [
  {
    business: 'HyAP',
    site: 'Callao',
    category: 'Harina',
    process: 'Descarga',
    equipment: 'Tolva 01',
    types: ALL_TYPES,
  },
  {
    business: 'HyAP',
    site: 'Callao',
    category: 'Harina',
    process: 'Cocina - Prensa',
    equipment: 'Cocina',
    types: ALL_TYPES,
  },
  {
    business: 'HyAP',
    site: 'Callao',
    category: 'Harina',
    process: 'Cocina - Prensa',
    equipment: 'Prensa',
    types: ALL_TYPES,
  },
  {
    business: 'HyAP',
    site: 'Callao',
    category: 'Harina',
    process: 'Secado',
    equipment: 'Secador 01',
    types: ALL_TYPES,
  },
  {
    business: 'HyAP',
    site: 'Callao',
    category: 'Agua',
    process: 'PAMA',
    equipment: 'Equipo PAMA',
    types: ALL_TYPES,
  },
  {
    business: 'HyAP',
    site: 'Callao',
    category: 'Otros',
    process: 'Secado de Lodos',
    equipment: 'Equipo 01',
    types: typesOf('CTP', 'CTQ'),
  },
  {
    business: 'HyAP',
    site: 'Chimbote',
    category: 'Harina',
    process: 'Descarga',
    equipment: 'Tolva 01',
    types: typesOf('CTP', 'CTQ'),
  },
  {
    business: 'HyAP',
    site: 'Chimbote',
    category: 'Harina',
    process: 'Secado',
    equipment: 'Secador 01',
    types: typesOf('CTP', 'CTQ'),
  },
  {
    business: 'Omega',
    site: 'Pucusana',
    category: 'Omega',
    process: 'Proceso Omega',
    equipment: 'Equipo Omega 01',
    types: ALL_TYPES,
  },
];

export const MOCK_CONTEXTS: readonly ReportContext[] = CHAINS.flatMap((c) =>
  c.types.map((formType) => ({
    business: option(c.business),
    site: option(c.site),
    category: option(c.category),
    process: option(c.process),
    equipment: option(c.equipment),
    formType,
  })),
);

interface QuestionTemplate {
  readonly name: string;
  readonly unit: string;
  readonly decimals: number;
  readonly base: number;
  readonly spread: number;
  readonly numeric: boolean;
}

const q = (
  name: string,
  unit: string,
  decimals: number,
  base: number,
  spread: number,
): QuestionTemplate => ({
  name,
  unit,
  decimals,
  base,
  spread,
  numeric: true,
});

const QUESTIONS: Readonly<Record<string, readonly QuestionTemplate[]>> = {
  CTP: [
    q('Temperatura', '°C', 1, 82, 6),
    q('Presión', 'bar', 2, 4.5, 0.8),
    q('RPM', 'RPM', 0, 125, 10),
  ],
  CTQ: [
    q('Grasa', '%', 1, 9.4, 0.8),
    q('Humedad', '%', 1, 9.8, 1.2),
    q('Proteína', '%', 1, 67, 1.5),
  ],
  PRUEBAS: [q('Variable de prueba 1', 'u', 2, 5, 0.6), q('Variable de prueba 2', 'u', 1, 8.1, 0.5)],
  REG_PROD: [q('Producción registrada', 'TM', 0, 120, 12)],
};

const HOURS = ['06:00', '09:30', '12:00', '15:00', '18:00', '21:15'];

/** Generador pseudoaleatorio determinista (mulberry32) para que los datos no cambien entre cargas. */
function seeded(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const isoAddDays = (isoDate: string, days: number): string => {
  const d = new Date(`${isoDate}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
};

/** Respuestas de los últimos `days` días hasta `today`, ordenadas de la más reciente a la más antigua. */
export function buildMockRows(today: string, days = 30): ReportRow[] {
  const rows: ReportRow[] = [];
  const random = seeded(20260908);
  for (const context of MOCK_CONTEXTS) {
    const questions = QUESTIONS[context.formType.id] ?? [];
    for (let back = 0; back < days; back++) {
      const date = isoAddDays(today, -back);
      // Cada contexto registra algunas horas por día, no todas.
      const hours = HOURS.filter(() => random() > 0.45);
      for (const time of hours) {
        for (const question of questions) {
          const raw = question.base + (random() - 0.5) * 2 * question.spread;
          rows.push({
            date,
            time,
            business: context.business.label,
            site: context.site.label,
            category: context.category.label,
            process: context.process.label,
            equipment: context.equipment.label,
            formType: context.formType.label,
            question: question.name,
            value: raw.toFixed(question.decimals),
            unit: question.unit,
            numeric: question.numeric,
            decimals: question.decimals,
          });
        }
        // Una pregunta de texto ocasional (sin unidad), para ejercitar valores no numéricos.
        if (context.formType.id === 'CTQ' && random() > 0.8) {
          rows.push({
            date,
            time,
            business: context.business.label,
            site: context.site.label,
            category: context.category.label,
            process: context.process.label,
            equipment: context.equipment.label,
            formType: context.formType.label,
            question: 'Observaciones',
            value: 'Muestra sin novedad',
            unit: '',
            numeric: false,
            decimals: 0,
          });
        }
      }
    }
  }
  return rows.sort(
    (a, b) =>
      b.date.localeCompare(a.date) ||
      b.time.localeCompare(a.time) ||
      a.equipment.localeCompare(b.equipment),
  );
}
