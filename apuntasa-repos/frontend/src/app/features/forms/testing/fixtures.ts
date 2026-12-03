import {
  FormError,
  type FormDefinitionInput,
  type FormDetail,
  type FormEditorCatalog,
  type FormFile,
  type FormFilterContext,
  type FormFilters,
  type FormPage,
  type FormPageRequest,
  type FormStatus,
  type FormSummary,
  type Option,
  type QuestionDefinition,
  type SaveFormResult,
  type StatusChangeResult,
} from '../domain/models/form.model';
import type { FormDraft } from '../domain/models/form-draft.model';
import { draftFromDetail } from '../domain/rules/form-draft.rules';
import { FormRepositoryPort } from '../domain/ports/form.repository.port';
import { matchesFilters } from '../domain/rules/form-filter.rules';
import { validateActivation } from '../domain/rules/form-activation.rules';

const opt = (id: string, label: string): Option => ({ id, label });

export function aForm(overrides: Partial<FormSummary> = {}): FormSummary {
  return {
    id: 'f1',
    name: 'Control de Temperatura',
    business: opt('b1', 'HyAP'),
    category: opt('c1', 'Harina'),
    process: opt('p1', 'Secado'),
    equipment: opt('e1', 'Secador 01'),
    formType: opt('CTP', 'CTP'),
    sites: [opt('s1', 'Callao')],
    updatedBy: 'Karem Dextre',
    updatedAt: '2026-09-08',
    status: 'ACTIVE',
    ...overrides,
  };
}

export function aQuestion(overrides: Partial<QuestionDefinition> = {}): QuestionDefinition {
  return {
    id: 'q1',
    order: 1,
    text: 'Temperatura de salida',
    kind: 'NUMERIC',
    required: true,
    unit: '°C',
    decimals: 1,
    value: { min: 0, max: 150 },
    spec: { min: 90, max: 95 },
    options: [],
    overrides: [],
    hasResponses: false,
    ...overrides,
  };
}

export function aDetail(overrides: Partial<FormDetail> = {}): FormDetail {
  return { ...aForm(), questions: [aQuestion()], hasResults: false, ...overrides };
}

/** Borrador de un Formulario nuevo y válido (Callao, una Pregunta numérica completa). */
export function aDraft(overrides: Partial<FormDraft> = {}): FormDraft {
  return { ...draftFromDetail(aDetail(), 'op-1'), id: null, ...overrides };
}

/** Tres combinaciones: dos de HyAP (Callao y Chimbote) y una de Omega. */
export function someContexts(): FormFilterContext[] {
  const base = {
    category: opt('c1', 'Harina'),
    process: opt('p1', 'Secado'),
    equipment: opt('e1', 'Secador 01'),
    formType: opt('CTP', 'CTP'),
  };
  return [
    { business: opt('b1', 'HyAP'), site: opt('s1', 'Callao'), ...base },
    { business: opt('b1', 'HyAP'), site: opt('s2', 'Chimbote'), ...base },
    {
      business: opt('b2', 'Omega'),
      site: opt('s3', 'Pucusana'),
      category: opt('c2', 'Omega'),
      process: opt('p2', 'Proceso Omega'),
      equipment: opt('e2', 'Equipo Omega 01'),
      formType: opt('CTQ', 'CTQ'),
    },
  ];
}

export const defaultFilters = (overrides: Partial<FormFilters> = {}): FormFilters => ({
  name: '',
  updatedBy: '',
  status: 'ALL',
  businessId: 'ALL',
  siteId: 'ALL',
  categoryId: 'ALL',
  processId: 'ALL',
  equipmentId: 'ALL',
  formTypeId: 'ALL',
  ...overrides,
});

export const manyForms = (count: number): FormSummary[] =>
  Array.from({ length: count }, (_, i) =>
    aForm({
      id: `f${i + 1}`,
      name: `Formulario ${String(i + 1).padStart(3, '0')}`,
      equipment: opt(`e${i}`, `Equipo ${i}`),
    }),
  );

/** Puerto falso en memoria: programable, con fallos y registro de llamadas. */
export class FakeFormRepository extends FormRepositoryPort {
  contexts: FormFilterContext[] = someContexts();
  forms: FormSummary[] = manyForms(60);
  details = new Map<string, FormDetail>();
  failContexts = false;
  searchError: FormError | null = null;
  exportError: FormError | null = null;
  statusError: FormError | null = null;
  readonly searches: { filters: FormFilters; request: FormPageRequest }[] = [];
  readonly exports: FormFilters[] = [];
  readonly statusChanges: { id: string; status: FormStatus }[] = [];
  gate: Promise<void> | null = null;

  override getFilterContexts(): Promise<FormFilterContext[]> {
    return this.failContexts
      ? Promise.reject(new Error('contexts'))
      : Promise.resolve(this.contexts);
  }

  override async search(filters: FormFilters, request: FormPageRequest): Promise<FormPage> {
    this.searches.push({ filters, request });
    const snapshot = this.forms.filter((f) => matchesFilters(f, filters));
    if (this.gate) await this.gate;
    if (this.searchError) throw this.searchError;
    const start = (request.page - 1) * request.pageSize;
    return { rows: snapshot.slice(start, start + request.pageSize), total: snapshot.length };
  }

  override getDetail(id: string): Promise<FormDetail> {
    const detail = this.details.get(id);
    if (detail) return Promise.resolve(detail);
    const summary = this.forms.find((f) => f.id === id);
    return summary
      ? Promise.resolve({ ...summary, questions: [aQuestion()], hasResults: false })
      : Promise.reject(new FormError('NOT_FOUND'));
  }

  override changeStatus(id: string, status: FormStatus): Promise<StatusChangeResult> {
    this.statusChanges.push({ id, status });
    if (this.statusError) return Promise.reject(this.statusError);
    const current = this.forms.find((f) => f.id === id);
    if (!current) return Promise.reject(new FormError('NOT_FOUND'));
    if (status === 'ACTIVE') {
      const detail: FormDetail = this.details.get(id) ?? {
        ...current,
        questions: [aQuestion()],
        hasResults: false,
      };
      const verdict = validateActivation(detail, this.forms);
      if (verdict.status !== 'OK') return Promise.resolve(verdict);
    }
    const updated: FormSummary = { ...current, status, updatedBy: 'Usuario actual' };
    this.forms = this.forms.map((f) => (f.id === id ? updated : f));
    return Promise.resolve({ status: 'OK', form: updated });
  }

  override exportAll(filters: FormFilters): Promise<FormFile> {
    this.exports.push(filters);
    if (this.exportError) return Promise.reject(this.exportError);
    return Promise.resolve({ fileName: 'formularios.xlsx', blob: new Blob(['x']) });
  }

  catalog: FormEditorCatalog = someCatalog();
  failCatalog = false;
  /** Resultado de `saveForm`; `null` guarda de verdad en `forms`. */
  saveResult: SaveFormResult | null = null;
  saveError: Error | null = null;
  readonly saves: FormDefinitionInput[] = [];
  /** Operaciones aplicadas aunque `saveForm` haya fallado (guardado incierto). */
  readonly applied = new Map<string, FormDetail>();
  lookupError: Error | null = null;
  readonly lookups: string[] = [];

  override getEditorCatalog(): Promise<FormEditorCatalog> {
    return this.failCatalog ? Promise.reject(new Error('catalog')) : Promise.resolve(this.catalog);
  }
  override saveForm(input: FormDefinitionInput): Promise<SaveFormResult> {
    this.saves.push(input);
    if (this.saveError) return Promise.reject(this.saveError);
    if (this.saveResult) return Promise.resolve(this.saveResult);
    const form = aDetail({ id: input.id ?? 'nuevo', name: input.name });
    this.applied.set(input.operationId, form);
    return Promise.resolve({ status: 'OK', form });
  }
  override findSavedByOperation(operationId: string): Promise<FormDetail | null> {
    this.lookups.push(operationId);
    if (this.lookupError) return Promise.reject(this.lookupError);
    return Promise.resolve(this.applied.get(operationId) ?? null);
  }
}

/** Catálogo del editor: HyAP (Callao, Chimbote) y Omega (Pucusana). */
export function someCatalog(): FormEditorCatalog {
  const refs = someContexts();
  const seen = new Set<string>();
  const equipment = refs
    .filter((c) => !seen.has(c.equipment.id) && !!seen.add(c.equipment.id))
    .map(({ business, category, process, equipment: e }) => ({
      business,
      category,
      process,
      equipment: e,
    }));
  return {
    equipment,
    sitesByBusiness: {
      b1: [opt('s1', 'Callao'), opt('s2', 'Chimbote')],
      b2: [opt('s3', 'Pucusana')],
    },
    formTypes: [opt('CTP', 'CTP'), opt('CTQ', 'CTQ')],
    units: [
      { symbol: '°C', name: 'Grado Celsius', group: 'SI' },
      { symbol: 'kPa', name: 'Kilopascal', group: 'SI' },
      { symbol: '%', name: 'Porcentaje', group: 'Adimensional' },
    ],
  };
}
