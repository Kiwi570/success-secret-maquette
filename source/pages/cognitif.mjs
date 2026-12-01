/* Coaching cognitif : écran partagé et prix en très grand, NeuroTracker, mini-jeu, Senaptec, tarifs. */
import { html } from '../../outils/gabarit.mjs';
import { appel } from '../gabarits/composants.mjs';

export const page = { cle: 'cognitif', fichier: 'coaching-cognitif', imagePartage: 'cognitif-ouverture-1280.webp' };

export default (c) => {
  const f = c.donnees.formules, km = c.donnees.temoignages.find((x) => x.nom === 'Kevin Martin');
  return html`
<section class="tete-partagee" id="debut">
  <div class="tete-texte">
    <p class="sur" data-anime>${c.t('cognitif.tete.sur')}</p>
    <h1 data-anime="lignes">${c.t('cognitif.tete.titre1')} <em>${c.t('cognitif.tete.titre2')}</em></h1>
    <p class="intro masque-ecran-bas masque-petit" data-anime>${c.t('cognitif.tete.texte')}</p>
    <div data-anime>
      <p class="actions">${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-neurotracker', classe: 'bouton', texte: c.t('cognitif.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="prix-geant" data-info-cle><strong data-prix>${c.t('cognitif.tete.prix')}</strong><span>CHF<br>${c.t('cognitif.tete.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'cognitif-ouverture', alt: 'Un joueur, lunettes 3D sur les yeux, pendant une séance NeuroTracker', cadrage: '45% 30%', priorite: true, sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"' })}
</section>

<section class="section neuro" id="neurotracker">
  <div class="conteneur grille-2">
    <div>
      <p class="sur">${c.t('cognitif.neuro.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('cognitif.neuro.titre')}</h2>
      <p class="intro" data-anime>${c.t('cognitif.neuro.texte')}</p>
      <h3 style="margin-top:28px;font-size:1rem;text-transform:uppercase;letter-spacing:.12em;color:var(--texte-doux)">${c.t('cognitif.neuro.benefices')}</h3>
      <ol class="benefices" data-anime="cascade">
        <li>${c.t('cognitif.neuro.b1')}</li><li>${c.t('cognitif.neuro.b2')}</li><li>${c.t('cognitif.neuro.b3')}</li><li>${c.t('cognitif.neuro.b4')}</li><li>${c.t('cognitif.neuro.b5')}</li>
      </ol>
    </div>
    ${c.media({ nom: 'cognitif-ecran', alt: 'Le coach montre les sphères du NeuroTracker à deux jeunes joueurs', cadrage: '38% 40%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="section clair" id="jeu">
  <div class="conteneur demo" data-demo data-consigne="${c.s('cognitif.demo.consigne')}" data-suivre="${c.s('cognitif.demo.suivre')}" data-trouver="${c.s('cognitif.demo.trouver')}" data-resultat="${c.s('cognitif.demo.resultat')}" data-relancer="${c.s('cognitif.demo.relancer')}">
    <div>
      <p class="sur">${c.t('cognitif.demo.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('cognitif.demo.titre')}</h2>
      <p class="intro" data-anime>${c.t('cognitif.demo.texte')}</p>
    </div>
    <div class="demo-terrain" data-visuel role="group" aria-label="${c.s('cognitif.demo.region')}" data-effet="demo-neurotracker">
      ${Array.from({ length: 8 }, (_, i) => html`<button type="button" class="demo-sphere" aria-label="${c.s('cognitif.demo.sphere', { n: i + 1 })}" style="left:${15 + (i % 4) * 23}%;top:${30 + Math.floor(i / 4) * 38}%"></button>`)}
      <p class="demo-etat" data-demo-etat aria-live="polite">${c.t('commun.demo')}</p>
      <button type="button" class="bouton demo-lancer" data-demo-lancer>${c.t('cognitif.demo.lancer')}</button>
    </div>
  </div>
</section>

<section class="section" id="senaptec">
  <div class="conteneur grille-2 chapitre--inverse">
    ${c.media({ nom: 'cognitif-senaptec', alt: 'Test visuel au Success Center, un œil caché par une palette', cadrage: '60% 35%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="parallaxe"' })}
    <div>
      <p class="sur">${c.t('cognitif.senaptec.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('cognitif.senaptec.titre')}</h2>
      <p class="intro" data-anime>${c.t('cognitif.senaptec.texte')}</p>
      <ul class="puces-prix" data-anime="cascade">
        <li><span>Évaluation Senaptec · 1 h</span><strong data-prix>100 CHF</strong></li>
        <li><span>Abo Senaptec · 6 mois</span><strong data-prix>98 CHF / mois</strong></li>
      </ul>
      <p class="actions">${c.lien('reserver', { ancre: 'reservation', params: 'offre=senaptec', classe: 'bouton', texte: c.t('cognitif.senaptec.action') })}</p>
    </div>
  </div>
</section>

<section class="section clair" id="tarifs">
  <div class="conteneur">
    <p class="sur">${c.t('cognitif.tarifs.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('cognitif.tarifs.titre')}</h2>
    <ul class="tarifs-cartes" data-anime="cascade">
      <li><h3>Évaluation NeuroTracker</h3><strong data-prix>80 CHF</strong><p>1 h, sur demande</p>${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-neurotracker', classe: 'lien-fleche', texte: c.t('cognitif.tarifs.demander'), attrs: 'aria-label="Demander l’évaluation NeuroTracker"' })}</li>
      <li><h3>Évaluation Senaptec</h3><strong data-prix>100 CHF</strong><p>1 h</p>${c.lien('reserver', { ancre: 'reservation', params: 'offre=senaptec', classe: 'lien-fleche', texte: c.t('cognitif.tarifs.reserver'), attrs: 'aria-label="Réserver l’évaluation Senaptec"' })}</li>
      ${f.filter((x) => x.cle === 'neurotracker' || x.cle === 'senaptec').map((x) => html`<li><h3>${x.nom}</h3><strong data-prix>${x.prix} CHF</strong><p>par mois · ${x.duree.toLowerCase()}</p><p>${x.detail}</p>${c.lien('reserver', { ancre: 'reservation', params: `offre=abo-${x.cle}`, classe: 'lien-fleche', texte: c.t('cognitif.tarifs.reserver'), attrs: `aria-label="${c.s('cognitif.tarifs.reserver')} : ${x.nom}"` })}</li>`)}
    </ul>
    <div class="temoin-ligne" data-anime>
      ${c.media({ nom: km.image, alt: km.nom, cadrage: '55% 30%', sizes: '96px' })}
      <p><strong>${km.nom}</strong> · ${km.club}<br>${c.t('cognitif.temoin.texte')}</p>
    </div>
  </div>
</section>

${appel(c, { cle: 'cognitif', visuel: html`<canvas class="appel-spheres" data-spheres data-effet="spheres" aria-hidden="true"></canvas>`, action: { page: 'reserver', ancre: 'reservation', params: 'offre=bilan-neurotracker' } })}
`;
};
