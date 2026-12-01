/* Accueil : sphères du NeuroTracker, roue du succès, Success Center, ballons, formules, camps. */
import { html } from '../../outils/gabarit.mjs';
import { roue, formule } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

const nombre = (n) => new Intl.NumberFormat('fr-CH').format(n).replace(/[  '’]/g, ' ');

export default (c) => {
  const b = c.donnees.bilans, t = c.donnees.temoignages;
  return html`
<section class="hero" id="debut">
  <canvas class="hero-spheres" data-spheres data-effet="spheres" aria-hidden="true"></canvas>
  <div class="hero-texte">
    <p class="sur masque-petit masque-ecran-tres-bas" data-anime>${c.t('accueil.hero.sur')}</p>
    <h1 class="hero-titre" data-anime="lignes">${c.t('accueil.hero.titre1')} ${c.t('accueil.hero.titre2a')} <em>${c.t('accueil.hero.titre2b')}</em></h1>
    <p class="intro hero-intro masque-petit masque-ecran-bas" data-anime>${c.t('accueil.hero.texte')}</p>
    <div data-anime>
      <p class="actions">
        ${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-postural', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        ${c.lien('bilans', { classe: 'bouton bouton--contour masque-ecran-tres-bas', texte: c.t('accueil.hero.secondaire') })}
      </p>
      <p class="hero-info" data-info-cle><span class="hero-long">${c.t('accueil.hero.info')}</span><span class="hero-court">${c.t('accueil.hero.infoCourt')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'accueil-ouverture', alt: c.s('pages.accueil.partageAlt'), cadrage: '42% 30%', priorite: true, classe: 'hero-photo', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-iris-centre' })}
</section>

<section class="clair" id="roue" data-section>
  <div class="roue-section" data-scene data-roue-scene>
    ${roue(c, { attrs: 'data-effet="roue"' })}
    <div>
      <p class="sur">${c.t('accueil.roue.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('accueil.roue.titre')}</h2>
      <p class="masque-ecran-bas">${c.t('accueil.roue.texte')}</p>
      <ol class="roue-liste" aria-label="${c.s('accueil.roue.region')}">
        ${b.map((x, i) => html`<li style="--c:${x.couleur}" data-i="${i}"><span class="roue-num">0${i + 1}</span><strong>${x.nom}</strong><p>${x.court}</p></li>`)}
      </ol>
      ${c.lien('bilans', { classe: 'lien-fleche', texte: c.t('accueil.roue.lien') })}
    </div>
  </div>
</section>

<section class="centre" id="centre" data-fx="plein-ecran" data-fx-depart="inset(22% 28% 22% 28% round 28px)">
  <div data-collant>
    ${c.media({ nom: 'accueil-centre', alt: 'La salle du Success Center : tapis de course, sol bleu nuit tracé de lignes blanches', cadrage: '50% 55%', sizes: '100vw', attrs: 'data-fx-cible' })}
    <h2 class="centre-mots"><span data-fx-ecarte="g">${c.t('accueil.centre.g')}</span> <span data-fx-ecarte="d">${c.t('accueil.centre.d')}</span></h2>
    <p class="centre-legende" data-fx-apres>${c.t('accueil.centre.legende')}</p>
  </div>
</section>

<section class="section clair" id="entrainement">
  <div class="conteneur grille-2">
    <div>
      <p class="sur">${c.t('accueil.ballons.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('accueil.ballons.titre')}</h2>
      <p class="intro" data-anime>${c.t('accueil.ballons.texte')}</p>
      <div class="ballons-calcul" data-effet="ballons" data-ballons>
        <fieldset class="ballons-choix">
          <legend>${c.t('accueil.ballons.question')}</legend>
          <button type="button" data-n="1" aria-pressed="true">1</button>
          <button type="button" data-n="2" aria-pressed="false">2</button>
          <button type="button" data-n="3" aria-pressed="false">3</button>
        </fieldset>
        <p class="ballons-total" aria-live="polite"><strong data-ballons-total>${nombre(2000)}</strong><span>${c.t('accueil.ballons.resultat')}</span></p>
        <p class="ballons-calc" data-ballons-calc data-modele="${c.s('accueil.ballons.calcul')}">${c.t('accueil.ballons.calcul', { n: '1' })}</p>
        <div class="ballons-points" aria-hidden="true">${Array.from({ length: 120 }, (_, i) => html`<i style="--i:${i % 40}"${i < 40 ? ' class="plein"' : ''}></i>`)}</div>
        <p class="ballons-legende">1 point = 1 séance de 50 ballons</p>
        <p class="actions">
          ${c.lien('reserver', { ancre: 'reservation', params: 'offre=groupe', classe: 'bouton', texte: c.t('accueil.ballons.action') })}
          <span class="prix-note">${c.t('accueil.ballons.prix')}</span>
        </p>
      </div>
    </div>
    ${c.media({ nom: 'accueil-sprint', alt: 'Jeunes joueurs lancés en sprint entre les plots pendant un entraînement spécifique', cadrage: '45% 60%', classe: 'ballons-photo', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="section cognitif-teaser" id="cognitif">
  <div class="conteneur grille-2">
    ${c.media({ nom: 'cognitif-lunettes', alt: 'Lunettes 3D sur les yeux, un joueur suit les sphères à l’écran', cadrage: '50% 30%', classe: 'teaser-photo', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
    <div>
      <p class="sur">${c.t('accueil.cognitif.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('accueil.cognitif.titre')}</h2>
      <p class="intro" data-anime>${c.t('accueil.cognitif.texte')}</p>
      <ul class="puces-prix" data-anime="cascade">
        <li><span>${c.t('accueil.cognitif.e1')} · 1 h</span><strong data-prix>80 CHF</strong></li>
        <li><span>${c.t('accueil.cognitif.e2')} · 1 h</span><strong data-prix>100 CHF</strong></li>
      </ul>
      ${c.lien('cognitif', { classe: 'lien-fleche', texte: c.t('accueil.cognitif.lien') })}
    </div>
  </div>
</section>

<section class="section" id="temoignages">
  <div class="conteneur">
    <p class="sur">${c.t('accueil.temoins.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('accueil.temoins.titre')}</h2>
    <div class="temoins-grille" data-anime="cascade">
      <article class="temoin temoin--citation" data-fx="vitesse">
        <blockquote>«&nbsp;${t[0].citation}&nbsp;»</blockquote>
        <div>
          <p class="temoin-texte">${t[0].texte}</p>
          <div class="temoin-qui">
            ${c.media({ nom: t[0].image, alt: t[0].nom, cadrage: '50% 30%', sizes: '64px' })}
            <p><strong>${t[0].nom}</strong><br>${t[0].club}</p>
          </div>
        </div>
      </article>
      ${t.slice(1).map((x) => html`<article class="temoin" data-fx="vitesse">
        ${c.media({ nom: x.image, alt: x.nom, cadrage: '50% 35%', sizes: '(max-width: 600px) 92vw, 30vw' })}
        <div class="temoin-corps"><h3>${x.nom}</h3><p class="temoin-club">${x.club}</p><p>${x.texte}</p></div>
      </article>`)}
    </div>
  </div>
</section>

<section class="section clair" id="formules">
  <div class="conteneur">
    <p class="sur">${c.t('accueil.formules.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('accueil.formules.titre')}</h2>
    <p class="intro" data-anime>${c.t('accueil.formules.texte')}</p>
    <ul class="formules-grille" data-anime="cascade" role="list">
      ${c.donnees.formules.map((f) => formule(c, f))}
    </ul>
    <p style="margin-top:28px">${c.lien('reserver', { ancre: 'offres', classe: 'lien-fleche', texte: c.t('accueil.formules.toutes') })}</p>
  </div>
</section>

<section class="section" id="camps">
  <div class="conteneur">
    <p class="sur">${c.t('accueil.camps.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('accueil.camps.titre')}</h2>
    <p class="intro" data-anime>${c.t('accueil.camps.texte')}</p>
    <div class="camps-grille" data-anime="cascade">
      ${c.donnees.camps.map((x) => html`<article class="camp" data-camp="${x.date}">
        ${c.media({ nom: x.image, alt: 'Jeunes joueurs et coachs d’un camp Success Secret', cadrage: '50% 50%', sizes: '(max-width: 760px) 92vw, 45vw' })}
        <div class="camp-corps">
          <p class="camp-date"><span>${x.jour} · ${x.lieu}</span><span class="camp-compte" data-compte hidden></span></p>
          <h3>${x.nom}</h3>
          <p>${x.texte} ${c.t('accueil.camps.tarif')}.</p>
          <p class="actions">${c.lien('reserver', { ancre: 'reservation', params: `offre=camp-${x.cle}`, classe: 'bouton', texte: c.t('accueil.camps.inscrire'), attrs: `aria-label="${c.s('accueil.camps.inscrire')} : ${x.nom}"` })}</p>
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="appel" id="fin">
  ${c.media({ nom: 'grok/appel-terrain-nuit', alt: 'Terrain d’entraînement vide la nuit, sous les projecteurs', cadrage: '60% 50%', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="12"' })}
  <div class="appel-contenu">
    <blockquote class="citation" data-anime="lignes">«&nbsp;${c.t('accueil.fin.citation')}&nbsp;»</blockquote>
    <p class="citation-auteur" data-anime>${c.t('accueil.fin.auteur')}</p>
    <p class="actions" data-anime>
      ${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-postural', classe: 'bouton', texte: c.t('accueil.fin.action'), attrs: 'data-survol="magnetique"' })}
      ${c.lien('contact', { ancre: 'message', classe: 'bouton bouton--contour', texte: c.t('accueil.fin.contact') })}
    </p>
  </div>
</section>
`;
};
