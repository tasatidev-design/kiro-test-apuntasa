import type {
  FormDefinitionInput,
  FormDetail,
  QuestionDefinition,
  QuestionInput,
  QuestionKind,
} from '../models/form.model';
import type {
  FormDraft,
  OptionDraft,
  QuestionDraft,
  RangeDraft,
  SiteOverrideDraft,
} from '../models/form-draft.model';

let sequence = 0;
/** Identidad en pantalla para Preguntas y opciones nuevas. */
export const nextKey = (prefix: string): string => `${prefix}${++sequence}`;

const EMPTY_RANGE: RangeDraft = { min: null, max: null };

export function emptyDraft(operationId: string): FormDraft {
  return {
    id: null,
    operationId,
    name: '',
    businessId: '',
    categoryId: '',
    processId: '',
    equipmentId: '',
    formTypeId: '',
    siteIds: [],
    questions: [blankQuestion()],
    status: 'ACTIVE',
    hasResults: false,
  };
}

export function blankQuestion(kind: QuestionKind = 'NUMERIC'): QuestionDraft {
  return {
    key: nextKey('q'),
    id: null,
    text: '',
    kind,
    required: kind !== 'TITLE',
    unit: '',
    decimals: 1,
    value: EMPTY_RANGE,
    spec: EMPTY_RANGE,
    options: [],
    overrides: [],
    hasResponses: false,
  };
}

const toRange = (range: { min: number | null; max: number | null } | null): RangeDraft =>
  range ? { min: range.min, max: range.max } : EMPTY_RANGE;

function questionToDraft(q: QuestionDefinition): QuestionDraft {
  return {
    key: nextKey('q'),
    id: q.id,
    text: q.text,
    kind: q.kind,
    required: q.required,
    unit: q.unit ?? '',
    decimals: q.decimals,
    value: toRange(q.value),
    spec: toRange(q.spec),
    options: [...q.options]
      .sort((a, b) => a.order - b.order)
      .map((o) => ({ key: nextKey('o'), id: o.id, label: o.label, hasResponses: o.hasResponses })),
    overrides: q.overrides.map((o) => ({
      siteId: o.siteId,
      hidden: o.hidden,
      spec: o.spec ? toRange(o.spec) : null,
    })),
    hasResponses: q.hasResponses,
  };
}

/** Definición guardada → borrador editable. */
export function draftFromDetail(detail: FormDetail, operationId: string): FormDraft {
  return {
    id: detail.id,
    operationId,
    name: detail.name,
    businessId: detail.business.id,
    categoryId: detail.category.id,
    processId: detail.process.id,
    equipmentId: detail.equipment.id,
    formTypeId: detail.formType.id,
    siteIds: detail.sites.map((s) => s.id),
    questions: [...detail.questions].sort((a, b) => a.order - b.order).map(questionToDraft),
    status: detail.status,
    hasResults: detail.hasResults,
  };
}

const hasBounds = (r: RangeDraft): boolean => r.min !== null || r.max !== null;
const toInputRange = (r: RangeDraft): { min: number | null; max: number | null } | null =>
  hasBounds(r) ? { min: r.min, max: r.max } : null;

function questionToInput(q: QuestionDraft): QuestionInput {
  const numeric = q.kind === 'NUMERIC';
  return {
    id: q.id,
    text: q.text.trim(),
    kind: q.kind,
    required: q.kind === 'TITLE' ? false : q.required,
    unit: numeric ? q.unit : null,
    decimals: numeric ? q.decimals : 0,
    value: numeric ? toInputRange(q.value) : null,
    spec: numeric ? toInputRange(q.spec) : null,
    options: q.kind === 'CHOICE' ? q.options.map((o) => ({ id: o.id, label: o.label.trim() })) : [],
    overrides: q.overrides.map((o) => ({
      siteId: o.siteId,
      hidden: o.hidden,
      spec: numeric && o.spec ? toInputRange(o.spec) : null,
    })),
  };
}

/** Borrador → definición para el puerto. */
export function toDefinitionInput(draft: FormDraft): FormDefinitionInput {
  return {
    id: draft.id,
    operationId: draft.operationId,
    name: draft.name.trim(),
    equipmentId: draft.equipmentId,
    formTypeId: draft.formTypeId,
    siteIds: draft.siteIds,
    questions: draft.questions.map(questionToInput),
  };
}

// ---------- Edición inmutable ----------

const mapQuestion = (
  draft: FormDraft,
  key: string,
  change: (q: QuestionDraft) => QuestionDraft,
): FormDraft => ({
  ...draft,
  questions: draft.questions.map((q) => (q.key === key ? change(q) : q)),
});

export function addQuestion(draft: FormDraft): FormDraft {
  return { ...draft, questions: [...draft.questions, blankQuestion()] };
}

export function removeQuestion(draft: FormDraft, key: string): FormDraft {
  return { ...draft, questions: draft.questions.filter((q) => q.key !== key) };
}

/** Mueve la Pregunta una posición (`-1` arriba, `1` abajo). Fuera de rango no hace nada. */
export function moveQuestion(draft: FormDraft, key: string, delta: -1 | 1): FormDraft {
  const index = draft.questions.findIndex((q) => q.key === key);
  const target = index + delta;
  if (index < 0 || target < 0 || target >= draft.questions.length) return draft;
  const next = [...draft.questions];
  const [moved] = next.splice(index, 1);
  if (!moved) return draft;
  next.splice(target, 0, moved);
  return { ...draft, questions: next };
}

/**
 * Duplica una Pregunta justo debajo. La copia no hereda identidad (ID interno nuevo al guardar),
 * ni Respuestas ni opciones con Respuestas (CA-BC02-01-010).
 */
export function duplicateQuestion(draft: FormDraft, key: string): FormDraft {
  const index = draft.questions.findIndex((q) => q.key === key);
  const source = draft.questions[index];
  if (!source) return draft;
  const copy: QuestionDraft = {
    ...source,
    key: nextKey('q'),
    id: null,
    hasResponses: false,
    options: source.options.map((o) => ({
      ...o,
      key: nextKey('o'),
      id: null,
      hasResponses: false,
    })),
  };
  const next = [...draft.questions];
  next.splice(index + 1, 0, copy);
  return { ...draft, questions: next };
}

export type QuestionPatch = Partial<
  Pick<QuestionDraft, 'text' | 'required' | 'unit' | 'decimals' | 'value' | 'spec'>
>;

export function patchQuestion(draft: FormDraft, key: string, patch: QuestionPatch): FormDraft {
  return mapQuestion(draft, key, (q) => ({ ...q, ...patch }));
}

/** Cambia el tipo conservando el enunciado. Lo que no aplica al nuevo tipo se descarta. */
export function changeKind(draft: FormDraft, key: string, kind: QuestionKind): FormDraft {
  return mapQuestion(draft, key, (q) => {
    if (q.kind === kind) return q;
    return {
      ...q,
      kind,
      required: kind === 'TITLE' ? false : q.kind === 'TITLE' ? true : q.required,
      unit: kind === 'NUMERIC' ? q.unit : '',
      value: kind === 'NUMERIC' ? q.value : EMPTY_RANGE,
      spec: kind === 'NUMERIC' ? q.spec : EMPTY_RANGE,
      options: kind === 'CHOICE' ? q.options : [],
      // La Especificación particular solo existe en Preguntas numéricas; el ocultamiento se conserva.
      overrides: q.overrides.map((o) => (kind === 'NUMERIC' ? o : { ...o, spec: null })),
    };
  });
}

export function addOption(draft: FormDraft, key: string): FormDraft {
  const option: OptionDraft = { key: nextKey('o'), id: null, label: '', hasResponses: false };
  return mapQuestion(draft, key, (q) => ({ ...q, options: [...q.options, option] }));
}

export function patchOption(
  draft: FormDraft,
  key: string,
  optionKey: string,
  label: string,
): FormDraft {
  return mapQuestion(draft, key, (q) => ({
    ...q,
    options: q.options.map((o) => (o.key === optionKey ? { ...o, label } : o)),
  }));
}

export function removeOption(draft: FormDraft, key: string, optionKey: string): FormDraft {
  return mapQuestion(draft, key, (q) => ({
    ...q,
    options: q.options.filter((o) => o.key !== optionKey),
  }));
}

export function moveOption(
  draft: FormDraft,
  key: string,
  optionKey: string,
  delta: -1 | 1,
): FormDraft {
  return mapQuestion(draft, key, (q) => {
    const index = q.options.findIndex((o) => o.key === optionKey);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= q.options.length) return q;
    const next = [...q.options];
    const [moved] = next.splice(index, 1);
    if (!moved) return q;
    next.splice(target, 0, moved);
    return { ...q, options: next };
  });
}

// ---------- Sedes y particularidades ----------

export function toggleSite(draft: FormDraft, siteId: string): FormDraft {
  const siteIds = draft.siteIds.includes(siteId)
    ? draft.siteIds.filter((id) => id !== siteId)
    : [...draft.siteIds, siteId];
  return { ...draft, siteIds };
}

/** Particularidad de la Sede para una Pregunta, o `null` si no existe. */
export const overrideOf = (q: QuestionDraft, siteId: string): SiteOverrideDraft | null =>
  q.overrides.find((o) => o.siteId === siteId) ?? null;

function withOverride(
  draft: FormDraft,
  key: string,
  siteId: string,
  change: (current: SiteOverrideDraft) => SiteOverrideDraft,
): FormDraft {
  return mapQuestion(draft, key, (q) => {
    const current = overrideOf(q, siteId) ?? { siteId, hidden: false, spec: null };
    const next = change(current);
    // Sin ocultamiento ni Especificación propia no queda particularidad que conservar.
    const empty = !next.hidden && next.spec === null;
    const rest = q.overrides.filter((o) => o.siteId !== siteId);
    return { ...q, overrides: empty ? rest : [...rest, next] };
  });
}

export function setHidden(draft: FormDraft, key: string, siteId: string, hidden: boolean) {
  return withOverride(draft, key, siteId, (o) => ({ ...o, hidden }));
}

/** Empieza una Especificación particular copiando la general como punto de partida. */
export function enableSiteSpec(draft: FormDraft, key: string, siteId: string): FormDraft {
  const question = draft.questions.find((q) => q.key === key);
  if (!question) return draft;
  return withOverride(draft, key, siteId, (o) => ({ ...o, spec: { ...question.spec } }));
}

export function patchSiteSpec(
  draft: FormDraft,
  key: string,
  siteId: string,
  spec: RangeDraft,
): FormDraft {
  return withOverride(draft, key, siteId, (o) => ({ ...o, spec }));
}

/** Retira la Especificación particular: la Sede vuelve a la general (FA-03). */
export function removeSiteSpec(draft: FormDraft, key: string, siteId: string): FormDraft {
  return withOverride(draft, key, siteId, (o) => ({ ...o, spec: null }));
}

/** Instantánea para detectar cambios sin guardar. */
export const snapshot = (draft: FormDraft): string => JSON.stringify(draft);
