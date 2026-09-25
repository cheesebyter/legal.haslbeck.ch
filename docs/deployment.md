# Produktives Deployment

Seit 2026-09-25 laeuft legal.haslbeck.ch ueber den generischen App-Deploy
des Infra-Repos (`cheesebyter/FLOW100_Infrastructure`, INF-080/INF-081).
Dieses Repo baut nur das Image; ausgerollt wird vom Ansible-Controller.

## Ablauf

1. Push auf `master` startet `Publish image` (`.github/workflows/release.yml`).
   Der Workflow prueft die Freigabe (`npm run validate:release`), baut, testet
   und veroeffentlicht `ghcr.io/cheesebyter/legal.haslbeck.ch:<voller Commit-SHA>`.
   Die Zusammenfassung des Laufs nennt den Tag.
2. Im Infra-Repo in `vps-management/ansible/group_vars/all/apps.yml` bei der
   App `legal` den `tag` auf diesen SHA setzen, committen, pushen.
3. Auf dem Controller: `app update legal` (zieht das Image, startet neu,
   prueft Health lokal und oeffentlich per HTTPS).

Aenderungen an Domain, Zertifikat oder nginx-vHost brauchen `app deploy legal`.

## Release-Sperre

`npm run validate:release` blockiert jede Veroeffentlichung, solange eine
Fassung `draft` ist oder keinen freigegebenen Pruefstatus besitzt. Ohne
gruenen Lauf entsteht kein Image - es kann also auch nichts ausgerollt werden.

## Rollback

Im Infra-Repo den Commit mit dem Tag-Wechsel zuruecknehmen (`git revert`),
pushen, dann `app update legal`. Alle Images bleiben in GHCR erhalten.

## Was entfallen ist

- Deploy-Job in `release.yml` und der Workflow `Roll back production`: Sie
  riefen per SSH ein Playbook `43-delphi-deploy-legal-haslbeck.yml` unter
  `/mnt/vps-management` auf. Beides existiert nicht mehr (Playbook beim
  Datenverlust 2026-07-30 verloren, CIFS-Mount mit INF-002 entfernt).
- Das GitHub-Environment `production` mit `ANSIBLE_HOST`, `ANSIBLE_USER`,
  `ANSIBLE_SSH_PRIVATE_KEY`. **Die Secrets in GitHub loeschen** und den
  zugehoerigen Public Key auf dem Controller aus `~/.ssh/authorized_keys`
  entfernen.

## Infrastruktur (im Infra-Repo)

TLS terminiert nginx auf Darlene (certbot, Webroot `/var/www/certbot`), Traefik
auf Delphi routet per Host-Header zum Container. Details:
`vps-management/docs/APP-DEPLOY.md` im Infra-Repo.
