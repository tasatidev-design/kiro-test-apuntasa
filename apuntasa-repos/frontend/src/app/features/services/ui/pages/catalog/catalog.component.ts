import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { Viewport } from '../../../../../core/layout/viewport';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { MultiSelectFieldComponent } from '../../../../../shared/ui/multi-select-field/multi-select-field.component';
import { PaginationComponent } from '../../../../../shared/ui/pagination/pagination.component';
import { CatalogFacade, type CatalogFilterKey } from '../../../application/facades/catalog.facade';
import type { CatalogRow, EffectiveStatus } from '../../../domain/models/services.model';
import { SERVICES_MESSAGES as MSG } from '../../../domain/services.messages';

const STATUS_TEXT: Record<EffectiveStatus, string> = {
  ACTIVE: 'Activo',
  INACTIVE: 'Inactivo',
  NOT_EFFECTIVE: 'No efectivo',
};

/** Catálogo Consolidado (Fig. 9.13): relaciones existentes, solo lectura, con filtros múltiples. */
@Component({
  selector: 'app-catalog',
  imports: [AlertMessageComponent, MultiSelectFieldComponent, PaginationComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogComponent {
  protected readonly facade = inject(CatalogFacade);
  protected readonly viewport = inject(Viewport);
  protected readonly messages = MSG;
  protected readonly countText = computed(
    () => `${this.facade.total()} ${this.facade.total() === 1 ? 'relación' : 'relaciones'}`,
  );
  protected readonly hasRows = computed(
    () =>
      this.facade.resultState() === 'data' ||
      (this.facade.resultState() === 'loading' && this.facade.rows().length > 0),
  );

  constructor() {
    void this.facade.init();
  }

  protected onFilter(key: CatalogFilterKey, ids: readonly string[]): void {
    void this.facade.setFilter(key, ids);
  }

  protected statusText(row: CatalogRow): string {
    return STATUS_TEXT[row.status];
  }
}
