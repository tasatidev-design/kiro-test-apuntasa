import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  inject,
  signal,
} from '@angular/core';
import { Viewport } from '../../../../../core/layout/viewport';
import type { HasUnsavedChanges } from '../../../../../core/layout/unsaved-changes.guard';
import { Clock } from '../../../../../core/time/clock';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import { ModalComponent } from '../../../../../shared/ui/modal/modal.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { AccessScopeFacade } from '../../../application/facades/access-scope.facade';
import { ACCESS_MESSAGES as MSG } from '../../../domain/access-scope.messages';
import type { NovaRole, ScopeUser } from '../../../domain/models/access-scope.model';
import { ScopeFormComponent } from '../../components/scope-form/scope-form.component';
import { ScopeSummaryComponent } from '../../components/scope-summary/scope-summary.component';

interface Editing {
  readonly key: string;
  readonly title: string;
  readonly start: string;
  readonly end: string;
  readonly reason: string;
  /** El Inicio ya fue utilizado: no se reescribe (MSG-042). */
  readonly startLocked: boolean;
  readonly error: string | null;
}

const ROLE_TEXT: Record<NovaRole, string> = {
  ADMINISTRADOR: 'Administrador',
  EDITOR: 'Editor',
  VISUALIZADOR: 'Visualizador',
};

/**
 * Configurar Accesos (Fig. 9.15, CU-BC04-01). Define sobre qué información puede operar un Usuario
 * existente de Seguridad NOVA; no administra roles, perfiles ni permisos.
 */
@Component({
  selector: 'app-access-scope',
  imports: [
    PageHeaderComponent,
    AlertMessageComponent,
    DateFieldComponent,
    ModalComponent,
    ScopeFormComponent,
    ScopeSummaryComponent,
  ],
  templateUrl: './access-scope.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './access-scope.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AccessScopeComponent implements HasUnsavedChanges {
  protected readonly facade = inject(AccessScopeFacade);
  protected readonly viewport = inject(Viewport);
  protected readonly messages = MSG;
  private readonly clock = inject(Clock);

  protected readonly editing = signal<Editing | null>(null);
  protected readonly summaryTitle = computed(() => {
    const user = this.facade.selected();
    return user ? `Configuración · ${user.name}` : 'Selecciona un usuario';
  });

  constructor() {
    void this.facade.init();
  }

  confirmLeave(): Promise<boolean> {
    return this.facade.confirmDiscard();
  }

  @HostListener('window:beforeunload', ['$event'])
  protected onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.facade.dirty()) event.preventDefault();
  }

  protected roleText(user: ScopeUser): string {
    return ROLE_TEXT[user.role];
  }

  protected onQuery(event: Event): void {
    void this.facade.search((event.target as HTMLInputElement).value);
  }

  // ---------- Modificar vigencia ----------

  protected openModify(key: string): void {
    const row = this.facade.rows().find((r) => r.key === key);
    if (!row) return;
    const saved = row.original ?? { start: row.start, end: row.end };
    this.editing.set({
      key,
      title: `${row.business.label} · ${row.site.label} · ${row.formType.label}`,
      start: row.start,
      end: row.end ?? '',
      reason: row.reason ?? '',
      startLocked: saved.start <= this.clock.today(),
      error: null,
    });
  }

  protected patchEditing(patch: Partial<Editing>): void {
    const current = this.editing();
    if (current) this.editing.set({ ...current, ...patch, error: null });
  }

  protected onReason(event: Event): void {
    this.patchEditing({ reason: (event.target as HTMLTextAreaElement).value });
  }

  protected applyModify(): void {
    const current = this.editing();
    if (!current) return;
    const error = this.facade.modifyPeriod(current.key, {
      start: current.start,
      end: current.end || null,
      reason: current.reason,
    });
    if (error) this.editing.set({ ...current, error });
    else this.editing.set(null);
  }

  protected closeModify(): void {
    this.editing.set(null);
  }
}
