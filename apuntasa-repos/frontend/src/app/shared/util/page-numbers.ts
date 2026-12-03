export type PageToken = number | 'ellipsis';

export const pageCount = (total: number, pageSize: number): number =>
  total <= 0 ? 0 : Math.ceil(total / Math.max(1, pageSize));

/**
 * Números de página visibles: hasta 7 se muestran todos; con más, la primera, la última y una
 * ventana de ±2 alrededor de la actual, con puntos suspensivos en los saltos.
 */
export function pageTokens(current: number, totalPages: number): PageToken[] {
  if (totalPages <= 0) return [];
  if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const start = Math.max(2, current - 2);
  const end = Math.min(totalPages - 1, current + 2);
  const tokens: PageToken[] = [1];
  if (start > 2) tokens.push('ellipsis');
  for (let p = start; p <= end; p++) tokens.push(p);
  if (end < totalPages - 1) tokens.push('ellipsis');
  tokens.push(totalPages);
  return tokens;
}

/** Rango mostrado (1-based) de la página `page` de `pageSize` sobre `total` elementos. */
export function pageRange(
  page: number,
  pageSize: number,
  total: number,
): { from: number; to: number } {
  if (total <= 0) return { from: 0, to: 0 };
  const from = (page - 1) * pageSize + 1;
  return { from, to: Math.min(page * pageSize, total) };
}
