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
    <h2 class="h2" data-anime="lignes">${c.t(`${cle}.fin.titre`)}</h2>
    <p class="intro" data-anime>${c.t(`${cle}.fin.texte`)}</p>
    <p class="actions" data-anime>
      ${c.lien(action.page, { ancre: action.ancre, params: action.params || '', classe: 'bouton', texte: c.t(`${cle}.fin.action`), attrs: 'data-survol="magnetique"' })}
      ${c.lien(contact.page, { ancre: contact.ancre, classe: 'bouton bouton--contour', texte: c.t(`${cle}.fin.contact`) })}
    </p>
  </div>
</section>`;
}
