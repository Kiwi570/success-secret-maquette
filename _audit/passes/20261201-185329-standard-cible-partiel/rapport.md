# Rapport d’audit

Projet : `success-secret-maquette` · 01/12/2026 19:58:10 · 5 min · 3 page(s) · audit standard ciblé sur /,/404,/reserver (étapes : fichiers, mesures, parcours)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261201-185329-standard-cible-partiel` · version ?v=2
- Échecs : **2**
- À regarder : **4**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (33), balayage (2), intro accélérable et passable (7), menu (1), clavier (3), liens et boutons (3), liens profonds (16), liens vers la page en cours (2), changements de hauteur (1), parcours du projet (1)

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-182852-standard | standard | toutes | toutes | 15 | 15 | 1 | échecs |
| **20261201-185329-standard-cible-partiel** (celle-ci) | standard | /,/404,/reserver | fichiers, mesures, parcours | 2 | 4 | 0 | échecs |

## Échecs

### clavier (2)

- **clavier** — `/` — input «  » — le focus arrive sur un élément caché _(1366×768)_
- **clavier** — `/reserver` — input «  » — le focus arrive sur un élément caché _(1366×768)_

## À regarder

### section sans visuel (3)

- **section sans visuel** — `/` — section#commencer « PAR OÙ COMMENCER ? Trois questions, une recommanda » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#formules « LES FORMULES S'ENTRAÎNER TOUTE LA SAISON. Quatre a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/reserver` — section#reservation « CHOIX · CRÉNEAU · COORDONNÉES RÉSERVER EN TROIS ÉT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.4 %), voir comparaisons/rechargement-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /reserver.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Changements de hauteur /reserver : aucun effet ScrollTrigger, rien à recalculer.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/reserver --seulement=fichiers,parcours
```
