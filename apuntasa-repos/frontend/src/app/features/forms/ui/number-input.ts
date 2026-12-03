/** Valor de un `<input type="number">`: vacío o inválido es `null` (no `0` ni `NaN`). */
export function numberFrom(event: Event): number | null {
  const value = (event.target as HTMLInputElement).valueAsNumber;
  return Number.isFinite(value) ? value : null;
}

export function textFrom(event: Event): string {
  return (event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement).value;
}

export function checkedFrom(event: Event): boolean {
  return (event.target as HTMLInputElement).checked;
}
