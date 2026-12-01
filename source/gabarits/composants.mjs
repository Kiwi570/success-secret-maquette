/* Composants propres à Success Secret : roue du succès, carte de formule, appel final. */
import { html, brut } from '../../outils/gabarit.mjs';

/* Roue du succès : six segments aux couleurs du client, le S au centre (data-effet="roue" posé par la page). */
export function roue(c, { coeur = '', attrs = '', prefixe = '' } = {}) {
  const pid = `arc-${c.page.cle}${prefixe}`;
  const b = c.donnees.bilans;
  const R = 200, r = 128, n = b.length;
  const pt = (a, rr) => [Math.cos(a) * rr, Math.sin(a) * rr].map((x) => x.toFixed(2));
  const seg = (i) => {
    const a0 = (i / n) * Math.PI * 2 - Math.PI / 2 + 0.012, a1 = ((i + 1) / n) * Math.PI * 2 - Math.PI / 2 - 0.012;
    const [x0, y0] = pt(a0, R), [x1, y1] = pt(a1, R), [x2, y2] = pt(a1, r), [x3, y3] = pt(a0, r);
    return `M${x0} ${y0} A${R} ${R} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r} ${r} 0 0 0 ${x3} ${y3} Z`;
  };
  const arc = (i) => {
    const am = ((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2, rm = (R + r) / 2 - 6;
    const bas = Math.sin(am) > 0.2;
    const a0 = am - 0.52, a1 = am + 0.52;
    const [x0, y0] = pt(bas ? a1 : a0, rm), [x1, y1] = pt(bas ? a0 : a1, rm);
    return `M${x0} ${y0} A${rm} ${rm} 0 0 ${bas ? 0 : 1} ${x1} ${y1}`;
  };
  return html`<div class="roue" ${brut(attrs)}>
  <svg viewBox="-215 -215 430 430" aria-hidden="true" focusable="false">
    <defs>${b.map((x, i) => brut(`<path id="${pid}-${i}" d="${arc(i)}"/>`))}</defs>
    <g class="roue-rotation">${b.map((x, i) => brut(`<g class="roue-segment" data-i="${i}"><path d="${seg(i)}" fill="${x.couleur}"/><text class="roue-texte" text-anchor="middle" dy="${Math.sin(((i + 0.5) / n) * Math.PI * 2 - Math.PI / 2) > 0.2 ? 13 : 0}"><textPath href="#${pid}-${i}" startOffset="50%">${x.nom.toUpperCase()}</textPath></text></g>`))}</g>
  </svg>
  <div class="roue-coeur" ${brut(coeur)}><img src="/assets/images/logo.svg" alt="" width="40" height="52"></div>
  <span class="roue-repere" aria-hidden="true"></span>
</div>`;
}

export function formule(c, f, { offre = false } = {}) {
  return html`<li class="${offre ? 'offre' : 'formule'}${f.populaire ? (offre ? ' offre--elite' : ' formule--populaire') : ''}">
  ${f.populaire ? html`<span class="badge">${c.t('accueil.formules.populaire')}</span>` : ''}
  <h3>${f.nom}</h3>
  <p class="formule-prix"><strong data-prix>${f.prix}</strong><span>${f.unite}</span></p>
  <p>${f.detail}</p>
  <p class="formule-duree">${f.duree}</p>
  ${c.lien('reserver', { ancre: 'reservation', params: `offre=abo-${f.cle}`, classe: 'bouton', texte: c.t('accueil.formules.choisir'), attrs: `aria-label="${c.s('accueil.formules.choisir')} : ${f.nom}"` })}
</li>`;
}

/* Appel final court : titre, texte, deux actions. visuel : fragment (sphères, roue, photo). */
export function appel(c, { cle, visuel = '', action = { page: 'reserver', ancre: 'reservation' }, contact = { page: 'contact', ancre: 'message' } }) {
  return html`<section class="section appel-court nuit" id="fin">
  ${visuel}
  <div class="conteneur">
    <p class="sur">${c.t('commun.actionEntete')}</p>
    <h2 class="h2 phrase-auto" data-anime="lignes">${c.t(`${cle}.fin.titre`)}</h2>
    <p class="intro" data-anime>${c.t(`${cle}.fin.texte`)}</p>
    <p class="actions" data-anime>
      ${c.lien(action.page, { ancre: action.ancre, params: action.params || '', classe: 'bouton', texte: c.t(`${cle}.fin.action`), attrs: 'data-survol="magnetique"' })}
      ${c.lien(contact.page, { ancre: contact.ancre, classe: 'bouton bouton--contour', texte: c.t(`${cle}.fin.contact`) })}
    </p>
  </div>
</section>`;
}

/* « Par où commencer ? » : trois questions, une recommandation (les cartes sont toutes dans la page ;
   le JavaScript n'en montre qu'une, sans JavaScript elles restent toutes lisibles). */
export function guide(c, { id = 'guide' } = {}) {
  const T = c.donnees['tarifs-tests'].prix;
  const q = (nom, cle, options) => html`<fieldset class="guide-q" data-q="${nom}"><legend>${c.t(`accueil.guide.${cle}`)}</legend><div class="guide-choix">${options.map(([v, k], i) => html`<label><input type="radio" name="${id}-${nom}" value="${v}"${i === 0 ? brut(' checked') : ''}><span>${c.t(`accueil.guide.${k}`)}</span></label>`)}</div></fieldset>`;
  const carte = (cle, titre, texte, prix, params, action) => html`<article class="guide-reco" data-reco="${cle}">
    <p class="guide-pour">${c.t('accueil.guide.pour')}</p>
    <h3>${c.t(`accueil.guide.${titre}`)}</h3>
    ${prix ? html`<p class="guide-prix" data-prix>${prix}</p>` : ''}
    <p>${c.t(`accueil.guide.${texte}`)}</p>
    ${c.lien(action === 'contact' ? 'contact' : 'reserver', { ancre: action === 'contact' ? 'message' : 'reservation', params, classe: 'bouton', texte: c.t(`accueil.guide.${action === 'contact' ? 'demander' : 'reserver'}`), attrs: 'data-guide-lien' })}
  </article>`;
  return html`<div class="guide" data-guide data-prix-solo='${brut(JSON.stringify({ kids: T.kids.solo, junior: T.junior.solo, adultes: T.adultes.solo }))}' data-prix-club='${brut(JSON.stringify({ kids: T.kids.club, junior: T.junior.club, adultes: T.adultes.club }))}'>
  <form class="guide-questions" action="#" data-anime="cascade">
    ${q('qui', 'q1', [['joueur', 'r1a'], ['parent', 'r1b'], ['club', 'r1c']])}
    ${q('age', 'q2', [['kids', 'r2a'], ['junior', 'r2b'], ['adultes', 'r2c']])}
    ${q('but', 'q3', [['point', 'r3a'], ['technique', 'r3b'], ['lecture', 'r3c'], ['camp', 'r3d']])}
  </form>
  <div class="guide-resultat" aria-live="polite">
    ${carte('point', 'pointTitre', 'pointTexte', `dès ${T.kids.solo} CHF`, 'offre=bilan-physique', 'reserver')}
    ${carte('technique', 'techTitre', 'techTexte', 'dès 60 CHF', 'offre=groupe', 'reserver')}
    ${carte('lecture', 'lectureTitre', 'lectureTexte', '80 CHF', 'offre=bilan-neurotracker', 'reserver')}
    ${carte('camp', 'campTitre', 'campTexte', '', 'offre=camp-winter', 'reserver')}
    ${carte('club', 'clubTitre', 'clubTexte', `dès ${T.kids.club} CHF par joueur`, 'sujet=club', 'contact')}
  </div>
</div>`;
}

/* Mini-jeu « Suivez les trois sphères », avec trois niveaux et l'évaluation au bout. */
export function jeu(c, { id = 'jeu' } = {}) {
  return html`<div class="demo" data-demo data-consigne="${c.s('cognitif.demo.consigne')}" data-suivre="${c.s('cognitif.demo.suivre')}" data-trouver="${c.s('cognitif.demo.trouver')}" data-resultat="${c.s('cognitif.demo.resultat')}" data-relancer="${c.s('cognitif.demo.relancer')}">
  <div>
    <p class="sur">${c.t('accueil.jeu.sur')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('accueil.jeu.titre')}</h2>
    <p class="intro" data-anime>${c.t('accueil.jeu.texte')}</p>
    <fieldset class="demo-niveaux"><legend>${c.t('accueil.jeu.niveau')}</legend>
      ${[['1', 'n1'], ['2', 'n2'], ['3', 'n3']].map(([v, k], i) => html`<label><input type="radio" name="${id}-niveau" value="${v}"${i === 0 ? brut(' checked') : ''}><span>${c.t(`accueil.jeu.${k}`)}</span></label>`)}
    </fieldset>
    <div class="demo-suite" data-demo-suite>
      <p class="demo-apres">${c.t('accueil.jeu.apres')}</p>
      <ul class="puces-prix">
        <li><span>${c.t('accueil.jeu.e1')} · 1 h</span><strong data-prix>80 CHF</strong></li>
        <li><span>${c.t('accueil.jeu.e2')} · 1 h</span><strong data-prix>100 CHF</strong></li>
      </ul>
      ${c.lien('reserver', { ancre: 'reservation', params: 'offre=bilan-neurotracker', classe: 'bouton', texte: c.t('accueil.jeu.action') })}
    </div>
  </div>
  <div class="demo-terrain" data-visuel role="group" aria-label="${c.s('cognitif.demo.region')}" data-effet="demo-neurotracker" data-grille="manipuler">
    ${Array.from({ length: 8 }, (_, i) => html`<button type="button" class="demo-sphere" aria-label="${c.s('cognitif.demo.sphere', { n: i + 1 })}" style="left:${15 + (i % 4) * 23}%;top:${30 + Math.floor(i / 4) * 38}%"></button>`)}
    <p class="demo-etat" data-demo-etat aria-live="polite">${c.t('commun.demo')}</p>
    <p class="demo-chrono" data-demo-chrono aria-hidden="true"></p>
    <button type="button" class="bouton demo-lancer" data-demo-lancer>${c.t('cognitif.demo.lancer')}</button>
  </div>
</div>`;
}

/* Formules en comparateur : une ligne par formule, le total sur l'engagement calculé. */
export function comparateur(c) {
  const F = c.donnees.formules;
  const fr = (n) => new Intl.NumberFormat('fr-CH').format(n).replace(/[  '’]/g, ' ');
  const lignes = {
    starter: { groupe: '4 par mois', centre: 'non inclus', cognitif: 'non inclus', mois: 6, frais: 0 },
    elite: { groupe: '8 par mois', centre: 'non inclus', cognitif: 'Évaluation Senaptec offerte', mois: 6, frais: 0 },
    senaptec: { groupe: 'non inclus', centre: '4 par mois', cognitif: 'Senaptec, après une première évaluation', mois: 6, frais: 0 },
    neurotracker: { groupe: 'non inclus', centre: 'non inclus', cognitif: 'NeuroTracker suivi par un coach certifié', mois: 12, frais: 15 },
  };
  const L = (k) => c.s(`accueil.formules.${k}`);
  return html`<div class="comparateur" data-anime="cascade">
  <table>
    <caption class="visuellement-cache">${c.t('accueil.formules.caption')}</caption>
    <thead><tr><th scope="col">${L('colFormule')}</th><th scope="col">${L('colPrix')}</th><th scope="col">${L('colGroupe')}</th><th scope="col">${L('colCentre')}</th><th scope="col">${L('colCognitif')}</th><th scope="col">${L('colEngagement')}</th><th scope="col">${L('colTotal')}</th><th scope="col"><span class="visuellement-cache">${L('choisir')}</span></th></tr></thead>
    <tbody>${F.map((f) => { const l = lignes[f.cle]; return html`<tr class="${f.populaire ? 'populaire' : ''}">
      <th scope="row">${f.populaire ? html`<span class="badge">${c.t('accueil.formules.populaire')}</span>` : ''}${f.nom}</th>
      <td data-label="${L('colPrix')}"><strong data-prix>${f.prix} CHF</strong></td>
      <td data-label="${L('colGroupe')}">${l.groupe}</td>
      <td data-label="${L('colCentre')}">${l.centre}</td>
      <td data-label="${L('colCognitif')}">${l.cognitif}</td>
      <td data-label="${L('colEngagement')}">${l.mois} mois${l.frais ? ` + ${l.frais} CHF de lunettes 3D` : ''}</td>
      <td data-label="${L('colTotal')}" data-prix>${fr(f.prix * l.mois + l.frais)} CHF</td>
      <td>${c.lien('reserver', { ancre: 'reservation', params: `offre=abo-${f.cle}`, classe: 'bouton', texte: c.t('accueil.formules.choisir'), attrs: `aria-label="${L('choisir')} : ${f.nom}"` })}</td>
    </tr>`; })}</tbody>
  </table>
</div>`;
}
