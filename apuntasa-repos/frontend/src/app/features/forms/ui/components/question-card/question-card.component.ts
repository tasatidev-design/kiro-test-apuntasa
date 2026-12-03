import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import type { Option, QuestionKind, UnitOption } from '../../../domain/models/form.model';
import type {
  FormErrors,
  QuestionDraft,
  RangeDraft,
} from '../../../domain/models/form-draft.model';
import type { QuestionPatch } from '../../../domain/rules/form-draft.rules';
import { errorKeys, LIMITS } from '../../../domain/rules/form-draft.validation';
import { KIND_LABELS } from '../../../domain/rules/question-labels.rules';
import { checkedFrom, numberFrom, textFrom } from '../../number-input';

export interface OptionLabelChange {
  readonly optionKey: string;
  readonly label: string;
}
export interface OptionMove {
  readonly optionKey: string;
  readonly delta: -1 | 1;
}

const KINDS = (Object.keys(KIND_LABELS) as QuestionKind[]).map((value) => ({
  value,
  label: KIND_LABELS[value],
}));

/** Una Pregunta en edición: enunciado, naturaleza, obligatoriedad, configuración y acciones. */
@Component({
  selector: 'app-question-card',
  templateUrl: './question-card.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './question-card.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuestionCardComponent {
  readonly question = input.required<QuestionDraft>();
  readonly index = input.required<number>();
  readonly count = input.required<number>();
  readonly units = input.required<readonly UnitOption[]>();
  /** Sedes de aplicación, para resumir las particularidades de la Pregunta. */
  readonly sites = input<readonly Option[]>([]);
  readonly errors = input<FormErrors>({});
  /** Con Resultados no se cambia el tipo, la obligatoriedad ni las opciones (MSG-010). */
  readonly structureLocked = input(false);
  /** Modo consulta: sin acciones de edición ni avisos de bloqueo. */
  readonly readOnly = input(false);

  readonly patch = output<QuestionPatch>();
  readonly kindChange = output<QuestionKind>();
  readonly move = output<-1 | 1>();
  readonly duplicate = output();
  readonly remove = output();
  readonly optionAdd = output();
  readonly optionLabel = output<OptionLabelChange>();
  readonly optionMove = output<OptionMove>();
  readonly optionRemove = output<string>();

  protected readonly kinds = KINDS;
  protected readonly textMax = LIMITS.question;
  protected readonly optionMax = LIMITS.option;
  protected readonly lockedMessage = MSG.lockedDefinition;
  protected readonly decimalOptions = [
    { value: 0, label: 'Entero (0 decimales)' },
    { value: 1, label: 'Decimal (1 decimal)' },
    { value: 2, label: 'Decimal (2 decimales)' },
  ] as const;

  protected readonly id = computed(() => this.question().key);
  protected readonly isNumeric = computed(() => this.question().kind === 'NUMERIC');
  protected readonly isChoice = computed(() => this.question().kind === 'CHOICE');
  protected readonly isTitle = computed(() => this.question().kind === 'TITLE');
  protected readonly unitLocked = computed(() => this.question().hasResponses);

  protected readonly textError = computed(() => this.err(errorKeys.questionText(this.id())));
  protected readonly unitError = computed(() => this.err(errorKeys.unit(this.id())));
  protected readonly valueError = computed(() => this.err(errorKeys.value(this.id())));
  protected readonly specError = computed(() => this.err(errorKeys.spec(this.id())));
  protected readonly optionsError = computed(() => this.err(errorKeys.options(this.id())));
  protected readonly removeError = computed(() => this.err(errorKeys.remove(this.id())));
  /** Particularidades por Sede ya configuradas, en texto. */
  protected readonly siteSummary = computed(() => {
    const labels = new Map(this.sites().map((s) => [s.id, s.label]));
    const out: string[] = [];
    for (const o of this.question().overrides) {
      const site = labels.get(o.siteId);
      if (!site) continue;
      if (o.hidden) out.push(`${site}: oculta`);
      else if (o.spec) out.push(`${site}: Especificación propia`);
    }
    return out;
  });

  protected err(key: string): string | null {
    return this.errors()[key] ?? null;
  }
  protected optionError(optionKey: string): string | null {
    return this.err(errorKeys.option(this.id(), optionKey));
  }
  protected optionRemoveError(optionKey: string): string | null {
    return this.err(errorKeys.removeOption(this.id(), optionKey));
  }

  protected onText(event: Event): void {
    this.patch.emit({ text: textFrom(event) });
  }
  protected onKind(event: Event): void {
    this.kindChange.emit(textFrom(event) as QuestionKind);
  }
  protected onRequired(event: Event): void {
    this.patch.emit({ required: checkedFrom(event) });
  }
  protected onUnit(event: Event): void {
    this.patch.emit({ unit: textFrom(event) });
  }
  protected onDecimals(event: Event): void {
    this.patch.emit({ decimals: Number(textFrom(event)) as 0 | 1 | 2 });
  }
  protected onValue(bound: keyof RangeDraft, event: Event): void {
    this.patch.emit({ value: { ...this.question().value, [bound]: numberFrom(event) } });
  }
  protected onSpec(bound: keyof RangeDraft, event: Event): void {
    this.patch.emit({ spec: { ...this.question().spec, [bound]: numberFrom(event) } });
  }
  protected onOption(optionKey: string, event: Event): void {
    this.optionLabel.emit({ optionKey, label: textFrom(event) });
  }
}
