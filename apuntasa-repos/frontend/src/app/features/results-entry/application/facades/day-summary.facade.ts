import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConnectionStore } from '../../../../core/connectivity/connection.store';
import { Clock } from '../../../../core/time/clock';
import type { ApplicableForm, FormResolution } from '../../domain/models/results-entry.model';
import { dayStatus, editability } from '../../domain/rules/operational-day.rules';
import { buildSummaryMatrix, type SummaryMatrix } from '../../domain/rules/summary.rules';
import { LoadDayInspectionsUseCase } from '../use-cases/load-day-inspections.use-case';
import { ResolveFormUseCase } from '../use-cases/resolve-form.use-case';
import { ResultsEntryFacade, type LoadState } from './results-entry.facade';
import type { Inspection } from '../../domain/models/results-entry.model';

/**
 * Resumen de Datos del Día (CU-BC03-02): matriz Pregunta × Hora real del mismo contexto.
 * Consultar no crea Inspecciones. "Editar" devuelve a la captura de esa misma Inspección.
 */
@Injectable()
export class DaySummaryFacade {
  private readonly entry = inject(ResultsEntryFacade);
  private readonly resolveForm = inject(ResolveFormUseCase);
  private readonly loadDay = inject(LoadDayInspectionsUseCase);
  private readonly user = inject(CurrentUserStore);
  private readonly connection = inject(ConnectionStore);
  private readonly clock = inject(Clock);

  private readonly _open = signal(false);
  private readonly _typeId = signal('');
  private readonly _state = signal<LoadState>('loading');
  private readonly _resolution = signal<FormResolution | null>(null);
  private readonly _inspections = signal<readonly Inspection[]>([]);
  private request = 0;

  readonly isOpen = this._open.asReadonly();
  readonly typeId = this._typeId.asReadonly();
  readonly state = this._state.asReadonly();
  readonly resolutionKind = computed(() => this._resolution()?.kind ?? null);

  readonly form = computed<ApplicableForm | null>(() => {
    const r = this._resolution();
    return r?.kind === 'single' ? r.form : null;
  });
  readonly matrix = computed<SummaryMatrix | null>(() => {
    const form = this.form();
    return form ? buildSummaryMatrix(form, this._inspections()) : null;
  });
  readonly types = computed(() => this.entry.setup()?.formTypes ?? []);

  /** Horas cuya Inspección se puede editar desde el Resumen (día actual, permiso, Formulario activo). */
  readonly editableTimes = computed(() => {
    const form = this.form();
    if (!form) return new Set<string>();
    const day = dayStatus(this.entry.date(), this.clock.today());
    return new Set(
      this._inspections()
        .filter(
          (inspection) =>
            editability({
              canRegister: this.user.can('RESULTADOS_REGISTRAR'),
              day,
              formStatus: form.status,
              online: this.connection.online(),
              inspection,
            }).editable,
        )
        .map((i) => i.time),
    );
  });

  async open(): Promise<void> {
    this._open.set(true);
    this._typeId.set(this.entry.formTypeId());
    await this.load();
  }

  close(): void {
    this.request++;
    this._open.set(false);
  }

  async setType(typeId: string): Promise<void> {
    this._typeId.set(typeId);
    await this.load();
  }

  retry(): Promise<void> {
    return this.load();
  }

  async edit(time: string): Promise<void> {
    if (!this.editableTimes().has(time)) return;
    const typeId = this._typeId();
    this.close();
    await this.entry.goToInspection(typeId, time);
  }

  private async load(): Promise<void> {
    const request = ++this.request;
    this._state.set('loading');
    this._resolution.set(null);
    this._inspections.set([]);
    try {
      const resolution = await this.resolveForm.execute({
        businessId: this.entry.businessId(),
        siteId: this.entry.siteId(),
        processId: this.entry.process()?.id ?? '',
        equipmentId: this.entry.equipmentId(),
        formTypeId: this._typeId(),
      });
      if (request !== this.request) return;
      this._resolution.set(resolution);
      if (resolution.kind === 'single') {
        const inspections = await this.loadDay.execute(
          resolution.form.formSedeId,
          this.entry.date(),
        );
        if (request !== this.request) return;
        this._inspections.set(inspections);
      }
      this._state.set('ready');
    } catch {
      if (request === this.request) this._state.set('error');
    }
  }
}
