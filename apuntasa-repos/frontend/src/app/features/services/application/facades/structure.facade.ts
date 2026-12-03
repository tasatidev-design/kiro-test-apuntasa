import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import {
  LEVELS,
  type CorporateBusiness,
  type EffectiveStatus,
  type Level,
  type StructureNode,
  type StructureViolation,
} from '../../domain/models/services.model';
import {
  childrenOf,
  effectiveStatus,
  messageFor,
  nodeById,
  parentLevelOf,
  validateInactivation,
  validateName,
  validateParent,
  validateReactivation,
} from '../../domain/rules/structure.rules';
import {
  addNode,
  changeCount,
  diffStructure,
  dropPending,
  isTemporary,
  renameNode,
  setStatus,
} from '../../domain/rules/structure-draft.rules';
import { SERVICES_MESSAGES as MSG } from '../../domain/services.messages';
import { LoadStructureUseCase } from '../use-cases/load-structure.use-case';
import { SaveStructureUseCase } from '../use-cases/save-structure.use-case';

export type StructureState = 'loading' | 'ready' | 'error';

/** Un elemento tal como lo muestra una columna. */
export interface NodeView {
  readonly node: StructureNode;
  readonly selected: boolean;
  readonly effective: EffectiveStatus;
  /** Cambio pendiente de guardar: nuevo o modificado. */
  readonly pending: 'NEW' | 'EDITED' | null;
  readonly error: string | null;
  /** Se puede quitar de la edición (nuevo y sin hijos). */
  readonly removable: boolean;
}

export interface ColumnView {
  readonly level: Level;
  readonly items: readonly NodeView[];
  /** El nivel superior no tiene selección: la columna no muestra elementos. */
  readonly needsParent: boolean;
}

const newOperationId = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `op-${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * Estructura maestra (CU-BC01-01, 04, 05, 06). El Administrador edita un conjunto de cambios
 * (agregar, renombrar, inactivar, reactivar) y lo confirma con «Guardar configuración» o lo
 * descarta. Nada se persiste hasta guardar; el servidor revalida todo.
 */
@Injectable()
export class StructureFacade {
  private readonly loadStructure = inject(LoadStructureUseCase);
  private readonly saveStructure = inject(SaveStructureUseCase);
  private readonly user = inject(CurrentUserStore);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);

  private readonly _state = signal<StructureState>('loading');
  private readonly _message = signal<string | null>(null);
  private readonly _baseline = signal<readonly StructureNode[]>([]);
  private readonly _working = signal<readonly StructureNode[]>([]);
  private readonly _corporate = signal<readonly CorporateBusiness[]>([]);
  private readonly _selection = signal<Readonly<Record<Level, string | null>>>(emptySelection());
  private readonly _addErrors = signal<Readonly<Partial<Record<Level, string>>>>({});
  private readonly _rowErrors = signal<Readonly<Record<string, string>>>({});
  private readonly _addTokens = signal<Readonly<Record<Level, number>>>({
    BUSINESS: 0,
    CATEGORY: 0,
    PROCESS: 0,
    EQUIPMENT: 0,
  });
  private readonly _notice = signal<string | null>(null);
  private readonly _saving = signal(false);
  private readonly _uncertain = signal(false);
  private operationId = newOperationId();
  private requestId = 0;

  readonly state = this._state.asReadonly();
  readonly message = this._message.asReadonly();
  readonly nodes = this._working.asReadonly();
  readonly saving = this._saving.asReadonly();
  readonly uncertain = this._uncertain.asReadonly();
  /** Aviso del último guardado (rechazo, permiso o resultado incierto). */
  readonly notice = this._notice.asReadonly();
  readonly addErrors = this._addErrors.asReadonly();
  /** Cambia cuando un alta se acepta; la columna lo usa para limpiar su campo. */
  readonly addTokens = this._addTokens.asReadonly();
  readonly canAdminister = computed(() => this.user.can('SERVICIOS_ADMINISTRAR'));

  readonly changes = computed(() => diffStructure(this._baseline(), this._working()));
  readonly pendingCount = computed(() => changeCount(this.changes()));
  readonly dirty = computed(() => this.pendingCount() > 0);

  /** Negocios corporativos aún no incorporados (ni siquiera en la edición). */
  readonly availableCorporate = computed(() => {
    const used = new Set(
      this._working()
        .map((n) => n.originId)
        .filter((o) => o !== null),
    );
    return this._corporate().filter((c) => !used.has(c.originId));
  });

  readonly columns = computed<readonly ColumnView[]>(() => {
    const working = this._working();
    const baseline = new Map(this._baseline().map((n) => [n.id, n]));
    const selection = this._selection();
    const errors = this._rowErrors();
    return LEVELS.map((level): ColumnView => {
      const parentLevel = parentLevelOf(level);
      const parentId = parentLevel ? selection[parentLevel] : null;
      const needsParent = parentLevel !== null && !parentId;
      const items = needsParent
        ? []
        : working
            .filter((n) => n.level === level && (parentLevel === null || n.parentId === parentId))
            .sort((a, b) => a.name.localeCompare(b.name, 'es'))
            .map((node): NodeView => {
              const before = baseline.get(node.id);
              const edited =
                !!before && (before.name !== node.name || before.status !== node.status);
              return {
                node,
                selected: selection[level] === node.id,
                effective: effectiveStatus(working, node.id),
                pending: isTemporary(node.id) ? 'NEW' : edited ? 'EDITED' : null,
                error: errors[node.id] ?? null,
                removable: isTemporary(node.id) && childrenOf(working, node.id).length === 0,
              };
            });
      return { level, items, needsParent };
    });
  });

  async load(): Promise<void> {
    const request = ++this.requestId;
    this._state.set('loading');
    this._message.set(null);
    const result = await this.loadStructure.execute();
    if (request !== this.requestId) return;
    if (result.status === 'ERROR') {
      this._message.set(result.message);
      this._state.set('error');
      return;
    }
    this._corporate.set(result.corporate);
    this.reset(result.nodes);
    this._state.set('ready');
  }

  select(level: Level, id: string): void {
    this._selection.update((s) => {
      const next = { ...s, [level]: s[level] === id ? null : id };
      // Cambiar un nivel deja sin elegir los inferiores.
      for (const lower of LEVELS.slice(LEVELS.indexOf(level) + 1)) next[lower] = null;
      return next;
    });
  }

  clearAddError(level: Level): void {
    this._addErrors.update((e) => ({ ...e, [level]: undefined }));
  }

  /**
   * Agrega un elemento a la edición. Devuelve `true` si se agregó. En Negocio se incorpora uno
   * del catálogo corporativo (`originId`) con un nombre local editable (CU-BC01-01 paso 4).
   */
  add(level: Level, name: string, originId: string | null = null): boolean {
    if (!this.canAdminister()) return this.addError(level, MSG.noPermission);
    const nodes = this._working();
    const parentId = parentLevelOf(level) ? this._selection()[parentLevelOf(level) as Level] : null;
    const parent = validateParent(level, parentId, nodes);
    if (parent) return this.addError(level, messageFor(parent, level));
    const invalid = validateName(name, level, parentId, nodes);
    if (invalid) return this.addError(level, messageFor(invalid, level));
    if (
      level === 'BUSINESS' &&
      (!originId || !this.availableCorporate().some((c) => c.originId === originId))
    ) {
      return this.addError(level, MSG.originTaken);
    }
    const added = addNode(nodes, { level, parentId, name, originId });
    this._working.set(added.nodes);
    this._selection.update((s) => ({ ...s, [level]: added.id }));
    this.afterEdit();
    this.clearAddError(level);
    this._addTokens.update((t) => ({ ...t, [level]: t[level] + 1 }));
    return true;
  }

  /** Corrige el nombre conservando identidad y relaciones. Devuelve el error, o `null` si se aplicó. */
  rename(id: string, name: string): string | null {
    const node = nodeById(this._working(), id);
    if (!node) return MSG.notAvailable;
    if (!this.canAdminister()) return MSG.noPermission;
    const invalid = validateName(name, node.level, node.parentId, this._working(), id);
    if (invalid) return messageFor(invalid, node.level);
    this._working.set(renameNode(this._working(), id, name));
    this.afterEdit(id);
    return null;
  }

  /** Inactiva (de abajo hacia arriba, sin cascada) o reactiva (con ancestros activos). */
  toggleStatus(id: string): void {
    const node = nodeById(this._working(), id);
    // Un elemento nuevo se quita de la edición; no tiene estado que cambiar.
    if (!node || isTemporary(id) || !this.canAdminister()) return;
    const target = node.status === 'ACTIVE' ? 'INACTIVE' : 'ACTIVE';
    const violation =
      target === 'INACTIVE'
        ? validateInactivation(this._working(), id)
        : validateReactivation(this._working(), id);
    if (violation) {
      this._rowErrors.update((e) => ({ ...e, [id]: messageFor(violation, node.level) }));
      return;
    }
    this._working.set(setStatus(this._working(), id, target));
    this.afterEdit(id);
  }

  /** Retira de la edición un elemento nuevo; nada persistido cambia. */
  removePending(id: string): void {
    const node = nodeById(this._working(), id);
    if (!node || !isTemporary(id) || childrenOf(this._working(), id).length > 0) return;
    this._working.set(dropPending(this._working(), id));
    this._selection.update((s) => (s[node.level] === id ? { ...s, [node.level]: null } : s));
    this.afterEdit(id);
  }

  /** Descarta la edición tras confirmar (MSG-002); recupera lo guardado sin tocar registros. */
  async discard(): Promise<boolean> {
    if (!this.dirty()) return false;
    if (!(await this.askDiscard())) return false;
    this.reset(this._baseline());
    this.toast.show(MSG.discarded, 'info');
    return true;
  }

  /** Para el guard de salida: `true` si no hay cambios o el descarte se confirma. */
  async confirmLeave(): Promise<boolean> {
    return !this.dirty() || this.askDiscard();
  }

  /** Confirma el conjunto de cambios. Devuelve `true` si quedó guardado. */
  async save(): Promise<boolean> {
    if (this._saving()) return false;
    this._saving.set(true);
    this._notice.set(null);
    this._rowErrors.set({});
    try {
      const result = await this.saveStructure.execute({
        changes: { ...this.changes(), operationId: this.operationId },
        canAdminister: this.canAdminister(),
        verifyFirst: this._uncertain(),
      });
      switch (result.status) {
        case 'OK':
          this.applySaved(result.nodes, result.idMap);
          this.toast.show(MSG.saved, 'success');
          return true;
        case 'NOTHING':
          this._notice.set(MSG.nothingToSave);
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

  // ---------- internos ----------

  private askDiscard(): Promise<boolean> {
    return this.confirm.ask({
      title: 'Descartar cambios',
      message: MSG.discardChanges,
      confirmLabel: 'Descartar',
      cancelLabel: 'Seguir editando',
    });
  }

  private reset(nodes: readonly StructureNode[]): void {
    this._baseline.set(nodes);
    this._working.set(nodes);
    this._addErrors.set({});
    this._rowErrors.set({});
    this._notice.set(null);
    this._uncertain.set(false);
    this.operationId = newOperationId();
    // La selección sobrevive solo si sus elementos siguen existiendo.
    this._selection.update((s) => {
      const next = { ...s };
      for (const level of LEVELS)
        if (next[level] && !nodeById(nodes, next[level])) next[level] = null;
      return next;
    });
  }

  private applySaved(
    nodes: readonly StructureNode[],
    idMap: Readonly<Record<string, string>>,
  ): void {
    this._selection.update((s) => {
      const mapped = { ...s };
      for (const level of LEVELS) {
        const id = mapped[level];
        if (id && idMap[id]) mapped[level] = idMap[id];
      }
      return mapped;
    });
    this.reset(nodes);
  }

  private showViolations(violations: readonly StructureViolation[]): void {
    const working = this._working();
    const errors: Record<string, string> = {};
    for (const v of violations) {
      const level = nodeById(working, v.nodeId)?.level ?? 'BUSINESS';
      errors[v.nodeId] = messageFor(v.code, level);
    }
    this._rowErrors.set(errors);
    this._notice.set(MSG.saveRejected);
  }

  private afterEdit(id?: string): void {
    if (id) this._rowErrors.update(({ [id]: _removed, ...rest }) => rest);
    this._notice.set(null);
  }

  private addError(level: Level, message: string): false {
    this._addErrors.update((e) => ({ ...e, [level]: message }));
    return false;
  }
}

function emptySelection(): Record<Level, string | null> {
  return { BUSINESS: null, CATEGORY: null, PROCESS: null, EQUIPMENT: null };
}
