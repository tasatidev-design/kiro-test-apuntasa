import { ChangeDetectionStrategy, Component, effect, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { Viewport } from '../../../../../core/layout/viewport';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import { FormDetailFacade } from '../../../application/facades/form-detail.facade';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import type { QuestionDefinition } from '../../../domain/models/form.model';
import {
  formatText,
  KIND_LABELS,
  overrideTexts,
  rangeText,
} from '../../../domain/rules/question-labels.rules';

/** Definición de un Formulario en modo consulta (CU-BC02-01, «Ver»). No modifica datos. */
@Component({
  selector: 'app-form-detail',
  imports: [PageHeaderComponent, AlertMessageComponent],
  templateUrl: './form-detail.component.html',
  styleUrl: './form-detail.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormDetailComponent {
  /** Parámetro de ruta `:id`. */
  readonly id = input.required<string>();
  protected readonly facade = inject(FormDetailFacade);
  protected readonly viewport = inject(Viewport);
  protected readonly messages = MSG;
  private readonly router = inject(Router);

  constructor() {
    effect(() => void this.facade.load(this.id()));
  }

  protected back(): void {
    void this.router.navigate(['/formularios']);
  }
  protected retry(): void {
    void this.facade.load(this.id());
  }
  protected kind(question: QuestionDefinition): string {
    return KIND_LABELS[question.kind];
  }
  protected format(question: QuestionDefinition): string {
    return formatText(question);
  }
  protected range(question: QuestionDefinition['value']): string {
    return rangeText(question);
  }
  protected bySite(question: QuestionDefinition): string[] {
    return overrideTexts(question, this.facade.form()?.sites ?? []);
  }
  protected date(iso: string): string {
    return formatIsoDate(iso);
  }
}
