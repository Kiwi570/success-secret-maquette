/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile.
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const autres = c.alternatives(cle);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
${autres.length > 1 ? autres.map((a) => html`<link rel="alternate" hreflang="${a.l}" href="${c.abs(a.url)}">\n`) : ''}${autres.length > 1 ? html`<link rel="alternate" hreflang="x-default" href="${c.abs(c.alternatives(cle)[0].url)}">` : ''}
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="${c.l === 'fr' ? 'fr_FR' : c.l === 'en' ? 'en_GB' : c.l}">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  const autreLangue = c.alternatives(c.page.cle).filter((a) => a.l !== c.l);
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" aria-label="${c.site.nom}, accueil" data-libelle="${c.libelle('accueil')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo-clair.svg" alt="" width="28" height="36"><span>${c.site.nom}</span>
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil' && k !== (c.site.actionEntete && c.site.actionEntete.page)).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      ${autreLangue.map((a) => html`<a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}" aria-label="${c.s('commun.langueAutre')}">${a.l}</a>`)}
      ${c.site.actionEntete ? html`<a class="bouton" href="${c.url(c.site.actionEntete.page, c.site.actionEntete.ancre || '')}" data-libelle="${c.libelle(c.site.actionEntete.page)}">${c.t('commun.actionEntete')}</a>` : ''}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p class="menu-action">${c.lien('reserver', { classe: 'bouton', texte: c.t('commun.actionEntete') })}</p>
  <p class="menu-contact">${c.t('commun.ecrire')} <span class="email-texte">${c.site.contact.email}</span></p>
  ${autreLangue.map((a) => html`<p><a class="entete-langue" href="${a.url}" hreflang="${a.l}" lang="${a.l}" data-langue="${a.l}">${c.s('commun.langueAutre')}</a></p>`)}
</div>`;
}

function pied(c) {
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-haut">
    <p class="pied-devise" aria-hidden="true">Believe in <em>success.</em></p>
    ${c.lien('reserver', { classe: 'bouton', texte: c.t('commun.actionEntete') })}
  </div>
  <div class="conteneur pied-grille">
    <div>
      <p class="pied-marque"><img src="/assets/images/logo-clair.svg" alt="" width="22" height="28"><strong>${c.site.nom}</strong></p>
      <p>${c.t('commun.piedTexte')}</p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <p><strong>${c.t('commun.sommaire')}</strong></p>
      <ul>${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div>
      <p><strong>${c.t('commun.contact')}</strong></p>
      <p>${c.t('commun.ecrire')}<br><span class="email-texte">${c.site.contact.email}</span></p>
      <p>${c.site.contact.lieu}<br>${c.site.contact.adresse}</p>
    </div>
    <div>
      <p><strong>${c.t('commun.suivre')}</strong></p>
      <ul>${c.site.reseaux.map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a></li>`)}</ul>
    </div>
  </div>
  <div class="conteneur pied-bas">
    <p>${c.t('commun.mentions')}</p>
    <p>${c.t('commun.maquette')}</p>
    <p><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></p>
  </div>
</footer>`;
}

function barre(c) {
  const a = c.site.actionEntete;
  return html`<div data-barre-fixe>
  ${c.lien('contact', { classe: 'bouton bouton--contour', texte: c.t('commun.contact') })}
  ${a ? html`<a class="bouton" href="${c.url(a.page, a.ancre || '')}" data-libelle="${c.libelle(a.page)}">${c.t('commun.actionEntete')}</a>` : ''}
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-clair.svg" alt="" width="56" height="56"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <canvas class="ouverture-spheres" data-audit-ignorer></canvas>
  <svg class="ouverture-logo" viewBox="25 15 510 660" width="72" height="93" data-ouverture-objet><path class="logo-piece logo-piece--1" d="M 217.387 21.285 C 214.020 23.220, 37.246 199.164, 36.065 201.756 C 35.479 203.042, 35 205.749, 35 207.771 C 35 211.281, 36.805 213.247, 74.750 251.059 C 96.613 272.844, 165.840 341.818, 228.588 404.334 L 342.676 518 347.560 518 L 352.444 518 372.222 498.222 L 392 478.444 392.004 473.972 L 392.008 469.500 263.268 340.803 C 192.460 270.020, 134.128 211.212, 133.640 210.119 C 131.152 204.543, 132.184 203.307, 175.504 159.996 L 217.009 118.500 222.001 118.500 L 226.994 118.500 286.747 178.013 C 396.054 286.881, 390.930 282, 395.901 282 C 399.457 282, 400.788 281.412, 403.600 278.600 L 407 275.200 406.995 238.350 C 406.990 205.024, 406.823 201.236, 405.245 198.740 C 402.995 195.181, 229.208 22.710, 226.316 21.166 C 223.541 19.685, 220.091 19.731, 217.387 21.285"/><path class="logo-piece logo-piece--2" d="M 358.500 21.844 C 352.765 25.570, 321.031 58.402, 320.158 61.512 C 318.434 67.657, 319.674 69.162, 358.721 108.285 C 447.593 197.331, 523.705 271.888, 526.434 272.573 C 529.848 273.430, 535.270 271.044, 537.441 267.730 C 539.520 264.557, 541.008 197.585, 539.127 191.884 C 538.213 189.115, 518.465 168.981, 453.467 104.547 C 360.524 12.411, 365.862 17.061, 358.500 21.844"/><path class="logo-piece logo-piece--3" d="M 217.500 162.417 C 213.090 164.421, 178.296 199.909, 177.466 203.250 C 177.091 204.762, 177.090 207.221, 177.464 208.713 C 177.920 210.531, 220.658 253.794, 307.120 339.963 L 436.095 468.500 436.012 472.500 C 435.966 474.700, 435.383 477.443, 434.715 478.595 C 432.591 482.256, 352.599 560.689, 350.228 561.435 C 344.285 563.303, 344.580 563.572, 260.025 479.398 L 178.260 398 173.852 398 C 168.570 398, 165.286 400.072, 163.394 404.599 C 161.391 409.393, 161.359 474.546, 163.358 479.282 C 164.175 481.220, 199.969 517.589, 253.328 570.699 C 348.124 665.053, 344.948 662.196, 351.323 658.840 C 355.852 656.457, 532.186 480.799, 533.709 477.155 C 534.510 475.238, 534.844 472.568, 534.487 470.943 C 533.951 468.500, 301.820 235.492, 240 175.342 C 225.623 161.354, 223.070 159.887, 217.500 162.417"/><path class="logo-piece logo-piece--4" d="M 36.321 408.613 C 30.058 411.702, 29.897 412.887, 30.214 453.475 L 30.500 489.997 99.500 559.076 C 189.722 649.400, 200.824 660, 205.214 660 C 209.889 660, 211.385 658.815, 230.318 640.113 C 250.534 620.143, 252.455 617.031, 248.715 610.322 C 246.592 606.515, 47.331 409.076, 44.541 408.016 C 41.032 406.681, 40.101 406.749, 36.321 408.613"/></svg>
  <p class="ouverture-nom">${c.site.nom}</p>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
</body>
</html>`;
}
