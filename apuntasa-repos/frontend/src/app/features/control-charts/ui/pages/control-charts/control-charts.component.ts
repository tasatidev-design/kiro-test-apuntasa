import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { formatIsoDate } from '../../../../../shared/util/format';
import { ControlChartsFacade } from '../../../application/facades/control-charts.facade';
import { CONTROL_CHARTS_MESSAGES } from '../../../domain/control-charts.messages';
import type { ChartFilters } from '../../../domain/models/control-chart.model';
import { ChartCardComponent } from '../../components/chart-card/chart-card.component';
import { ChartDetailDialogComponent } from '../../components/chart-detail-dialog/chart-detail-dialog.component';
import {
  ChartFiltersComponent,
  type FilterChange,
} from '../../components/chart-filters/chart-filters.component';

/** Contenedor delgado de Gráficos de Control (CU-CD-07, CU-BC03-04). La lógica vive en la facade. */
@Component({
  selector: 'app-control-charts',
  imports: [
    PageHeaderComponent,
    AlertMessageComponent,
    ChartFiltersComponent,
    ChartCardComponent,
    ChartDetailDialogComponent,
  ],
  templateUrl: './control-charts.component.html',
  styleUrl: './control-charts.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ControlChartsComponent {
  protected readonly facade = inject(ControlChartsFacade);
  protected readonly filtersOpen = signal(false);
  protected readonly messages = CONTROL_CHARTS_MESSAGES;

  protected readonly summaryTitle = computed(() => {
    const n = this.facade.charts().length;
    return `${n} ${n === 1 ? 'variable numérica encontrada' : 'variables numéricas encontradas'}`;
  });

  protected readonly periodText = computed(() => {
    const p = this.facade.appliedPeriod();
    return p ? `${formatIsoDate(p.dateFrom)} – ${formatIsoDate(p.dateTo)}` : '';
  });

  protected readonly detailSubtitle = computed(() =>
    [this.facade.appliedContext(), this.periodText()].filter(Boolean).join(' · '),
  );

  constructor() {
    void this.facade.init();
  }

  protected onFilterChange(change: FilterChange): void {
    this.facade.setFilter(change.key as keyof ChartFilters, change.value);
  }

  protected generate(): void {
    this.filtersOpen.set(false);
    void this.facade.generate();
  }

  protected reset(): void {
    this.facade.reset();
  }

  protected openDetail(variableId: string): void {
    void this.facade.openDetail(variableId);
  }
}
