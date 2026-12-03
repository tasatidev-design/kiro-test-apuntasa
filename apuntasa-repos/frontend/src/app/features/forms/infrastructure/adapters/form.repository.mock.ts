import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import { formatIsoDate } from '../../../../shared/util/format';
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
  type QuestionInput,
  type SaveFormResult,
  type StatusChangeResult,
} from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { validateActivation } from '../../domain/rules/form-activation.rules';
import { describeFilters } from '../../domain/rules/filter-summary.rules';
import { findLockViolation } from '../../domain/rules/form-locks.rules';
import { matchesFilters } from '../../domain/rules/form-filter.rules';
import { buildFormsWorkbook } from '../export/forms-workbook';
import {
  buildEditorCatalog,
  buildMockForms,
  EQUIPMENT,
  FORM_TYPES,
  MOCK_CONTEXTS,
} from '../mock/forms.mock-data';

const LATENCY_MS = 250;
const CURRENT_USER = 'Usuario actual';
const wait = (ms: number): Promise<void> => new Promise((resolve) => setTimeout(resolve, ms));

/** El inventario no incluye la definición: solo lo que se muestra en la fila. */
function toSummary(detail: FormDetail): FormSummary {
  const { questions: _questions, hasResults: _hasResults, ...summary } = detail;
  return summary;
}

/** Más reciente primero; a igual fecha, por Nombre. */
const byRecency = (a: FormSummary, b: FormSummary): number =>
  b.updatedAt.localeCompare(a.updatedAt) || a.name.localeCompare(b.name, 'es');

/**
 * Adaptador MOCK. Filtra, ordena y pagina como lo hará el servidor, y aplica las reglas de
 * reactivación (RN-045, RN-038, nombre duplicado). Los cambios viven en memoria mientras dure la
 * sesión de la pantalla.
 */
@Injectable()
export class FormRepositoryMock extends FormRepositoryPort {
  private readonly clock = inject(Clock);
  private forms: FormDetail[] = buildMockForms();
  private contexts: FormFilterContext[] = [...MOCK_CONTEXTS];
  /** Guardados ya aplicados por operación: reintentar no crea otra identidad (FE-06). */
  private readonly operations = new Map<string, FormDetail>();
  private idSeq = 0;

  override async getFilterContexts(): Promise<FormFilterContext[]> {
    await wait(LATENCY_MS);
    return [...this.contexts];
  }

  override async search(filters: FormFilters, request: FormPageRequest): Promise<FormPage> {
    await wait(LATENCY_MS);
    const all = this.matching(filters);
    const start = (request.page - 1) * request.pageSize;
    return { rows: all.slice(start, start + request.pageSize), total: all.length };
  }

  override async getDetail(id: string): Promise<FormDetail> {
    await wait(LATENCY_MS);
    const found = this.forms.find((f) => f.id === id);
    if (!found) throw new FormError('NOT_FOUND');
    return found;
  }

  override async changeStatus(id: string, status: FormStatus): Promise<StatusChangeResult> {
    await wait(LATENCY_MS);
    const current = this.forms.find((f) => f.id === id);
    if (!current) throw new FormError('NOT_FOUND');
    if (status === 'ACTIVE') {
      const verdict = validateActivation(current, this.forms.map(toSummary));
      if (verdict.status !== 'OK') return verdict;
    }
    const updated: FormDetail = {
      ...current,
      status,
      updatedBy: CURRENT_USER,
      updatedAt: this.clock.today(),
    };
    this.forms = this.forms.map((f) => (f.id === id ? updated : f));
    return { status: 'OK', form: toSummary(updated) };
  }

  override async exportAll(filters: FormFilters): Promise<FormFile> {
    await wait(LATENCY_MS);
    const blob = await buildFormsWorkbook({
      forms: this.matching(filters),
      filters: describeFilters(filters, this.contexts),
      generatedAt: `${formatIsoDate(this.clock.today())} ${this.clock.currentTime()} (America/Lima)`,
    });
    return { blob, fileName: `NOVA_Formularios_${this.clock.today()}.xlsx` };
  }

  override async getEditorCatalog(): Promise<FormEditorCatalog> {
    await wait(LATENCY_MS);
    return buildEditorCatalog();
  }

  override async findSavedByOperation(operationId: string): Promise<FormDetail | null> {
    await wait(LATENCY_MS);
    return this.operations.get(operationId) ?? null;
  }

  override async saveForm(input: FormDefinitionInput): Promise<SaveFormResult> {
    await wait(LATENCY_MS);
    const applied = this.operations.get(input.operationId);
    if (applied) return { status: 'OK', form: applied };

    const existing = input.id ? this.forms.find((f) => f.id === input.id) : undefined;
    if (input.id && !existing) throw new FormError('NOT_FOUND');
    if (existing) {
      const violation = findLockViolation(existing, input);
      if (violation) return violation;
    }

    const entry = EQUIPMENT.find((e) => e.equipment.id === input.equipmentId);
    const formType = FORM_TYPES.find((t) => t.id === input.formTypeId);
    const available = buildEditorCatalog().sitesByBusiness[entry?.business.id ?? ''] ?? [];
    const sites = input.siteIds
      .map((id) => available.find((s) => s.id === id))
      .filter((s): s is Option => !!s);
    // Equipo, Tipo y Sedes deben existir y las Sedes pertenecer al Negocio del Equipo.
    if (!entry || !formType || sites.length !== input.siteIds.length) throw new FormError('FAILED');

    const id = existing?.id ?? this.nextId();
    const candidate: FormDetail = {
      id,
      name: input.name,
      business: entry.business,
      category: entry.category,
      process: entry.process,
      equipment: entry.equipment,
      formType,
      sites,
      status: existing?.status ?? 'ACTIVE',
      updatedBy: CURRENT_USER,
      updatedAt: this.clock.today(),
      hasResults: existing?.hasResults ?? false,
      questions: input.questions.map((q, i) => this.toQuestion(q, i, id, existing)),
    };
    if (candidate.status === 'ACTIVE') {
      const verdict = validateActivation(candidate, this.forms.map(toSummary));
      if (verdict.status !== 'OK') return verdict;
    }
    this.forms = existing
      ? this.forms.map((f) => (f.id === id ? candidate : f))
      : [...this.forms, candidate];
    this.operations.set(input.operationId, candidate);
    this.registerContexts(candidate);
    return { status: 'OK', form: candidate };
  }

  private nextId(): string {
    const max = this.forms.reduce((m, f) => Math.max(m, Number(f.id.replace(/\D/g, '')) || 0), 0);
    return `f${String(max + 1).padStart(3, '0')}`;
  }

  /** Conserva identidad y marca de Respuestas de lo ya guardado; asigna ID interno a lo nuevo. */
  private toQuestion(
    q: QuestionInput,
    index: number,
    formId: string,
    existing: FormDetail | undefined,
  ): QuestionDefinition {
    const before = existing?.questions.find((e) => e.id === q.id);
    return {
      id: q.id ?? `${formId}-n${++this.idSeq}`,
      order: index + 1,
      text: q.text,
      kind: q.kind,
      required: q.required,
      unit: q.unit,
      decimals: q.decimals,
      value: q.value,
      spec: q.spec,
      options: q.options.map((o, i) => ({
        id: o.id ?? `o${++this.idSeq}`,
        label: o.label,
        order: i + 1,
        hasResponses: before?.options.find((b) => b.id === o.id)?.hasResponses ?? false,
      })),
      overrides: q.overrides,
      hasResponses: before?.hasResponses ?? false,
    };
  }

  /** Un Formulario en una Sede nueva debe poder hallarse con los filtros dependientes. */
  private registerContexts(form: FormDetail): void {
    for (const site of form.sites) {
      for (const type of FORM_TYPES) {
        const known = this.contexts.some(
          (c) =>
            c.site.id === site.id &&
            c.equipment.id === form.equipment.id &&
            c.formType.id === type.id,
        );
        if (!known) {
          this.contexts.push({
            business: form.business,
            site,
            category: form.category,
            process: form.process,
            equipment: form.equipment,
            formType: type,
          });
        }
      }
    }
  }

  private matching(filters: FormFilters): FormSummary[] {
    return this.forms
      .map(toSummary)
      .filter((f) => matchesFilters(f, filters))
      .sort(byRecency);
  }
}
