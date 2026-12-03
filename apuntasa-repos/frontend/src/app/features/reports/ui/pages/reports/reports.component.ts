import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { Viewport } from '../../../../../core/layout/viewport';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { PageHeaderComponent } from '../../../../../shared/ui/page-header/page-header.component';
import { ReportsFacade } from '../../../application/facades/reports.facade';
import {
  ReportFiltersComponent,
  type ContextChange,
  type DateChange,
} from '../../components/report-filters/report-filters.component';
import { ReportResultsComponent } from '../../components/report-results/report-results.component';

/** Contenedor delgado de Descarga de Reportes (CU-BC03-03, CU-CD-06). La lógica vive en la facade. */
@Component({
  selector: 'app-reports',
  imports: [
    PageHeaderComponent,
    AlertMessageComponent,
    ReportFiltersComponent,
    ReportResultsComponent,
  ],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportsComponent {
  protected readonly facade = inject(ReportsFacade);
  protected readonly viewport = inject(Viewport);
  protected readonly filtersOpen = signal(false);

  constructor() {
    void this.facade.init();
  }

  protected onContext(change: ContextChange): void {
    this.facade.setContext(change.key, change.value);
  }

  protected onDate(change: DateChange): void {
    this.facade.setDate(change.key, change.value);
  }

  protected search(): void {
    this.filtersOpen.set(false);
    void this.facade.search();
  }

  protected clear(): void {
    this.facade.clear();
  }

  protected refresh(): void {
    this.filtersOpen.set(false);
    void this.facade.refresh();
  }
}
