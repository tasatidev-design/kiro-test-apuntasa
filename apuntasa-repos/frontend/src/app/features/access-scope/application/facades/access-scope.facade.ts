import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { Clock } from '../../../../core/time/clock';
import { ACCESS_MESSAGES as MSG } from '../../domain/access-scope.messages';
import type {
  Assignment,
  AssignmentStatus,
  NewAssignment,
  Option,
  PeriodChange,
  ScopeCatalog,
  ScopeUser,
  ScopeViolation,
} from '../../domain/models/access-scope.model';
import {
  hasOverlap,
  messageFor,
  statusOf,
  validateCombination,
  validatePeriod,
  validatePeriodChange,
} from '../../domain/rules/scope.rules';
import {
  LoadAssignmentsUseCase,
  LoadScopeCatalogUseCase,
  SaveScopeUseCase,
  SearchUsersUseCase,
} from '../use-cases/access-scope-use-cases';

export type LoadState = 'idle' | 'loading' | 'ready' | 'error';

/**
 * Datos del formulario «Alcance de información»: casillas de Negocio, Planta/Sede y Tipo de
 * Formulario (selección múltiple) y la vigencia. Cada Sede elegida con cada Tipo elegido genera una
 * asignación explícita en el resumen antes de confirmar.
 */
export interface ScopeForm {
  readonly businessIds: readonly string[];
  readonly siteIds: readonly string[];
  readonly formTypeIds: readonly string[];
  readonly start: string;
  readonly end: string;
}

/** Sede ofrecida, con el Negocio al que pertenece. */
export interface SiteOption extends Option {
  readonly businessId: string;
}

/** Texto del «Resumen del alcance seleccionado». */
export interface SelectionSummary {
  readonly businesses: readonly string[];
  readonly sites: readonly string[];
  readonly formTypes: readonly string[];
}

/** Errores bajo cada campo del formulario. */
export interface FormErrors {
  readonly user?: string;
  readonly combination?: string;
  readonly start?: string;
  readonly end?: string;
  readonly period?: string;
}

/** Una fila del resumen: una asignación confirmada o una nueva en edición. */
export interface ScopeRow {
  readonly key: string;
  readonly business: Option;
  readonly site: Option;
  readonly formType: Option;
  readonly start: string;
  readonly end: string | null;
  readonly status: AssignmentStatus;
  readonly pending: 'NEW' | 'EDITED' | null;
  /** Vigencia guardada, para mostrar lo que cambió. */
  readonly original: { readonly start: string; readonly end: string | null } | null;
  readonly reason: string | null;
  readonly error: string | null;
  /** Una asignación existente no se elimina: se cierra o se corrige. */
  readonly existing: boolean;
}

const EMPTY_FORM: ScopeForm = { businessIds: [], siteIds: [], formTypeIds: [], start: '', end: '' };

const toggled = (list: readonly string[], id: string): string[] =>
  list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

let sequence = 0;
const nextTempId = (): string => `new:${++sequence}`;
const newOperationId = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `op-${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * Configurar Accesos (CU-BC04-01): alcance de datos de un Usuario existente de Seguridad NOVA.
 * Cada asignación es una combinación completa Negocio + Sede + Tipo con vigencia; no se crean
 * combinaciones cruzadas ni se administran roles. Los cambios se acumulan y se confirman juntos.
 */
@Injectable()
export class AccessScopeFacade {
  private readonly searchUsers = inject(SearchUsersUseCase);
  private readonly loadCatalog = inject(LoadScopeCatalogUseCase);
  private readonly loadAssignments = inject(LoadAssignmentsUseCase);
  private readonly saveScope = inject(SaveScopeUseCase);
  private readonly user = inject(CurrentUserStore);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);
  private readonly clock = inject(Clock);

  private readonly _usersState = signal<LoadState>('loading');
  private readonly _users = signal<readonly ScopeUser[]>([]);
  private readonly _query = signal('');
  private readonly _catalogState = signal<LoadState>('loading');
  private readonly _catalog = signal<ScopeCatalog | null>(null);
  private readonly _selected = signal<ScopeUser | null>(null);
  private readonly _assignmentsState = signal<LoadState>('idle');
  private readonly _assignments = signal<readonly Assignment[]>([]);
  private readonly _created = signal<readonly NewAssignment[]>([]);
  private readonly _modified = signal<Readonly<Record<string, PeriodChange>>>({});
  private readonly _form = signal<ScopeForm>(EMPTY_FORM);
  private readonly _formErrors = signal<FormErrors>({});
  private readonly _rowErrors = signal<Readonly<Record<string, string>>>({});
  private readonly _notice = signal<string | null>(null);
  private readonly _message = signal<string | null>(null);
  private readonly _confirming = signal(false);
  private readonly _saving = signal(false);
  private readonly _uncertain = signal(false);
  private operationId = newOperationId();
  private userRequest = 0;
  private assignmentsRequest = 0;

  readonly usersState = this._usersState.asReadonly();
  readonly users = this._users.asReadonly();
  readonly query = this._query.asReadonly();
  readonly catalogState = this._catalogState.asReadonly();
  readonly catalog = this._catalog.asReadonly();
  readonly selected = this._selected.asReadonly();
  readonly assignmentsState = this._assignmentsState.asReadonly();
  readonly form = this._form.asReadonly();
  readonly formErrors = this._formErrors.asReadonly();
  /** Aviso general de carga o de guardado. */
  readonly notice = this._notice.asReadonly();
  readonly message = this._message.asReadonly();
  readonly confirming = this._confirming.asReadonly();
  readonly saving = this._saving.asReadonly();
  readonly uncertain = this._uncertain.asReadonly();
  readonly canAdminister = computed(() => this.user.can('ALCANCES_ADMINISTRAR'));

  /** Sedes de los Negocios elegidos (config_negocios_sedes). */
  readonly sites = computed<readonly SiteOption[]>(() => {
    const chosen = this._form().businessIds;
    return (this._catalog()?.businesses ?? [])
      .filter((b) => chosen.includes(b.id))
      .flatMap((b) => b.sites.map((site) => ({ ...site, businessId: b.id })));
  });
  /** Los Tipos se ofrecen una vez elegida al menos una Sede. */
  readonly formTypes = computed<readonly Option[]>(() =>
    this._form().siteIds.length > 0 ? (this._catalog()?.formTypes ?? []) : [],
  );
  readonly selectionSummary = computed<SelectionSummary>(() => {
    const form = this._form();
    const catalog = this._catalog();
    const label = (list: readonly Option[], ids: readonly string[]): string[] =>
      list.filter((o) => ids.includes(o.id)).map((o) => o.label);
    return {
      businesses: label(catalog?.businesses ?? [], form.businessIds),
      sites: label(this.sites(), form.siteIds),
      formTypes: label(catalog?.formTypes ?? [], form.formTypeIds),
    };
  });
  readonly pendingCount = computed(
    () => this._created().length + Object.keys(this._modified()).length,
  );
  readonly dirty = computed(() => this.pendingCount() > 0);
  /** Un Administrador tiene acceso integral: sus asignaciones no son requisito. */
  readonly integralAccess = computed(() => this._selected()?.role === 'ADMINISTRADOR');

  readonly rows = computed<readonly ScopeRow[]>(() => {
    const today = this.clock.today();
    const modified = this._modified();
    const errors = this._rowErrors();
    const catalog = this._catalog();
    const fresh: ScopeRow[] = this._created().map((c) => {
      const business = catalog?.businesses.find((b) => b.id === c.businessId);
      return {
        key: c.tempId,
        business: { id: c.businessId, label: business?.label ?? c.businessId },
        site: business?.sites.find((s) => s.id === c.siteId) ?? { id: c.siteId, label: c.siteId },
        formType: catalog?.formTypes.find((t) => t.id === c.formTypeId) ?? {
          id: c.formTypeId,
          label: c.formTypeId,
        },
        start: c.start,
        end: c.end,
        status: statusOf(c, today),
        pending: 'NEW',
        original: null,
        reason: null,
        error: errors[c.tempId] ?? null,
        existing: false,
      };
    });
    const saved: ScopeRow[] = this._assignments().map((a) => {
      const change = modified[a.id];
      const period = change ? { start: change.start, end: change.end } : a;
      return {
        key: a.id,
        business: a.business,
        site: a.site,
        formType: a.formType,
        start: period.start,
        end: period.end,
        status: statusOf(period, today),
        pending: change ? 'EDITED' : null,
        original: change ? { start: a.start, end: a.end } : null,
        reason: change?.reason ?? null,
        error: errors[a.id] ?? null,
        existing: true,
      };
    });
    return [...fresh, ...saved];
  });

  // ---------- Carga y búsqueda de Usuarios ----------

  async init(): Promise<void> {
    this._catalogState.set('loading');
    const catalog = await this.loadCatalog.execute();
    if (catalog.status === 'ERROR') {
      this._message.set(catalog.message);
      this._catalogState.set('error');
    } else {
      this._catalog.set(catalog.value);
      this._catalogState.set('ready');
    }
    await this.search(this._query());
  }

  async search(query: string): Promise<void> {
    const request = ++this.userRequest;
    this._query.set(query);
    this._usersState.set('loading');
    const result = await this.searchUsers.execute(query);
    if (request !== this.userRequest) return;
    if (result.status === 'ERROR') {
      this._message.set(result.message);
      this._usersState.set('error');
      return;
    }
    this._users.set(result.value);
    this._usersState.set('ready');
  }

  /**
   * Selecciona otro destinatario. No copia el alcance del anterior (FA-03); con cambios sin
   * guardar pide confirmar el descarte (MSG-002). Devuelve `true` si cambió de Usuario.
   */
  async selectUser(target: ScopeUser): Promise<boolean> {
    if (this._selected()?.id === target.id) return false;
    if (!(await this.confirmDiscard())) return false;
    this._selected.set(target);
    this.resetEdit();
    this._form.set(EMPTY_FORM);
    this._formErrors.set({});
    await this.reloadAssignments(target.id);
    return true;
  }

  retryAssignments(): Promise<void> {
    const selected = this._selected();
    return selected ? this.reloadAssignments(selected.id) : Promise.resolve();
  }

  // ---------- Formulario «Alcance de información» ----------

  toggleBusiness(id: string): void {
    this._form.update((f) => this.normalize({ ...f, businessIds: toggled(f.businessIds, id) }));
    this.clearFormErrors('combination', 'period');
  }

  toggleSite(id: string): void {
    this._form.update((f) => this.normalize({ ...f, siteIds: toggled(f.siteIds, id) }));
    this.clearFormErrors('combination', 'period');
  }

  toggleFormType(id: string): void {
    this._form.update((f) => ({ ...f, formTypeIds: toggled(f.formTypeIds, id) }));
    this.clearFormErrors('combination', 'period');
  }

  setStart(start: string): void {
    this._form.update((f) => ({ ...f, start }));
    this.clearFormErrors('start', 'end', 'period');
  }

  setEnd(end: string): void {
    this._form.update((f) => ({ ...f, end }));
    this.clearFormErrors('end', 'period');
  }

  /**
   * Agrega al resumen una fila por cada Sede y cada Tipo elegidos; nada se confirma todavía. Cada
   * fila es una combinación completa y visible. Es todo o nada: si algo no es válido, no se agrega
   * ninguna.
   */
  addToSummary(): boolean {
    if (!this.canAdminister()) return this.failForm({ combination: MSG.noPermission });
    if (!this._selected()) return this.failForm({ user: MSG.userRequired });
    const form = this._form();
    const catalog = this._catalog();
    if (!catalog) return this.failForm({ combination: MSG.catalogFailed });

    // Cada Sede elegida pertenece a un único Negocio; el par lo da el catálogo, no la selección.
    const chosen = catalog.businesses.filter((b) => form.businessIds.includes(b.id));
    const pairs = chosen.flatMap((b) =>
      b.sites
        .filter((s) => form.siteIds.includes(s.id))
        .map((s) => ({ businessId: b.id, siteId: s.id })),
    );
    const incomplete =
      chosen.length === 0 ||
      pairs.length === 0 ||
      form.formTypeIds.length === 0 ||
      // Un Negocio elegido sin ninguna de sus Sedes no aportaría nada: se señala, no se ignora.
      chosen.some((b) => !pairs.some((p) => p.businessId === b.id));
    if (incomplete) return this.failForm({ combination: messageFor('COMBINATION_INCOMPLETE') });

    const end = form.end || null;
    const drafts: NewAssignment[] = pairs.flatMap((pair) =>
      form.formTypeIds.map((formTypeId) => ({
        tempId: nextTempId(),
        ...pair,
        formTypeId,
        start: form.start,
        end,
      })),
    );
    const invalid = drafts
      .map((d) => validateCombination(d, catalog))
      .find((code) => code !== null);
    if (invalid) return this.failForm({ combination: messageFor(invalid) });
    const period = validatePeriod(form.start, end);
    if (period === 'START_REQUIRED') return this.failForm({ start: messageFor(period) });
    if (period) return this.failForm({ end: messageFor(period) });

    const taken: NewAssignment[] = [];
    for (const draft of drafts) {
      if (
        hasOverlap(draft, [...this.currentPeriods(), ...taken.map((t) => this.asAssignment(t))])
      ) {
        return this.failForm({ period: MSG.overlap });
      }
      taken.push(draft);
    }
    this._created.update((list) => [...list, ...drafts]);
    this._form.update((f) => ({ ...f, formTypeIds: [], start: '', end: '' }));
    this._formErrors.set({});
    this.afterEdit();
    return true;
  }

  removeNew(tempId: string): void {
    this._created.update((list) => list.filter((c) => c.tempId !== tempId));
    this.afterEdit(tempId);
  }

  /**
   * Cierra o corrige la vigencia de una asignación existente. Exige motivo y conserva el Inicio
   * de una vigencia ya utilizada (MSG-042). Devuelve el error, o `null` si se aplicó.
   */
  modifyPeriod(
    id: string,
    input: { start: string; end: string | null; reason: string },
  ): string | null {
    if (!this.canAdminister()) return MSG.noPermission;
    const current = this._assignments().find((a) => a.id === id);
    if (!current) return MSG.assignmentMissing;
    const invalid = validatePeriodChange(current, input, this.clock.today());
    if (invalid) return messageFor(invalid);
    const candidate = {
      businessId: current.business.id,
      siteId: current.site.id,
      formTypeId: current.formType.id,
      start: input.start,
      end: input.end,
    };
    if (hasOverlap(candidate, this.currentPeriods(), id)) return MSG.overlap;
    const unchanged = input.start === current.start && input.end === current.end;
    this._modified.update(({ [id]: _previous, ...rest }) =>
      unchanged
        ? rest
        : {
            ...rest,
            [id]: { id, start: input.start, end: input.end, reason: input.reason.trim() },
          },
    );
    this.afterEdit(id);
    return null;
  }

  revertModification(id: string): void {
    this._modified.update(({ [id]: _removed, ...rest }) => rest);
    this.afterEdit(id);
  }

  // ---------- Guardar ----------

  /**
   * Primer paso de «Guardar configuración»: valida y abre la confirmación (MSG-041). Sin Usuario
   * señala el campo (MSG-043); sin cambios avisa.
   */
  beginSave(): void {
    this._notice.set(null);
    if (!this.canAdminister()) {
      this._notice.set(MSG.noPermission);
      return;
    }
    if (!this._selected()) {
      this._formErrors.update((e) => ({ ...e, user: MSG.userRequired }));
      return;
    }
    if (!this.dirty()) {
      this._notice.set(MSG.nothingToSave);
      return;
    }
    this._confirming.set(true);
  }

  /** Cancelar la confirmación conserva la selección para revisarla (FA-01). */
  cancelConfirm(): void {
    this._confirming.set(false);
  }

  async confirmSave(): Promise<boolean> {
    if (this._saving()) return false;
    this._saving.set(true);
    this._notice.set(null);
    this._rowErrors.set({});
    try {
      const result = await this.saveScope.execute({
        userId: this._selected()?.id ?? null,
        changes: {
          operationId: this.operationId,
          created: this._created(),
          modified: Object.values(this._modified()),
        },
        canAdminister: this.canAdminister(),
        verifyFirst: this._uncertain(),
      });
      this._confirming.set(false);
      switch (result.status) {
        case 'OK':
          this._assignments.set(result.assignments);
          this.resetEdit();
          this.toast.show(MSG.saved, 'success');
          return true;
        case 'NOTHING':
          this._notice.set(MSG.nothingToSave);
          return false;
        case 'NO_USER':
          this._formErrors.update((e) => ({ ...e, user: result.message }));
          return false;
        case 'REJECTED':
          this.showViolations(result.violations);
          return false;
        case 'UNCERTAIN':
          this._uncertain.set(true);
          this._notice.set(result.message);
          return false;
        case 'BLOCKED':
          this._notice.set(result.message);
          return false;
      }
    } finally {
      this._saving.set(false);
    }
  }

  /** MSG-002: confirma descartar la edición. Devuelve `true` si es seguro continuar. */
  async confirmDiscard(): Promise<boolean> {
    if (!this.dirty()) return true;
    const accepted = await this.confirm.ask({
      title: 'Descartar cambios',
      message: MSG.discardChanges,
      confirmLabel: 'Descartar',
      cancelLabel: 'Seguir editando',
    });
    if (accepted) this.resetEdit();
    return accepted;
  }

  // ---------- internos ----------

  /** Períodos vigentes en pantalla: lo confirmado con sus correcciones y lo nuevo. */
  private currentPeriods(): Assignment[] {
    const modified = this._modified();
    const confirmed = this._assignments().map((a) => {
      const change = modified[a.id];
      return change ? { ...a, start: change.start, end: change.end } : a;
    });
    return [...confirmed, ...this._created().map((c) => this.asAssignment(c))];
  }

  private asAssignment(c: NewAssignment): Assignment {
    const catalog = this._catalog();
    const business = catalog?.businesses.find((b) => b.id === c.businessId);
    return {
      id: c.tempId,
      userId: this._selected()?.id ?? '',
      business: { id: c.businessId, label: business?.label ?? c.businessId },
      site: business?.sites.find((s) => s.id === c.siteId) ?? { id: c.siteId, label: c.siteId },
      formType: catalog?.formTypes.find((t) => t.id === c.formTypeId) ?? {
        id: c.formTypeId,
        label: c.formTypeId,
      },
      start: c.start,
      end: c.end,
    };
  }

  private async reloadAssignments(userId: string): Promise<void> {
    const request = ++this.assignmentsRequest;
    this._assignmentsState.set('loading');
    this._assignments.set([]);
    this._message.set(null);
    const result = await this.loadAssignments.execute(userId);
    if (request !== this.assignmentsRequest) return;
    if (result.status === 'ERROR') {
      this._message.set(result.message);
      this._assignmentsState.set('error');
      return;
    }
    this._assignments.set(result.value);
    this._assignmentsState.set('ready');
  }

  private resetEdit(): void {
    this._created.set([]);
    this._modified.set({});
    this._rowErrors.set({});
    this._notice.set(null);
    this._confirming.set(false);
    this._uncertain.set(false);
    this.operationId = newOperationId();
  }

  private showViolations(violations: readonly ScopeViolation[]): void {
    const errors: Record<string, string> = {};
    for (const v of violations) {
      if (v.code === 'USER_MISSING')
        this._formErrors.update((e) => ({ ...e, user: messageFor(v.code) }));
      else errors[v.key] = messageFor(v.code);
    }
    this._rowErrors.set(errors);
    this._notice.set(MSG.saveRejected);
  }

  /**
   * Mantiene la selección coherente: solo hay Sedes de los Negocios elegidos y, sin Sedes, no hay
   * Tipos elegidos.
   */
  private normalize(form: ScopeForm): ScopeForm {
    const allowed = new Set(
      (this._catalog()?.businesses ?? [])
        .filter((b) => form.businessIds.includes(b.id))
        .flatMap((b) => b.sites.map((site) => site.id)),
    );
    const siteIds = form.siteIds.filter((id) => allowed.has(id));
    return { ...form, siteIds, formTypeIds: siteIds.length > 0 ? form.formTypeIds : [] };
  }

  private failForm(errors: FormErrors): false {
    this._formErrors.set(errors);
    return false;
  }

  private clearFormErrors(...keys: (keyof FormErrors)[]): void {
    this._formErrors.update((current) => {
      const next: Record<string, string | undefined> = { ...current };
      for (const key of keys) delete next[key];
      return next;
    });
  }

  private afterEdit(key?: string): void {
    if (key) this._rowErrors.update(({ [key]: _removed, ...rest }) => rest);
    this._notice.set(null);
  }
}
