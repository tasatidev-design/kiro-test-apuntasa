import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { formatIsoDate, formatRecorded } from '../../../../../shared/util/format';
import { paginate, type PageSize } from '../../../../../shared/util/paginate';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import type { DetailState } from '../../../application/facades/control-charts.facade';
import { CONTROL_CHARTS_MESSAGES } from '../../../domain/control-charts.messages';
import { detailMetrics } from '../chart-card/chart-metrics';
import { ControlChartPlotComponent } from '../control-chart-plot/control-chart-plot.component';
import { MetricListComponent } from '../metric-list/metric-list.component';

export const PAGE_SIZE_OPTIONS: readonly { value: string; label: string }[] = [
  { value: '5', label: '5' },
  { value: '10', label: '10' },
  { value: '25', label: '25' },
  { value: '50', label: '50' },
  { value: 'all', label: 'Todos' },
];

/**
 * Detalle de una Pregunta: indicadores, gráfica ampliada y registros de origen paginados.
 * Usa `<dialog>` nativo: bloquea el fondo, atrapa el foco, cierra con Escape y devuelve el foco.
 */
@Component({
  selector: 'app-chart-detail-dialog',
  imports: [ControlChartPlotComponent, MetricListComponent, AlertMessageComponent],
  templateUrl: './chart-detail-dialog.component.html',
  styleUrl: './chart-detail-dialog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartDetailDialogComponent {
  readonly state = input.required<DetailState>();
  /** Contexto y período mostrados bajo el título. */
  readonly subtitle = input('');

  readonly closed = output();
  readonly retry = output<string>();

  protected readonly pageSizeOptions = PAGE_SIZE_OPTIONS;
  protected readonly detailFailed = CONTROL_CHARTS_MESSAGES.detailFailed;
  protected readonly pageSize = signal<PageSize>(10);
  protected readonly page = signal(1);

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  protected readonly chart = computed(() => {
    const s = this.state();
    return s.status === 'ready' ? s.chart : null;
  });
  protected readonly title = computed(() => {
    const s = this.state();
    return s.status === 'closed' ? '' : s.status === 'ready' ? s.chart.name : s.name;
  });
  protected readonly metrics = computed(() => {
    const c = this.chart();
    return c ? detailMetrics(c) : [];
  });
  protected readonly slice = computed(() =>
    paginate(this.chart()?.observations ?? [], this.page(), this.pageSize()),
  );
  protected readonly rows = computed(() => {
    const c = this.chart();
    return this.slice().items.map((o) => ({
      date: formatIsoDate(o.date),
      time: o.time,
      value: `${formatRecorded(o.value)} ${c?.unit ?? ''}`.trim(),
    }));
  });
  protected readonly countText = computed(() => {
    const s = this.slice();
    return s.total === 0
      ? 'Mostrando 0 de 0 registros'
      : `Mostrando ${s.from}–${s.to} de ${s.total} registros`;
  });

  constructor() {
    effect(() => {
      const open = this.state().status !== 'closed';
      const element = this.dialog().nativeElement;
      if (open && !element.open) {
        // jsdom y navegadores antiguos no implementan showModal(): se degrada a `open`.
        if (typeof element.showModal === 'function') element.showModal();
        else element.setAttribute('open', '');
      } else if (!open && element.open) {
        if (typeof element.close === 'function') element.close();
        else element.removeAttribute('open');
        this.page.set(1);
      }
    });
  }

  protected changePageSize(event: Event): void {
    const raw = (event.target as HTMLSelectElement).value;
    this.pageSize.set(raw === 'all' ? 'all' : Number(raw));
    this.page.set(1);
  }

  protected retryDetail(): void {
    const s = this.state();
    if (s.status === 'error') this.retry.emit(s.variableId);
  }

  protected previous(): void {
    this.page.update((p) => Math.max(1, p - 1));
  }

  protected next(): void {
    this.page.update((p) => Math.min(this.slice().pages, p + 1));
  }

  protected requestClose(): void {
    this.closed.emit();
  }

  /** Escape: el navegador cerraría el `<dialog>` por su cuenta; se delega en el estado de la pantalla. */
  protected onCancel(event: Event): void {
    event.preventDefault();
    this.closed.emit();
  }

  /** Clic sobre el fondo (el propio `<dialog>`), no sobre su contenido. */
  protected onBackdropClick(event: MouseEvent): void {
    if (event.target === this.dialog().nativeElement) this.closed.emit();
  }
}
