---
titulo: "APU-BC04 — Alcance Datos — Dominio, límites y entidades (cap. 3)"
tipo: dominio
bc: APU-BC04
fuente: Documento Funcional APUNTASA V4.1.4
paginas_pdf: 50-51
---
# APU-BC04 — Alcance Datos — Dominio, límites y entidades (cap. 3)

## 3.4. APU-BC04 — Alcance Datos

## 3.4.1. Descripción y límites del dominio

Alcance Datos delimita la información de APUNTASA sobre la cual un Usuario puede ejercer capacidades previamente autorizadas por Seguridad NOVA. Su responsabilidad no es conceder el Permiso funcional, sino restringir el universo de datos disponible dentro del módulo. 

La configuración vigente utiliza exclusivamente Usuario + Negocio/Sede + Tipo de Formulario. No administra Categoría, Proceso, Equipo, Formulario específico, Roles, Perfiles, Permisos ni alta de Usuarios. 

## 3.4.2. Interacción con otros Bounded Contexts

Consume BC01 para obtener Negocio/Sede y Tipo de Formulario. 

Filtra la disponibilidad de Formularios definidos por BC02. 

Es consultado por BC03 antes de permitir operación sobre datos. 

Entrega a BC05 asignaciones, modificaciones o retiros de alcance que requieran trazabilidad. 

Consume identidad y Permisos desde Seguridad NOVA como dependencia externa. 

## 3.4.3. Entidad principal

## config_usuarios_alcances

|**Propósito funcional**|Representa una asignación de alcance de datos para un Usuario<br>sobre una combinación Negocio/Sede y Tipo de Formulario<br>durante una vigencia determinada.|
|---|---|
|**Atributos**<br>**funcionalmente**<br>**relevantes**|id; usuario_id; config_negocios_sedes_id; cat_tipos_formulario_id;<br>fecha_inicio; fecha_fin; referencias de creación y actualización.|
|**Relaciones**<br>**principales**|Referencia lógicamente a Seguridad NOVA para Usuario;<br>referencia config_negocios_sedes y cat_tipos_formulario dentro<br>de APUNTASA.|
|**Invariantes / reglas**<br>**de coherencia**|Fecha Fin debe ser NULL o mayor/igual a Fecha Inicio. Las<br>fechas son inclusivas por día completo. No pueden existir<br>periodos solapados para la misma combinación Usuario +<br>Negocio/Sede + Tipo de Formulario.|
|**Vigencia / ciclo de**<br>**vida**|La vigencia se determina mediante fechas; no requiere estado<br>ACTIVO/INACTIVO propio. Un alcance puede conservarse como<br>histórico aunque deje de ser efectivo.|

## 3.4.4. Reglas de negocio consolidadas del dominio

Configurar Accesos presenta Negocio → Planta/Sede → Tipo de Formulario. Tipo de Formulario proviene del catálogo transversal. 

El alcance no incluye Categoría, Proceso, Equipo ni Nombre de Formulario.

<!-- pdf p.51 -->
Tener alcance no concede Permiso. 

Tener Permiso no concede acceso global a todos los datos. 

El acceso efectivo requiere Permiso de Seguridad NOVA + Alcance APUNTASA vigente + Estructura funcional vigente. 

Una asignación histórica no debe eliminarse únicamente porque la estructura relacionada quede inactiva. 

## 3.4.5. Eventos funcionales relevantes

Asignación de un nuevo alcance de datos. 

Modificación de la vigencia de un alcance. 

Retiro o finalización de un alcance. 

Rechazo de una operación por ausencia de alcance vigente, cuando corresponda a trazabilidad funcional definida.
