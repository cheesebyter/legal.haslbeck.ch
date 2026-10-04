---
version: 1.1.0
source_version: 1.1.0
date: 2026-10-04
change_reason: Nueva sección sobre publicidad con Google AdSense, cookies y
  consentimiento; ampliaciones sobre transferencias internacionales y
  conservación. Dirección de contacto central para todos los proyectos
  actualizada a datenschutz@haslbeck.ch.
review_status: freigegeben
---

{% if "controller" in project.privacy_modules %}
## 1. Responsable del tratamiento

El responsable de los tratamientos relativos a **{{ project.name }}** en
**{{ project.domain }}** es {{ operator.name }}, {{ operator.address.street }},
{{ operator.address.postal_code }} {{ operator.address.city }},
{{ operator.address.country }}. Correo:
[{{ project | projectEmail(operator) }}](mailto:{{ project | projectEmail(operator) }}).
{% endif %}

## 2. Ámbito

Esta política se aplica a {{ project.name }} conforme al derecho suizo de
protección de datos y, cuando corresponda, al RGPD.

{% if "user-accounts" in project.privacy_modules %}
## 3. Cuentas e inicio de sesión

Según el proveedor elegido, tratamos un ID y nombre de GitHub o un identificador
de Google, además de un nombre elegido. Google se limita a `openid`. CaptHook
no solicita ni conserva direcciones de correo de estos proveedores.
{% endif %}

{% if "webhook-processing" in project.privacy_modules %}
## 4. Tratamiento de webhooks

CaptHook trata pipes, reglas, secretos de firma, URL de destino, eventos brutos
y registros de entrega. Los eventos coincidentes se envían a los destinos
Slack, Discord o Microsoft Teams/Power Automate configurados por el usuario.
{% endif %}

{% if "payments" in project.privacy_modules %}
## 5. Pagos

Para suscripciones Pro tratamos los ID de cliente y suscripción de Stripe, el
plan, estado y periodo. Los medios de pago son tratados solo por Stripe y no se
guardan en CaptHook.
{% endif %}

{% if "email-delivery" in project.privacy_modules %}
## 6. Correos operativos

Los datos técnicos de eventos y errores pueden enviarse a una dirección
configurada. CaptHook no envía boletines ni publicidad.
{% endif %}

{% if "hosting-server-logs" in project.privacy_modules %}
## 7. Alojamiento y registros

{{ project.name }} funciona en infraestructura autogestionada en la Unión Europea. La IP,
hora, recurso solicitado y registros técnicos pueden tratarse por seguridad,
diagnóstico y prevención de abusos, normalmente durante 30 días.
{% endif %}

{% if "essential-cookies" in project.privacy_modules %}
## 8. Cookies

Solo se usan la cookie de sesión cifrada necesaria `capthook_session` y la
cookie de idioma `capthook_locale`. No hay cookies analíticas, publicitarias ni
de seguimiento.
{% endif %}

{% if "advertising" in project.privacy_modules %}
## 8a. Publicidad, cookies y consentimiento

{{ project.name }} es gratuito y se financia con publicidad mediante Google
AdSense. Para las personas en Suiza y el EEE, el proveedor es Google Ireland
Limited, Gordon House, Barrow Street, Dublín 4, Irlanda, que actúa como
responsable independiente.

Google y los proveedores externos autorizados por Google utilizan cookies y
tecnologías similares, como el almacenamiento local o identificadores del
dispositivo, para mostrar anuncios, medir su visualización y eficacia,
prevenir fraudes y abusos y –solo con consentimiento– personalizar los
anuncios según visitas anteriores a este u otros sitios web. Pueden tratarse,
en particular, la dirección IP, datos del dispositivo y del navegador, la
página visitada, la hora, identificadores de cookies e interacciones con
anuncios.

En la primera visita, un cuadro de consentimiento de Google pregunta si pueden
utilizarse cookies y anuncios personalizados. Se trata de una plataforma de
gestión del consentimiento certificada por Google conforme al Transparency &
Consent Framework de IAB. Sin consentimiento, como máximo se muestran anuncios
no personalizados o limitados. Su elección se guarda en el dispositivo para
que el cuadro no aparezca en cada visita.

El consentimiento es voluntario y puede modificarse o retirarse en cualquier
momento con efecto para el futuro mediante el enlace «Datenschutzeinstellungen»
(configuración de privacidad) del sitio o el icono de configuración que
muestra Google.

Cuando se aplica el RGPD, la publicidad personalizada y el acceso no esencial
al dispositivo se basan en el consentimiento (art. 6.1.a RGPD) y la demás
entrega de anuncios en el interés legítimo en financiar el servicio gratuito
(art. 6.1.f RGPD).

Más información:
[Cómo utiliza Google los datos de los sitios de sus socios](https://policies.google.com/technologies/partner-sites?hl=es)
y la [Política de privacidad de Google](https://policies.google.com/privacy?hl=es).
También puede desactivar los anuncios personalizados de Google en la
[configuración de anuncios](https://adssettings.google.com) y los de otros
proveedores en [youronlinechoices.eu](https://www.youronlinechoices.eu).
{% endif %}

{% if "contact" in project.privacy_modules %}
## 9. Contacto y soporte

Los datos de contacto y mensajes se tratan para responder y prestar soporte.
El operador puede acceder a datos de cuenta y pipes cuando sea necesario para
soporte o prevención de abusos.
{% endif %}

{% if "international-transfers" in project.privacy_modules %}
## 10. Destinatarios y transferencias internacionales

La infraestructura autogestionada está en la Unión Europea y, por tanto, fuera
de Suiza. {% if "github-oauth" in project.providers %}GitHub o Google pueden
usarse para iniciar sesión y Stripe para suscripciones.{% endif %}
{% if "slack-webhooks" in project.providers %}Los destinos elegidos pueden
recibir eventos.{% endif %} Se aplican las garantías exigidas. Los datos no se
venden.

{% if "google-adsense" in project.providers %}Para la publicidad (sección 8a),
los datos pueden transferirse a Google LLC en EE. UU. Google LLC está
certificada conforme al EU-U.S. y al Swiss-U.S. Data Privacy Framework.{% endif %}
{% endif %}

{% if "retention-deletion" in project.privacy_modules %}
## 11. Conservación y eliminación

Los registros del servidor se conservan normalmente durante un máximo de 30
días. {% if project.features.user_accounts %}Cuentas, pipes, eventos, destinos
y registros se conservan hasta su eliminación. Los documentos contables
permanecen durante el plazo legal.{% endif %}

{% if "advertising" in project.privacy_modules %}Las cookies y entradas
similares de Google y de terceros tienen plazos fijados por cada proveedor. Su
elección de consentimiento se conserva hasta que la modifique, la elimine en el
navegador o se le vuelva a preguntar.{% endif %}
{% endif %}

{% if "data-security" in project.privacy_modules %}
## 12. Seguridad

Las conexiones usan HTTPS/TLS. {% if project.features.user_accounts %}
{{ project.name }} no almacena contraseñas; el acceso usa OAuth y los secretos
verifican webhooks.{% endif %} Se aplican medidas adecuadas.
{% endif %}

{% if "data-subject-rights" in project.privacy_modules %}
## 13. Derechos

Conforme a la ley aplicable pueden solicitarse acceso, rectificación,
eliminación, limitación, portabilidad u oposición escribiendo a
[{{ operator.email.privacy }}](mailto:{{ operator.email.privacy }}).
{% endif %}

## 14. Cambios

Esta política se actualiza cuando cambian las funciones o tratamientos. Se
aplica la versión publicada en esta URL.
