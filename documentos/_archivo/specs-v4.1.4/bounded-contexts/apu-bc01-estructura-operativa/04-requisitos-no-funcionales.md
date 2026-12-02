---
titulo: "APU-BC01 — Estructura Operativa — Requisitos no funcionales específicos (8.2)"
tipo: rnf
bc: APU-BC01
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 277-277
---
# APU-BC01 — Estructura Operativa — Requisitos no funcionales específicos (8.2)

## 8.2.1. APU-BC01 — Estructura Operativa

Requisitos aplicables: RNF-008; RNF-009; RNF-004. 

La estructura conserva identidad e interpretación histórica al cambiar nombres o estados. La efectividad derivada de los padres se diferencia del estado propio almacenado en cada hijo. El consumo por otros contextos mantiene la jerarquía del Equipo y utiliza la relación Negocio/Sede sin redefinir sus padres. 

Comprobación específica: Inactivar un padre y comprobar que sus descendientes no se ofrecen para nuevas operaciones, sin modificar físicamente el estado de cada hijo; consultar la información histórica y verificar sus referencias.
