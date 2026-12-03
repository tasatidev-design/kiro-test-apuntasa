import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { ModalComponent } from '../../../../../shared/ui/modal/modal.component';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import type { Option } from '../../../domain/models/results-entry.model';
import { RESULTS_ENTRY_MESSAGES as MSG } from '../../../domain/results-entry.messages';
import type { SummaryMatrix } from '../../../domain/rules/summary.rules';

/**
 * Resumen de Datos del Día (fig. 9.7): matriz Pregunta × Hora real. Solo consulta; «Editar»
 * devuelve a la captura de esa misma Inspección y solo aparece donde está autorizado.
 */
@Component({
  selector: 'app-day-summary-dialog',
  imports: [ModalComponent, SelectFieldComponent, AlertMessageComponent],
  templateUrl: './day-summary-dialog.component.html',
  styleUrl: './day-summary-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DaySummaryDialogComponent {
  readonly open = input.required<boolean>();
  readonly equipmentLabel = input('');
  readonly date = input.required<string>();
  readonly types = input.required<readonly Option[]>();
  readonly typeId = input('');
  readonly state = input<'loading' | 'ready' | 'error'>('loading');
  readonly resolutionKind = input<'none' | 'ambiguous' | 'single' | null>(null);
  readonly matrix = input<SummaryMatrix | null>(null);
  readonly editableTimes = input<ReadonlySet<string>>(new Set());

  readonly typeChange = output<string>();
  readonly edit = output<string>();
  readonly retry = output();
  readonly closed = output();

  protected readonly typeOptions = computed<SelectOption[]>(() =>
    this.types().map((t) => ({ value: t.id, label: t.label })),
  );
  protected readonly title = computed(
    () => `Resumen de Datos del Día — ${this.equipmentLabel()} — ${formatIsoDate(this.date())}`,
  );
  protected readonly info = computed(
    () =>
      `${formatIsoDate(this.date())} · Cada columna utiliza la Hora real de la Inspección guardada.`,
  );
  protected readonly emptyMessage = computed(() => {
    switch (this.resolutionKind()) {
      case 'none':
        return MSG.noActiveForm;
      case 'ambiguous':
        return MSG.ambiguousForm;
      default:
        return MSG.summaryEmpty;
    }
  });
  protected readonly hasColumns = computed(() => (this.matrix()?.columns.length ?? 0) > 0);
  protected readonly failure = MSG.inspectionNotRecoverable;
}
