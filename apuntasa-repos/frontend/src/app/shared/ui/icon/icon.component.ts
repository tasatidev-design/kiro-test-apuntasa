import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

export type IconName = 'chart' | 'entry' | 'download' | 'forms' | 'settings' | 'user-add';

interface IconDefinition {
  readonly paths: readonly string[];
  readonly circle?: { readonly cx: number; readonly cy: number; readonly r: number };
}

const ICONS: Record<IconName, IconDefinition> = {
  chart: { paths: ['M4 19V9M10 19V5M16 19v-7M22 19H2'] },
  entry: { paths: ['M4 4h16v16H4zM8 8h8M8 12h8M8 16h5'] },
  download: { paths: ['M12 3v12m-5-5 5 5 5-5M5 20h14'] },
  forms: { paths: ['M5 4h14v16H5zM8 8h8M8 12h8M8 16h5'] },
  settings: {
    circle: { cx: 12, cy: 12, r: 3 },
    paths: [
      'M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-2.8 2.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21h-4v-.1A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1A1.7 1.7 0 0 0 4.6 15 1.7 1.7 0 0 0 3 14H3v-4h.1A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.3-1.9L4.2 7 7 4.2l.1.1A1.7 1.7 0 0 0 9 4.6 1.7 1.7 0 0 0 10 3V3h4v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1H21v4h-.1a1.7 1.7 0 0 0-1.5 1Z',
    ],
  },
  'user-add': {
    paths: ['M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM5 21a7 7 0 0 1 14 0', 'M18 8h3M19.5 6.5v3'],
  },
};

/** Ícono SVG estático y decorativo (sin innerHTML). El texto accesible lo aporta el contenedor. */
@Component({
  selector: 'app-icon',
  template: `
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      @if (definition().circle; as c) {
        <circle [attr.cx]="c.cx" [attr.cy]="c.cy" [attr.r]="c.r" />
      }
      @for (d of definition().paths; track d) {
        <path [attr.d]="d" />
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-grid;
      place-items: center;
      width: 1.25rem;
      height: 1.25rem;
      flex: none;
    }
    svg {
      width: 100%;
      height: 100%;
      fill: none;
      stroke: currentColor;
      stroke-width: 1.8;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  readonly name = input.required<IconName>();
  protected readonly definition = computed(() => ICONS[this.name()]);
}
