# Shell y navegación: requisitos

Origen: spec ui 9.1 y 9.18; demo HTML36 (`master-sidebar`, `master-topbar`).

| ID     | Requisito                                                                                                                                                                                              | Verificación              |
| ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------- |
| SH-001 | El menú lista las seis vistas principales: Gráficos de Control, Ingreso de Resultados, Descarga de Reportes, Gestión de Formularios, Gestión de Servicios, Configurar Accesos.                         | `shell.component.spec.ts` |
| SH-002 | La vista activa se marca visualmente y con `aria-current="page"`.                                                                                                                                      | `shell.component.spec.ts` |
| SH-003 | La barra superior muestra el título de la vista activa y el usuario en sesión (iniciales).                                                                                                             | `shell.component.spec.ts` |
| SH-004 | El título del documento es `NOVA · APUNTASA · <vista>`.                                                                                                                                                | `shell.component.spec.ts` |
| SH-005 | Con ancho menor a 900 px el menú es un panel modal que se abre desde la barra superior y se cierra con el botón, el fondo, `Escape` o al navegar. Se bloquea el scroll de fondo mientras está abierto. | `shell.component.spec.ts` |
| SH-006 | La raíz `/` redirige a `/graficos`; una ruta desconocida muestra la página 404.                                                                                                                        | `shell.component.spec.ts` |
| SH-007 | El menú no administra identidad ni capacidades. Las opciones no autorizadas estarán ausentes (pendiente: alcance de usuario, BC04).                                                                    | Pendiente                 |

Sin dependencia de Seguridad NOVA: el usuario en sesión es un mock (`core/auth/current-user.store.ts`).
