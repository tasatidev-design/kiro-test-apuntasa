import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import type { FacetOption } from '../../../../../shared/util/facets';
import { FORMS_MESSAGES as MSG } from '../../../domain/forms.messages';
import type { Option } from '../../../domain/models/form.model';
import type { FormDraft, FormErrors } from '../../../domain/models/form-draft.model';
import type { CascadeKey, CascadeOptions } from '../../../domain/rules/equipment-cascade.rules';
import { errorKeys, LIMITS } from '../../../domain/rules/form-draft.validation';
import { textFrom } from '../../number-input';

export interface ContextSelection {
  readonly key: CascadeKey;
  readonly value: string;
}

const toOptions = (list: readonly FacetOption[]): SelectOption[] =>
  list.map((o) => ({ value: o.id, label: o.label }));

/** Datos del Formulario: Nombre, cadena Negocio → Equipo, Tipo y Sedes de aplicación (SF-01). */
@Component({
  selector: 'app-form-definition-fields',
  imports: [SelectFieldComponent],
  templateUrl: './form-definition-fields.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './form-definition-fields.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormDefinitionFieldsComponent {
  readonly draft = input.required<FormDraft>();
  readonly cascade = input.required<CascadeOptions>();
  readonly formTypes = input.required<readonly Option[]>();
  readonly availableSites = input.required<readonly Option[]>();
  readonly errors = input<FormErrors>({});
  /** Un Formulario guardado no cambia de Equipo (MSG-082). */
  readonly equipmentLocked = input(false);
  /** Con Resultados el Tipo no cambia (MSG-010). */
  readonly formTypeLocked = input(false);

  readonly nameChange = output<string>();
  readonly contextChange = output<ContextSelection>();
  readonly formTypeChange = output<string>();
  readonly siteToggle = output<string>();

  protected readonly keys = errorKeys;
  protected readonly nameMax = LIMITS.name;
  protected readonly messages = MSG;
  protected readonly businesses = computed(() => toOptions(this.cascade().businesses));
  protected readonly categories = computed(() => toOptions(this.cascade().categories));
  protected readonly processes = computed(() => toOptions(this.cascade().processes));
  protected readonly equipment = computed(() => toOptions(this.cascade().equipment));
  protected readonly types = computed(() =>
    this.formTypes().map((t) => ({ value: t.id, label: t.label })),
  );
  protected readonly nameError = computed(() => this.errors()[errorKeys.name] ?? null);
  protected readonly equipmentError = computed(() => this.errors()[errorKeys.equipment] ?? null);
  protected readonly typeError = computed(() => this.errors()[errorKeys.formType] ?? null);
  protected readonly sitesError = computed(() => this.errors()[errorKeys.sites] ?? null);
  protected readonly lockedHint = computed(() =>
    this.equipmentLocked() ? this.messages.equipmentLocked : null,
  );
  protected readonly typeHint = computed(() =>
    this.formTypeLocked() ? this.messages.lockedDefinition : null,
  );

  protected name(event: Event): void {
    this.nameChange.emit(textFrom(event));
  }
  protected context(key: CascadeKey, value: string): void {
    this.contextChange.emit({ key, value });
  }
  protected isSelected(id: string): boolean {
    return this.draft().siteIds.includes(id);
  }
}
