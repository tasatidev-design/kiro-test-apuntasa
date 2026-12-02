# APUNTASA – Frontend

Aplicación Angular 21 del módulo APUNTASA (NOVA). Sigue `documentos/update/BLUEPRINT_ARQUITECTURA_FRONTEND.md` (Parte III).

Estado actual: proyecto base sin interfaz. Las vistas se construirán a partir de
`documentos/update/NOVA_APUNTASA_HTML36_Mensajes_Validaciones_Responsive_DEMO.html` y las
especificaciones en `documentos/specs/`. Los servicios usarán datos simulados (mock) hasta que exista el backend.

## Requisitos

- Node.js 22 o superior (probado con 24)
- Bun 1.4 o superior (gestor de paquetes del proyecto)

## Comandos

| Comando                | Qué hace                                                   |
| ---------------------- | ---------------------------------------------------------- |
| `bun install`          | Instala dependencias                                       |
| `bun run start`        | Levanta el servidor de desarrollo en http://localhost:4200 |
| `bun run test`         | Ejecuta las pruebas unitarias una vez (Vitest)             |
| `bun run build`        | Build de producción en `dist/`                             |
| `bun run typecheck`    | Verifica tipos de la app y de los specs                    |
| `bun run format:check` | Verifica el formato con Prettier                           |
| `bun run check`        | Formato + tipos + tests + build                            |

## Ver la app dentro del IDE (Kiro remoto con CloudFront)

El IDE publica los puertos en `https://<dominio>/proxy/4200/` (quita el prefijo) y `https://<dominio>/absproxy/4200/`
(lo conserva). El servidor de desarrollo de Angular (Vite) escribe rutas absolutas como `/@vite/client`, por lo que con
`bun run start` la página queda en blanco. En ese entorno usa:

```bash
bun run start:ide
```

Sirve la app bajo `/absproxy/4200/` (configuración `proxy` de `angular.json`: `baseHref` + `servePath`). Abre
`https://<dominio>/absproxy/4200/`. Si el dominio cambia, agrégalo a `serve.options.allowedHosts`.
Para desarrollo en tu máquina local usa `bun run start`.

## Estructura

```
src/app/
├── core/       # Infraestructura transversal: api, auth, config, layout
├── shared/     # ui/ (componentes presentacionales) y util/ (funciones puras)
└── features/   # Una carpeta por feature: domain / application / infrastructure / ui
docs/
├── specs/      # <feature>/{requirements,design,tasks}.md
├── adr/        # Decisiones de arquitectura
└── requests/   # Solicitudes de cambio al backend
```

## Convenciones

- Componentes standalone, zoneless, signals y `ChangeDetectionStrategy.OnPush`.
- Archivos `<nombre>.component.ts`; identificadores en inglés; textos de UI y rutas en español.
- Los componentes no usan `HttpClient`; solo los adaptadores en `infrastructure/adapters`.
- Una feature solo importa a otra a través de su `index.ts`.
