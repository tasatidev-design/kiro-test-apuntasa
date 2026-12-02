export type PageSize = number | 'all';

export interface PageSlice<T> {
  readonly items: readonly T[];
  readonly page: number;
  readonly pages: number;
  readonly total: number;
  /** Posición 1-based del primer y último elemento mostrado (0 si no hay elementos). */
  readonly from: number;
  readonly to: number;
}

/** Paginación en memoria. Ajusta `page` al rango válido. */
export function paginate<T>(items: readonly T[], page: number, pageSize: PageSize): PageSlice<T> {
  const total = items.length;
  const size = pageSize === 'all' ? Math.max(total, 1) : Math.max(1, Math.floor(pageSize));
  const pages = Math.max(1, Math.ceil(total / size));
  const current = Math.min(Math.max(1, Math.floor(page)), pages);
  const start = (current - 1) * size;
  const slice = items.slice(start, start + size);
  return {
    items: slice,
    page: current,
    pages,
    total,
    from: total === 0 ? 0 : start + 1,
    to: start + slice.length,
  };
}
