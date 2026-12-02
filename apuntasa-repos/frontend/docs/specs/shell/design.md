# Shell y navegación: diseño

```
src/app/core/layout/
├── navigation.ts            # NAVIGATION: grupos e ítems (path, label, icon)
├── page-title.strategy.ts   # TitleStrategy: título del documento + signal con el título actual
├── shell/                   # sidebar + topbar + <router-outlet>
└── not-found/               # 404
src/app/shared/ui/
├── icon/                    # SVG estático por nombre (sin innerHTML)
└── page-header/             # título, subtítulo y acciones proyectadas
```

- Rutas: `''` carga `ShellComponent` con las features como hijas lazy (`loadChildren` hacia el `index.ts` de cada feature) y `**` hacia 404.
- Cada feature declara `title` en su ruta; `PageTitleStrategy` lo publica y el shell lo muestra.
- Tokens de diseño en `src/styles.css` (`--nova-*` del shell y `--primary`, `--muted`, etc. de las vistas), unificados desde los `:root` duplicados del demo.
- Responsive: puntos de corte 1199 / 899 / 599 px, igual que el demo.
- Diferencia deliberada con el demo: los ítems del menú son `<a routerLink>` y no `<button>`, para soportar URL directa, historial y apertura en nueva pestaña.
