/** Formatea un número con una cantidad fija de decimales (punto decimal, como el demo). */
export function formatDecimal(value: number, decimals = 1): string {
  return value.toFixed(decimals);
}

/** Valor registrado tal como se guardó: mínimo 1 decimal, sin redondear más allá de 4. */
export function formatRecorded(value: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: 1, maximumFractionDigits: 4 });
}

/** `2026-04-11` → `11/04/2026`. Devuelve el texto original si no es una fecha ISO. */
export function formatIsoDate(iso: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso);
  return match ? `${match[3]}/${match[2]}/${match[1]}` : iso;
}
