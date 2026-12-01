# Success Secret · maquette v1

Maquette du futur site de Success Secret (centre de performance football, Saint-Prex), direction « Nuit bleue ».
Adresse : https://success-secret-maquette.vercel.app

Site statique (HTML, CSS, JavaScript), sans étape de construction. Les pages sont générées depuis les données :

```
node outils/generer.mjs          pages HTML depuis donnees/ et source/
node _audit/audit.mjs            audit standard (Playwright)
```

- Textes : `donnees/textes/fr.json` · données : `donnees/*.json` (bilans, tarifs des tests, formules, séances, camps, équipe, témoignages) · images : `plan-images.json` puis le pipeline de la bibliothèque (`donnees/images.json`).
- Pages : `source/pages/` · gabarits : `source/gabarits/` · styles : `assets/css/site.css` · effets : `assets/js/site.js` (le socle commun est dans `assets/js/socle/`).
- Ne jamais modifier à la main les fichiers `.html` de la racine : ils sont réécrits par le générateur.

## Pages

Accueil · Les bilans · Coaching cognitif · L'équipe · Réserver · Contact · 404.
Pages du site actuel non reprises en v1 (disponibles en v2) : Camps (page à part, aujourd'hui dans Réserver et l'accueil), Témoignages (page à part), FAQ (une seule réponse sur 13 questions dans le site actuel), À propos (son contenu est repris dans l'accueil et L'équipe), espace « Se connecter ».

## À fournir par le client (à compléter)

**Mentions et légal**
- Mentions légales : raison sociale (Success Secret Sàrl ?), adresse du siège, numéro IDE (CHE-183.303.450 d'après un registre tiers, à vérifier), responsable de la publication. **À compléter.**
- Politique de confidentialité (nLPD suisse, et RGPD pour les visiteurs de l'UE) : données recueillies par les formulaires, finalité, durée, droits. **À compléter.** En v2, la phrase « Politique de confidentialité : à compléter » est retirée des formulaires (Réserver, Contact) ; le lien reste à ajouter avec le texte, et le pied de page le signale toujours.
- Hébergeur : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse à vérifier sur vercel.com au moment de la mise en ligne).
- Assurances et qualifications à afficher (certification des coachs NeuroTracker, diplômes) : **à compléter.**
- Crédits : photos du site actuel (photographe à créditer : **à compléter**) ; 4 images marquées « Illustration générée » (terrain de nuit, ballon de la 404, analyse vidéo du bilan tactique), créées par IA : garder la mention sur le site final.

**Informations retirées ou remplacées faute d'information**
- Adresse du Success Center (Saint-Prex ? Lausanne ? Boussens est le siège au registre) : la maquette affiche « Success Center · Saint-Prex (VD) » et la case postale 1355, 1001 Lausanne. **À confirmer.**
- Téléphone et horaires d'ouverture : absents du site actuel, non affichés (pas de statut « ouvert maintenant »).
- Camps 2027 : âges, horaires, programme, nombre de places et prix absents ; phrase « Tarif communiqué à l'inscription » (Accueil, Réserver). La promotion Black Friday (150 CHF au lieu de 300), terminée le 27 novembre 2026, n'est pas reprise.
- Bilan Personnalité : page du site actuel en erreur ; la maquette dit « déroulé détaillé sur demande » (Les bilans). Texte à fournir.
- Bilans technique et tactique : aucun prix sur le site actuel ; « tarif sur demande » dans le formulaire (Réserver).
- Durée de la séance « Spécifique technique individuel » : absente.
- FAQ : 12 questions sans réponse sur le site actuel ; aucune FAQ dans la maquette tant que les réponses manquent.
- Équipe : les photos ne sont pas nommées sur le site actuel ; la correspondance photo-nom a été déduite de l'ordre de la page. **À faire confirmer pour les 9 personnes.** Coachs Vadim, Lancelot, Matteo, Laurent : nom de famille et rôle à fournir.
- Témoignages : textes résumés d'après la page Témoignages (seule citation exacte : « On apprend à tout âge. », Paul Bernardoni). Le client peut fournir les citations complètes validées par les joueurs.

**Choix faits dans la maquette**
- Les logos de clubs professionnels de la page NeuroTracker (OL, Liverpool, Manchester United…) ne sont pas repris : ce sont des utilisateurs de NeuroTracker, pas des clients de Success Secret.
- Le chiffre « près de 50 % d'erreurs de passe en moins » n'est pas repris (étude non citée ; une étude de 2025 n'a pas reproduit cet effet). La mention TDAH n'est pas reprise (allégation de santé).
- Incohérences relevées sur le site actuel : « Nos Bilans » et « La méthode 360 » pour le même menu ; « Kabacalman » et « Kabalcalman » ; « Co-fondadeur » ; « Bilan Posturale » ; prix affichés en double sur la page Formules.

## À retirer ou garder à la mise en ligne définitive

- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs`, en-tête X-Robots-Tag dans `vercel.json`) ; formulaires et réservation simulés (brancher la vraie réservation, Wix Bookings ou autre) ; créneaux fictifs ; mention « Maquette de démonstration » du pied de page ; « à compléter » des mentions ; phrases d'attente ci-dessus une fois les informations fournies ; le mini-jeu « Suivez les trois sphères » est une démonstration, à garder ou non.
- Garder : la mention « Illustration générée » sur les images créées par IA.
