import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import type { Option } from '../../../domain/models/form.model';
import type {
  FormErrors,
  QuestionDraft,
  RangeDraft,
} from '../../../domain/models/form-draft.model';
import { overrideOf } from '../../../domain/rules/form-draft.rules';
import { errorKeys } from '../../../domain/rules/form-draft.validation';
import { rangeText } from '../../../domain/rules/question-labels.rules';
import { checkedFrom, numberFrom } from '../../number-input';

export interface SiteQuestionRef {
  readonly key: string;
  readonly siteId: string;
}
export interface SiteHiddenChange extends SiteQuestionRef {
  readonly hidden: boolean;
}
export interface SiteSpecChange extends SiteQuestionRef {
  readonly spec: RangeDraft;
}

/**
 * Configuración por Sede (Fig. 9.11): por cada Pregunta, visibilidad y Especificación particular.
 * Valor y Unidad son generales y se muestran sin edición. Sin particularidad se usa la general.
 */
@Component({
  selector: 'app-site-config',
  templateUrl: './site-config.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './site-config.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SiteConfigComponent {
  readonly sites = input.required<readonly Option[]>();
  readonly activeSite = input<Option | null>(null);
  readonly questions = input.required<readonly QuestionDraft[]>();
  readonly errors = input<FormErrors>({});
  /** Modo consulta: las pestañas siguen navegables, pero nada se edita. */
  readonly readOnly = input(false);

  readonly siteChange = output<string>();
  readonly hiddenChange = output<SiteHiddenChange>();
  readonly enableSpec = output<SiteQuestionRef>();
  readonly specChange = output<SiteSpecChange>();
  readonly removeSpec = output<SiteQuestionRef>();

  protected readonly rows = computed(() => {
    const site = this.activeSite();
    if (!site) return [];
    return this.questions().map((q, index) => {
      const override = overrideOf(q, site.id);
      return {
        q,
        index,
        hidden: override?.hidden ?? false,
        spec: override?.spec ?? null,
        error: this.errors()[errorKeys.siteSpec(q.key, site.id)] ?? null,
        general:
          q.kind === 'NUMERIC'
            ? rangeText(q.spec.min === null && q.spec.max === null ? null : q.spec)
            : '',
      };
    });
  });

  protected onHidden(key: string, event: Event): void {
    const site = this.activeSite();
    // La casilla dice «Visible»: desmarcarla oculta la Pregunta en la Sede.
    if (site) this.hiddenChange.emit({ key, siteId: site.id, hidden: !checkedFrom(event) });
  }
  protected onEnable(key: string): void {
    const site = this.activeSite();
    if (site) this.enableSpec.emit({ key, siteId: site.id });
  }
  protected onRemove(key: string): void {
    const site = this.activeSite();
    if (site) this.removeSpec.emit({ key, siteId: site.id });
  }
  protected onSpec(key: string, current: RangeDraft, bound: keyof RangeDraft, event: Event): void {
    const site = this.activeSite();
    if (site) {
      this.specChange.emit({
        key,
        siteId: site.id,
        spec: { ...current, [bound]: numberFrom(event) },
      });
    }
  }
}
