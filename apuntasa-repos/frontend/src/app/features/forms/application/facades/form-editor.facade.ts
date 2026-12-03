import { Injectable, computed, inject, signal } from '@angular/core';
import { CurrentUserStore } from '../../../../core/auth/current-user.store';
import { ConfirmService } from '../../../../core/layout/confirm/confirm.service';
import { ToastService } from '../../../../core/layout/toast/toast.service';
import { FORMS_MESSAGES as MSG, removeSpecMessage } from '../../domain/forms.messages';
import type { FormEditorCatalog, Option, QuestionKind } from '../../domain/models/form.model';
import type { FormDraft, FormErrors, RangeDraft } from '../../domain/models/form-draft.model';
import {
  cascadeOptions,
  selectCascade,
  type CascadeKey,
} from '../../domain/rules/equipment-cascade.rules';
import * as draftRules from '../../domain/rules/form-draft.rules';
import { errorKeys } from '../../domain/rules/form-draft.validation';
import {
  isEquipmentLocked,
  isFormTypeLocked,
  isStructureLocked,
} from '../../domain/rules/form-locks.rules';
import { LoadFormEditorUseCase } from '../use-cases/load-form-editor.use-case';
import { SaveFormUseCase } from '../use-cases/save-form.use-case';

export type EditorState = 'loading' | 'ready' | 'not-found' | 'error';

const newOperationId = (): string =>
  globalThis.crypto?.randomUUID?.() ?? `op-${Date.now()}-${Math.random().toString(36).slice(2)}`;

/**
 * Edición de una definición de Formulario (CU-BC02-01 FP-01 pasos 3 a 17, FA-01 a FA-03).
 * Mantiene un borrador separado de lo guardado: descartar la edición no toca los datos y
 * «quitar una particularidad» solo se aplica al guardar válidamente (CA-BC02-01-040/042).
 */
@Injectable()
export class FormEditorFacade {
  private readonly loadEditor = inject(LoadFormEditorUseCase);
  private readonly saveForm = inject(SaveFormUseCase);
  private readonly user = inject(CurrentUserStore);
  private readonly confirm = inject(ConfirmService);
  private readonly toast = inject(ToastService);

  private readonly _state = signal<EditorState>('loading');
  private readonly _message = signal<string | null>(null);
  private readonly _catalog = signal<FormEditorCatalog | null>(null);
  private readonly _draft = signal<FormDraft>(draftRules.emptyDraft(newOperationId()));
  private readonly _baseline = signal('');
  private readonly _errors = signal<FormErrors>({});
  private readonly _notice = signal<string | null>(null);
  private readonly _detail = signal<string | null>(null);
  private readonly _saving = signal(false);
  private readonly _uncertain = signal(false);
  private readonly _siteTab = signal<string | null>(null);
  private requestId = 0;

  readonly state = this._state.asReadonly();
  /** Mensaje de la carga (no encontrado o error). */
  readonly message = this._message.asReadonly();
  readonly catalog = this._catalog.asReadonly();
  readonly draft = this._draft.asReadonly();
  readonly errors = this._errors.asReadonly();
  /** Aviso de formulario completo tras guardar (bloqueo, guardado incierto o falta de permiso). */
  readonly notice = this._notice.asReadonly();
  readonly detail = this._detail.asReadonly();
  readonly saving = this._saving.asReadonly();
  readonly uncertain = this._uncertain.asReadonly();

  readonly isNew = computed(() => this._draft().id === null);
  readonly dirty = computed(() => draftRules.snapshot(this._draft()) !== this._baseline());
  readonly canAdminister = computed(() => this.user.can('FORMULARIOS_ADMINISTRAR'));

  readonly cascade = computed(() => {
    const catalog = this._catalog();
    return cascadeOptions(catalog?.equipment ?? [], this._draft());
  });
  /** Sedes del Negocio elegido, entre las que se agregan las de aplicación. */
  readonly availableSites = computed<readonly Option[]>(
    () => this._catalog()?.sitesByBusiness[this._draft().businessId] ?? [],
  );
  readonly appliedSites = computed(() =>
    this.availableSites().filter((s) => this._draft().siteIds.includes(s.id)),
  );
  /** Pestaña de Sede activa en la configuración por Sede; por defecto, la primera aplicada. */
  readonly activeSite = computed(() => {
    const applied = this.appliedSites();
    return applied.find((s) => s.id === this._siteTab()) ?? applied[0] ?? null;
  });

  readonly equipmentLocked = computed(() => isEquipmentLocked(this._draft()));
  readonly formTypeLocked = computed(() => isFormTypeLocked(this._draft()));
  readonly structureLocked = computed(() => isStructureLocked(this._draft()));

  /** Carga el editor para un Formulario nuevo (`null`) o uno guardado. */
  async load(id: string | null): Promise<void> {
    const request = ++this.requestId;
    this._state.set('loading');
    this._message.set(null);
    const result = await this.loadEditor.execute(id);
    if (request !== this.requestId) return;
    if (result.status !== 'OK') {
      this._message.set(result.message);
      this._state.set(result.status === 'NOT_FOUND' ? 'not-found' : 'error');
      return;
    }
    const draft = result.form
      ? draftRules.draftFromDetail(result.form, newOperationId())
      : draftRules.emptyDraft(newOperationId());
    this._catalog.set(result.catalog);
    this.reset(draft);
    this._state.set('ready');
  }

  // ---------- Datos del Formulario ----------

  setName(name: string): void {
    this.change({ ...this._draft(), name }, errorKeys.name);
  }

  selectContext(key: CascadeKey, value: string): void {
    if (this.equipmentLocked()) return;
    const refs = this._catalog()?.equipment ?? [];
    this.change(
      selectCascade(refs, this._draft(), key, value),
      errorKeys.equipment,
      errorKeys.sites,
      errorKeys.structure,
    );
  }

  setFormType(formTypeId: string): void {
    if (this.formTypeLocked()) return;
    this.change({ ...this._draft(), formTypeId }, errorKeys.formType);
  }

  toggleSite(siteId: string): void {
    this.change(draftRules.toggleSite(this._draft(), siteId), errorKeys.sites, errorKeys.structure);
  }

  // ---------- Preguntas ----------

  addQuestion(): void {
    if (this.structureLocked()) return this.notify(MSG.lockedDefinition);
    this.change(draftRules.addQuestion(this._draft()), errorKeys.structure);
  }

  duplicateQuestion(key: string): void {
    if (this.structureLocked()) return this.notify(MSG.lockedDefinition);
    this.change(draftRules.duplicateQuestion(this._draft(), key), errorKeys.structure);
  }

  /** Eliminar una Pregunta con Respuestas se impide y conserva su identidad (MSG-064). */
  removeQuestion(key: string): void {
    const question = this._draft().questions.find((q) => q.key === key);
    if (!question) return;
    const reason = question.hasResponses
      ? MSG.questionHasResponses
      : this.structureLocked()
        ? MSG.lockedDefinition
        : null;
    if (reason) {
      this._errors.update((e) => ({ ...e, [errorKeys.remove(key)]: reason }));
      return;
    }
    this.change(draftRules.removeQuestion(this._draft(), key), errorKeys.structure);
  }

  moveQuestion(key: string, delta: -1 | 1): void {
    this.change(draftRules.moveQuestion(this._draft(), key, delta));
  }

  patchQuestion(key: string, patch: draftRules.QuestionPatch): void {
    const question = this._draft().questions.find((q) => q.key === key);
    if (!question) return;
    if (patch.required !== undefined && this.structureLocked()) return;
    if (patch.unit !== undefined && question.hasResponses) return;
    this.change(draftRules.patchQuestion(this._draft(), key, patch), ...this.questionKeys(key));
  }

  changeKind(key: string, kind: QuestionKind): void {
    if (this.structureLocked()) return;
    this.change(draftRules.changeKind(this._draft(), key, kind), ...this.questionKeys(key));
  }

  addOption(key: string): void {
    if (this.structureLocked()) return this.notify(MSG.lockedDefinition);
    this.change(draftRules.addOption(this._draft(), key), ...this.questionKeys(key));
  }

  setOptionLabel(key: string, optionKey: string, label: string): void {
    this.change(
      draftRules.patchOption(this._draft(), key, optionKey, label),
      ...this.questionKeys(key),
    );
  }

  moveOption(key: string, optionKey: string, delta: -1 | 1): void {
    this.change(draftRules.moveOption(this._draft(), key, optionKey, delta));
  }

  /** Eliminar una opción con Respuestas se impide (MSG-065). */
  removeOption(key: string, optionKey: string): void {
    const option = this._draft()
      .questions.find((q) => q.key === key)
      ?.options.find((o) => o.key === optionKey);
    if (!option) return;
    const reason = option.hasResponses
      ? MSG.optionHasResponses
      : this.structureLocked()
        ? MSG.lockedDefinition
        : null;
    if (reason) {
      this._errors.update((e) => ({ ...e, [errorKeys.removeOption(key, optionKey)]: reason }));
      return;
    }
    this.change(draftRules.removeOption(this._draft(), key, optionKey), ...this.questionKeys(key));
  }

  // ---------- Configuración por Sede ----------

  selectSiteTab(siteId: string): void {
    this._siteTab.set(siteId);
  }

  setHidden(key: string, siteId: string, hidden: boolean): void {
    this.change(draftRules.setHidden(this._draft(), key, siteId, hidden), errorKeys.structure);
  }

  enableSiteSpec(key: string, siteId: string): void {
    this.change(draftRules.enableSiteSpec(this._draft(), key, siteId));
  }

  setSiteSpec(key: string, siteId: string, spec: RangeDraft): void {
    this.change(
      draftRules.patchSiteSpec(this._draft(), key, siteId, spec),
      errorKeys.siteSpec(key, siteId),
    );
  }

  /**
   * Quitar una particularidad pide confirmación (MSG-077). El retiro queda preparado en el
   * borrador y solo se confirma al guardar; descartar la edición lo deshace.
   */
  async removeSiteSpec(key: string, siteId: string): Promise<void> {
    const site = this.availableSites().find((s) => s.id === siteId);
    const accepted = await this.confirm.ask({
      title: 'Quitar configuración particular',
      message: removeSpecMessage(site?.label ?? siteId),
      confirmLabel: 'Confirmar',
      cancelLabel: 'Cancelar',
    });
    if (!accepted) return;
    this.change(
      draftRules.removeSiteSpec(this._draft(), key, siteId),
      errorKeys.siteSpec(key, siteId),
    );
  }

  // ---------- Guardar y salir ----------

  /** Devuelve `true` si el Formulario quedó guardado. */
  async save(): Promise<boolean> {
    if (this._saving()) return false;
    this._saving.set(true);
    this._notice.set(null);
    this._detail.set(null);
    try {
      const result = await this.saveForm.execute({
        draft: this._draft(),
        canAdminister: this.canAdminister(),
        verifyFirst: this._uncertain(),
      });
      switch (result.status) {
        case 'OK':
          this._errors.set({});
          this._uncertain.set(false);
          this._baseline.set(draftRules.snapshot(this._draft()));
          this.toast.show(MSG.saved, 'success');
          return true;
        case 'INVALID':
          this._errors.set(result.errors);
          return false;
        case 'REJECTED':
          this._errors.set(result.errors);
          this._notice.set(result.message);
          this._detail.set(result.detail);
          return false;
        case 'UNCERTAIN':
          this._uncertain.set(true);
          this._notice.set(result.message);
          return false;
        case 'BLOCKED':
        case 'ERROR':
          this._notice.set(result.message);
          return false;
      }
    } finally {
      this._saving.set(false);
    }
  }

  /** MSG-002: confirma descartar la edición. Devuelve `true` si es seguro salir. */
  async confirmDiscard(): Promise<boolean> {
    if (!this.dirty()) return true;
    return this.confirm.ask({
      title: 'Descartar cambios',
      message: MSG.discardChanges,
      confirmLabel: 'Descartar',
      cancelLabel: 'Seguir editando',
    });
  }

  // ---------- internos ----------

  private reset(draft: FormDraft): void {
    this._draft.set(draft);
    this._baseline.set(draftRules.snapshot(draft));
    this._errors.set({});
    this._notice.set(null);
    this._detail.set(null);
    this._uncertain.set(false);
    this._saving.set(false);
    this._siteTab.set(null);
  }

  /** Aplica el cambio y retira los errores de los campos tocados. */
  private change(next: FormDraft, ...clear: string[]): void {
    this._draft.set(next);
    if (clear.length === 0 && Object.keys(this._errors()).length === 0) return;
    this._errors.update((errors) => {
      const rest = { ...errors };
      for (const key of clear) {
        for (const existing of Object.keys(rest)) {
          if (existing === key || existing.startsWith(`${key}:`)) delete rest[existing];
        }
      }
      return rest;
    });
  }

  /** Todos los errores de una Pregunta (la edición de una de sus partes los revalida al guardar). */
  private questionKeys(key: string): string[] {
    return [`q:${key}`, errorKeys.structure];
  }

  private notify(text: string): void {
    this._notice.set(text);
  }
}
