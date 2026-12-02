---
titulo: "8.3 Requisitos críticos"
tipo: rnf
fuente: Documento Funcional APUNTASA V4.2.0 (20 nov 2026)
paginas_pdf: 313-314
---
# 8.3 Requisitos críticos

## 8.3. Requisitos críticos

Se consideran críticos los controles cuya ausencia compromete autorización, integridad, sincronización, trazabilidad o descarga de información. Esta identificación no asigna niveles numéricos de severidad ni sustituye la obligatoriedad de los restantes RNF. 

## 8.3.1. Autorización efectiva

Requisitos: RNF-004; RNF-009. 

Condición crítica: Una operación protegida no se autoriza únicamente porque su control sea visible o exista alcance. 

Criterios relacionados: CA-CD-03-009, CA-CD-03-010. 

Reglas relacionadas: RN-020; RN-021; RS-003. 

## 8.3.2. Integridad del Guardado

Requisitos: RNF-003. 

Condición crítica: Una Inspección no se confirma parcialmente con respecto a sus Respuestas. 

Criterios relacionados: CA-CD-03-034.

<!-- pdf p.314 -->
Reglas relacionadas: RN-010; RN-024; RS-001. 

## 8.3.3. Idempotencia offline

Requisitos: RNF-006. 

Condición crítica: La repetición de la misma acción no repite efectos funcionales. 

Criterios relacionados: CA-CD-05-002. 

Reglas relacionadas: RN-030; RS-012. 

## 8.3.4. Consistencia de sincronización

Requisitos: RNF-007; RNF-004. 

Condición crítica: La última modificación realizada prevalece después de la revalidación y conserva Hora operativa. 

Criterios relacionados: CA-CD-05-001, CA-CD-05-002, CA-CD-05-008, CA-CD-05-009, CACD-05-010. 

Reglas relacionadas: RN-030; RS-008; RS-012. 

## 8.3.5. Auditoría funcional

Requisitos: RNF-005; RNF-012. 

Condición crítica: El cambio relevante es reconstruible y no se confunde con un error técnico. 

Criterios relacionados: CA-BC05-02-005, CA-BC05-02-006. 

Reglas relacionadas: RS-011. 

## 8.3.6. Exportación autorizada

Requisitos: RNF-010. 

Condición crítica: El archivo corresponde al conjunto filtrado autorizado y conserva la precisión registrada. 

Criterios relacionados: CA-CD-06-010, CA-CD-06-011. 

Reglas relacionadas: RN-020; RN-029; RN-DEC-004.
