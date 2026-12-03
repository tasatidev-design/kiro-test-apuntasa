import type { FormStatus, QuestionKind } from './form.model';

/** Par de límites en edición. Un par vacío (ambos `null`) significa «sin definir». */
export interface RangeDraft {
  readonly min: number | null;
  readonly max: number | null;
}

export interface OptionDraft {
  /** Identidad en pantalla; no se persiste. */
  readonly key: string;
  readonly id: string | null;
  readonly label: string;
  readonly hasResponses: boolean;
}

/** Particularidad de una Sede. `spec: null` usa la Especificación general. */
export interface SiteOverrideDraft {
  readonly siteId: string;
  readonly hidden: boolean;
  readonly spec: RangeDraft | null;
}

export interface QuestionDraft {
  readonly key: string;
  /** `null` mientras la Pregunta no se haya guardado. */
  readonly id: string | null;
  readonly text: string;
  readonly kind: QuestionKind;
  readonly required: boolean;
  /** Símbolo de la Unidad general; vacío si no se eligió. */
  readonly unit: string;
  readonly decimals: 0 | 1 | 2;
  readonly value: RangeDraft;
  readonly spec: RangeDraft;
  readonly options: readonly OptionDraft[];
  readonly overrides: readonly SiteOverrideDraft[];
  readonly hasResponses: boolean;
}

/** Definición en edición. El orden de las Preguntas y de las opciones es el de las listas. */
export interface FormDraft {
  readonly id: string | null;
  readonly operationId: string;
  readonly name: string;
  readonly businessId: string;
  readonly categoryId: string;
  readonly processId: string;
  readonly equipmentId: string;
  readonly formTypeId: string;
  readonly siteIds: readonly string[];
  readonly questions: readonly QuestionDraft[];
  readonly status: FormStatus;
  readonly hasResults: boolean;
}

/** Errores por campo: la clave identifica el campo (ver `errorKeys`) y el valor es el literal. */
export type FormErrors = Readonly<Record<string, string>>;
