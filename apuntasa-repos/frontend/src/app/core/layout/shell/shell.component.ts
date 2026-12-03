import { DOCUMENT } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IconComponent } from '../../../shared/ui/icon/icon.component';
import { CurrentUserStore } from '../../auth/current-user.store';
import { ConfirmHostComponent } from '../confirm/confirm-host.component';
import { NAVIGATION } from '../navigation';
import { PageTitleStrategy } from '../page-title.strategy';
import { ToastComponent } from '../toast/toast.component';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    IconComponent,
    ToastComponent,
    ConfirmHostComponent,
  ],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeNav()' },
})
export class ShellComponent {
  private readonly document = inject(DOCUMENT);
  private readonly currentUser = inject(CurrentUserStore);
  /** Solo las opciones que el usuario puede abrir; las no autorizadas están ausentes (spec ui 9.1). */
  protected readonly navigation = computed(() =>
    NAVIGATION.map((group) => ({
      ...group,
      items: group.items.filter((item) => this.currentUser.can(item.capability)),
    })).filter((group) => group.items.length > 0),
  );
  protected readonly currentTitle = inject(PageTitleStrategy).current;
  protected readonly user = inject(CurrentUserStore).user;
  protected readonly navOpen = signal(false);

  constructor() {
    // En móvil el menú es un panel modal: se bloquea el scroll de fondo mientras está abierto.
    effect(() => {
      this.document.body.style.overflow = this.navOpen() ? 'hidden' : '';
    });
  }

  protected openNav(): void {
    this.navOpen.set(true);
  }

  protected closeNav(): void {
    this.navOpen.set(false);
  }
}
