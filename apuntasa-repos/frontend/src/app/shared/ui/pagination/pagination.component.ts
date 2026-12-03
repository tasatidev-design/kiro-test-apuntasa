import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { pageCount, pageRange, pageTokens } from '../../util/page-numbers';

export const PAGE_SIZES = [10, 25, 50, 100] as const;
export const DEFAULT_PAGE_SIZE = 25;

/**
 * Paginación del lado del servidor: el total viene de la consulta y la página solo trae sus filas.
 * Cambiar de página o de tamaño no altera el criterio de búsqueda.
 */
@Component({
  selector: 'app-pagination',
  templateUrl: './pagination.component.html',
  styleUrl: './pagination.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaginationComponent {
  readonly page = input.required<number>();
  readonly pageSize = input.required<number>();
  readonly total = input.required<number>();
  readonly pageSizes = input<readonly number[]>(PAGE_SIZES);

  readonly pageChange = output<number>();
  readonly pageSizeChange = output<number>();

  protected readonly pages = computed(() => pageCount(this.total(), this.pageSize()));
  protected readonly tokens = computed(() => pageTokens(this.page(), this.pages()));
  protected readonly range = computed(() => pageRange(this.page(), this.pageSize(), this.total()));
  protected readonly atStart = computed(() => this.pages() === 0 || this.page() <= 1);
  protected readonly atEnd = computed(() => this.pages() === 0 || this.page() >= this.pages());

  protected go(page: number): void {
    const target = Math.min(Math.max(1, page), Math.max(1, this.pages()));
    if (target !== this.page()) this.pageChange.emit(target);
  }

  protected changeSize(event: Event): void {
    this.pageSizeChange.emit(Number((event.target as HTMLSelectElement).value));
  }
}
