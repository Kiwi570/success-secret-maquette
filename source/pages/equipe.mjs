/* L'équipe : grand titre, bande de portraits, puis co-fondateurs, spécialistes et coachs. */
import { html } from '../../outils/gabarit.mjs';
import { appel } from '../gabarits/composants.mjs';

export const page = { cle: 'equipe', fichier: 'equipe', imagePartage: 'equipe-ouverture-1280.webp' };

export default (c) => {
  const e = c.donnees.equipe;
  const tous = [...e.fondateurs, ...e.specialistes, ...e.coachs];
  return html`
<section class="tete-equipe" id="debut">
  <div class="conteneur">
    <div>
      <p class="sur" data-anime>${c.t('equipe.tete.sur')}</p>
      <h1 data-anime="lignes">${c.t('equipe.tete.titre1')} ${c.t('equipe.tete.titre2')} <em>${c.t('equipe.tete.titre3')}</em></h1>
    </div>
    <div data-anime>
      <p class="intro masque-ecran-bas masque-petit">${c.t('equipe.tete.texte')}</p>
      <p class="actions">${c.lien('contact', { ancre: 'message', params: 'sujet=autre', classe: 'bouton', texte: c.t('equipe.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="tete-info" data-info-cle>${c.t('equipe.tete.info')}</p>
    </div>
  </div>
  <div class="bande" data-iris-centre data-fx="vitesse" data-fx-force="2">
    ${tous.map((p, i) => c.media({ nom: p.image, alt: p.nom, cadrage: '50% 28%', priorite: i < 5, sizes: '210px' }))}
  </div>
</section>

<section class="section clair" id="fondateurs">
  <div class="conteneur">
    <p class="sur">${c.t('equipe.fondateurs.sur')}</p>
    <h2 class="h2 phrase" data-anime="lignes">${c.t('equipe.fondateurs.titre')}</h2>
    <ul class="fondateurs" data-anime="cascade">
      ${e.fondateurs.map((p) => html`<li class="fondateur">
        ${c.media({ nom: p.image, alt: p.nom, cadrage: '50% 30%', sizes: '(max-width: 860px) 150px, 30vw' })}
        <h3>${p.nom}</h3><p class="role">${p.role}</p><p>${p.texte}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="section" id="specialistes">
  <div class="conteneur">
    <p class="sur">${c.t('equipe.specialistes.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('equipe.specialistes.titre')}</h2>
    <ul class="specialistes" data-anime="cascade">
      ${e.specialistes.map((p) => html`<li class="specialiste">${c.media({ nom: p.image, alt: p.nom, cadrage: '50% 30%', sizes: '120px' })}<div><h3>${p.nom}</h3><p>${p.role}</p></div></li>`)}
    </ul>
  </div>
</section>

<section class="section" id="coachs" style="padding-top:0">
  <div class="conteneur grille-2" style="align-items:start">
    <div>
      <p class="sur">${c.t('equipe.coachs.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('equipe.coachs.titre')}</h2>
      <ul class="coachs" style="grid-template-columns:repeat(2,minmax(0,1fr))" data-anime="cascade">
        ${e.coachs.map((p) => html`<li class="coach">${c.media({ nom: p.image, alt: `Coach ${p.nom}`, cadrage: '50% 30%', sizes: '(max-width: 760px) 44vw, 22vw' })}<h3>${p.nom}</h3><p>${p.role}</p></li>`)}
      </ul>
    </div>
    ${c.media({ nom: 'equipe-ouverture', alt: 'Un coach Success Secret marche sur le terrain sous un ciel bleu', cadrage: '50% 40%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="parallaxe" style="aspect-ratio:4/5.4;position:sticky;top:calc(var(--entete-h) + 24px)"' })}
  </div>
</section>

${appel(c, { cle: 'equipe', visuel: c.media({ nom: 'camp-printemps', alt: 'Jeunes joueurs et coachs réunis sur le terrain synthétique', cadrage: '50% 50%', sizes: '100vw', classe: 'appel-fond', attrs: 'data-fx="zoom"' }), action: { page: 'reserver', ancre: 'reservation', params: 'offre=groupe' }, contact: { page: 'contact', ancre: 'message' } })}
`;
};
