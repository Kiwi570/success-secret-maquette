/* Réserver v2 : la réservation en un geste. Les cartes d'offre sont l'étape 1 (on touche une carte, elle s'allume,
   l'étape 2 glisse), puis le créneau et les coordonnées ; un ticket « Demande reçue » s'imprime à l'envoi. */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'reserver', fichier: 'reserver', imagePartage: 'reserver-ouverture-1280.webp' };

const CRENEAUX = ['9:00', '10:30', '14:00', '16:30', '18:00'];

export default (c) => {
  const S = c.donnees.services, F = c.donnees.formules, K = c.donnees.camps;
  const cleService = (s) => ({ postural: 'bilan-postural', neurotracker: 'bilan-neurotracker' })[s.cle] || s.cle;
  const bilansSansService = [['bilan-physique', 'Bilan physique', 'dès 40 CHF', 'six tests, prix selon l’âge et le groupe'], ['bilan-technique', 'Bilan technique', 'sur demande', 'tests selon le poste'], ['bilan-tactique', 'Bilan tactique', 'sur demande', 'analyse vidéo des matchs'], ['bilan-personnalite', 'Bilan personnalité', 'sur demande', 'sixième rayon de la roue']];
  const carte = (valeur, nom, prix, detail, { elite = false, image = '' } = {}) => html`<li><label class="offre-choix${elite ? ' offre--elite' : ''}">
    <input type="radio" name="offre" value="${valeur}" required>
    ${image}
    <span class="offre-nom">${nom}</span>
    <span class="offre-prix" data-prix>${prix}</span>
    <span class="offre-detail">${detail}</span>
    <span class="offre-coche" aria-hidden="true"></span>
  </label></li>`;
  return html`
<section class="tete-plein" id="debut">
  ${c.media({ nom: 'reserver-ouverture', alt: 'Un joueur en maillot Success Secret conduit le ballon sur le terrain', cadrage: '70% 45%', priorite: true, sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
  <div class="encart">
    <div>
      <p class="sur" data-anime>${c.t('reserver.tete.sur')}</p>
      <h1 data-anime="lignes">${c.t('reserver.tete.titre1')} <em>${c.t('reserver.tete.titre2')}</em></h1>
      <p class="intro masque-ecran-bas masque-petit" data-anime>${c.t('reserver.tete.texte')}</p>
      <p class="actions" data-anime>${c.lien('reserver', { ancre: 'reservation', classe: 'bouton', texte: c.t('reserver.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
    </div>
    <p class="pastille" data-iris-centre="disque" data-info-cle><span>dès</span><strong data-prix>60 CHF</strong><span>la séance de groupe</span></p>
  </div>
</section>

<section class="section clair" id="reservation">
  <div class="conteneur" id="offres">
    <p class="sur">${c.t('reserver.form.etape1')} · ${c.t('reserver.form.etape2')} · ${c.t('reserver.form.etape3')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('reserver.form.titre')}</h2>
    <p class="intro" data-anime>${c.t('reserver.form.texte')}</p>
    <div class="reservation" style="margin-top:28px">
      <form data-formulaire data-reservation action="#" method="post">
        <ol class="etapes-liste" aria-label="Étapes"><li>${c.t('reserver.form.etape1')}</li><li>${c.t('reserver.form.etape2')}</li><li>${c.t('reserver.form.etape3')}</li></ol>
        <fieldset class="etape etape-offres">
          <legend>${c.t('reserver.form.etape1')}</legend>
          <p class="etape-aide">${c.t('reserver.form.choixTexte')}</p>
          <div class="onglets" role="tablist" aria-label="${c.s('reserver.onglets.region')}">
            <button type="button" role="tab" id="onglet-seances" aria-controls="panneau-seances" aria-selected="true">${c.t('reserver.onglets.seances')}</button>
            <button type="button" role="tab" id="onglet-abos" aria-controls="panneau-abos" aria-selected="false">${c.t('reserver.onglets.abos')}</button>
            <button type="button" role="tab" id="onglet-camps" aria-controls="panneau-camps" aria-selected="false">${c.t('reserver.onglets.camps')}</button>
          </div>
          <div class="panneau-offre" id="panneau-seances" role="tabpanel" aria-labelledby="onglet-seances">
            <ul class="offres-choix" data-anime="cascade">
              ${S.map((s) => carte(cleService(s), s.nom, s.prix, [s.duree, s.type === 'Sur demande' ? 'sur demande' : ''].filter(Boolean).join(' · ') || 'durée selon la séance'))}
              ${bilansSansService.map(([v, n, p, d]) => carte(v, n, p, d))}
            </ul>
          </div>
          <div class="panneau-offre" id="panneau-abos" role="tabpanel" aria-labelledby="onglet-abos">
            <ul class="offres-choix">
              ${F.map((f) => carte(`abo-${f.cle}`, f.nom, `${f.prix} CHF par mois`, `${f.detail} · ${f.duree.toLowerCase()}`, { elite: f.populaire }))}
            </ul>
          </div>
          <div class="panneau-offre" id="panneau-camps" role="tabpanel" aria-labelledby="onglet-camps">
            <ul class="offres-choix offres-choix--camps">
              ${K.map((x) => html`<li data-camp="${x.date}"><label class="offre-choix">
                <input type="radio" name="offre" value="camp-${x.cle}" required>
                ${c.media({ nom: x.image, alt: 'Jeunes joueurs et coachs d’un camp Success Secret', sizes: '(max-width: 760px) 92vw, 30vw', ratio: '16/9' })}
                <span class="offre-nom">${x.nom}</span>
                <span class="offre-prix">${x.jour}</span>
                <span class="offre-detail">${x.lieu} · ${c.t('accueil.camps.tarif')} <span class="camp-compte" data-compte hidden></span></span>
                <span class="offre-coche" aria-hidden="true"></span>
              </label></li>`)}
            </ul>
          </div>
          <div class="champ champ-categorie"><label for="r-categorie">${c.t('reserver.form.joueur')}</label>
            <select id="r-categorie" name="categorie"><option value="kids">${c.t('reserver.form.kids')}</option><option value="junior" selected>${c.t('reserver.form.junior')}</option><option value="adultes">${c.t('reserver.form.adulte')}</option></select></div>
          <p class="etape-nav"><button type="button" class="bouton" data-suivant>${c.t('reserver.form.suivant')}</button></p>
        </fieldset>
        <fieldset class="etape">
          <legend>${c.t('reserver.form.etape2')}</legend>
          <div class="champ"><label for="r-jour">${c.t('reserver.form.jour')}</label>
            <select id="r-jour" name="jour" required><option value="">·</option><option value="a-convenir">À convenir avec l'équipe</option></select></div>
          <fieldset class="creneaux"><legend>${c.t('reserver.form.creneau')} <small>(${c.t('reserver.form.creneaux')})</small></legend>
            ${CRENEAUX.map((h, i) => html`<label><input type="radio" name="creneau" value="${h}"${i === 0 ? brut(' required') : ''}><span>${h}</span></label>`)}
          </fieldset>
          <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-retour>${c.t('reserver.form.retour')}</button><button type="button" class="bouton" data-suivant>${c.t('reserver.form.suivant')}</button></p>
        </fieldset>
        <fieldset class="etape">
          <legend>${c.t('reserver.form.etape3')}</legend>
          <div class="champ"><label for="r-nom">${c.t('reserver.form.nom')}</label><input id="r-nom" name="nom" autocomplete="name" required></div>
          <div class="champ"><label for="r-email">${c.t('reserver.form.email')}</label><input id="r-email" name="email" type="email" autocomplete="email" required></div>
          <div class="champ"><label for="r-tel">${c.t('reserver.form.tel')}</label><input id="r-tel" name="tel" type="tel" autocomplete="tel"></div>
          <div class="champ"><label for="r-message">${c.t('reserver.form.message')}</label><textarea id="r-message" name="message" rows="3"></textarea></div>
          <p class="mention-donnees">${c.t('reserver.form.donnees')}</p>
          <p class="etape-nav"><button type="button" class="bouton bouton--contour" data-retour>${c.t('reserver.form.retour')}</button><button type="submit" class="bouton">${c.t('reserver.form.envoyer')}</button></p>
          <p data-message-envoi data-texte="${c.s('reserver.form.recuTexte')}" tabindex="-1" hidden></p>
        </fieldset>
      </form>
      <aside class="recap" data-recap data-vide="${c.s('reserver.form.recapVide')}" aria-live="polite">
        <div class="ticket" data-ticket data-grille="retour" aria-hidden="true">
          <img class="ticket-tampon" src="/assets/images/logo.svg" alt="" width="40" height="52">
          <p class="ticket-titre">${c.t('reserver.form.recu')}</p>
        </div>
        <h3>${c.t('reserver.form.recap')}</h3>
        <dl>
          <div><dt>${c.t('reserver.form.offre')}</dt><dd data-r="offre">${c.t('reserver.form.recapVide')}</dd></div>
          <div><dt>${c.t('reserver.form.joueur')}</dt><dd data-r="categorie">${c.t('reserver.form.junior')}</dd></div>
          <div><dt>${c.t('reserver.form.etape2')}</dt><dd data-r="quand">·</dd></div>
        </dl>
        <button type="button" class="lien-fleche recap-modifier" data-modifier hidden>${c.t('reserver.form.modifier')}</button>
      </aside>
    </div>
  </div>
</section>
`;
};
