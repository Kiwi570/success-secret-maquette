/* Accueil v2 : du « qui êtes-vous » au « réservez ». Ouverture, Par où commencer ?, roue manipulable,
   Success Center, mini-jeu, ballons, formules en comparateur, pros en récit, camps en bandeau, Sénèque. */
import { html, typo } from '../../outils/gabarit.mjs';
import { roue, guide, jeu, comparateur } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

const nombre = (n) => new Intl.NumberFormat('fr-CH').format(n).replace(/[  '’]/g, ' ');

export default (c) => {
  const b = c.donnees.bilans, t = c.donnees.temoignages, camps = c.donnees.camps;
  const [premier, second] = camps;
  return html`
<section class="hero" id="debut">
  <canvas class="hero-spheres" data-spheres data-effet="spheres" aria-hidden="true"></canvas>
  ${c.media({ nom: 'accueil-ouverture', alt: c.s('pages.accueil.partageAlt'), cadrage: '42% 30%', cadrageMobile: '50% 28%', priorite: true, classe: 'hero-photo', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-iris-centre' })}
  <div class="hero-texte">
    <p class="sur masque-petit masque-ecran-tres-bas" data-anime>${c.t('accueil.hero.sur')}</p>
    <h1 class="hero-titre" data-anime="lignes">${c.t('accueil.hero.titre1')} ${c.t('accueil.hero.titre2a')} <em>${c.t('accueil.hero.titre2b')}</em></h1>
    <p class="intro hero-intro masque-petit masque-ecran-bas" data-anime>${c.t('accueil.hero.texte')}</p>
    <div data-anime>
      <p class="actions">
        ${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-postural', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <a class="lien-fleche masque-ecran-tres-bas" href="#commencer" data-sans-transition>${c.t('accueil.guide.sur')}</a>
      </p>
      <p class="hero-info" data-info-cle><span class="hero-long">${c.t('accueil.hero.info')}</span><span class="hero-court">${c.t('accueil.hero.infoCourt')}</span></p>
    </div>
  </div>
</section>

<section class="section clair" id="commencer">
  <div class="conteneur commencer">
    <div>
      <p class="sur">${c.t('accueil.guide.sur')}</p>
      <h2 class="h2 phrase" data-anime="lignes">${c.t('accueil.guide.titre')}</h2>
      <p class="intro" data-anime>${c.t('accueil.guide.texte')}</p>
    </div>
    ${guide(c, { id: 'guide-accueil' })}
  </div>
</section>

<section class="roue-section-v2" id="roue">
  <div class="conteneur roue-grille" data-roue-scene>
    ${roue(c, { attrs: 'data-effet="roue" data-roue-manip data-grille="manipuler"' })}
    <div>
      <p class="sur">${c.t('accueil.roue.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('accueil.roue.titre')}</h2>
      <p class="intro">${c.t('accueil.roue.texte')}</p>
      <ol class="roue-liste" aria-label="${c.s('accueil.roue.region')}">
        ${b.map((x, i) => html`<li style="--c:${x.couleur}" data-i="${i}"><button type="button" class="roue-choix" data-roue-i="${i}" aria-pressed="${i === 0 ? 'true' : 'false'}"><span class="roue-num">0${i + 1}</span><strong>${x.nom}</strong></button><p>${x.court}</p></li>`)}
      </ol>
      ${c.lien('bilans', { classe: 'lien-fleche', texte: c.t('accueil.roue.lien'), attrs: 'data-roue-lien' })}
    </div>
  </div>
</section>

<section class="centre" id="centre" data-fx="plein-ecran" data-fx-depart="inset(20% 26% 20% 26% round 28px)">
  <div data-collant>
    ${c.media({ nom: 'accueil-centre', alt: 'La salle du Success Center : tapis de course, sol bleu nuit tracé de lignes blanches', cadrage: '50% 55%', sizes: '100vw', attrs: 'data-fx-cible' })}
    <h2 class="centre-mots"><span data-fx-ecarte="g">${c.t('accueil.centre.g')}</span> <span data-fx-ecarte="d">${c.t('accueil.centre.d')}</span></h2>
    <p class="centre-legende" data-fx-apres>${c.t('accueil.centre.legende')}</p>
  </div>
</section>

<section class="section" id="jeu">
  <div class="conteneur">${jeu(c, { id: 'jeu-accueil' })}</div>
</section>

<section class="section clair" id="entrainement">
  <div class="conteneur grille-2">
    <div>
      <p class="sur">${c.t('accueil.ballons.sur')}</p>
      <h2 class="h2 phrase" data-anime="lignes">${c.t('accueil.ballons.titre')}</h2>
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
        <p class="ballons-suite" data-ballons-suite data-s1="${typo(c.s('accueil.ballons.suite1'))}" data-s2="${typo(c.s('accueil.ballons.suite2'))}" data-s3="${typo(c.s('accueil.ballons.suite3'))}">${c.t('accueil.ballons.suite1')}</p>
        <p class="actions">
          ${c.lien('reserver', { ancre: 'reservation', params: 'offre=abo-starter', classe: 'bouton', texte: c.t('accueil.ballons.choisir'), attrs: 'data-ballons-lien' })}
          ${c.lien('reserver', { ancre: 'reservation', params: 'offre=groupe', classe: 'lien-fleche', texte: c.t('accueil.ballons.essai') })}
        </p>
      </div>
    </div>
    ${c.media({ nom: 'accueil-sprint', alt: 'Jeunes joueurs lancés en sprint entre les plots pendant un entraînement spécifique', cadrage: '45% 60%', classe: 'ballons-photo', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="zoom"' })}
  </div>
</section>

<section class="section clair formules-v2" id="formules">
  <div class="conteneur">
    <p class="sur">${c.t('accueil.formules.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('accueil.formules.titre')}</h2>
    <p class="intro" data-anime>${c.t('accueil.formules.texte')}</p>
    ${comparateur(c)}
    <p style="margin-top:24px">${c.lien('reserver', { ancre: 'offres', classe: 'lien-fleche', texte: c.t('accueil.formules.toutes') })}</p>
  </div>
</section>

<section class="section pros" id="temoignages">
  <div class="conteneur pros-grille">
    <div class="pros-texte">
      <p class="sur">${c.t('accueil.temoins.sur')}</p>
      <h2 class="h2 phrase" data-anime="lignes">${c.t('accueil.temoins.titre')}</h2>
      <blockquote class="pros-citation" data-anime>«&nbsp;${t[0].citation}&nbsp;»</blockquote>
      <div class="pros-qui" data-anime>
        ${c.media({ nom: t[0].image, alt: t[0].nom, cadrage: '50% 30%', sizes: '72px' })}
        <p><strong>${t[0].nom}</strong> · ${t[0].club}<br>${t[0].texte}</p>
      </div>
    </div>
    <div class="pros-photos">
      ${t.slice(1).map((x, i) => html`<figure class="pros-photo pros-photo--${i + 1}">
        ${c.media({ nom: x.image, alt: x.nom, cadrage: '50% 35%', sizes: '(max-width: 760px) 46vw, 24vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
        <figcaption><strong>${x.nom}</strong> · ${x.club}<span>${x.texte}</span></figcaption>
      </figure>`)}
    </div>
  </div>
</section>

<section class="camps-bandeau" id="camps" data-camp="${premier.date}">
  ${c.media({ nom: premier.image, alt: 'Photo de groupe des jeunes joueurs et des coachs d’un camp Success Secret', cadrage: '50% 55%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
  <div class="conteneur camps-encart">
    <div>
      <p class="sur">${c.t('accueil.camps.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('accueil.camps.titre')}</h2>
      <p class="camps-prochain"><span>${c.t('accueil.camps.prochain')}</span> <strong>${premier.nom}</strong></p>
      <p class="camps-date">${premier.jour} · ${premier.lieu} <span class="camp-compte" data-compte hidden></span></p>
      <p class="camps-texte">${premier.texte} ${c.t('accueil.camps.tarif')}.</p>
      <p class="actions">${c.lien('reserver', { ancre: 'reservation', params: `offre=camp-${premier.cle}`, classe: 'bouton', texte: c.t('accueil.camps.inscrire'), attrs: `aria-label="${c.s('accueil.camps.inscrire')} : ${premier.nom}"` })}</p>
    </div>
    <p class="camps-ensuite" data-camp="${second.date}"><span>${c.t('accueil.camps.ensuite')}</span> <strong>${second.nom}</strong> · ${second.jour} <span class="camp-compte" data-compte hidden></span> ${c.lien('reserver', { ancre: 'reservation', params: `offre=camp-${second.cle}`, classe: 'lien-fleche', texte: c.t('accueil.camps.inscrire'), attrs: `aria-label="${c.s('accueil.camps.inscrire')} : ${second.nom}"` })}</p>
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
