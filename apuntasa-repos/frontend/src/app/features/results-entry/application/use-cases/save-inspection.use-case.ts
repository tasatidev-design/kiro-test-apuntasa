import { Injectable, inject } from '@angular/core';
import { Clock } from '../../../../core/time/clock';
import type {
  ApplicableForm,
  Inspection,
  SaveCommand,
} from '../../domain/models/results-entry.model';
import { ResultsEntryRepositoryPort } from '../../domain/ports/results-entry.repository.port';
import {
  hasBlockingErrors,
  hasWarnings,
  validateForm,
  type DraftValues,
  type FormIssues,
} from '../../domain/rules/answer-validation.rules';
import { dayStatus, editability } from '../../domain/rules/operational-day.rules';
import { buildSavePlan } from '../../domain/rules/save-plan.rules';

export interface SaveInspectionInput {
  readonly form: ApplicableForm;
  readonly draft: DraftValues;
  /** Inspección existente de esa Fecha/Hora, si la hay. */
  readonly existing: Inspection | null;
  readonly date: string;
  readonly time: string;
  /** Texto legible de la captura (Equipo · Tipo) para la lista de pendientes. */
  readonly label: string;
  readonly online: boolean;
  readonly canRegister: boolean;
}

export type SaveInspectionResult =
  | { readonly status: 'BLOCKED'; readonly reason: string }
  | { readonly status: 'INVALID'; readonly issues: FormIssues }
  | { readonly status: 'EMPTY' }
  | { readonly status: 'DUPLICATE' }
  | { readonly status: 'NOT_CONFIRMED' }
  | {
      readonly status: 'SAVED';
      readonly inspection: Inspection;
      /** `true` si quedó solo en este dispositivo (sin conexión). */
      readonly local: boolean;
      readonly hasWarnings: boolean;
    };

/**
 * Guarda una Inspección (CU-CD-03 / CU-CD-04). Orden de controles: escritura permitida →
 * validación de Respuestas → al menos una Respuesta válida → confirmación. Una falla en
 * cualquier punto no crea ni modifica nada (RN-024, RNF-003).
 */
@Injectable()
export class SaveInspectionUseCase {
  private readonly repository = inject(ResultsEntryRepositoryPort);
  private readonly clock = inject(Clock);

  async execute(input: SaveInspectionInput): Promise<SaveInspectionResult> {
    const gate = editability({
      canRegister: input.canRegister,
      day: dayStatus(input.date, this.clock.today()),
      formStatus: input.form.status,
      online: input.online,
      inspection: input.existing,
    });
    if (!gate.editable) return { status: 'BLOCKED', reason: gate.reason ?? '' };

    const issues = validateForm(input.form, input.draft, input.existing);
    if (hasBlockingErrors(issues)) return { status: 'INVALID', issues };

    const plan = buildSavePlan(input.form, input.draft, input.existing);
    if (plan.validCount === 0) return { status: 'EMPTY' };

    const command: SaveCommand = {
      formSedeId: input.form.formSedeId,
      date: input.date,
      time: input.time,
      mode: input.existing ? 'update' : 'create',
      answers: plan.answers,
      label: input.label,
    };

    if (!input.online) {
      const inspection = await this.repository.saveLocal(command);
      return { status: 'SAVED', inspection, local: true, hasWarnings: hasWarnings(issues) };
    }

    try {
      const outcome = await this.repository.saveInspection(command);
      if (outcome.status === 'DUPLICATE') return { status: 'DUPLICATE' };
      return {
        status: 'SAVED',
        inspection: outcome.inspection,
        local: false,
        hasWarnings: hasWarnings(issues),
      };
    } catch {
      // Resultado no confirmado: no se muestra éxito y la captura se conserva (MSG-029).
      return { status: 'NOT_CONFIRMED' };
    }
  }
}
