import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  output,
  signal,
} from '@angular/core';
import { SERVICES_MESSAGES as MSG, LEVEL_LABELS } from '../../../domain/services.messages';
import type { CorporateBusiness } from '../../../domain/models/services.model';
import type { ColumnView, NodeView } from '../../../application/facades/structure.facade';

export interface AddRequest {
  readonly name: string;
  readonly originId: string | null;
}

const SUBTITLES = {
  BUSINESS: 'Nivel principal',
  CATEGORY: 'Relacionada al Negocio seleccionado',
  PROCESS: 'Relacionado a la Categoría seleccionada',
  EQUIPMENT: 'Relacionado al Proceso seleccionado',
} as const;

const PLACEHOLDERS = {
  BUSINESS: 'Nombre local del Negocio',
  CATEGORY: 'Nueva Categoría',
  PROCESS: 'Nuevo Proceso',
  EQUIPMENT: 'Nuevo Equipo',
} as const;

/** Una columna de la jerarquía: lista del nivel, acciones por elemento y alta de uno nuevo. */
@Component({
  selector: 'app-structure-column',
  templateUrl: './structure-column.component.html',
  styleUrls: ['../../../../../shared/ui/field.css', './structure-column.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StructureColumnComponent {
  readonly column = input.required<ColumnView>();
  readonly position = input.required<number>();
  /** Negocios corporativos incorporables (solo el nivel Negocio). */
  readonly corporate = input<readonly CorporateBusiness[]>([]);
  readonly canAdminister = input(false);
  readonly addError = input<string | null>(null);
  /** Cambia cuando un alta se acepta: limpia el campo. */
  readonly addToken = input(0);

  readonly selectNode = output<string>();
  readonly add = output<AddRequest>();
  readonly edit = output<string>();
  readonly toggle = output<string>();
  readonly remove = output<string>();
  readonly clearError = output();

  protected readonly name = signal('');
  protected readonly originId = signal('');
  protected readonly messages = MSG;
  protected readonly isBusiness = computed(() => this.column().level === 'BUSINESS');
  protected readonly title = computed(() => LEVEL_LABELS[this.column().level]);
  protected readonly subtitle = computed(() => SUBTITLES[this.column().level]);
  protected readonly placeholder = computed(() => PLACEHOLDERS[this.column().level]);
  protected readonly inputId = computed(() => `add-${this.column().level.toLowerCase()}`);

  constructor() {
    let first = true;
    effect(() => {
      this.addToken();
      if (first) {
        first = false;
        return;
      }
      this.name.set('');
      this.originId.set('');
    });
  }

  protected statusText(item: NodeView): string {
    switch (item.effective) {
      case 'ACTIVE':
        return 'Activo';
      case 'INACTIVE':
        return 'Inactivo';
      case 'NOT_EFFECTIVE':
        return 'No efectivo';
    }
  }

  protected pendingText(item: NodeView): string | null {
    return item.pending === 'NEW' ? 'Nuevo' : item.pending === 'EDITED' ? 'Modificado' : null;
  }

  protected onName(event: Event): void {
    this.name.set((event.target as HTMLInputElement).value);
    this.clearError.emit();
  }

  /** Al elegir un Negocio corporativo, el nombre local parte con su nombre (RN-043). */
  protected onCorporate(event: Event): void {
    const id = (event.target as HTMLSelectElement).value;
    this.originId.set(id);
    const chosen = this.corporate().find((c) => c.originId === id);
    this.name.set(chosen?.name ?? '');
    this.clearError.emit();
  }

  protected submit(): void {
    this.add.emit({ name: this.name(), originId: this.originId() || null });
  }
}
