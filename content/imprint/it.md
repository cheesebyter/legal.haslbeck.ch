---
version: 1.0.1
source_version: 1.0.1
date: 2026-10-04
change_reason: Indirizzo di contatto centrale per tutti i progetti aggiornato a
  datenschutz@haslbeck.ch.
review_status: freigegeben
---

## Responsabile

{{ operator.name }}  
{{ operator.address.street }}  
{{ operator.address.postal_code }} {{ operator.address.city }}  
{{ operator.address.country }}  
E-mail: [{{ project | projectEmail(operator) }}](mailto:{{ project | projectEmail(operator) }})

## Ambito di applicazione

Le presenti note legali si applicano a **{{ project.name }}** e al dominio
**{{ project.domain }}**.

## Responsabilità e link esterni

I contenuti sono curati con ragionevole diligenza. I gestori dei siti esterni
collegati sono gli unici responsabili dei rispettivi contenuti.

