import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';

/**
 * Marcador del editor de definiciones (alta y edición). El constructor de Preguntas y la
 * configuración por Sede se entregan en la siguiente etapa del módulo.
 */
@Component({
  selector: 'app-form-editor',
  imports: [PageHeaderComponent, AlertMessageComponent],
  template: `
    <app-page-header
      [title]="title()"
      subtitle="Configure los datos de relación y construya las preguntas del formulario."
      backLabel="Volver a Gestión de Formularios"
      (back)="back()"
    />
    <div class="content">
      <app-alert-message kind="info" [message]="messages.editorPending" />
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormEditorComponent {
  /** Parámetro de ruta `:id`; ausente al crear. */
  readonly id = input<string>();
  protected readonly messages = MSG;
  protected readonly title = computed(() => (this.id() ? 'Editar Formulario' : 'Nuevo Formulario'));
  private readonly router = inject(Router);

  protected back(): void {
    void this.router.navigate(['/formularios']);
  }
}
