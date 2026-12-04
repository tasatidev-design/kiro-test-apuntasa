# Specs del backend

Cada feature se documenta en `docs/specs/<feature>/{requirements,design,tasks}.md` antes de
implementarse (blueprint §17.1 y §23). Fuentes: `documentos/specs/` (desglose del Documento Funcional
V4.2.0), el modelo físico normativo `documentos/specs/modelo-de-datos/00-modelo-fisico-vigente.md` y
los puertos que ya consume el frontend (`apuntasa-repos/frontend/docs/specs/<feature>/`).

## Hoja de ruta

| Orden | Entrega | Paquete | Casos de uso | Frontend que lo consume | Estado |
| --- | --- | --- | --- | --- | --- |
| 1 | Estructura base | todos | — | — | Hecho |
| 2 | Esquema de base de datos: 23 tablas, seeds de catálogos, contrato DDL | `db/`, `shared` | modelo físico §1 a §5 | — | Pendiente |
| 3 | Shared kernel: errores con `correlation_id`, logs JSON, paginación, `require_permission`, token de Seguridad NOVA, `DatabaseHelper`, outbox | `shared` | 5.0.1, 5.0.6, RNF transversales | todos | Pendiente |
| 4 | Alcance Datos | `data_scope` | CU-BC04-01 | `access-scope` | Pendiente |
| 5 | Auditoría Funcional | `functional_audit` | CU-BC05-02 | `services` (Auditoría) | Pendiente |
| 6 | Estructura Operativa | `operational_structure` | CU-BC01-01, 04, 05, 06, 08 | `services` | Pendiente |
| 7 | Gestión Formularios | `form_management` | CU-BC02-01 | `forms` | Pendiente |
| 8 | Registro Resultados, Resumen, Reportes y Gráficos | `result_recording` | CU-BC03-01 a 04; CU-CD-03, 04, 06, 07 | `results-entry`, `reports`, `control-charts` | Pendiente |
| 9 | Sincronización Offline | `offline_sync` | CU-BC06-02; CU-CD-05 | `results-entry` | Pendiente |

Cada módulo termina con su OpenAPI publicado; luego el frontend genera los tipos y reemplaza su
adaptador mock por el HTTP.

## Convenciones

- Sistemas externos (Seguridad NOVA, API corporativa de Negocios y Sedes) detrás de puertos con un
  adaptador simulado y uno real: [ADR 0002](../technical/adr/0002-integracion-seguridad-nova-y-api-corporativa.md).
- Mensajes al usuario: literales del catálogo `MSG-*`
  (`documentos/specs/01-dominio/11-alcances-vigencias-auditoria-mensajes.md`).
- Definition of Done: blueprint §21.
