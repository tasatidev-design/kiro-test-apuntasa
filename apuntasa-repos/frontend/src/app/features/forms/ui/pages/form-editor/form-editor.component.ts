import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { Router } from '@angular/router';
import type { HasUnsavedChanges } from '../../../../../core/layout/unsaved-changes.guard';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { FormEditorFacade } from '../../../application/facades/form-editor.facade';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import { errorKeys } from '../../../domain/rules/form-draft.validation';
import {
  FormDefinitionFieldsComponent,
  type ContextSelection,
} from '../../components/form-definition-fields/form-definition-fields.component';
import {
  QuestionCardComponent,
  type OptionLabelChange,
  type OptionMove,
} from '../../components/question-card/question-card.component';
import {
  SiteConfigComponent,
  type SiteHiddenChange,
  type SiteQuestionRef,
  type SiteSpecChange,
} from '../../components/site-config/site-config.component';
import type { QuestionPatch } from '../../../domain/rules/form-draft.rules';

/**
 * Editor de definiciones (CU-BC02-01, Fig. 9.10 y 9.11): alta con `/nuevo` y edición con
 * `/:id/editar`. Contenedor delgado; la lógica vive en `FormEditorFacade`.
 */
@Component({
  selector: 'app-form-editor',
  imports: [
    PageHeaderComponent,
    AlertMessageComponent,
    FormDefinitionFieldsComponent,
    QuestionCardComponent,
    SiteConfigComponent,
  ],
  templateUrl: './form-editor.component.html',
  styleUrl: './form-editor.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormEditorComponent implements HasUnsavedChanges {
  /** Parámetro de ruta `:id`; ausente al crear. */
  readonly id = input<string>();
  /** Dato de la ruta: `view` abre la misma pantalla sin permitir modificaciones (FA-01.2). */
  readonly mode = input<'edit' | 'view'>('edit');
  protected readonly facade = inject(FormEditorFacade);
  protected readonly messages = MSG;
  protected readonly keys = errorKeys;
  private readonly router = inject(Router);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => void this.facade.load(this.id() ?? null));
  }

  confirmLeave(): Promise<boolean> {
    return this.facade.confirmDiscard();
  }

  @HostListener('window:beforeunload', ['$event'])
  protected onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.facade.dirty()) event.preventDefault();
  }

  protected readonly readOnly = computed(() => this.mode() === 'view');

  protected title(): string {
    if (this.readOnly()) return 'Ver Formulario';
    return this.facade.isNew() ? 'Nuevo Formulario' : 'Editar Formulario';
  }
  protected subtitle(): string {
    return this.readOnly()
      ? 'Definición del Formulario en modo consulta.'
      : 'Configure los datos de relación y construya las preguntas del formulario.';
  }
  protected badge(): string | undefined {
    if (this.readOnly()) return 'Solo lectura';
    return this.facade.isNew() ? undefined : 'Edición';
  }

  protected back(): void {
    void this.router.navigate(['/formularios']);
  }

  protected retry(): void {
    void this.facade.load(this.id() ?? null);
  }

  protected async save(): Promise<void> {
    const saved = await this.facade.save();
    if (saved) {
      void this.router.navigate(['/formularios']);
      return;
    }
    // Lleva el foco al primer campo señalado para corregirlo.
    setTimeout(() => {
      this.host.nativeElement.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    });
  }

  protected onContext(change: ContextSelection): void {
    this.facade.selectContext(change.key, change.value);
  }
  protected onPatch(key: string, patch: QuestionPatch): void {
    this.facade.patchQuestion(key, patch);
  }
  protected onOptionLabel(key: string, change: OptionLabelChange): void {
    this.facade.setOptionLabel(key, change.optionKey, change.label);
  }
  protected onOptionMove(key: string, change: OptionMove): void {
    this.facade.moveOption(key, change.optionKey, change.delta);
  }
  protected onHidden(change: SiteHiddenChange): void {
    this.facade.setHidden(change.key, change.siteId, change.hidden);
  }
  protected onEnableSpec(ref: SiteQuestionRef): void {
    this.facade.enableSiteSpec(ref.key, ref.siteId);
  }
  protected onSiteSpec(change: SiteSpecChange): void {
    this.facade.setSiteSpec(change.key, change.siteId, change.spec);
  }
  protected onRemoveSpec(ref: SiteQuestionRef): void {
    void this.facade.removeSiteSpec(ref.key, ref.siteId);
  }
}
