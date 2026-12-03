/** Valor de un control de formulario en un evento `input` o `change`. */
export function textFrom(event: Event): string {
  return (event.target as HTMLInputElement | HTMLSelectElement).value;
}
