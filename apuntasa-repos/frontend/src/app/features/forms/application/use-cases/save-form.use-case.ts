import { Injectable, inject } from '@angular/core';
import { FormError, type FormDetail } from '../../domain/models/form.model';
import type { FormDraft, FormErrors } from '../../domain/models/form-draft.model';
import { FormRepositoryPort } from '../../domain/ports/form.repository.port';
import { FORMS_MESSAGES as MSG } from '../../domain/forms.messages';
import { toDefinitionInput } from '../../domain/rules/form-draft.rules';
import { errorKeys, validateDraft } from '../../domain/rules/form-draft.validation';

export interface SaveFormInput {
  readonly draft: FormDraft;
  readonly canAdminister: boolean;
  /** El guardado anterior quedó sin confirmar: se verifica su resultado antes de repetirlo. */
  readonly verifyFirst: boolean;
}

export type SaveFormUseCaseResult =
  | { readonly status: 'OK'; readonly form: FormDetail }
  | { readonly status: 'BLOCKED'; readonly message: string }
  /** La definición no cumple las reglas: no se envía nada. */
  | { readonly status: 'INVALID'; readonly errors: FormErrors }
  /** El servidor rechazó la definición; conserva la edición. */
  | {
      readonly status: 'REJECTED';
      readonly errors: FormErrors;
      readonly message: string | null;
      readonly detail: string | null;
    }
  /** No hay confirmación del guardado (MSG-066): no se comunica éxito ni se descarta la edición. */
  | { readonly status: 'UNCERTAIN'; readonly message: string }
  | { readonly status: 'ERROR'; readonly message: string };

/**
 * Guarda la definición (CU-BC02-01 FP-01 pasos 14 a 17). Valida primero en la pantalla; el
 * servidor revalida y es quien decide bloqueos, superposición y nombre duplicado.
 */
@Injectable()
export class SaveFormUseCase {
  private readonly repository = inject(FormRepositoryPort);

  async execute(input: SaveFormInput): Promise<SaveFormUseCaseResult> {
    if (!input.canAdminister) return { status: 'BLOCKED', message: MSG.noPermission };
    const errors = validateDraft(input.draft);
    if (Object.keys(errors).length > 0) return { status: 'INVALID', errors };

    if (input.verifyFirst) {
      try {
        const applied = await this.repository.findSavedByOperation(input.draft.operationId);
        if (applied) return { status: 'OK', form: applied };
      } catch {
        // Sin poder comprobarlo no se repite el guardado: podría duplicarse.
        return { status: 'UNCERTAIN', message: MSG.saveUncertain };
      }
    }

    try {
      const result = await this.repository.saveForm(toDefinitionInput(input.draft));
      switch (result.status) {
        case 'OK':
          return { status: 'OK', form: result.form };
        case 'OVERLAP':
          return {
            status: 'REJECTED',
            errors: { [errorKeys.sites]: MSG.overlap },
            message: null,
            detail: `«${result.other.name}» ya está activo en ${result.sites.map((s) => s.label).join(', ')}.`,
          };
        case 'DUPLICATE_NAME':
          return reject({ [errorKeys.name]: MSG.duplicateName });
        case 'INVALID_STRUCTURE':
          return reject({ [errorKeys.structure]: MSG.invalidStructure });
        case 'EQUIPMENT_LOCKED':
          return reject({ [errorKeys.equipment]: MSG.equipmentLocked });
        case 'LOCKED':
          return reject({}, MSG.lockedDefinition);
        case 'RESPONSES':
          return reject(
            {},
            result.element === 'QUESTION' ? MSG.questionHasResponses : MSG.optionHasResponses,
          );
      }
    } catch (error) {
      if (error instanceof FormError && error.kind === 'FORBIDDEN') {
        return { status: 'BLOCKED', message: MSG.noPermission };
      }
      if (error instanceof FormError && error.kind === 'NOT_FOUND') {
        return { status: 'ERROR', message: MSG.notFound };
      }
      // Una falla sin respuesta no dice si el servidor aplicó el cambio (FE-06).
      return { status: 'UNCERTAIN', message: MSG.saveUncertain };
    }
  }
}

const reject = (errors: FormErrors, message: string | null = null): SaveFormUseCaseResult => ({
  status: 'REJECTED',
  errors,
  message,
  detail: null,
});
