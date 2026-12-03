import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import {
  SelectFieldComponent,
  type SelectOption,
} from '../../../../../shared/ui/select-field/select-field.component';
import type { FormErrors, ScopeForm } from '../../../application/facades/access-scope.facade';
import type { Option, ScopeCatalog } from '../../../domain/models/access-scope.model';

/** «Alcance de información» (Fig. 9.15): Negocio → Planta/Sede → Tipo(s) de Formulario y vigencia. */
@Component({
  selector: 'app-scope-form',
  imports: [SelectFieldComponent, DateFieldComponent],
  templateUrl: './scope-form.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './scope-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScopeFormComponent {
  readonly form = input.required<ScopeForm>();
  readonly catalog = input.required<ScopeCatalog>();
  readonly sites = input.required<readonly Option[]>();
  readonly errors = input<FormErrors>({});
  /** Sin Usuario seleccionado la configuración no está habilitada. */
  readonly disabled = input(false);

  readonly businessChange = output<string>();
  readonly siteChange = output<string>();
  readonly typeToggle = output<string>();
  readonly startChange = output<string>();
  readonly endChange = output<string>();
  readonly add = output();

  protected readonly businesses = computed<SelectOption[]>(() =>
    this.catalog().businesses.map((b) => ({ value: b.id, label: b.label })),
  );
  protected readonly siteOptions = computed<SelectOption[]>(() =>
    this.sites().map((s) => ({ value: s.id, label: s.label })),
  );
}
