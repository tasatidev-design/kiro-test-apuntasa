import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { ChartModel } from '../../../domain/rules/chart-model.rules';
import { ControlChartPlotComponent } from '../control-chart-plot/control-chart-plot.component';
import { MetricListComponent } from '../metric-list/metric-list.component';
import { cardMetrics } from './chart-metrics';

/** Tarjeta de una Pregunta numérica: indicadores, gráfica y acceso al detalle. Presentacional. */
@Component({
  selector: 'app-chart-card',
  imports: [ControlChartPlotComponent, MetricListComponent],
  templateUrl: './chart-card.component.html',
  styleUrl: './chart-card.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartCardComponent {
  readonly chart = input.required<ChartModel>();
  readonly detail = output<string>();

  protected readonly metrics = computed(() => cardMetrics(this.chart()));
  protected readonly isEmpty = computed(() => this.chart().summary.status === 'empty');
  protected readonly meta = computed(() => {
    const c = this.chart();
    return `${c.unit} · ${c.count} ${c.count === 1 ? 'registro' : 'registros'}`;
  });
  protected readonly plotLabel = computed(
    () => `Gráfico de control de ${this.chart().name}, ${this.chart().count} registros`,
  );
}
