# Configurar Accesos: diseño

```
features/access-scope/
├── index.ts, access-scope.routes.ts        # providers de la ruta y unsavedChangesGuard
├── domain/
│   ├── access-scope.messages.ts            # literales MSG-* y textos propios
│   ├── models/access-scope.model.ts        # ScopeUser, Assignment, ScopeChangeSet, ScopeViolation…
│   ├── ports/access-scope.repository.port.ts   # searchUsers, getCatalog, getAssignments, saveScope, findScopeOperation
│   └── rules/                              # puras, sin Angular
│       ├── scope.rules.ts                  # estado de la vigencia, superposición, combinación, cambio de período
│       └── scope-changes.rules.ts          # applyScopeChanges: revalidación del servidor, todo o nada
├── application/
│   ├── use-cases/access-scope-use-cases.ts # buscar Usuarios, catálogo, asignaciones, guardar
│   └── facades/access-scope.facade.ts      # Usuario, formulario, resumen, modificación y guardado
├── infrastructure/
│   ├── adapters/access-scope.repository.mock.ts   # MOCK: aplica applyScopeChanges, idempotente por operación
│   ├── mock/access-scope.mock-data.ts             # Usuarios, Negocios/Sedes y asignaciones vigentes, vencidas y futuras
│   └── providers.ts
├── testing/fixtures.ts
└── ui/
    ├── pages/access-scope/                 # contenedor: Usuarios, formulario, resumen y diálogos
    └── components/                         # scope-form, scope-summary
```

- **Una asignación es una combinación completa.** El modelo no tiene listas de Negocios, Sedes y Tipos por separado: cada `Assignment` es una terna con vigencia. El formulario usa casillas múltiples como el demo (`ScopeForm` = `businessIds`, `siteIds`, `formTypeIds`, vigencia). `normalize` mantiene la jerarquía: desmarcar un Negocio quita sus Sedes y, sin Sedes, se limpian los Tipos. Al agregar, cada Sede se empareja con su Negocio del catálogo y se expande por Tipo en filas explícitas que el Administrador ve antes de confirmar. Un Negocio marcado sin Sedes se rechaza con MSG-044 y no hay cruces Negocio × Sede (CA-014).
- **Dos clases de cambio.** `created` (filas nuevas) y `modified` (cierre o corrección de una vigencia existente, con motivo). Nada se elimina.
- **Todo o nada y revalidación.** `applyScopeChanges` repite en el servidor las reglas de pantalla sobre el resultado, incluidas las superposiciones entre filas del mismo guardado. Con una sola violación no se confirma nada y cada fila recibe su motivo.
- **Superposición.** `periodsOverlap` compara períodos inclusivos y trata un Fin vacío como sin término. Solo cuenta dentro de la misma combinación del mismo Usuario.
- **Vigencia utilizada.** Si el Inicio guardado es hoy o anterior, no se reescribe: el diálogo lo bloquea y el servidor lo rechaza con MSG-042. Una vigencia futura sí puede cambiar de Inicio.
- **Guardado idempotente (FE-05).** Cada edición lleva un `operationId` que se renueva tras guardar o descartar. Una falla sin respuesta es incierta (MSG-074): se conservan los datos y el reintento primero consulta `findScopeOperation`.
- **Confirmación en dos pasos.** `beginSave` valida (Usuario, permiso, cambios) y abre el diálogo MSG-041; `confirmSave` ejecuta. Cancelar solo cierra el diálogo.
- **Estado de la vigencia.** `statusOf` calcula Vigente, Futura o Vencida contra la fecha operativa (`Clock`, America/Lima). Una vigencia vencida o futura se muestra pero no autoriza datos hoy.
- **Fuera de alcance.** Qué vistas y acciones tiene un Usuario (Seguridad NOVA, RN-020). La resolución del acceso en el servidor (combinaciones vigentes, acceso integral del Administrador) la aplica el backend en cada operación de datos.
- **Mock → backend:** reemplazar `AccessScopeRepositoryMock` en `providers.ts`. El servidor debe revalidar permiso y reglas en cada llamada, resolver la concurrencia y auditar con la identidad real.
