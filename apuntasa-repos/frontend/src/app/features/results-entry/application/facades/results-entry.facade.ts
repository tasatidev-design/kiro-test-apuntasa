import { Injectable, computed, effect, inject, signal, untracked } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConnectionStore } from '../../../../core/connectivity/connection.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../core/time/clock';
import type {
  AccessScope,
  ApplicableForm,
  FormResolution,
  Inspection,
  Option,
  ProcessGroup,
  ProcessSetup,
} from '../../domain/models/results-entry.model';
import { RESULTS_ENTRY_MESSAGES as MSG } from '../../domain/results-entry.messages';
import { businessesOf, hasScope, sitesOf } from '../../domain/rules/access.rules';
import {
  validateForm,
  type DraftValues,
  type FieldIssues,
} from '../../domain/rules/answer-validation.rules';
import {
  DEFAULT_HOUR_COUNT,
  buildHourSlots,
  initialAnchor,
  isValidTime,
} from '../../domain/rules/hours.rules';
import { dayStatus, editability } from '../../domain/rules/operational-day.rules';
import { draftFromInspection, isDirty } from '../../domain/rules/save-plan.rules';
import { LoadAccessScopeUseCase } from '../use-cases/load-access-scope.use-case';
import { LoadDayInspectionsUseCase } from '../use-cases/load-day-inspections.use-case';
import { LoadProcessSetupUseCase } from '../use-cases/load-process-setup.use-case';
import { LoadProcessesUseCase } from '../use-cases/load-processes.use-case';
import { ResolveFormUseCase } from '../use-cases/resolve-form.use-case';
import { SaveInspectionUseCase } from '../use-cases/save-inspection.use-case';
import { OfflineSyncFacade } from './offline-sync.facade';

export type Screen = 'context' | 'workspace';
export type LoadState = 'loading' | 'ready' | 'error';
export type ContextState = LoadState | 'no-scope';

const NO_ISSUES: FieldIssues = { errors: [], warnings: [] };
const ALL = 'ALL';

/**
 * Estado de Ingreso de Resultados: selección de contexto y captura por Hora (CU-BC03-01,
 * CU-CD-03, CU-CD-04). Navegar nunca crea Inspecciones; cualquier cambio de contexto, Fecha u
 * Hora con cambios sin guardar pide confirmar el descarte (MSG-002).
 */
@Injectable()
export class ResultsEntryFacade {
  private readonly loadScope = inject(LoadAccessScopeUseCase);
  private readonly loadProcesses = inject(LoadProcessesUseCase);
  private readonly loadSetup = inject(LoadProcessSetupUseCase);
  private readonly resolveForm = inject(ResolveFormUseCase);
  private readonly loadDay = inject(LoadDayInspectionsUseCase);
  private readonly saveInspection = inject(SaveInspectionUseCase);
  private readonly clock = inject(Clock);
  private readonly user = inject(CurrentUserStore);
  private readonly connection = inject(ConnectionStore);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);
  protected readonly sync = inject(OfflineSyncFacade);

  // ---------- contexto ----------
  private readonly _scope = signal<AccessScope | null>(null);
  private readonly _contextState = signal<ContextState>('loading');
  private readonly _businessId = signal('');
  private readonly _siteId = signal('');
  private readonly _categoryFilter = signal(ALL);
  private readonly _groups = signal<readonly ProcessGroup[]>([]);
  private readonly _groupsState = signal<LoadState>('ready');
  private readonly _screen = signal<Screen>('context');

  // ---------- captura ----------
  private readonly _process = signal<Option | null>(null);
  private readonly _setup = signal<ProcessSetup | null>(null);
  private readonly _equipmentId = signal('');
  private readonly _formTypeId = signal('');
  private readonly _date = signal('');
  private readonly _hourCount = signal<number>(DEFAULT_HOUR_COUNT);
  private readonly _extraTimes = signal<readonly string[]>([]);
  private readonly _resolution = signal<FormResolution | null>(null);
  private readonly _inspections = signal<readonly Inspection[]>([]);
  private readonly _workspaceState = signal<LoadState>('loading');
  private readonly _selectedTime = signal<string | null>(null);
  private readonly _draft = signal<DraftValues>({});
  private readonly _touched = signal<ReadonlySet<string>>(new Set());
  private readonly _submitAttempted = signal(false);
  private readonly _saving = signal(false);
  private readonly _formAlert = signal<string | null>(null);
  private readonly _focusRequest = signal<{ questionId: string; token: number } | null>(null);
  private focusToken = 0;
  private workspaceRequest = 0;

  readonly screen = this._screen.asReadonly();
  readonly contextState = this._contextState.asReadonly();
  readonly businessId = this._businessId.asReadonly();
  readonly siteId = this._siteId.asReadonly();
  readonly categoryFilter = this._categoryFilter.asReadonly();
  readonly groupsState = this._groupsState.asReadonly();
  readonly process = this._process.asReadonly();
  readonly setup = this._setup.asReadonly();
  readonly equipmentId = this._equipmentId.asReadonly();
  readonly formTypeId = this._formTypeId.asReadonly();
  readonly date = this._date.asReadonly();
  readonly hourCount = this._hourCount.asReadonly();
  readonly resolution = this._resolution.asReadonly();
  readonly inspections = this._inspections.asReadonly();
  readonly workspaceState = this._workspaceState.asReadonly();
  readonly selectedTime = this._selectedTime.asReadonly();
  readonly draft = this._draft.asReadonly();
  readonly saving = this._saving.asReadonly();
  readonly formAlert = this._formAlert.asReadonly();
  readonly focusRequest = this._focusRequest.asReadonly();
  readonly online = this.connection.online;
  readonly noScopeMessage = MSG.noScopeAssigned;

  readonly businesses = computed(() => {
    const scope = this._scope();
    return scope ? businessesOf(scope) : [];
  });
  readonly sites = computed(() => {
    const scope = this._scope();
    return scope ? sitesOf(scope, this._businessId()) : [];
  });
  readonly visibleGroups = computed(() => {
    const filter = this._categoryFilter();
    return filter === ALL ? this._groups() : this._groups().filter((g) => g.category.id === filter);
  });
  readonly categories = computed(() => this._groups().map((g) => g.category));
  readonly contextBadge = computed(() => {
    const business = this.businesses().find((b) => b.id === this._businessId())?.label;
    const site = this.sites().find((s) => s.id === this._siteId())?.label;
    return [business, site].filter(Boolean).join(' · ');
  });

  readonly form = computed<ApplicableForm | null>(() => {
    const r = this._resolution();
    return r?.kind === 'single' ? r.form : null;
  });
  readonly slots = computed(() =>
    buildHourSlots([...this._extraTimes(), ...this._inspections().map((i) => i.time)]),
  );
  readonly day = computed(() => dayStatus(this._date(), this.clock.today()));
  readonly canRegister = computed(() => this.user.can('RESULTADOS_REGISTRAR'));
  readonly currentInspection = computed(
    () => this._inspections().find((i) => i.time === this._selectedTime()) ?? null,
  );
  /** Horas con Inspección guardada (con al menos una Respuesta vigente). */
  readonly registeredTimes = computed(
    () =>
      new Set(
        this._inspections()
          .filter((i) => Object.values(i.answers).some((a) => a.value !== null))
          .map((i) => i.time),
      ),
  );
  readonly hourAnchor = computed(
    () =>
      this._selectedTime() ??
      initialAnchor(this.slots(), this.day() === 'open', this.clock.currentTime()),
  );
  readonly editState = computed(() => {
    const form = this.form();
    return editability({
      canRegister: this.canRegister(),
      day: this.day(),
      formStatus: form?.status ?? 'ACTIVE',
      online: this.online(),
      inspection: this.currentInspection(),
    });
  });
  readonly issues = computed(() => {
    const form = this.form();
    return form && this._selectedTime()
      ? validateForm(form, this._draft(), this.currentInspection())
      : {};
  });
  readonly dirty = computed(() => {
    const form = this.form();
    return (
      !!form && !!this._selectedTime() && isDirty(form, this._draft(), this.currentInspection())
    );
  });
  /** Errores y advertencias visibles: solo de campos tocados o tras intentar guardar. */
  readonly visibleIssues = computed<Readonly<Record<string, FieldIssues>>>(() => {
    const touched = this._touched();
    const attempted = this._submitAttempted();
    return Object.fromEntries(
      Object.entries(this.issues()).map(([id, issue]) => [
        id,
        attempted || touched.has(id) ? issue : NO_ISSUES,
      ]),
    );
  });
  readonly equipmentLabel = computed(
    () => this._setup()?.equipment.find((e) => e.id === this._equipmentId())?.label ?? '',
  );
  readonly formTypeLabel = computed(
    () => this._setup()?.formTypes.find((t) => t.id === this._formTypeId())?.label ?? '',
  );
  readonly formNotice = computed(() => {
    const r = this._resolution();
    if (r?.kind === 'none') return MSG.noActiveForm;
    if (r?.kind === 'ambiguous') return MSG.ambiguousForm;
    return null;
  });

  constructor() {
    // Tras sincronizar, se recarga el día para reflejar los estados confirmados.
    let seen = untracked(() => this.sync.syncVersion());
    effect(() => {
      const version = this.sync.syncVersion();
      if (version !== seen && untracked(() => this._screen()) === 'workspace')
        void this.reloadDay();
      seen = version;
    });
  }

  // ---------- contexto ----------

  async init(): Promise<void> {
    this._contextState.set('loading');
    try {
      const scope = await this.loadScope.execute();
      this._scope.set(scope);
      this._contextState.set(hasScope(scope, this.user.isAdministrator()) ? 'ready' : 'no-scope');
    } catch {
      this._contextState.set('error');
    }
  }

  selectBusiness(id: string): void {
    this._businessId.set(id);
    this.clearProcesses();
    this._siteId.set('');
  }

  async selectSite(id: string): Promise<void> {
    this._siteId.set(id);
    this._categoryFilter.set(ALL);
    this._groups.set([]);
    if (!id) return;
    this._groupsState.set('loading');
    try {
      this._groups.set(await this.loadProcesses.execute(this._businessId(), id));
      this._groupsState.set('ready');
    } catch {
      this._groupsState.set('error');
    }
  }

  retryProcesses(): Promise<void> {
    return this.selectSite(this._siteId());
  }

  setCategoryFilter(id: string): void {
    this._categoryFilter.set(id);
  }

  async openProcess(process: Option): Promise<void> {
    const request = ++this.workspaceRequest;
    this._screen.set('workspace');
    this._workspaceState.set('loading');
    this._process.set(process);
    this.resetCapture();
    try {
      const setup = await this.loadSetup.execute(this._businessId(), this._siteId(), process.id);
      if (request !== this.workspaceRequest) return;
      this._setup.set(setup);
      this._equipmentId.set(setup.equipment[0]?.id ?? '');
      this._formTypeId.set(setup.formTypes[0]?.id ?? '');
      this._date.set(this.clock.today());
      await this.loadForm();
    } catch {
      if (request === this.workspaceRequest) this._workspaceState.set('error');
    }
  }

  async back(): Promise<void> {
    if (!(await this.confirmDiscard())) return;
    this.workspaceRequest++;
    this._screen.set('context');
    this._process.set(null);
    this.resetCapture();
  }

  // ---------- captura ----------

  async selectEquipment(id: string): Promise<void> {
    if (id === this._equipmentId() || !(await this.confirmDiscard())) return;
    this._equipmentId.set(id);
    await this.loadForm();
  }

  async selectFormType(id: string): Promise<void> {
    if (id === this._formTypeId() || !(await this.confirmDiscard())) return;
    this._formTypeId.set(id);
    await this.loadForm();
  }

  async setDate(date: string): Promise<void> {
    if (!date || date === this._date() || !(await this.confirmDiscard())) return;
    this._date.set(date);
    this._extraTimes.set([]);
    await this.reloadDay();
  }

  setHourCount(count: number): void {
    this._hourCount.set(count);
  }

  async selectHour(time: string): Promise<void> {
    if (time === this._selectedTime() || !(await this.confirmDiscard())) return;
    this.pick(time);
  }

  /** Prepara una Hora nueva o recupera la existente. No crea registros hasta Guardar (RN-015). */
  async createInspection(time: string): Promise<{ ok: true } | { ok: false; error: string }> {
    if (!isValidTime(time)) return { ok: false, error: 'Ingrese la hora de la inspección.' };
    const gate = editability({
      canRegister: this.canRegister(),
      day: this.day(),
      formStatus: this.form()?.status ?? 'ACTIVE',
      online: true,
      inspection: null,
    });
    if (!gate.editable) return { ok: false, error: gate.reason ?? MSG.noPermission };
    if (!(await this.confirmDiscard())) return { ok: false, error: MSG.discardChanges };
    if (!this._inspections().some((i) => i.time === time)) {
      this._extraTimes.update((times) => (times.includes(time) ? times : [...times, time]));
    }
    this.pick(time);
    return { ok: true };
  }

  /** Abre una Hora de otro Tipo desde el Resumen, conservando la hora elegida. */
  async goToInspection(formTypeId: string, time: string): Promise<void> {
    if (!(await this.confirmDiscard())) return;
    if (formTypeId !== this._formTypeId()) {
      this._formTypeId.set(formTypeId);
      this._selectedTime.set(time);
      await this.loadForm();
    }
    this.pick(time);
  }

  setAnswer(questionId: string, value: string): void {
    this._draft.update((d) => ({ ...d, [questionId]: value }));
    this._touched.update((t) => new Set(t).add(questionId));
    this._formAlert.set(null);
  }

  async save(): Promise<void> {
    const form = this.form();
    const time = this._selectedTime();
    if (!form || !time || this._saving()) return;
    this._saving.set(true);
    this._submitAttempted.set(true);
    try {
      const result = await this.saveInspection.execute({
        form,
        draft: this._draft(),
        existing: this.currentInspection(),
        date: this._date(),
        time,
        label: `${this.equipmentLabel()} · ${this.formTypeLabel()}`,
        online: this.online(),
        canRegister: this.canRegister(),
      });
      switch (result.status) {
        case 'BLOCKED':
          this._formAlert.set(result.reason);
          break;
        case 'INVALID': {
          const first = form.questions.find((q) => (result.issues[q.id]?.errors.length ?? 0) > 0);
          if (first) this._focusRequest.set({ questionId: first.id, token: ++this.focusToken });
          break;
        }
        case 'EMPTY':
          this._formAlert.set(MSG.atLeastOneAnswer);
          break;
        case 'DUPLICATE': {
          // Se recupera la Inspección existente, pero se conserva lo que el usuario escribió para
          // que pueda continuar por edición de esa misma Inspección (FE-05.2).
          const typed = this._draft();
          await this.reloadDay();
          this._draft.set(typed);
          this._submitAttempted.set(true);
          this._formAlert.set(MSG.duplicateInspection);
          break;
        }
        case 'NOT_CONFIRMED':
          this._formAlert.set(MSG.saveNotConfirmed);
          break;
        case 'SAVED':
          this.applySaved(form, result.inspection);
          this.toast.show(result.local ? MSG.savedLocally : MSG.saved, 'success');
          if (result.local) await this.sync.refresh();
          break;
      }
    } finally {
      this._saving.set(false);
    }
  }

  retryWorkspace(): Promise<void> {
    return this.loadForm();
  }

  /** Confirmación de descarte (MSG-002). Devuelve `true` si puede continuar. */
  async confirmDiscard(): Promise<boolean> {
    if (!this.dirty()) return true;
    const accepted = await this.confirm.ask({
      title: 'Cambios sin guardar',
      message: MSG.discardChanges,
      confirmLabel: 'Descartar cambios',
      cancelLabel: 'Continuar editando',
    });
    if (accepted) this.restoreDraft();
    return accepted;
  }

  // ---------- internos ----------

  private pick(time: string): void {
    this._selectedTime.set(time);
    this.restoreDraft();
  }

  private restoreDraft(): void {
    const form = this.form();
    const time = this._selectedTime();
    this._draft.set(form && time ? draftFromInspection(form, this.currentInspection()) : {});
    this._touched.set(new Set());
    this._submitAttempted.set(false);
    this._formAlert.set(null);
  }

  private applySaved(form: ApplicableForm, inspection: Inspection): void {
    this._inspections.update((list) => [
      ...list.filter((i) => i.time !== inspection.time),
      inspection,
    ]);
    this._draft.set(draftFromInspection(form, inspection));
    // Las advertencias de Especificación siguen visibles tras guardar.
    this._touched.set(
      new Set(
        Object.entries(inspection.answers)
          .filter(([, a]) => a.value !== null)
          .map(([id]) => id),
      ),
    );
    this._submitAttempted.set(false);
    this._formAlert.set(null);
  }

  private resetCapture(): void {
    this._setup.set(null);
    this._resolution.set(null);
    this._inspections.set([]);
    this._extraTimes.set([]);
    this._selectedTime.set(null);
    this._draft.set({});
    this._touched.set(new Set());
    this._submitAttempted.set(false);
    this._formAlert.set(null);
  }

  private clearProcesses(): void {
    this._groups.set([]);
    this._categoryFilter.set(ALL);
    this._groupsState.set('ready');
  }

  private async loadForm(): Promise<void> {
    const request = ++this.workspaceRequest;
    this._workspaceState.set('loading');
    this._resolution.set(null);
    this._inspections.set([]);
    if (!this._formTypeId() || !this._equipmentId()) {
      this._workspaceState.set('ready');
      return;
    }
    try {
      const resolution = await this.resolveForm.execute({
        businessId: this._businessId(),
        siteId: this._siteId(),
        processId: this._process()?.id ?? '',
        equipmentId: this._equipmentId(),
        formTypeId: this._formTypeId(),
      });
      if (request !== this.workspaceRequest) return;
      this._resolution.set(resolution);
      if (resolution.kind === 'single') {
        const inspections = await this.loadDay.execute(resolution.form.formSedeId, this._date());
        if (request !== this.workspaceRequest) return;
        this._inspections.set(inspections);
      }
      this.keepSelectionIfPossible();
      this._workspaceState.set('ready');
    } catch {
      if (request === this.workspaceRequest) this._workspaceState.set('error');
    }
  }

  private async reloadDay(): Promise<void> {
    const form = this.form();
    if (!form) return;
    const request = ++this.workspaceRequest;
    this._workspaceState.set('loading');
    try {
      const inspections = await this.loadDay.execute(form.formSedeId, this._date());
      if (request !== this.workspaceRequest) return;
      this._inspections.set(inspections);
      this.keepSelectionIfPossible();
      this._workspaceState.set('ready');
    } catch {
      if (request === this.workspaceRequest) this._workspaceState.set('error');
    }
  }

  /** Conserva la Hora elegida si sigue existiendo en la grilla; recupera sus propios valores. */
  private keepSelectionIfPossible(): void {
    const time = this._selectedTime();
    if (time && !this.slots().some((s) => s.time === time)) this._selectedTime.set(null);
    this.restoreDraft();
  }
}
