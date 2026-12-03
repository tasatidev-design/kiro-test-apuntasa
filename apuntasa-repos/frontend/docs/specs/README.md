# Specs del frontend

Cada feature se documenta en `docs/specs/<feature>/{requirements,design,tasks}.md` antes de implementarse (blueprint §23).
Fuentes: `documentos/specs/` (desglose del Documento Funcional V4.2.0) y el HTML de referencia
`documentos/update/NOVA_APUNTASA_HTML36_Mensajes_Validaciones_Responsive_DEMO.html`.

## Hoja de ruta de vistas

| Orden | Vista (demo)           | Feature (código) | Ruta           | Casos de uso                               | Figuras (spec ui)     | Estado                                 |
| ----- | ---------------------- | ---------------- | -------------- | ------------------------------------------ | --------------------- | -------------------------------------- |
| 0     | Shell y navegación     | `core/layout`    | —              | RN-001, RN-002, RNF-009                    | 9.1, 9.18             | Hecho                                  |
| 1     | Gráficos de Control    | `control-charts` | `/graficos`    | CU-CD-07, CU-BC03-04                       | 9.2, 9.3              | Hecho (mock)                           |
| 2     | Ingreso de Resultados  | `results-entry`  | `/ingreso`     | CU-CD-03, CU-CD-04, CU-BC03-01, CU-BC03-02 | 9.4 a 9.7, 9.16, 9.17 | Hecho (mock)                           |
| 3     | Descarga de Reportes   | `reports`        | `/reportes`    | CU-CD-06, CU-BC03-03                       | 9.8                   | Hecho (mock)                           |
| 4     | Gestión de Formularios | `forms`          | `/formularios` | CU-BC02-01                                 | 9.9 a 9.11            | Parte 1 hecha (mock); editor pendiente |
| 5     | Gestión de Servicios   | `services`       | `/servicios`   | CU-BC01-01, 04, 05, 06, 08; CU-BC05-02     | 9.12 a 9.14           | Provisional                            |
| 6     | Configurar Accesos     | `access-scope`   | `/accesos`     | CU-BC04-01                                 | 9.15                  | Provisional                            |

## Convenciones

- Datos: adaptadores **mock** en `infrastructure/adapters/*.mock.ts` que implementan el puerto de `domain/ports`. Al existir el backend se reemplaza el provider por el adaptador HTTP sin tocar casos de uso ni UI.
- Mensajes de validación: literales del catálogo `MSG-*` de los casos de uso (`documentos/specs/01-dominio/11-alcances-vigencias-auditoria-mensajes.md`).
