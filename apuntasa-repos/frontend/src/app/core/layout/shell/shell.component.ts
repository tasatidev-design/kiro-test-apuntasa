import { DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, effect, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { IconComponent } from '../../../shared/ui/icon/icon.component';
import { CurrentUserStore } from '../../auth/current-user.store';
import { NAVIGATION } from '../navigation';
import { PageTitleStrategy } from '../page-title.strategy';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './shell.component.html',
  styleUrl: './shell.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(document:keydown.escape)': 'closeNav()' },
})
export class ShellComponent {
  private readonly document = inject(DOCUMENT);
  protected readonly navigation = NAVIGATION;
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
