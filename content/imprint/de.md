---
version: 1.0.1
source_version: 1.0.1
date: 2026-10-04
change_reason: Zentrale Kontaktadresse für alle Projekte auf
  datenschutz@haslbeck.ch aktualisiert.
review_status: freigegeben
---

## Verantwortliche Person

{{ operator.name }}  
{{ operator.address.street }}  
{{ operator.address.postal_code }} {{ operator.address.city }}  
{{ operator.address.country }}

E-Mail: [{{ project | projectEmail(operator) }}](mailto:{{ project | projectEmail(operator) }})

## Geltungsbereich

Dieses Impressum gilt für **{{ project.name }}** und die Domain
**{{ project.domain }}**.

## Haftung und externe Links

Die Inhalte werden mit angemessener Sorgfalt gepflegt. Für Inhalte externer
Websites, auf die verwiesen wird, sind ausschließlich deren Betreiber
verantwortlich.

