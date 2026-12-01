# Rapport d’audit

Projet : `success-secret-maquette` · 01/12/2026 19:47:05 · 18 min · 7 page(s) · audit standard

## Résumé

- Statut : **15 échec(s)**
- Passe : `20261201-182852-standard` · version ?v=2
- Échecs : **15**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (5), mesures (77), balayage (6), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (3), parcours du projet (1), tient dans l’écran (5), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (5), souris immobile (4), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil et 2 autre(s) page(s) |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✓ présent | sur /reserver |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.hero-texte > div > p.hero-info:nth-of-type(2) « Prochain camp : lundi 8 février 2027, à Saint-Prex » _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur > div > p.tete-info:nth-of-type(5) « Écrire à info@success-secret.ch » _(320×568 sansJs)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.conteneur.camps-encart > div > p.camps-prochain:nth-of-type(2) > span « PROCHAIN CAMP » — avec div.conteneur.camps-encart > div > p.camps-prochain:nth-of-type(2) > strong « SFC Winter Session 2027 » _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### élément recouvert (10)

- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(1) > label.offre-choix > span.offre-prix:nth-of-type(2) « dès 60 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(1) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(2) > label.offre-choix > span.offre-prix:nth-of-type(2) « dès 100 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(2) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(3) > label.offre-choix > span.offre-prix:nth-of-type(2) « 150 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(3) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(4) > label.offre-choix > span.offre-prix:nth-of-type(2) « 80 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(4) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(5) > label.offre-choix > span.offre-prix:nth-of-type(2) « 100 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(5) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(6) > label.offre-choix > span.offre-prix:nth-of-type(2) « 100 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(6) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(7) > label.offre-choix > span.offre-prix:nth-of-type(2) « dès 40 CHF » — par ul.offres-choix.fx-fini > li:nth-of-type(7) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(8) > label.offre-choix > span.offre-prix:nth-of-type(2) « sur demande » — par ul.offres-choix.fx-fini > li:nth-of-type(8) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(9) > label.offre-choix > span.offre-prix:nth-of-type(2) « sur demande » — par ul.offres-choix.fx-fini > li:nth-of-type(9) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_
- **élément recouvert** — `/reserver` — ul.offres-choix.fx-fini > li:nth-of-type(10) > label.offre-choix > span.offre-prix:nth-of-type(2) « sur demande » — par ul.offres-choix.fx-fini > li:nth-of-type(10) > label.offre-choix > input _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_

### mini-jeu (2)

- **mini-jeu** — `/` — accueil : pas de résultat (« Touchez les 3 sphères ») _(390×844)_
- **mini-jeu** — `/` — accueil : la suite (prix, réserver) ne s’affiche pas après le jeu _(390×844)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `reserver.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### section sans visuel (7)

- **section sans visuel** — `/` — section#commencer « PAR OÙ COMMENCER ? Trois questions, une recommanda » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#formules « LES FORMULES S'ENTRAÎNER TOUTE LA SAISON. Quatre a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Écrire un me » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Une question » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 390×844 sansJs, 1920×1080 normal, 390×844 sansWebgl)_
- **section sans visuel** — `/contact` — section#debut « PARLONS DE votre progression. Écrire un message E- » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/les-bilans` — section#fin « PAR OÙ COMMENCER ? PAR QUEL RAYON COMMENCER ? Écri » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/reserver` — section#reservation « CHOIX · CRÉNEAU · COORDONNÉES RÉSERVER EN TROIS ÉT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +2)_

### typographie française (1)

- **typographie française** — `/` — div.conteneur.grille-2 > div > div.ballons-calcul > p.ballons-suite:nth-of-type(4) « Pour 1 séance par semaine : l'Abo Starter, 4 séanc » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### bouton sans effet visible (1)

- **bouton sans effet visible** — `/coaching-cognitif` — Sphère 2 _(1366×768)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.4 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/coaching-cognitif` — écran différent à la même position après rechargement (4.2 %), voir comparaisons/rechargement-coaching-cognitif-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /, /coaching-cognitif, /les-bilans, /reserver.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2748 ms depuis le premier octet
- Ouverture /coaching-cognitif (1366×768) : 2728 ms depuis le premier octet
- Ouverture /les-bilans (1366×768) : 2726 ms depuis le premier octet
- Ouverture /reserver (1366×768) : 2708 ms depuis le premier octet
- Ouverture / (390×844) : 2760 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /coaching-cognitif (390×844) : 2745 ms depuis le premier octet
- Ouverture /les-bilans (390×844) : 2716 ms depuis le premier octet
- Ouverture /reserver (390×844) : 2745 ms depuis le premier octet
- Bords de l’écran : 515 images d’intro, 13 de voile et 161 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /reserver : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran /coaching-cognitif : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /equipe : aucune section épinglée ou plein écran.
- Tient dans l'écran /les-bilans : aucune section épinglée ou plein écran.
- Tient dans l'écran /reserver : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 448, tâche la plus longue 0 ms
- Fluidité /coaching-cognitif 1366×768 (molette) : 0 % d'images lentes sur 275, tâche la plus longue 0 ms
- Fluidité /les-bilans 1366×768 (molette) : 0 % d'images lentes sur 381, tâche la plus longue 0 ms
- Fluidité /reserver 1366×768 (molette) : 0 % d'images lentes sur 180, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1418, tâche la plus longue 0 ms
- Fluidité /coaching-cognitif 390×844 (doigt) : 0 % d'images lentes sur 1330, tâche la plus longue 0 ms
- Fluidité /les-bilans 390×844 (doigt) : 0 % d'images lentes sur 1369, tâche la plus longue 0 ms
- Fluidité /reserver 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Vitesse / : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /coaching-cognitif : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.26 s de calcul au chargement (téléphone ralenti).
- Vitesse /equipe : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /les-bilans : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /reserver : 0.27 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/reserver --seulement=fichiers,mesures,parcours
```
