# Base de datos (SQL Server)

- `migrations/`: scripts versionados `VNNN__<descripcion>.sql` (convención Flyway), aplicados por el
  pipeline; nunca a mano en QA ni PRD (blueprint §17.4).
- `seeds/`: catálogos sembrados e idempotentes. Los catálogos se resuelven por `codigo`, nunca por un
  ID supuesto (5.0.3).

La única referencia para el DDL es `documentos/specs/modelo-de-datos/00-modelo-fisico-vigente.md`
(23 tablas, con las correcciones C-01 a C-04 y los criterios provisionales P-01 a P-03). Las Sedes no
tienen tabla local: se referencian por `sede_origen_id` (ADR 0002).

Se completa en la entrega 2 de [docs/specs/README.md](../docs/specs/README.md).
