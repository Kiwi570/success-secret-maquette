# Rapport d’audit

Projet : `success-secret-maquette` · 01/12/2026 18:03:55 · 9 min · 7 page(s) · audit standard (étapes : fichiers, mesures, parcours, mouvement)

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261201-165500-standard-partiel` · version ?v=1
- Échecs : **15**
- À regarder : **12**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (77), balayage (6), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (3), parcours du projet (1), mouvement (8), effets du plan (5), souris immobile (4)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-163202-standard | standard | toutes | toutes | 32 | 42 | 1 | échecs |
| **20261201-165500-standard-partiel** (celle-ci) | standard | toutes | fichiers, mesures, parcours, mouvement | 15 | 12 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/coaching-cognitif` — section#debut > div.tete-texte > div > p.prix-geant:nth-of-type(2) « 80 CHF Évaluation NeuroTracker · 1 h » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.grille-2 > div > div.carte-email « E-MAIL info@success-secret.ch » _(844×390 normal)_

### texte coupé (4)

- **texte coupé** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(2) > text.roue-texte > textpath — coupé par section#fin « POSTURAL PHYSIQUE TECHNIQUE TACTIQUE MENTAL PERSON » _(390×844 normal, 768×1024 normal, 320×568 normal, 1366×768 normal, 390×844 sansWebgl, 1366×768 sansWebgl)_
- **texte coupé** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(6) > text.roue-texte > textpath — coupé par section#fin « POSTURAL PHYSIQUE TECHNIQUE TACTIQUE MENTAL PERSON » _(390×844 normal, 320×568 normal, 390×844 sansWebgl, 320×568 sansJs)_
- **texte coupé** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(3) > text.roue-texte > textpath — coupé par section#fin « POSTURAL PHYSIQUE TECHNIQUE TACTIQUE MENTAL PERSON » _(768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, 320×568 sansJs, 1366×768 sansWebgl)_
- **texte coupé** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(1) > text.roue-texte > textpath — coupé par section#fin « POSTURAL PHYSIQUE TECHNIQUE TACTIQUE MENTAL PERSON » _(844×390 normal, 390×844 sansJs, 1920×1080 normal, 320×568 sansJs)_

### textes qui se chevauchent (6)

- **textes qui se chevauchent** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(3) > text.roue-texte > textpath — avec section#fin > div.conteneur:nth-of-type(2) > h2.h2 « PAR QUEL RAYON COMMENCER ? » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(5) > text.roue-texte > textpath — avec section#fin > div.conteneur:nth-of-type(2) > p.intro:nth-of-type(2) « Écrivez-nous ou réservez : nous vous orientons ver » _(768×1024 normal)_
- **textes qui se chevauchent** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(6) > text.roue-texte > textpath — avec section#fin > div.conteneur:nth-of-type(2) > h2.h2 « PAR QUEL RAYON COMMENCER ? » _(768×1024 normal)_
- **textes qui se chevauchent** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(4) > text.roue-texte > textpath — avec section#fin > div.conteneur:nth-of-type(2) > h2.h2 « PAR QUEL RAYON COMMENCER ? » _(320×568 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(4) > text.roue-texte > textpath — avec section#fin > div.conteneur:nth-of-type(2) > p.intro:nth-of-type(2) « Écrivez-nous ou réservez : nous vous orientons ver » _(844×390 normal)_
- **textes qui se chevauchent** — `/les-bilans` — g.roue-rotation > g.roue-segment:nth-of-type(5) > text.roue-texte > textpath — avec section#fin > div.conteneur:nth-of-type(2) > h2.h2 « PAR QUEL RAYON COMMENCER ? » _(844×390 normal, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/reserver` — div.encart > div > p.actions:nth-of-type(3) > a.bouton « Commencer la réservation » _(320×568 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/les-bilans` — page large de 644 px — largeurs : 640 px _(balayage 320–1920 normal)_

### mini-jeu (1)

- **mini-jeu** — `/coaching-cognitif` — pas de résultat après trois choix (« Touchez les 3 sphères ») _(390×844)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `reserver.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (5)

- **section sans visuel** — `/` — section#formules « LES FORMULES S'ENTRAÎNER TOUTE LA SAISON. Quatre a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Écrire un me » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 844×390 normal, 1366×768 normal, 1366×768 sansJs, 320×568 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Une question » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 390×844 sansJs, 1920×1080 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/reserver` — section#offres « Séances et bilans Abonnements Camps 2027 À L'UNITÉ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/reserver` — section#reservation « CHOIX · CRÉNEAU · COORDONNÉES RÉSERVER EN TROIS ÉT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (3)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/les-bilans` — section#tactique > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.1 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/coaching-cognitif` — écran différent à la même position après rechargement (4.2 %), voir comparaisons/rechargement-coaching-cognitif-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 47 min de travail pour 115 min de budget, 8 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 10 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /coaching-cognitif, /les-bilans, /reserver.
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
node _audit/audit.mjs --pages=/,/coaching-cognitif,/contact,/les-bilans,/reserver --seulement=fichiers,mesures,parcours
```
