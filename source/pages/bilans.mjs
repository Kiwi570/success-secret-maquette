/* Les bilans : la roue en très grand, puis les six rayons, chacun dans sa composition. */
import { html, brut } from '../../outils/gabarit.mjs';
import { roue, guide } from '../gabarits/composants.mjs';

export const page = { cle: 'bilans', fichier: 'les-bilans', imagePartage: 'bilan-postural-1024.webp' };

export default (c) => {
  const b = c.donnees.bilans, T = c.donnees['tarifs-tests'];
  const bilan = (k) => b.find((x) => x.cle === k);
  const num = (k) => String(b.findIndex((x) => x.cle === k) + 1).padStart(2, '0');
  const lienBilan = (x) => c.lien('reserver', { ancre: 'reservation', params: `offre=bilan-${x.service}`, classe: 'bouton', texte: c.t('bilans.reserver'), attrs: `aria-label="${c.s('bilans.reserver')} : ${x.nom}"` });
  const texteBilan = (x) => html`
      <p class="chapitre-num">${num(x.cle)} · ${c.t('bilans.chapitre')} ${x.nom.toLowerCase()}</p>
      <h2 class="h2" data-anime="lignes">${x.nom}</h2>
      <p class="intro" data-anime>${x.texte}</p>
      <ul class="points" data-anime="cascade">${x.points.map((p) => html`<li>${p}</li>`)}</ul>
      ${x.prix ? html`<p class="chapitre-prix" data-prix>${x.prix}</p>` : ''}
      <p class="actions">${lienBilan(x)}</p>`;
  const P = bilan('postural'), PH = bilan('physique'), TE = bilan('technique'), TA = bilan('tactique'), M = bilan('mental'), PE = bilan('personnalite');
  return html`
<section class="tete-roue" id="debut">
  <div>
    <p class="sur" data-anime>${c.t('bilans.tete.sur')}</p>
    <h1 data-anime="lignes">${c.t('bilans.tete.titre1')} <em>${c.t('bilans.tete.titre2')}</em></h1>
    <p class="intro masque-ecran-bas masque-petit" data-anime>${c.t('bilans.tete.texte')}</p>
    <div data-anime>
      <p class="actions">${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-postural', classe: 'bouton', texte: c.t('bilans.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="tete-info" data-info-cle>${c.t('bilans.tete.info')}</p>
    </div>
  </div>
  ${roue(c, { attrs: 'data-effet="roue" data-roue-manip data-roue-ancres data-grille="manipuler"', coeur: 'data-iris-centre="disque"' })}
</section>

<nav class="sommaire-bilans" data-sommaire aria-label="${c.s('bilans.sommaire')}">
  <ul>${b.map((x) => html`<li><a href="#${x.cle}" data-sans-transition style="--c:${x.couleur}">${x.nom}</a></li>`)}</ul>
</nav>

<section class="section chapitre" id="postural" style="--c:${P.couleur}">
  <div class="conteneur grille-2">
    ${c.media({ nom: P.image, alt: 'Jambes équipées de marqueurs devant une mire graduée, pendant un bilan postural', cadrage: '50% 50%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau" style="aspect-ratio:16/11"' })}
    <div>${texteBilan(P)}</div>
  </div>
</section>

<section class="section clair chapitre" id="physique" style="--c:${PH.couleur}">
  <div class="conteneur">
    <div class="grille-2">
      <div>${texteBilan(PH)}</div>
      ${c.media({ nom: PH.image, alt: 'Un joueur s’élance entre les cellules de chronométrage d’un test de sprint', cadrage: '55% 50%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="parallaxe" style="aspect-ratio:3/2.2"' })}
    </div>
    <h3 class="sur" style="margin-top:64px">${c.t('bilans.tests.titre')}</h3>
    <ol class="tests-grille" data-anime="cascade">
      ${c.donnees.tests.map((x, i) => html`<li><i>${String(i + 1).padStart(2, '0')}</i><b>${x.nom}</b><span>${x.mesure}</span></li>`)}
    </ol>
    <div class="tests-photos" data-anime="cascade">
      ${c.media({ nom: 'test-detente', alt: 'Un joueur saute pour toucher la toise pendant le test de détente verticale', sizes: '(max-width: 560px) 46vw, 30vw' })}
      ${c.media({ nom: 'test-agilite', alt: 'Test d’agilité entre les piquets, sous le regard des autres joueurs', sizes: '(max-width: 560px) 46vw, 30vw' })}
      ${c.media({ nom: 'test-cellule', alt: 'Cellule de chronométrage posée au bord du terrain', sizes: '30vw' })}
    </div>
    <div class="grille-tarifs" id="tarifs" data-grille-tarifs data-effet="grille-tarifs" data-prix='${brut(JSON.stringify(T.prix))}'>
      <div>
        <p class="sur">${c.t('bilans.grille.sur')}</p>
        <h3 class="h2" style="font-size:clamp(1.8rem,1.2rem + 2vw,3rem);text-transform:uppercase">${c.t('bilans.grille.titre')}</h3>
        <fieldset class="choix"><legend>${c.t('bilans.grille.categorie')}</legend>
          ${T.categories.map((x) => html`<button type="button" data-categorie="${x.cle}" data-nom="${x.nom}" aria-pressed="${x.cle === 'junior' ? 'true' : 'false'}">${x.nom}<small>${x.ages}</small></button>`)}
        </fieldset>
        <fieldset class="choix"><legend>${c.t('bilans.grille.formule')}</legend>
          ${T.formules.map((x) => html`<button type="button" data-formule="${x.cle}" data-nom="${x.nom}" aria-pressed="${x.cle === 'solo' ? 'true' : 'false'}">${x.nom}<small>${x.detail}</small></button>`)}
        </fieldset>
      </div>
      <div class="grille-prix">
        <p data-grille-detail>Junior · Solo</p>
        <strong data-grille-prix aria-live="polite">${T.prix.junior.solo}</strong>
        <p>${c.t('bilans.grille.par')}</p>
        <table class="tableau-prix">
          <caption>${c.t('bilans.grille.tableau')}</caption>
          <thead><tr><th scope="col"></th>${T.formules.map((f) => html`<th scope="col">${f.nom}</th>`)}</tr></thead>
          <tbody>${T.categories.map((k) => html`<tr><th scope="row">${k.nom}</th>${T.formules.map((f) => html`<td data-c="${k.cle}" data-f="${f.cle}"${k.cle === 'junior' && f.cle === 'solo' ? brut(' class="actif"') : ''}>${T.prix[k.cle][f.cle]}</td>`)}</tr>`)}</tbody>
        </table>
        <p style="margin-top:20px">${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-physique', classe: 'bouton', texte: c.t('bilans.grille.action'), attrs: 'data-grille-lien' })}</p>
      </div>
    </div>
  </div>
</section>

<section class="section chapitre" id="technique" style="--c:${TE.couleur}">
  <div class="conteneur grille-2 chapitre--inverse">
    ${c.media({ nom: TE.image, alt: 'Un joueur en maillot Success Secret conduit le ballon pendant une séance technique', cadrage: '50% 45%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="vitesse"' })}
    <div>${texteBilan(TE)}</div>
  </div>
</section>

<section class="chapitre-large chapitre" id="tactique" style="--c:${TA.couleur}">
  ${c.media({ nom: TA.image, alt: 'Analyse vidéo d’un match sur grand écran, dans une salle sombre', cadrage: '60% 35%', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="12"' })}
  <div class="encart"><div>${texteBilan(TA)}</div></div>
</section>

<section class="section chapitre" id="mental" style="--c:${M.couleur}">
  <div class="conteneur grille-2">
    ${c.media({ nom: M.image, alt: 'Séance d’entraînement cognitif avec lunettes 3D au Success Center', cadrage: '50% 30%', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' })}
    <div>${texteBilan(M)}<p style="margin-top:18px">${c.lien('cognitif', { classe: 'lien-fleche', texte: c.t('accueil.cognitif.lien') })}</p></div>
  </div>
</section>

<section class="section clair chapitre" id="personnalite" style="--c:${PE.couleur}">
  <div class="conteneur personnalite">
    ${c.media({ nom: PE.image, alt: 'Un coach et un jeune joueur côte à côte, sourires, au bord du terrain', cadrage: '50% 30%', sizes: '260px', attrs: 'data-fx="zoom"' })}
    <div>${texteBilan(PE)}</div>
  </div>
</section>

<section class="section clair" id="fin">
  <div class="conteneur commencer">
    <div>
      <p class="sur">${c.t('accueil.guide.sur')}</p>
      <h2 class="h2" data-anime="lignes">${c.t('bilans.fin.titre')}</h2>
      <p class="intro" data-anime>${c.t('bilans.fin.texte')}</p>
    </div>
    ${guide(c, { id: 'guide-bilans' })}
  </div>
</section>
`;
};
