import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  inject,
  signal,
} from '@angular/core';
import type { HasUnsavedChanges } from '../../../../../core/layout/unsaved-changes.guard';
import { AlertMessageComponent } from '../../../../../shared/ui/alert-message/alert-message.component';
import { ModalComponent } from '../../../../../shared/ui/modal/modal.component';
import { StructureFacade } from '../../../application/facades/structure.facade';
import { TRANSVERSAL_FORM_TYPES } from '../../../domain/form-types';
import type { Level } from '../../../domain/models/services.model';
import { LEVEL_LABELS, SERVICES_MESSAGES as MSG } from '../../../domain/services.messages';
import {
  StructureColumnComponent,
  type AddRequest,
} from '../../components/structure-column/structure-column.component';

interface Editing {
  readonly id: string;
  readonly level: Level;
  readonly name: string;
  readonly error: string | null;
}

/**
 * Estructura Maestra (Fig. 9.12): cuatro niveles encadenados y edición por lotes que se confirma
 * con «Guardar configuración» o se descarta. Contenedor delgado; la lógica vive en la facade.
 */
@Component({
  selector: 'app-structure',
  imports: [AlertMessageComponent, ModalComponent, StructureColumnComponent],
  templateUrl: './structure.component.html',
  styleUrl: './structure.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StructureComponent implements HasUnsavedChanges {
  protected readonly facade = inject(StructureFacade);
  protected readonly messages = MSG;
  protected readonly formTypes = TRANSVERSAL_FORM_TYPES;
  protected readonly editing = signal<Editing | null>(null);
  protected readonly editingTitle = computed(() => {
    const current = this.editing();
    return current ? `Editar ${LEVEL_LABELS[current.level]}` : '';
  });

  constructor() {
    void this.facade.load();
  }

  confirmLeave(): Promise<boolean> {
    return this.facade.confirmLeave();
  }

  @HostListener('window:beforeunload', ['$event'])
  protected onBeforeUnload(event: BeforeUnloadEvent): void {
    if (this.facade.dirty()) event.preventDefault();
  }

  protected onAdd(level: Level, request: AddRequest): void {
    this.facade.add(level, request.name, request.originId);
  }

  protected openEdit(id: string): void {
    const node = this.facade.nodes().find((n) => n.id === id);
    if (node) this.editing.set({ id, level: node.level, name: node.name, error: null });
  }

  protected onEditName(event: Event): void {
    const current = this.editing();
    if (current) {
      this.editing.set({ ...current, name: (event.target as HTMLInputElement).value, error: null });
    }
  }

  protected applyEdit(): void {
    const current = this.editing();
    if (!current) return;
    const error = this.facade.rename(current.id, current.name);
    if (error) this.editing.set({ ...current, error });
    else this.editing.set(null);
  }

  protected closeEdit(): void {
    this.editing.set(null);
  }
}
