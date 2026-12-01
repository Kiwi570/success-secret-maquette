/* Réserver : photo plein cadre et pastille de prix, onglets des offres, réservation en trois étapes. */
import { html } from '../../outils/gabarit.mjs';
import { formule } from '../gabarits/composants.mjs';

export const page = { cle: 'reserver', fichier: 'reserver', imagePartage: 'reserver-ouverture-1280.webp' };

const OFFRES = [
  ['Séances et bilans', [['groupe', 'Spécifique technique en groupe · dès 60 CHF'], ['individuel', 'Spécifique technique individuel · dès 100 CHF'], ['bilan-postural', 'Bilan postural · 150 CHF'], ['bilan-physique', 'Bilan physique · dès 40 CHF'], ['bilan-technique', 'Bilan technique · tarif sur demande'], ['bilan-tactique', 'Bilan tactique · tarif sur demande'], ['bilan-neurotracker', 'Évaluation NeuroTracker · 80 CHF'], ['senaptec', 'Évaluation Senaptec · 100 CHF'], ['bilan-personnalite', 'Bilan personnalité · sur demande'], ['conseils', 'Conseils · 100 CHF']]],
  ['Abonnements', [['abo-starter', 'Abo Starter · 199 CHF par mois'], ['abo-elite', 'Abo Élite · 299 CHF par mois'], ['abo-senaptec', 'Abo Senaptec · 98 CHF par mois'], ['abo-neurotracker', 'Abo NeuroTracker · 50 CHF par mois']]],
  ['Camps 2027', [['camp-winter', 'SFC Winter Session · 8 février 2027'], ['camp-spring', 'SFC Spring Session · 5 avril 2027']]],
];
const CRENEAUX = ['9:00', '10:30', '14:00', '16:30', '18:00'];

export default (c) => html`
<section class="tete-plein" id="debut">
  ${c.media({ nom: 'reserver-ouverture', alt: 'Un joueur en maillot Success Secret conduit le ballon sur le terrain', cadrage: '58% 45%', priorite: true, sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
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

<section class="section clair" id="offres">
  <div class="conteneur">
    <div class="onglets" role="tablist" aria-label="${c.s('reserver.onglets.region')}">
      <button type="button" role="tab" id="onglet-seances" aria-controls="panneau-seances" aria-selected="true">${c.t('reserver.onglets.seances')}</button>
      <button type="button" role="tab" id="onglet-abos" aria-controls="panneau-abos" aria-selected="false">${c.t('reserver.onglets.abos')}</button>
      <button type="button" role="tab" id="onglet-camps" aria-controls="panneau-camps" aria-selected="false">${c.t('reserver.onglets.camps')}</button>
    </div>
    <div class="panneau-offre" id="panneau-seances" role="tabpanel" aria-labelledby="onglet-seances">
      <h2 class="h2" data-anime="lignes">${c.t('reserver.seances.titre')}</h2>
      <p class="intro">${c.t('reserver.seances.texte')}</p>
      <ul class="offres" data-anime="cascade">
        ${c.donnees.services.map((s) => html`<li class="offre"><h3>${s.nom}</h3><p class="offre-prix" data-prix>${s.prix}</p><p>${[s.duree, s.type === 'Sur demande' ? 'sur demande' : ''].filter(Boolean).join(' · ') || 'durée selon la séance'}</p>${c.lien('reserver', { ancre: 'reservation', params: `offre=${({ postural: 'bilan-postural', neurotracker: 'bilan-neurotracker' })[s.cle] || s.cle}`, classe: 'bouton', texte: c.t('reserver.choisir'), attrs: `data-choisir="${({ postural: 'bilan-postural', neurotracker: 'bilan-neurotracker' })[s.cle] || s.cle}" aria-label="${c.s('reserver.choisir')} : ${s.nom}"` })}</li>`)}
      </ul>
    </div>
    <div class="panneau-offre" id="panneau-abos" role="tabpanel" aria-labelledby="onglet-abos">
      <h2 class="h2" data-anime="lignes">${c.t('reserver.abos.titre')}</h2>
      <p class="intro">${c.t('reserver.abos.texte')}</p>
      <ul class="offres" style="grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
        ${c.donnees.formules.map((f) => html`<li class="offre${f.populaire ? ' offre--elite' : ''}">${f.populaire ? html`<span class="badge" style="position:static;justify-self:start">${c.t('accueil.formules.populaire')}</span>` : ''}<h3>${f.nom}</h3><p class="offre-prix" data-prix>${f.prix} CHF</p><p>par mois · ${f.duree.toLowerCase()}</p><p>${f.detail}</p>${c.lien('reserver', { ancre: 'reservation', params: `offre=abo-${f.cle}`, classe: 'bouton', texte: c.t('reserver.choisir'), attrs: `data-choisir="abo-${f.cle}" aria-label="${c.s('reserver.choisir')} : ${f.nom}"` })}</li>`)}
      </ul>
    </div>
    <div class="panneau-offre" id="panneau-camps" role="tabpanel" aria-labelledby="onglet-camps">
      <h2 class="h2" data-anime="lignes">${c.t('reserver.camps.titre')}</h2>
      <p class="intro">${c.t('reserver.camps.texte')}</p>
      <ul class="offres" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
        ${c.donnees.camps.map((x) => html`<li class="offre" data-camp="${x.date}">${c.media({ nom: x.image, alt: 'Jeunes joueurs et coachs d’un camp Success Secret', sizes: '(max-width: 760px) 92vw, 40vw', ratio: '16/9' })}<p class="camp-date"><span>${x.jour}</span><span class="camp-compte" data-compte hidden></span></p><h3>${x.nom}</h3><p>${x.lieu} · ${x.texte} ${c.t('accueil.camps.tarif')}.</p>${c.lien('reserver', { ancre: 'reservation', params: `offre=camp-${x.cle}`, classe: 'bouton', texte: c.t('accueil.camps.inscrire'), attrs: `data-choisir="camp-${x.cle}" aria-label="${c.s('accueil.camps.inscrire')} : ${x.nom}"` })}</li>`)}
      </ul>
    </div>
  </div>
</section>

<section class="section" id="reservation">
  <div class="conteneur">
    <p class="sur">${c.t('reserver.form.etape1')} · ${c.t('reserver.form.etape2')} · ${c.t('reserver.form.etape3')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('reserver.form.titre')}</h2>
    <p class="intro">${c.t('reserver.form.texte')}</p>
    <div class="reservation" style="margin-top:32px">
      <form data-formulaire data-reservation action="#" method="post">
        <ol class="etapes-liste" aria-label="Étapes"><li>${c.t('reserver.form.etape1')}</li><li>${c.t('reserver.form.etape2')}</li><li>${c.t('reserver.form.etape3')}</li></ol>
        <fieldset class="etape">
          <legend>${c.t('reserver.form.etape1')}</legend>
          <div class="champ"><label for="r-offre">${c.t('reserver.form.offre')}</label>
            <select id="r-offre" name="offre" required><option value="">·</option>${OFFRES.map(([g, os]) => html`<optgroup label="${g}">${os.map(([v, l]) => html`<option value="${v}">${l}</option>`)}</optgroup>`)}</select></div>
          <div class="champ"><label for="r-categorie">${c.t('reserver.form.joueur')}</label>
            <select id="r-categorie" name="categorie"><option value="kids">${c.t('reserver.form.kids')}</option><option value="junior" selected>${c.t('reserver.form.junior')}</option><option value="adultes">${c.t('reserver.form.adulte')}</option></select></div>
          <p class="etape-nav"><button type="button" class="bouton" data-suivant>${c.t('reserver.form.suivant')}</button></p>
        </fieldset>
        <fieldset class="etape">
          <legend>${c.t('reserver.form.etape2')}</legend>
          <div class="champ"><label for="r-jour">${c.t('reserver.form.jour')}</label>
            <select id="r-jour" name="jour" required><option value="">·</option><option value="a-convenir">À convenir avec l'équipe</option></select></div>
          <fieldset class="creneaux"><legend>${c.t('reserver.form.creneau')} <small>(${c.t('reserver.form.creneaux')})</small></legend>
            ${CRENEAUX.map((h, i) => html`<label><input type="radio" name="creneau" value="${h}"${i === 0 ? ' required' : ''}><span>${h}</span></label>`)}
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
          <p data-message-envoi data-texte="${c.s('reserver.form.ok')}" tabindex="-1" hidden></p>
        </fieldset>
      </form>
      <aside class="recap" data-recap data-vide="${c.s('reserver.form.recapVide')}" aria-live="polite">
        <h3>${c.t('reserver.form.recap')}</h3>
        <dl>
          <div><dt>${c.t('reserver.form.offre')}</dt><dd data-r="offre">${c.t('reserver.form.recapVide')}</dd></div>
          <div><dt>${c.t('reserver.form.joueur')}</dt><dd data-r="categorie">${c.t('reserver.form.junior')}</dd></div>
          <div><dt>${c.t('reserver.form.etape2')}</dt><dd data-r="quand">·</dd></div>
        </dl>
      </aside>
    </div>
  </div>
</section>
`;
