import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { FormQuestion, NumericLimits } from '../../../domain/models/results-entry.model';
import type { FieldIssues } from '../../../domain/rules/answer-validation.rules';

const bound = (value: number | null): string => (value === null ? '—' : String(value));

/** Fila de una Pregunta: nombre, control, unidad y referencias de rango. Presentacional. */
@Component({
  selector: 'app-answer-field',
  templateUrl: './answer-field.component.html',
  styleUrl: './answer-field.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AnswerFieldComponent {
  readonly question = input.required<FormQuestion>();
  readonly value = input('');
  readonly issues = input.required<FieldIssues>();
  /** Límites efectivos (los del primer registro si la Respuesta ya existía, RN-042). */
  readonly limits = input.required<NumericLimits>();
  readonly readonly = input(false);
  /** Texto bajo el nombre, p. ej. `CTP · Equipo Cocina`. */
  readonly meta = input('');

  readonly valueChange = output<string>();

  protected readonly controlId = computed(() => `answer-${this.question().id}`);
  protected readonly hasErrors = computed(() => this.issues().errors.length > 0);
  protected readonly describedBy = computed(() =>
    this.issues().errors.length || this.issues().warnings.length ? `${this.controlId()}-msg` : null,
  );
  protected readonly range = computed(() => {
    const l = this.limits();
    return `Rango de Valor: ${bound(l.valueMin)} a ${bound(l.valueMax)} · Rango de Especificación: ${bound(l.specMin)} a ${bound(l.specMax)}`;
  });

  protected onInput(event: Event): void {
    this.valueChange.emit(
      (event.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement).value,
    );
  }
}
