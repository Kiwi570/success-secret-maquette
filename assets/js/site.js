/* Effets propres à Success Secret. Le socle gère l'ouverture, les transitions, l'en-tête, le menu, les boucles,
   les mesures et la bibliothèque d'effets. Chaque effet propre porte data-effet="nom-du-plan" dans les pages :
   spheres, roue, ballons, grille-tarifs, demo-neurotracker. */
import { demarrer, boucle, etat, versObjet, quand, rafraichir } from './socle/index.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const grand = () => window.matchMedia('(min-width: 761px)').matches;
const souris = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- Sphères du NeuroTracker (canvas 2D, projection 3D) ---------- */
function creerSpheres(n, cibles) {
  let graine = 7;
  const alea = () => ((graine = (graine * 16807) % 2147483647) / 2147483647);
  return Array.from({ length: n }, (_, i) => ({
    x: alea() * 2 - 1, y: alea() * 2 - 1, z: alea() * 2 - 1,
    vx: (alea() - .5) * .22, vy: (alea() - .5) * .22, vz: (alea() - .5) * .22,
    r: .055 + alea() * .05, cible: i < cibles,
  }));
}
function avancer(liste, dt) {
  liste.forEach((s) => {
    s.x += s.vx * dt; s.y += s.vy * dt; s.z += s.vz * dt;
    ['x', 'y', 'z'].forEach((k) => { if (s[k] > 1) { s[k] = 1; s['v' + k] *= -1; } if (s[k] < -1) { s[k] = -1; s['v' + k] *= -1; } });
  });
}
function dessinerSpheres(ctx, w, h, liste, { rotY = 0, rotX = 0, ecart = 1, allume = 1, cx = .5, cy = .5, echelle = .42, alpha = 1, etire = 1.5 } = {}) {
  ctx.clearRect(0, 0, w, h);
  const cyR = Math.cos(rotY), syR = Math.sin(rotY), cxR = Math.cos(rotX), sxR = Math.sin(rotX);
  const base = Math.min(w, h) * echelle;
  const pts = liste.map((s) => {
    let x = s.x * ecart, y = s.y * ecart, z = s.z * ecart;
    const x1 = x * cyR - z * syR, z1 = x * syR + z * cyR;
    const y1 = y * cxR - z1 * sxR, z2 = y * sxR + z1 * cxR;
    const p = 2.6 / (2.6 + z2);
    return { s, X: w * cx + x1 * base * etire * p, Y: h * cy + y1 * base * p, R: s.r * base * p, z: z2 };
  }).sort((a, b) => b.z - a.z);
  pts.forEach(({ s, X, Y, R, z }) => {
    if (R <= .5) return;
    const g = ctx.createRadialGradient(X - R * .35, Y - R * .4, R * .1, X, Y, R);
    const profond = Math.max(.25, Math.min(1, (1.4 - z) / 1.6));
    if (s.cible && allume > 0) {
      g.addColorStop(0, `rgba(242,254,255,${profond * alpha})`); g.addColorStop(.45, `rgba(95,224,240,${profond * alpha})`); g.addColorStop(1, `rgba(17,112,126,${profond * alpha})`);
      ctx.globalAlpha = allume;
      ctx.shadowColor = 'rgba(95,224,240,.55)'; ctx.shadowBlur = R * 1.2;
    } else {
      g.addColorStop(0, `rgba(255,255,255,${.75 * profond * alpha})`); g.addColorStop(.5, `rgba(150,158,200,${.5 * profond * alpha})`); g.addColorStop(1, `rgba(40,46,92,${.35 * profond * alpha})`);
      ctx.globalAlpha = 1; ctx.shadowBlur = 0;
    }
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(X, Y, R, 0, Math.PI * 2); ctx.fill();
  });
  ctx.globalAlpha = 1; ctx.shadowBlur = 0;
}
function tailleCanvas(cv) {
  const dpr = Math.min(window.devicePixelRatio || 1, grand() ? 1.5 : 1.25);
  const w = cv.clientWidth, h = cv.clientHeight;
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); }
  return { w: cv.width, h: cv.height, dpr };
}

function spheresPage() {
  document.querySelectorAll('[data-spheres]').forEach((cv) => {
    const ctx = cv.getContext('2d');
    const liste = creerSpheres(grand() ? 16 : 10, 4);
    const hero = cv.classList.contains('hero-spheres');
    let mx = 0, my = 0, vx = 0, vy = 0, t0 = 0;
    if (souris()) window.addEventListener('pointermove', (e) => { mx = (e.clientX / innerWidth - .5); my = (e.clientY / innerHeight - .5); }, { passive: true });
    let dims = tailleCanvas(cv);
    new ResizeObserver(() => { dims = tailleCanvas(cv); }).observe(cv);
    boucle(cv, (dt, t) => {
      avancer(liste, Math.min(dt, .05));
      const k = 1 - Math.pow(.02, Math.min(dt, .05));
      vx += (mx - vx) * k; vy += (my - vy) * k;
      const defile = hero ? Math.min(1, window.scrollY / (innerHeight * .9)) : 0;
      t0 = t;
      dessinerSpheres(ctx, dims.w, dims.h, liste, {
        rotY: t * .12 + vx * .6, rotX: -.15 + vy * .4, ecart: 1 + defile * .9,
        cx: hero ? (grand() ? .76 : .5) : .74, cy: hero ? (grand() ? .5 : .2) : .5, echelle: hero ? (grand() ? .4 : .26) : .38, etire: hero ? (grand() ? .62 : 1.5) : 1.1,
        allume: .5 + .5 * Math.sin(t * 1.6) ** 2, alpha: 1 - defile * .6,
      });
    });
  });
}

/* Intro : sphères sur le panneau pendant que le S s'assemble (dessin limité à la durée de l'intro). */
function spheresIntro(duree) {
  const cv = document.querySelector('.ouverture-spheres');
  if (!cv) return;
  const ctx = cv.getContext('2d');
  const d = tailleCanvas(cv);
  const liste = creerSpheres(grand() ? 18 : 12, 4);
  const debut = performance.now();
  const pas = (now) => {
    const t = (now - debut) / 1000;
    if (t > duree || document.documentElement.classList.contains('intro-finie')) { ctx.clearRect(0, 0, d.w, d.h); return; }
    avancer(liste, .016 * 1.6);
    const resserre = Math.max(0, Math.min(1, (t - .9) / .7));
    dessinerSpheres(ctx, d.w, d.h, liste, { rotY: t * .9, rotX: -.2, ecart: 1.25 - resserre * .9, allume: Math.min(1, Math.max(0, (t - .25) / .3)), echelle: .4, alpha: 1 - resserre * .85 });
    requestAnimationFrame(pas);
  };
  requestAnimationFrame(pas);
}

/* ---------- Roue du succès ---------- */
function roues() {
  document.querySelectorAll('[data-effet="roue"]').forEach((el) => {
    const rot = el.querySelector('.roue-rotation');
    const segments = [...el.querySelectorAll('.roue-segment')];
    const scene = el.closest('[data-roue-scene]');
    const liste = scene ? [...scene.querySelectorAll('.roue-liste li')] : [];
    const choix = scene ? [...scene.querySelectorAll('[data-roue-i]')] : [];
    const lien = scene ? scene.querySelector('[data-roue-lien]') : null;
    const cles = ['postural', 'physique', 'technique', 'tactique', 'mental', 'personnalite'];
    const manip = el.hasAttribute('data-roue-manip'), ancres = el.hasAttribute('data-roue-ancres');
    const angle = (i) => 60 - 60 * i;
    const segmentA = (r) => { const t = ((-r + 90) % 360 + 360) % 360; return Math.floor(t / 60) % 6; };
    let actif = manip && !ancres ? 0 : -1, base = actif >= 0 ? angle(0) : 0, ext = 0, auto = 0, tire = null, bouge = 0;
    const dessiner = () => { if (gsap) gsap.set(rot, { rotation: base + ext + auto, svgOrigin: '0 0' }); };
    const allumer = (i) => {
      segments.forEach((s, k) => { s.style.opacity = i < 0 || k === i ? 1 : .55; });
      liste.forEach((li, k) => li.classList.toggle('actif', k === i));
      choix.forEach((b, k) => b.setAttribute('aria-pressed', String(k === i)));
      if (lien && i >= 0) lien.setAttribute('href', `${lien.getAttribute('href').split('#')[0]}#${cles.at(i)}`);
    };
    const activer = (i, { aller: va = false } = {}) => {
      actif = i;
      const cible = angle(i), cur = base;
      let d = ((cible - cur) % 360 + 540) % 360 - 180;
      if (gsap) { const o = { v: cur }; gsap.to(o, { v: cur + d, duration: .7, ease: 'power3.out', onUpdate: () => { base = o.v; dessiner(); } }); } else { base = cible; }
      allumer(i);
      if (va && ancres) { const c = document.getElementById(cles.at(i)); if (c) setTimeout(() => c.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350); }
    };
    if (!gsap) { allumer(actif); return; }
    gsap.set(rot, { svgOrigin: '0 0' });
    allumer(actif); dessiner();
    if (ST) ST.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: (s) => { ext = (s.progress - .5) * 40; dessiner(); } });
    if (!manip) { boucle(el, (dt, t) => { auto = Math.sin(t * .35) * 12; dessiner(); }); return; }
    if (ancres) boucle(el, (dt, t) => { if (!tire) { auto = Math.sin(t * .35) * 10; dessiner(); } });
    choix.forEach((b) => b.addEventListener('click', () => activer(+b.dataset.roueI)));
    const centre = () => { const r = el.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
    const deg = (e, c) => Math.atan2(e.clientY - c[1], e.clientX - c[0]) * 180 / Math.PI;
    el.addEventListener('pointerdown', (e) => { const c = centre(); tire = { c, a0: deg(e, c), b0: base, id: e.pointerId }; bouge = 0; el.classList.add('tire'); });
    window.addEventListener('pointermove', (e) => { if (!tire || e.pointerId !== tire.id) return; const a = deg(e, tire.c); let d = a - tire.a0; d = ((d % 360) + 540) % 360 - 180; if (Math.abs(d) > 3) bouge = 1; if (bouge) { base = tire.b0 + d; tire.b0 = base; tire.a0 = a; dessiner(); } }, { passive: true });
    window.addEventListener('pointerup', (e) => {
      if (!tire || e.pointerId !== tire.id) return;
      el.classList.remove('tire'); tire = null;
      if (bouge) { activer(segmentA(base + ext + auto)); return; }
      const seg = e.target.closest && e.target.closest('.roue-segment');
      if (seg) activer(+seg.dataset.i, { aller: true });
    });
  });
}

/* ---------- Ballons : séances par semaine → ballons par saison ---------- */
function ballons() {
  const bloc = document.querySelector('[data-ballons]');
  if (!bloc) return;
  const total = bloc.querySelector('[data-ballons-total]'), calc = bloc.querySelector('[data-ballons-calc]');
  const points = [...bloc.querySelectorAll('.ballons-points i')];
  const fmt = new Intl.NumberFormat('fr-CH');
  let affiche = 2000;
  const regler = (n, animer = true) => {
    bloc.querySelectorAll('[data-n]').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.n === n)));
    points.forEach((p, i) => p.classList.toggle('plein', i < n * 40));
    const fin = 50 * n * 4 * 10;
    calc.textContent = calc.dataset.modele.replace('{n}', n);
    const suite = bloc.querySelector('[data-ballons-suite]'), lienB = bloc.querySelector('[data-ballons-lien]');
    if (suite) suite.textContent = suite.dataset['s' + n];
    if (lienB) lienB.href = lienB.href.replace(/offre=[^&#]*/, `offre=${n === 1 ? 'abo-starter' : 'abo-elite'}`);
    if (!gsap || !animer) { total.textContent = fmt.format(fin).replace(/[  '’]/g, ' '); affiche = fin; return; }
    const o = { v: affiche };
    gsap.to(o, { v: fin, duration: .8, ease: 'power2.out', onUpdate: () => { total.textContent = fmt.format(Math.round(o.v)).replace(/[  '’]/g, ' '); }, onComplete: () => { affiche = fin; } });
  };
  bloc.querySelectorAll('[data-n]').forEach((b) => b.addEventListener('click', () => regler(+b.dataset.n)));
  /* À l'arrivée dans l'écran, les points se remplissent et le total compte jusqu'à 2 000. */
  if (gsap && ST && etat.arrivee !== 'retour') {
    points.forEach((p) => p.classList.remove('plein'));
    total.textContent = '0';
    affiche = 0;
    ST.create({ trigger: bloc, start: 'top 75%', once: true, onEnter: () => regler(1) });
  }
}

/* ---------- Comptes à rebours des camps (date réelle, heure de Suisse) ---------- */
function camps() {
  const jour = new Intl.DateTimeFormat('fr-CA', { timeZone: 'Europe/Zurich' }).format(new Date());
  const auj = Date.parse(jour + 'T00:00:00Z');
  document.querySelectorAll('[data-camp]').forEach((el) => {
    const j = Math.round((Date.parse(el.dataset.camp + 'T00:00:00Z') - auj) / 86400000);
    const b = el.querySelector('[data-compte]');
    if (!b) return;
    b.textContent = j > 1 ? `dans ${j} jours` : j === 1 ? 'demain' : j === 0 ? 'aujourd’hui' : 'terminé';
    b.hidden = false;
  });
}

/* ---------- Grille des tarifs du bilan physique ---------- */
function grilleTarifs() {
  const g = document.querySelector('[data-grille-tarifs]');
  if (!g) return;
  const prix = JSON.parse(g.dataset.prix);
  const sortie = g.querySelector('[data-grille-prix]'), detail = g.querySelector('[data-grille-detail]');
  const lien = g.querySelector('[data-grille-lien]');
  const choix = { categorie: 'junior', formule: 'solo' };
  const maj = () => {
    g.querySelectorAll('[data-categorie]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.categorie === choix.categorie)));
    g.querySelectorAll('[data-formule]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.formule === choix.formule)));
    g.querySelectorAll('td[data-c]').forEach((td) => td.classList.toggle('actif', td.dataset.c === choix.categorie && td.dataset.f === choix.formule));
    const v = prix[choix.categorie][choix.formule];
    const nomC = g.querySelector(`[data-categorie="${choix.categorie}"]`).dataset.nom, nomF = g.querySelector(`[data-formule="${choix.formule}"]`).dataset.nom;
    detail.textContent = `${nomC} · ${nomF}`;
    if (lien) { const u = new URL(lien.href, location.href); u.searchParams.set('offre', 'bilan-physique'); u.searchParams.set('categorie', choix.categorie); lien.href = u.pathname + u.search + u.hash; }
    if (gsap) { const o = { v: +sortie.textContent || v }; gsap.to(o, { v, duration: .5, ease: 'power2.out', onUpdate: () => { sortie.textContent = Math.round(o.v); } }); } else sortie.textContent = v;
  };
  g.querySelectorAll('[data-categorie]').forEach((b) => b.addEventListener('click', () => { choix.categorie = b.dataset.categorie; maj(); }));
  g.querySelectorAll('[data-formule]').forEach((b) => b.addEventListener('click', () => { choix.formule = b.dataset.formule; maj(); }));
  maj();
}

function guides() {
  document.querySelectorAll('[data-guide]').forEach((g) => {
    const solo = JSON.parse(g.dataset.prixSolo), club = JSON.parse(g.dataset.prixClub);
    const cartes = [...g.querySelectorAll('[data-reco]')];
    const val = (n) => { const r = g.querySelector(`[data-q="${n}"] input:checked`); return r ? r.value : ''; };
    let avant = '';
    const maj = (anime) => {
      const qui = val('qui'), age = val('age'), but = val('but');
      const cle = but === 'camp' ? 'camp' : qui === 'club' ? 'club' : but;
      cartes.forEach((c) => { const on = c.dataset.reco === cle; c.hidden = !on; if (on && anime && cle !== avant) { c.classList.remove('entre'); void c.offsetWidth; c.classList.add('entre'); } });
      avant = cle;
      const p = g.querySelector('[data-reco="point"] .guide-prix'); if (p) p.textContent = `${solo[age]} CHF en solo`;
      const pc = g.querySelector('[data-reco="club"] .guide-prix'); if (pc) pc.textContent = `${club[age]} CHF par joueur`;
      cartes.forEach((c) => { const a = c.querySelector('[data-guide-lien]'); if (!a || a.href.includes('/contact')) return; const u = new URL(a.href, location.href); u.searchParams.set('categorie', age); a.href = u.pathname + u.search + u.hash; });
    };
    g.addEventListener('change', () => maj(true));
    maj(false);
  });
}

/* ---------- Mini-jeu : suivez les trois sphères ---------- */
function demo() {
  document.querySelectorAll('[data-demo]').forEach((zone) => {
    const terrain = zone.querySelector('.demo-terrain'), etatTxt = zone.querySelector('[data-demo-etat]'), lancer = zone.querySelector('[data-demo-lancer]');
    const chrono = zone.querySelector('[data-demo-chrono]'), suite = zone.querySelector('[data-demo-suite]');
    const boutons = [...zone.querySelectorAll('.demo-sphere')];
    const T = zone.dataset;
    const VITESSE = { 1: .26, 2: .4, 3: .58 };
    let W = 0, H = 0, spheres = [], phase = 'attente', choisies = [], t0 = 0;
    if (suite) suite.classList.add('cache');
    boutons.forEach((b) => { b.style.left = '0'; b.style.top = '0'; });
    const mesurer = () => { W = terrain.clientWidth; H = terrain.clientHeight; };
    mesurer(); new ResizeObserver(mesurer).observe(terrain);
    const placer = () => spheres.forEach((s, i) => { boutons[i].style.transform = `translate(${s.x * W}px, ${s.y * H}px)`; });
    const init = () => {
      spheres = boutons.map((_, i) => ({ x: .15 + (i % 4) * .23, y: .3 + Math.floor(i / 4) * .38, bx: .15 + (i % 4) * .23, by: .3 + Math.floor(i / 4) * .38, vx: 0, vy: 0 }));
      placer();
    };
    init();
    const desactiver = (v) => boutons.forEach((b) => { b.setAttribute('aria-disabled', String(v)); b.tabIndex = v ? -1 : 0; });
    desactiver(false);
    const niveau = () => { const r = zone.querySelector('.demo-niveaux input:checked'); return r ? r.value : '1'; };
    boucle(terrain, (dt, t) => {
      if (phase === 'attente') { spheres.forEach((s, i) => { s.x = s.bx + Math.sin(t * .8 + i * 1.7) * .025; s.y = s.by + Math.cos(t * .7 + i) * .03; }); placer(); return; }
      if (phase !== 'mouvement') return;
      const d = Math.min(dt, .05);
      spheres.forEach((s) => {
        s.x += s.vx * d; s.y += s.vy * d;
        if (s.x < .1 || s.x > .9) { s.vx *= -1; s.x = Math.max(.1, Math.min(.9, s.x)); }
        if (s.y < .16 || s.y > .9) { s.vy *= -1; s.y = Math.max(.16, Math.min(.9, s.y)); }
      });
      /* Les sphères rebondissent l'une sur l'autre : jamais superposées, toujours touchables. */
      const min = 52;
      for (let i = 0; i < spheres.length; i++) for (let k = i + 1; k < spheres.length; k++) {
        const a = spheres[i], b = spheres[k];
        const dx = (b.x - a.x) * W, dy = (b.y - a.y) * H, dist = Math.hypot(dx, dy) || 1;
        if (dist >= min) continue;
        const nx = dx / dist, ny = dy / dist, pousse = (min - dist) / 2;
        a.x -= nx * pousse / W; a.y -= ny * pousse / H; b.x += nx * pousse / W; b.y += ny * pousse / H;
        const va = a.vx * W * nx + a.vy * H * ny, vb = b.vx * W * nx + b.vy * H * ny;
        if (va - vb <= 0) continue;
        const d = vb - va;
        a.vx += d * nx / W; a.vy += d * ny / H; b.vx -= d * nx / W; b.vy -= d * ny / H;
      }
      placer();
      const reste = Math.max(0, 5.2 - (performance.now() - t0) / 1000);
      if (chrono) chrono.textContent = `${reste.toFixed(1).replace('.', ',')} s`;
      if (reste <= 0) { phase = 'choix'; if (chrono) chrono.textContent = ''; etatTxt.textContent = T.trouver; desactiver(false); boutons.at(0).focus({ preventScroll: true }); }
    });
    lancer.addEventListener('click', () => {
      init(); choisies = [];
      boutons.forEach((b) => b.classList.remove('cible', 'choisie', 'juste', 'faux'));
      const cibles = [0, 1, 2, 3, 4, 5, 6, 7].sort(() => Math.random() - .5).slice(0, 3);
      cibles.forEach((i) => boutons.at(i).classList.add('cible'));
      zone.dataset.cibles = cibles.join(',');
      lancer.hidden = true; phase = 'memoire'; etatTxt.textContent = T.consigne; desactiver(true);
      const v = VITESSE[niveau()] || .3;
      setTimeout(() => {
        boutons.forEach((b) => b.classList.remove('cible'));
        spheres.forEach((s) => { const a = Math.random() * Math.PI * 2, w = v * (.85 + Math.random() * .3); s.vx = Math.cos(a) * w; s.vy = Math.sin(a) * w; });
        phase = 'mouvement'; etatTxt.textContent = T.suivre; t0 = performance.now();
      }, 1600);
    });
    boutons.forEach((b, i) => b.addEventListener('click', () => {
      if (phase === 'attente' || phase === 'fin') { lancer.click(); return; }
      if (phase !== 'choix' || choisies.includes(i)) return;
      choisies.push(i); b.classList.add('choisie');
      if (choisies.length === 3) {
        const cibles = zone.dataset.cibles.split(',').map(Number);
        const bons = choisies.filter((k) => cibles.includes(k)).length;
        boutons.forEach((x, k) => { if (cibles.includes(k)) x.classList.add('juste'); else if (choisies.includes(k)) x.classList.add('faux'); });
        const nom = zone.querySelector('.demo-niveaux input:checked + span');
        etatTxt.textContent = `${T.resultat.replace('{n}', bons)}${nom ? ` · ${nom.textContent}` : ''}`;
        phase = 'fin';
        lancer.textContent = T.relancer; lancer.hidden = false;
        if (suite) { suite.classList.remove('cache'); suite.classList.add('montre'); }
      }
    }));
  });
}

/* ---------- Réserver : onglets, étapes, récapitulatif ---------- */
function onglets() {
  const liste = document.querySelector('[role="tablist"]');
  if (!liste) return;
  const tabs = [...liste.querySelectorAll('[role="tab"]')];
  const montrer = (tab, focus) => {
    tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; });
    if (focus) tab.focus();
    rafraichir && rafraichir();
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => montrer(t));
    t.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); montrer(tabs.at((i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length), true); }
    });
  });
  const coche = document.querySelector('[name="offre"]:checked');
  const panneau = coche ? coche.closest('[role="tabpanel"]') : null;
  montrer(tabs.find((t) => panneau && t.getAttribute('aria-controls') === panneau.id) || tabs.at(0));
}

function reservation() {
  const f = document.querySelector('[data-reservation]');
  if (!f) return;
  const etapes = [...f.querySelectorAll('.etape')], reperes = [...f.querySelectorAll('.etapes-liste li')];
  const recap = document.querySelector('[data-recap]'), modifier = recap ? recap.querySelector('[data-modifier]') : null;
  let cur = 0;
  const aller = (i, focus = true) => {
    cur = i;
    etapes.forEach((e, k) => e.classList.toggle('active', k === i));
    reperes.forEach((r, k) => (k === i ? r.setAttribute('aria-current', 'step') : r.removeAttribute('aria-current')));
    if (modifier) modifier.hidden = i === 0 || !f.querySelector('[name="offre"]:checked');
    const leg = etapes.at(i).querySelector('legend'); if (leg && focus) { leg.tabIndex = -1; leg.focus({ preventScroll: true }); }
    rafraichir && rafraichir();
  };
  const valide = (i) => {
    const champs = [...etapes.at(i).querySelectorAll('[required]')];
    const vide = champs.find((c) => (c.type === 'radio' ? !f.querySelector(`[name="${c.name}"]:checked`) : !c.value.trim()));
    if (vide) { vide.focus(); if (vide.type !== 'radio') vide.setAttribute('aria-invalid', 'true'); return false; }
    return true;
  };
  f.querySelectorAll('[data-suivant]').forEach((b) => b.addEventListener('click', () => { if (valide(cur)) aller(Math.min(etapes.length - 1, cur + 1)); }));
  f.querySelectorAll('[data-retour]').forEach((b) => b.addEventListener('click', () => aller(Math.max(0, cur - 1))));
  if (modifier) modifier.addEventListener('click', () => aller(0));
  const texteOffre = () => {
    const r = f.querySelector('[name="offre"]:checked'); if (!r) return '';
    const l = r.closest('label');
    return [l.querySelector('.offre-nom'), l.querySelector('.offre-prix')].filter(Boolean).map((x) => x.textContent.trim()).join(' · ');
  };
  const majRecap = () => {
    if (!recap) return;
    recap.querySelector('[data-r="offre"]').textContent = texteOffre() || recap.dataset.vide;
    const cat = f.querySelector('[name="categorie"]');
    recap.querySelector('[data-r="categorie"]').textContent = cat.options[cat.selectedIndex].textContent;
    const j = f.querySelector('[name="jour"]'), cr = f.querySelector('[name="creneau"]:checked');
    recap.querySelector('[data-r="quand"]').textContent = [j.value ? j.options[j.selectedIndex].textContent : '', cr ? cr.value : ''].filter(Boolean).join(' · ') || '·';
  };
  f.addEventListener('change', (e) => {
    majRecap();
    if (e.target.name === 'offre' && cur === 0) setTimeout(() => aller(1, false), 320);
  });
  f.addEventListener('input', majRecap);
  /* Jours fictifs : les 6 prochains jours ouvrables. */
  const jours = f.querySelector('[name="jour"]');
  const fmt = new Intl.DateTimeFormat('fr-CH', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'Europe/Zurich' });
  const d = new Date(); let ajoutes = 0;
  jours.querySelectorAll('option[data-auto]').forEach((o) => o.remove());
  while (ajoutes < 6) { d.setDate(d.getDate() + 1); if (d.getDay() === 0) continue; const o = new Option(fmt.format(d), d.toISOString().slice(0, 10)); o.dataset.auto = ''; jours.add(o); ajoutes++; }
  /* Ticket « Demande reçue » quand le formulaire simulé confirme l'envoi. */
  const msg = f.querySelector('[data-message-envoi]');
  if (msg && recap) new MutationObserver(() => { if (!msg.hidden) recap.classList.add('recu'); }).observe(msg, { attributes: true, attributeFilter: ['hidden'] });
  /* Offre déjà choisie depuis un bouton d'une autre page : on arrive au créneau. */
  setTimeout(() => { majRecap(); aller(f.querySelector('[name="offre"]:checked') ? 1 : 0, false); }, 30);
  aller(0, false);
}

/* ---------- Démarrage ---------- */
demarrer({
  preparer() {
    spheresPage();
    roues();
    ballons();
    camps();
    grilleTarifs();
    guides();
    demo();
    onglets();
    reservation();
  },
  /* Intro (2,6 s) : sphères dans le noir, quatre s'allument, le S s'assemble pièce par pièce,
     puis glisse jusqu'à l'objet d'ouverture de la page, et le panneau s'ouvre en cercle depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    spheresIntro(2.6);
    const pieces = gsap.utils.toArray('.logo-piece');
    const depart = [[-160, -160], [160, -160], [-90, 120], [-160, 160]];
    pieces.forEach((p, i) => {
      const [x, y] = depart[i % depart.length];
      tl.fromTo(p, { x, y, opacity: 0 }, { x: 0, y: 0, opacity: 1, duration: .55, ease: 'power4.out' }, .45 + i * .1);
    });
    tl.fromTo('.ouverture-nom', { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .45 }, .8)
      .fromTo('.ouverture-ligne', { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .45 }, .95)
      .to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: .25 }, 1.35);
    versObjet(tl, { a: 1.4, duree: .45, ouverture: .75 });
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.logo-piece', { x: 0, y: 0, opacity: 1 });
  },
});
