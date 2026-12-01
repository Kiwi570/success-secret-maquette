# Rapport d’audit

Projet : `success-secret-maquette` · 01/12/2026 17:50:18 · 18 min · 7 page(s) · audit standard

## Résumé

- Statut : **32 échec(s)**
- Passe : `20261201-163202-standard` · version ?v=1
- Échecs : **32**
- À regarder : **42**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (77), balayage (6), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (7), liens et boutons (7), liens profonds (16), liens vers la page en cours (6), changements de hauteur (3), parcours du projet (1), tient dans l’écran (5), films des épinglages (1), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (5), souris immobile (4), vitesse (6), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 6 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### photo faible affichée en grand (5)

- **photo faible affichée en grand** — `/` — div.conteneur.grille-2 > figure.media.teaser-photo > picture > img « Un jeune joueur, lunettes 3D sur la tête, suit les » — accueil-neurotracker (4/5, faible, 39 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — div.conteneur.grille-2 > figure.media.teaser-photo > picture > img « Un jeune joueur, lunettes 3D sur la tête, suit les » — accueil-neurotracker (4/5, faible, 30 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/les-bilans` — div.grille-2:nth-of-type(1) > figure.media > picture > img « Un joueur s’élance entre les cellules de chronomét » — bilan-physique (4/5, faible, 65 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/les-bilans` — div.grille-2:nth-of-type(1) > figure.media > picture > img « Un joueur s’élance entre les cellules de chronomét » — bilan-physique (4/5, faible, 45 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/les-bilans` — div.grille-2:nth-of-type(1) > figure.media > picture > img « Un joueur s’élance entre les cellules de chronomét » — bilan-physique (4/5, faible, 31 % de l'écran) : en vignette, ou une meilleure image _(1920×1080 normal)_

### texte coupé (2)

- **texte coupé** — `/` — section#centre > div > h2.centre-mots > span:nth-of-type(2) « Center » — coupé par section#centre > div « LE SUCCESS Center » _(320×568 normal)_
- **texte coupé** — `/` — section#fin > div.appel-contenu > blockquote.citation « « LE SUCCÈS ARRIVE TOUJOURS LORSQU'UNE OPPORTUNITÉ » — coupé par section#fin « Illustration générée « LE SUCCÈS ARRIVE TOUJOURS L » _(320×568 normal, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (4)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur > div > p.tete-info:nth-of-type(4) « Écrire à info@success-secret.ch » _(844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/coaching-cognitif` — section#debut > div.tete-texte > div > p.prix-geant:nth-of-type(2) « 80 CHF Évaluation NeuroTracker · 1 h » _(320×568 normal, 844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.grille-2 > div > p.tete-info:nth-of-type(3) « Success Center · Saint-Prex (VD) » _(320×568 normal, 844×390 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/equipe` — section#debut > div.conteneur:nth-of-type(1) > div:nth-of-type(2) > p.tete-info:nth-of-type(3) « 3 co-fondateurs · 2 spécialistes · 4 coachs » _(320×568 normal, 320×568 sansJs)_

### contraste insuffisant (14)

- **contraste insuffisant** — `/coaching-cognitif` — div.tete-texte > div > p.prix-geant:nth-of-type(2) > strong « 80 » — 1.00:1 (minimum 3:1) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille.fx-fini > li:nth-of-type(1) > i « 01 » — 4.10:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille.fx-fini > li:nth-of-type(2) > i « 02 » — 4.10:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille.fx-fini > li:nth-of-type(3) > i « 03 » — 4.10:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille.fx-fini > li:nth-of-type(4) > i « 04 » — 4.10:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille.fx-fini > li:nth-of-type(5) > i « 05 » — 4.10:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille.fx-fini > li:nth-of-type(6) > i « 06 » — 4.10:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **contraste insuffisant** — `/les-bilans` — div#tarifs > div:nth-of-type(1) > p.sur « TARIFS DU BILAN PHYSIQUE » — 3.09:1 (minimum 4.5:1) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille > li:nth-of-type(1) > i « 01 » — 4.10:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille > li:nth-of-type(2) > i « 02 » — 4.10:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille > li:nth-of-type(3) > i « 03 » — 4.10:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille > li:nth-of-type(4) > i « 04 » — 4.10:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille > li:nth-of-type(5) > i « 05 » — 4.10:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/les-bilans` — div.conteneur > ol.tests-grille > li:nth-of-type(6) > i « 06 » — 4.10:1 (minimum 4.5:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/contact` — form#message > button.bouton « Envoyer » _(320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, 390×844 sansWebgl, +3)_

### élément recouvert (1)

- **élément recouvert** — `/contact` — div.lieu-grille > figure.plan:nth-of-type(1) > svg > g:nth-of-type(2) — par div.lieu-grille > figure.plan:nth-of-type(1) > svg > path:nth-of-type(1) _(390×844 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/les-bilans` — li:nth-child(1) > i ; li:nth-child(2) > i ; li:nth-child(3) > i — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### débordement horizontal (3)

- **débordement horizontal** — `/equipe` — page large de 338 px — largeurs : 320 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/les-bilans` — page large de 339 px — largeurs : 320, 640, 680, 720, 760 px _(balayage 320–1920 normal)_
- **débordement horizontal** — `/reserver` — page large de 400 px — largeurs : 320, 360, 400 px _(balayage 320–1920 normal)_

### lien profond (1)

- **lien profond** — `/les-bilans → /contact#message` — section cachée sous l'en-tête (7 px) _(1366×768 lien profond)_

## À regarder

### « à compléter » visible (2)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)
- **« à compléter » visible** — `reserver.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (6)

- **section sans visuel** — `/` — section#formules « LES FORMULES S'ENTRAÎNER TOUTE LA SAISON. Quatre a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/coaching-cognitif` — section#jeu « À VOUS DE JOUER SUIVEZ LES TROIS SPHÈRES. Retenez  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/contact` — section#debut « CONTACT PARLONS DE votre progression. Une question » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/les-bilans` — section#fin « RÉSERVER PAR QUEL RAYON COMMENCER ? Écrivez-nous o » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/reserver` — section#offres « Séances et bilans Abonnements Camps 2027 À L'UNITÉ » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1366×768 normal, 1920×1080 normal, +2)_
- **section sans visuel** — `/reserver` — section#reservation « CHOIX · CRÉNEAU · COORDONNÉES RÉSERVER EN TROIS ÉT » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

### texte de contenu sous 13 px (ordinateur) (22)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte > p.sur.masque-petit:nth-of-type(1) « CENTRE DE PERFORMANCE FOOTBALL · SAINT-PREX » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.pin-spacer > div.roue-section > div:nth-of-type(2) > p.sur:nth-of-type(1) « LA ROUE DU SUCCÈS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#entrainement > div.conteneur.grille-2 > div > p.sur:nth-of-type(1) « ENTRAÎNEMENT SPÉCIFIQUE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cognitif > div.conteneur.grille-2 > div > p.sur:nth-of-type(1) « COACHING COGNITIF » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#temoignages > div.conteneur > p.sur « ILS SONT PASSÉS PAR LE CENTRE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#formules > div.conteneur > p.sur:nth-of-type(1) « LES FORMULES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#camps > div.conteneur > p.sur:nth-of-type(1) « CAMPS 2027 · SAINT-PREX » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#fin > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#roue > div.roue-section > div:nth-of-type(2) > p.sur:nth-of-type(1) « LA ROUE DU SUCCÈS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1366×768 sansJs, 1920×1080 normal, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/coaching-cognitif` — section#debut > div.tete-texte > p.sur:nth-of-type(1) « COACHING COGNITIF » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/coaching-cognitif` — section#neurotracker > div.conteneur.grille-2 > div > p.sur:nth-of-type(1) « NEUROTRACKER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/coaching-cognitif` — section#jeu > div.conteneur.demo > div:nth-of-type(1) > p.sur:nth-of-type(1) « À VOUS DE JOUER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#lieu > div.conteneur > p.sur:nth-of-type(1) « LE CENTRE ET LES CAMPS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — div.conteneur > div.lieu-grille > figure.plan:nth-of-type(1) > figcaption.plan-note « Plan illustratif » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/equipe` — section#fondateurs > div.conteneur > p.sur « LES CO-FONDATEURS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/equipe` — section#specialistes > div.conteneur > p.sur « LES SPÉCIALISTES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansWebgl, 1366×768 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/les-bilans` — section#debut > div:nth-of-type(1) > p.sur:nth-of-type(1) « LA ROUE DU SUCCÈS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/les-bilans` — section#physique > div.conteneur > h3.sur « SIX TESTS SUR LE TERRAIN. » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/les-bilans` — div#tarifs > div:nth-of-type(1) > p.sur « TARIFS DU BILAN PHYSIQUE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/les-bilans` — section#tactique > figure.media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/reserver` — section#reservation > div.conteneur > p.sur:nth-of-type(1) « CHOIX · CRÉNEAU · COORDONNÉES » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### bouton sans effet visible (5)

- **bouton sans effet visible** — `/coaching-cognitif` — Sphère 2 _(1366×768)_
- **bouton sans effet visible** — `/coaching-cognitif` — Sphère 4 _(1366×768)_
- **bouton sans effet visible** — `/coaching-cognitif` — Sphère 6 _(1366×768)_
- **bouton sans effet visible** — `/coaching-cognitif` — Sphère 7 _(1366×768)_
- **bouton sans effet visible** — `/coaching-cognitif` — Sphère 8 _(1366×768)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (7.0 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/coaching-cognitif` — écran différent à la même position après rechargement (4.4 %), voir comparaisons/rechargement-coaching-cognitif-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/coaching-cognitif` — div.demo-terrain — demo-neurotracker : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 74 min de travail pour 115 min de budget, 9 min d’attente de l’utilisateur.
- Journal : « aperçu de l'accueil en films (attente de la réponse notée à part) » 14 min pour 5 prévues.
- Audit standard : étapes lourdes sur /, /coaching-cognitif, /les-bilans, /reserver.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2802 ms depuis le premier octet
- Ouverture /coaching-cognitif (1366×768) : 2750 ms depuis le premier octet
- film de l'ouverture /coaching-cognitif 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /les-bilans (1366×768) : 2765 ms depuis le premier octet
- Ouverture /reserver (1366×768) : 2734 ms depuis le premier octet
- Ouverture / (390×844) : 2790 ms depuis le premier octet
- Ouverture /coaching-cognitif (390×844) : 2751 ms depuis le premier octet
- Ouverture /les-bilans (390×844) : 2776 ms depuis le premier octet
- Ouverture /reserver (390×844) : 2762 ms depuis le premier octet
- film de l'ouverture /reserver 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /reserver 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 435 images d’intro, 11 de voile et 156 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Changements de hauteur /reserver : aucun effet ScrollTrigger, rien à recalculer.
- Tient dans l'écran /coaching-cognitif : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /equipe : aucune section épinglée ou plein écran.
- Tient dans l'écran /les-bilans : aucune section épinglée ou plein écran.
- Tient dans l'écran /reserver : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 439, tâche la plus longue 61 ms
- Fluidité /coaching-cognitif 1366×768 (molette) : 0 % d'images lentes sur 285, tâche la plus longue 0 ms
- Fluidité /les-bilans 1366×768 (molette) : 0 % d'images lentes sur 393, tâche la plus longue 0 ms
- Fluidité /reserver 1366×768 (molette) : 0 % d'images lentes sur 182, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1424, tâche la plus longue 0 ms
- Fluidité /coaching-cognitif 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /les-bilans 390×844 (doigt) : 0 % d'images lentes sur 1436, tâche la plus longue 0 ms
- Fluidité /reserver 390×844 (doigt) : 0 % d'images lentes sur 1349, tâche la plus longue 0 ms
- Vitesse / : 0.57 s de calcul au chargement (téléphone ralenti).
- Vitesse /coaching-cognitif : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /equipe : 0.32 s de calcul au chargement (téléphone ralenti).
- Vitesse /les-bilans : 0.52 s de calcul au chargement (téléphone ralenti).
- Vitesse /reserver : 0.42 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --seulement=fichiers,mesures,parcours
```
