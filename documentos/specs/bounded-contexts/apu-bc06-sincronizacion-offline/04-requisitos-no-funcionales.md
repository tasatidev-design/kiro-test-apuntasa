---
titulo: "APU-BC06 — Sincronización Offline — Requisitos no funcionales específicos (8.2)"
tipo: rnf
bc: APU-BC06
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 313-313
---
# APU-BC06 — Sincronización Offline — Requisitos no funcionales específicos (8.2)

## 8.2.6. APU-BC06 — Sincronización Offline

Requisitos aplicables: RNF-003; RNF-004; RNF-006; RNF-007. 

La experiencia offline distingue datos guardados localmente de datos confirmados. La sincronización revalida el contexto y conserva identidad de acción, última modificación y Hora operativa. Los estados locales no cambian el resultado original persistido, APLICADA o RECHAZADA. Un reintento responde DUPLICADA sin reescribir ese resultado. 

Comprobación específica: Guardar sin conexión, recuperarla y comprobar aplicación automática; reenviar la misma acción y verificar ausencia de duplicidad. Comprobar la conservación de una modificación offline posterior y el resultado de una acción no autorizada al sincronizar.
