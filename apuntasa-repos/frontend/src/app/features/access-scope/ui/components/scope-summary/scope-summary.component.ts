import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { formatIsoDate } from '../../../../../shared/util/format';
import type { ScopeRow } from '../../../application/facades/access-scope.facade';
import type { AssignmentStatus } from '../../../domain/models/access-scope.model';

const STATUS_TEXT: Record<AssignmentStatus, string> = {
  CURRENT: 'Vigente',
  FUTURE: 'Futura',
  EXPIRED: 'Vencida',
};

/** Resumen del alcance (Fig. 9.15): asignaciones del Usuario, vigentes e históricas, y las nuevas. */
@Component({
  selector: 'app-scope-summary',
  imports: [NgTemplateOutlet],
  templateUrl: './scope-summary.component.html',
  styleUrl: './scope-summary.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScopeSummaryComponent {
  readonly rows = input.required<readonly ScopeRow[]>();
  readonly canAdminister = input(false);
  readonly compact = input(false);

  readonly modify = output<string>();
  readonly removeNew = output<string>();
  readonly revert = output<string>();

  protected period(row: ScopeRow): string {
    return `${formatIsoDate(row.start)} — ${row.end ? formatIsoDate(row.end) : 'Sin fin'}`;
  }
  protected original(row: ScopeRow): string | null {
    const before = row.original;
    return before
      ? `${formatIsoDate(before.start)} — ${before.end ? formatIsoDate(before.end) : 'Sin fin'}`
      : null;
  }
  protected statusText(row: ScopeRow): string {
    return STATUS_TEXT[row.status];
  }
}
