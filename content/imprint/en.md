---
version: 1.0.1
source_version: 1.0.1
date: 2026-10-04
change_reason: Central contact address for all projects updated to datenschutz@haslbeck.ch.
review_status: freigegeben
---

## Responsible party

{{ operator.name }}  
{{ operator.address.street }}  
{{ operator.address.postal_code }} {{ operator.address.city }}  
{{ operator.address.country }}  
Email: [{{ project | projectEmail(operator) }}](mailto:{{ project | projectEmail(operator) }})

## Scope

This legal notice applies to **{{ project.name }}** and the domain
**{{ project.domain }}**.

## Liability and external links

The content is maintained with reasonable care. The respective operators are
solely responsible for external websites linked from this service.

