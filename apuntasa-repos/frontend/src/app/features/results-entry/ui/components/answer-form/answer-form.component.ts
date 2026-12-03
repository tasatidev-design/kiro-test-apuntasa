import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import type {
  ApplicableForm,
  Inspection,
  NumericLimits,
  FormQuestion,
} from '../../../domain/models/results-entry.model';
import {
  limitsFor,
  type DraftValues,
  type FieldIssues,
} from '../../../domain/rules/answer-validation.rules';
import { AnswerFieldComponent } from './answer-field.component';

export interface AnswerChange {
  readonly questionId: string;
  readonly value: string;
}

const NO_ISSUES: FieldIssues = { errors: [], warnings: [] };

/** Preguntas efectivas del Formulario aplicable, en su orden. Presentacional. */
@Component({
  selector: 'app-answer-form',
  imports: [AnswerFieldComponent],
  template: `
    @for (question of form().questions; track question.id) {
      <app-answer-field
        [question]="question"
        [value]="draft()[question.id] ?? ''"
        [issues]="issues()[question.id] ?? noIssues"
        [limits]="limitsOf(question)"
        [readonly]="readonly()"
        [meta]="meta()"
        (valueChange)="answer.emit({ questionId: question.id, value: $event })"
      />
    }
  `,
  styles: `
    :host {
      display: block;
      border-top: 1px solid var(--nova-soft);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnswerFormComponent {
  readonly form = input.required<ApplicableForm>();
  readonly draft = input.required<DraftValues>();
  readonly issues = input.required<Readonly<Record<string, FieldIssues>>>();
  readonly inspection = input<Inspection | null>(null);
  readonly readonly = input(false);
  readonly meta = input('');

  readonly answer = output<AnswerChange>();

  protected readonly noIssues = NO_ISSUES;

  protected limitsOf(question: FormQuestion): NumericLimits {
    return limitsFor(question, this.inspection()?.answers[question.id]);
  }
}
