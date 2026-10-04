---
version: 1.0.1
source_version: 1.0.1
date: 2026-10-04
change_reason: Dirección de contacto central para todos los proyectos
  actualizada a datenschutz@haslbeck.ch.
review_status: freigegeben
---

## Responsable

{{ operator.name }}  
{{ operator.address.street }}  
{{ operator.address.postal_code }} {{ operator.address.city }}  
{{ operator.address.country }}  
Correo electrónico: [{{ project | projectEmail(operator) }}](mailto:{{ project | projectEmail(operator) }})

## Ámbito de aplicación

Este aviso legal se aplica a **{{ project.name }}** y al dominio
**{{ project.domain }}**.

## Responsabilidad y enlaces externos

Los contenidos se mantienen con un cuidado razonable. Los operadores de los
sitios externos enlazados son los únicos responsables de sus contenidos.

