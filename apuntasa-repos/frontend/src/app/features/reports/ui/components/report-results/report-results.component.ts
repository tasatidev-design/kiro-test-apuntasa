import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PaginationComponent } from '../../../../../shared/ui/pagination/pagination.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import type { ReportsState, ResultState } from '../../../application/facades/reports.facade';
import { REPORT_COLUMNS } from '../../../domain/report-columns';
import type { ReportRow } from '../../../domain/models/report.model';
import { REPORTS_MESSAGES as MSG } from '../../../domain/reports.messages';
import { groupRows } from '../../../domain/rules/row-groups.rules';

/** Resultados de la consulta: tabla de 11 columnas o tarjetas por Inspección en pantalla compacta. */
@Component({
  selector: 'app-report-results',
  imports: [AlertMessageComponent, PaginationComponent],
  templateUrl: './report-results.component.html',
  styleUrl: './report-results.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportResultsComponent {
  readonly state = input.required<ResultState>();
  readonly rows = input.required<readonly ReportRow[]>();
  readonly total = input.required<number>();
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly message = input<string | null>(null);
  readonly stale = input(false);
  readonly compact = input(false);
  /** Estado general de la pantalla; solo para no mostrar «sin resultados» mientras carga el alcance. */
  readonly screen = input<ReportsState>('ready');
  /** Descarga para pantalla compacta (el botón del panel de filtros está oculto). */
  readonly canDownload = input(false);
  readonly exporting = input(false);

  readonly pageChange = output<number>();
  readonly pageSizeChange = output<number>();
  readonly retry = output();
  readonly download = output();

  protected readonly columns = REPORT_COLUMNS;
  protected readonly messages = MSG;
  protected readonly groups = computed(() => groupRows(this.rows()));
  protected readonly countText = computed(
    () => `${this.total()} registro${this.total() === 1 ? '' : 's'}`,
  );
  protected readonly hasRows = computed(
    () => this.state() === 'data' || (this.state() === 'loading' && this.rows().length > 0),
  );

  protected date(iso: string): string {
    return formatIsoDate(iso);
  }
}
