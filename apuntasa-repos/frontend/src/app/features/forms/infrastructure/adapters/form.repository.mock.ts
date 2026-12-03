import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import { formatIsoDate } from '../../../../shared/util/format';
import {
  FormError,
  type FormDetail,
  type FormFile,
  type FormFilterContext,
  type FormFilters,
  type FormPage,
  type FormPageRequest,
  type FormStatus,
  type FormSummary,
  type StatusChangeResult,
} from '../../domain/models/form.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { validateActivation } from '../../domain/rules/form-activation.rules';
import { describeFilters } from '../../domain/rules/filter-summary.rules';
import { matchesFilters } from '../../domain/rules/form-filter.rules';
import { buildFormsWorkbook } from '../export/forms-workbook';
import { buildMockForms, MOCK_CONTEXTS } from '../mock/forms.mock-data';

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

  override async getFilterContexts(): Promise<FormFilterContext[]> {
    await wait(LATENCY_MS);
    return [...MOCK_CONTEXTS];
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
      filters: describeFilters(filters, MOCK_CONTEXTS),
      generatedAt: `${formatIsoDate(this.clock.today())} ${this.clock.currentTime()} (America/Lima)`,
    });
    return { blob, fileName: `NOVA_Formularios_${this.clock.today()}.xlsx` };
  }

  private matching(filters: FormFilters): FormSummary[] {
    return this.forms
      .map(toSummary)
      .filter((f) => matchesFilters(f, filters))
      .sort(byRecency);
  }
}
