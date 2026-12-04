import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { DateFieldComponent } from '../../../../../shared/ui/date-field/date-field.component';
import type {
  FormErrors,
  ScopeForm,
  SelectionSummary,
  SiteOption,
} from '../../../application/facades/access-scope.facade';
import type { Option, ScopeCatalog } from '../../../domain/models/access-scope.model';
import { ACCESS_MESSAGES as MSG } from '../../../domain/access-scope.messages';

/**
 * «Alcance de información» (demo y Fig. 9.15): tres columnas de casillas, Negocio → Planta/Sede →
 * Tipo de Formulario, con su resumen. La vigencia (Fecha Inicio y Fin) va como bloque aparte debajo.
 */
@Component({
  selector: 'app-scope-form',
  imports: [DateFieldComponent],
  templateUrl: './scope-form.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './scope-form.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ScopeFormComponent {
  readonly form = input.required<ScopeForm>();
  readonly catalog = input.required<ScopeCatalog>();
  readonly sites = input.required<readonly SiteOption[]>();
  readonly formTypes = input.required<readonly Option[]>();
  readonly summary = input.required<SelectionSummary>();
  readonly errors = input<FormErrors>({});
  /** Sin Usuario seleccionado la configuración no está habilitada. */
  readonly disabled = input(false);

  readonly businessToggle = output<string>();
  readonly siteToggle = output<string>();
  readonly typeToggle = output<string>();
  readonly startChange = output<string>();
  readonly endChange = output<string>();
  readonly add = output();

  protected readonly messages = MSG;
}
