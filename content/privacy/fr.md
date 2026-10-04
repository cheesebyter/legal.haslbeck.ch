---
version: 1.1.0
source_version: 1.1.0
date: 2026-10-04
change_reason: "Nouvelle section sur la publicité avec Google AdSense, les
  cookies et le consentement ; compléments sur les transferts internationaux et
  la conservation. Adresse de contact centrale pour tous les projets mise à jour
  : datenschutz@haslbeck.ch."
review_status: freigegeben
---

{% if "controller" in project.privacy_modules %}
## 1. Responsable du traitement

Le responsable des traitements liés à **{{ project.name }}** sur
**{{ project.domain }}** est {{ operator.name }}, {{ operator.address.street }},
{{ operator.address.postal_code }} {{ operator.address.city }},
{{ operator.address.country }}. E-mail :
[{{ project | projectEmail(operator) }}](mailto:{{ project | projectEmail(operator) }}).
{% endif %}

## 2. Champ d’application

La présente déclaration s’applique à {{ project.name }} selon le droit suisse
de la protection des données et, lorsqu’il s’applique, le RGPD.

{% if "user-accounts" in project.privacy_modules %}
## 3. Comptes et connexion

Selon le fournisseur choisi, nous traitons un identifiant et un nom
d’utilisateur GitHub ou un identifiant de compte Google, ainsi qu’un nom
d’utilisateur choisi. L’accès Google est limité à `openid`. CaptHook ne demande
ni ne conserve d’adresse e-mail provenant de ces fournisseurs.
{% endif %}

{% if "webhook-processing" in project.privacy_modules %}
## 4. Traitement des webhooks

CaptHook traite les pipes, règles de filtrage, secrets de signature, URL de
destination, contenus bruts des événements et journaux de livraison. Les
événements correspondants sont transmis aux destinations Slack, Discord ou
Microsoft Teams/Power Automate configurées par l’utilisateur.
{% endif %}

{% if "payments" in project.privacy_modules %}
## 5. Paiements

Pour les abonnements Pro payants, nous traitons les identifiants client et
abonnement Stripe, le tarif, le statut et la période. Les moyens de paiement
sont traités uniquement par Stripe et ne sont pas enregistrés par CaptHook.
{% endif %}

{% if "email-delivery" in project.privacy_modules %}
## 6. E-mails opérationnels

Des données techniques d’événement et d’erreur peuvent être envoyées à une
adresse configurée. CaptHook n’envoie ni newsletter ni publicité.
{% endif %}

{% if "hosting-server-logs" in project.privacy_modules %}
## 7. Hébergement et journaux serveur

{{ project.name }} fonctionne sur une infrastructure autogérée dans l’Union européenne.
L’adresse IP, l’heure, la ressource demandée et les journaux techniques peuvent
être traités pour la sécurité, le diagnostic et la prévention des abus,
normalement pendant 30 jours.
{% endif %}

{% if "essential-cookies" in project.privacy_modules %}
## 8. Cookies

Seuls le cookie de session chiffré indispensable `capthook_session` et le
cookie de langue `capthook_locale` sont utilisés. Aucun cookie d’analyse, de
suivi ou de publicité n’est utilisé.
{% endif %}

{% if "advertising" in project.privacy_modules %}
## 8a. Publicité, cookies et consentement

{{ project.name }} est gratuit et financé par la publicité au moyen de Google
AdSense. Pour les personnes en Suisse et dans l’EEE, le fournisseur est Google
Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irlande, qui agit en
tant que responsable indépendant.

Google et les fournisseurs tiers agréés par Google utilisent des cookies et des
technologies similaires, comme le stockage local ou des identifiants
d’appareil, pour diffuser des annonces, mesurer leur affichage et leur
efficacité, prévenir la fraude et les abus et – uniquement avec consentement –
personnaliser les annonces sur la base de visites antérieures de ce site ou
d’autres sites. Peuvent notamment être traités l’adresse IP, des informations
sur l’appareil et le navigateur, la page consultée, l’heure, des identifiants
de cookies et les interactions avec les annonces.

Lors de la première visite, une fenêtre de consentement de Google demande si
les cookies et les annonces personnalisées peuvent être utilisés. Il s’agit
d’une plateforme de gestion du consentement certifiée par Google selon le
Transparency & Consent Framework de l’IAB. Sans consentement, seules des
annonces non personnalisées ou limitées sont diffusées. Votre choix est
enregistré sur votre appareil afin que la fenêtre n’apparaisse pas à chaque
visite.

Le consentement est facultatif et peut être modifié ou retiré à tout moment
pour l’avenir via le lien « Datenschutzeinstellungen » (paramètres de
confidentialité) du site ou l’icône de paramètres affichée par Google.

Lorsque le RGPD s’applique, la publicité personnalisée et l’accès non
essentiel à l’appareil reposent sur le consentement (art. 6, par. 1, let. a
RGPD) et la diffusion des autres annonces sur l’intérêt légitime à financer le
service gratuit (art. 6, par. 1, let. f RGPD).

Plus d’informations :
[Comment Google utilise les données des sites de ses partenaires](https://policies.google.com/technologies/partner-sites?hl=fr)
et les [Règles de confidentialité de Google](https://policies.google.com/privacy?hl=fr).
Vous pouvez aussi désactiver les annonces personnalisées de Google dans les
[paramètres des annonces](https://adssettings.google.com) et celles d’autres
fournisseurs sur [youronlinechoices.eu](https://www.youronlinechoices.eu).
{% endif %}

{% if "contact" in project.privacy_modules %}
## 9. Contact et assistance

Les coordonnées et le contenu du message sont traités pour répondre et fournir
une assistance. L’exploitant peut accéder aux données du compte et des pipes
si cela est nécessaire à l’assistance ou à la prévention des abus.
{% endif %}

{% if "international-transfers" in project.privacy_modules %}
## 10. Destinataires et transferts internationaux

L’infrastructure autogérée se trouve dans l’Union européenne et donc hors de
Suisse. {% if "github-oauth" in project.providers %}GitHub ou Google peuvent
servir à la connexion et Stripe aux abonnements payants.{% endif %}
{% if "slack-webhooks" in project.providers %}Les destinations choisies peuvent
recevoir des événements.{% endif %} Les garanties légales applicables sont
utilisées. Les données ne sont pas vendues.

{% if "google-adsense" in project.providers %}Pour la publicité (section 8a),
des données peuvent être transférées à Google LLC aux États-Unis. Google LLC
est certifiée selon l’EU-U.S. et le Swiss-U.S. Data Privacy Framework.{% endif %}
{% endif %}

{% if "retention-deletion" in project.privacy_modules %}
## 11. Conservation et suppression

Les journaux serveur sont normalement conservés au maximum 30 jours.
{% if project.features.user_accounts %}Les comptes, pipes, événements,
destinations et journaux sont conservés jusqu’à leur suppression. Les documents
de facturation restent pendant la durée légale.{% endif %}

{% if "advertising" in project.privacy_modules %}Les cookies et entrées
similaires de Google et de fournisseurs tiers ont des durées fixées par chaque
fournisseur. Votre choix de consentement est conservé jusqu’à ce que vous le
modifiiez, le supprimiez dans le navigateur ou qu’il vous soit à nouveau
demandé.{% endif %}
{% endif %}

{% if "data-security" in project.privacy_modules %}
## 12. Sécurité

Les connexions utilisent HTTPS/TLS. {% if project.features.user_accounts %}
{{ project.name }} ne conserve aucun mot de passe; la connexion utilise OAuth
et les secrets vérifient les webhooks.{% endif %} Des mesures appropriées sont
appliquées.
{% endif %}

{% if "data-subject-rights" in project.privacy_modules %}
## 13. Vos droits

Dans les limites du droit applicable, les personnes peuvent demander l’accès,
la rectification, la suppression, la limitation, la portabilité ou s’opposer
au traitement. Les demandes sont adressées à
[{{ operator.email.privacy }}](mailto:{{ operator.email.privacy }}).
{% endif %}

## 14. Modifications

Cette déclaration est mise à jour lorsque les fonctions ou traitements
changent. La version publiée à cette URL s’applique.
