import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import { HOUR_COUNT_OPTIONS } from '../../../domain/rules/hours.rules';

const COUNT_OPTIONS: SelectOption[] = HOUR_COUNT_OPTIONS.map((n) => ({
  value: String(n),
  label: String(n),
}));

/** Fecha operativa, cantidad de horas a mostrar y acceso a Nueva Inspección. */
@Component({
  selector: 'app-capture-toolbar',
  imports: [DateFieldComponent, SelectFieldComponent],
  template: `
    <section class="card toolbar" aria-label="Contexto de captura">
      <app-date-field
        label="Seleccione Fecha *"
        [value]="date()"
        (valueChange)="dateChange.emit($event)"
      />
      <app-select-field
        label="Cantidad de horas a mostrar"
        [options]="countOptions"
        [value]="'' + hourCount()"
        (valueChange)="hourCountChange.emit(+$event)"
      />
      <span class="spacer"></span>
      @if (canCreate()) {
        <button class="btn btn-primary" type="button" (click)="newInspection.emit()">
          + Nueva Inspección
        </button>
      }
    </section>
  `,
  styles: `
    .toolbar {
      padding: 16px;
      display: grid;
      grid-template-columns: 220px 220px 1fr auto;
      gap: 14px;
      align-items: end;
    }
    @media (max-width: 1000px) {
      .toolbar {
        grid-template-columns: 1fr 1fr;
      }
      .spacer {
        display: none;
      }
      .toolbar .btn {
        grid-column: 2;
      }
    }
    @media (max-width: 680px) {
      .toolbar {
        grid-template-columns: 1fr;
      }
      .toolbar .btn {
        grid-column: auto;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CaptureToolbarComponent {
  readonly date = input.required<string>();
  readonly hourCount = input.required<number>();
  /** Solo quien puede registrar ve "Nueva Inspección" (CA-CD-03-028). */
  readonly canCreate = input(false);

  readonly dateChange = output<string>();
  readonly hourCountChange = output<number>();
  readonly newInspection = output();

  protected readonly countOptions = COUNT_OPTIONS;
}
