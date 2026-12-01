# Rapport d’audit

Projet : `success-secret-maquette` · 01/12/2026 18:24:21 · 8 min · 7 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261201-171636-complet-partiel` · version ?v=1
- Échecs : **3**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : mesures (273), balayage (6), tient dans l’écran (8), films des épinglages (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-163202-standard | standard | toutes | toutes | 32 | 42 | 1 | échecs |
| 20261201-165500-standard-partiel | standard | toutes | fichiers, mesures, parcours, mouvement | 15 | 12 | 0 | échecs |
| 20261201-170736-standard-cible-partiel | standard | /,/coaching-cognitif,/contact,/les-bilans,/reserver | fichiers, mesures, parcours | 0 | 12 | 0 | complet |
| **20261201-171636-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 3 | 6 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte > div > p.hero-info:nth-of-type(2) « Prochain camp : lundi 8 février 2027, à Saint-Prex » _(1000×560 sansJs, 1728×1000 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.grille-2 > div > div.carte-email « E-MAIL info@success-secret.ch » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/reserver` — div.encart > div > p.actions:nth-of-type(3) > a.bouton « Commencer la réservation » _(2560×1440 normal, 2560×1440 sansWebgl)_

## À regarder

### section sans visuel (6)

- **section sans visuel** — `/` — section#formules « LES FORMULES S'ENTRAÎNER TOUTE LA SAISON. Quatre a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Écrire un me » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +12)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Une question » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 1440×900 normal, 1728×1000 normal, 1920×1080 normal, 2560×1440 normal, +12)_
- **section sans visuel** — `/contact` — section#debut « PARLONS DE votre progression. Écrire un message E- » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **section sans visuel** — `/reserver` — section#offres « Séances et bilans Abonnements Camps 2027 À L'UNITÉ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +20)_
- **section sans visuel** — `/reserver` — section#reservation « CHOIX · CRÉNEAU · COORDONNÉES RÉSERVER EN TROIS ÉT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /coaching-cognitif : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /equipe : aucune section épinglée ou plein écran.
- Tient dans l'écran /les-bilans : aucune section épinglée ou plein écran.
- Tient dans l'écran /reserver : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/contact,/reserver --seulement=fichiers,mesures
```
