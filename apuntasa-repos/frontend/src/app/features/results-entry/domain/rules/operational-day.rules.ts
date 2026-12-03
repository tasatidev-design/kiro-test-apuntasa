import { RESULTS_ENTRY_MESSAGES as MSG } from '../results-entry.messages';
import type { FormStatus, Inspection } from '../models/results-entry.model';

export type DayStatus = 'open' | 'closed' | 'future';

/**
 * Solo el día operativo actual (America/Lima, fecha del servidor) admite registrar o corregir;
 * los anteriores son de consulta, también para el Administrador (RN-041); los futuros no
 * admiten captura (5.0.2). Las fechas ISO se comparan como texto.
 */
export function dayStatus(date: string, today: string): DayStatus {
  if (date === today) return 'open';
  return date < today ? 'closed' : 'future';
}

export interface EditabilityInput {
  readonly canRegister: boolean;
  readonly day: DayStatus;
  readonly formStatus: FormStatus;
  readonly online: boolean;
  readonly inspection: Inspection | null;
}

export interface Editability {
  readonly editable: boolean;
  /** Motivo visible cuando la captura es de solo lectura; `null` si es editable. */
  readonly reason: string | null;
}

/** Decide si la captura seleccionada admite escritura y, si no, por qué. */
export function editability(input: EditabilityInput): Editability {
  if (!input.canRegister) return { editable: false, reason: MSG.readOnlyRole };
  if (input.day === 'future') return { editable: false, reason: MSG.futureDate };
  if (input.day === 'closed') return { editable: false, reason: MSG.dayClosed };
  if (input.formStatus === 'INACTIVE') return { editable: false, reason: MSG.inactiveForm };
  if (!input.online && input.inspection?.sync === 'SYNCED') {
    // RN-048: sin conexión no se editan registros ya sincronizados.
    return { editable: false, reason: MSG.syncedEditOffline };
  }
  return { editable: true, reason: null };
}
