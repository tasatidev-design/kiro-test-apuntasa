---
titulo: "APU-BC01 — Estructura Operativa — Requisitos no funcionales específicos (8.2)"
tipo: rnf
bc: APU-BC01
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 312-312
---
# APU-BC01 — Estructura Operativa — Requisitos no funcionales específicos (8.2)

## 8.2.1. APU-BC01 — Estructura Operativa

Requisitos aplicables: RNF-008; RNF-009; RNF-004. 

La estructura conserva identidad e interpretación histórica al cambiar nombres o estados. La efectividad derivada de los padres se diferencia del estado propio almacenado en cada hijo. El consumo por otros contextos mantiene la jerarquía del Equipo y utiliza la relación Negocio/Sede sin redefinir sus padres. 

Comprobación específica: con descendientes estructurales activos, rechazar la inactivación del padre sin cambios; después de inactivarlos de abajo hacia arriba, permitir inactivar el padre. Al reactivar exigir ancestros activos, conservar los estados de hijos y comprobar las referencias históricas.
