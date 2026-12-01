/* Parcours propres à Success Secret : calcul des ballons, grille des tarifs du bilan physique,
   réservation en trois étapes (préremplissage par l'adresse, récapitulatif), mini-jeu des sphères. */
export default async function ({ contexte, attendrePret, attendre, BASE, R, T }) {
  const { ctx, page } = await contexte({ taille: T('390×844') });
  try {
    /* Ballons : 50 × séances × 4 × 10. */
    await page.goto(BASE + '/', { waitUntil: 'load' });
    await attendrePret(page);
    await page.locator('[data-ballons]').scrollIntoViewIfNeeded();
    await attendre(600);
    for (const n of [3, 2, 1]) {
      await page.locator(`[data-ballons] [data-n="${n}"]`).click();
      await attendre(1100);
      const affiche = await page.evaluate(() => parseInt(document.querySelector('[data-ballons-total]').textContent.replace(/\D/g, ''), 10));
      if (affiche !== 50 * n * 40) R.echec('calcul des ballons', `${n} séance(s) : ${affiche} affiché au lieu de ${50 * n * 40}`, { page: '/', taille: '390×844' });
    }

    /* Grille des tarifs : chaque choix affiche le prix du tableau. */
    await page.goto(BASE + '/les-bilans#tarifs', { waitUntil: 'load' });
    await attendrePret(page);
    const attendus = { kids: { solo: 80, groupe: 60, club: 40 }, junior: { solo: 100, groupe: 80, club: 60 }, adultes: { solo: 120, groupe: 100, club: 80 } };
    for (const [c, fs] of Object.entries(attendus)) {
      for (const [f, v] of Object.entries(fs)) {
        await page.locator(`[data-categorie="${c}"]`).click();
        await page.locator(`[data-formule="${f}"]`).click();
        await attendre(700);
        const affiche = await page.evaluate(() => parseInt(document.querySelector('[data-grille-prix]').textContent, 10));
        if (affiche !== v) R.echec('grille des tarifs', `${c} · ${f} : ${affiche} affiché au lieu de ${v}`, { page: '/les-bilans', taille: '390×844' });
      }
    }

    /* Réservation : offre préremplie par l'adresse, on arrive au créneau, message simulé, ticket. */
    await page.goto(BASE + '/reserver?offre=abo-elite#reservation', { waitUntil: 'load' });
    await attendrePret(page);
    await attendre(400);
    const offre = await page.evaluate(() => (document.querySelector('[name="offre"]:checked') || {}).value);
    if (offre !== 'abo-elite') R.echec('réservation', `offre préremplie « ${offre} » au lieu de abo-elite`, { page: '/reserver', taille: '390×844' });
    const etape = await page.evaluate(() => [...document.querySelectorAll('.etape')].findIndex((e) => e.classList.contains('active')));
    if (etape !== 1) R.echec('réservation', `avec une offre déjà choisie, on reste à l’étape ${etape + 1} au lieu du créneau`, { page: '/reserver', taille: '390×844' });
    await page.locator('#r-jour').selectOption({ index: 2 });
    await page.locator('.creneaux label').nth(1).click();
    await page.locator('.etape.active [data-suivant]').click();
    await page.fill('#r-nom', 'Test Joueur');
    await page.fill('#r-email', 'test@exemple.ch');
    await page.locator('.etape.active [type="submit"]').click();
    await attendre(400);
    const msg = await page.locator('[data-reservation] [data-message-envoi]').isVisible();
    if (!msg) R.echec('réservation', 'pas de message après la demande simulée', { page: '/reserver', taille: '390×844' });
    const recap = await page.locator('[data-r="offre"]').textContent();
    if (!/Élite/.test(recap || '')) R.echec('réservation', `récapitulatif « ${recap} » sans l’offre choisie`, { page: '/reserver' });
    const ticket = await page.evaluate(() => document.querySelector('[data-recap]').classList.contains('recu'));
    if (!ticket) R.echec('réservation', 'le ticket « Demande reçue » ne sort pas après l’envoi', { page: '/reserver', taille: '390×844' });

    /* Réservation sans préremplissage : toucher une carte mène au créneau, Modifier ramène aux offres. */
    await page.goto(BASE + '/reserver#reservation', { waitUntil: 'load' });
    await attendrePret(page);
    await page.locator('.offre-choix').first().click();
    await attendre(700);
    const apres = await page.evaluate(() => [...document.querySelectorAll('.etape')].findIndex((e) => e.classList.contains('active')));
    if (apres !== 1) R.echec('réservation', 'toucher une offre ne mène pas au choix du créneau', { page: '/reserver', taille: '390×844' });
    await page.locator('[data-modifier]').click();
    await attendre(300);
    const retour = await page.evaluate(() => [...document.querySelectorAll('.etape')].findIndex((e) => e.classList.contains('active')));
    if (retour !== 0) R.echec('réservation', 'le bouton Modifier ne ramène pas aux offres', { page: '/reserver', taille: '390×844' });

    /* Guide « Par où commencer ? » : la recommandation suit les réponses. */
    await page.goto(BASE + '/#commencer', { waitUntil: 'load' });
    await attendrePret(page);
    const visible = () => page.evaluate(() => [...document.querySelectorAll('#guide-accueil [data-reco], [data-guide] [data-reco]')].filter((c) => !c.hidden).map((c) => c.dataset.reco).join(','));
    await page.locator('[data-guide] [data-q="qui"] label').nth(2).click();
    await page.locator('[data-guide] [data-q="age"] label').nth(1).click();
    await attendre(300);
    if ((await visible()) !== 'club') R.echec('guide', `un club voit « ${await visible()} » au lieu de la séance club`, { page: '/', taille: '390×844' });
    const prixClub = await page.locator('[data-reco="club"] .guide-prix').textContent();
    if (!/60/.test(prixClub || '')) R.echec('guide', `prix club junior « ${prixClub} » au lieu de 60 CHF`, { page: '/', taille: '390×844' });
    await page.locator('[data-guide] [data-q="but"] label').nth(3).click();
    await attendre(300);
    if ((await visible()) !== 'camp') R.echec('guide', `l’objectif camp montre « ${await visible()} »`, { page: '/', taille: '390×844' });

    /* Roue de l'accueil : toucher un bilan l'allume et pointe le lien vers son chapitre. */
    await page.locator('[data-roue-i="2"]').click();
    await attendre(800);
    const roue = await page.evaluate(() => [document.querySelector('[data-roue-i="2"]').getAttribute('aria-pressed'), document.querySelector('[data-roue-lien]').getAttribute('href')]);
    if (roue[0] !== 'true' || !/#technique$/.test(roue[1])) R.echec('roue', `choix Technique : ${roue.join(' · ')}`, { page: '/', taille: '390×844' });

    /* Mini-jeu de l'accueil, niveau Ligue 1 : la suite s'affiche après le résultat. */
    await page.locator('#jeu .demo-niveaux label').nth(2).click();
    await page.locator('#jeu [data-demo-lancer]').click();
    await attendre(9000);
    for (let i = 0; i < 3; i++) await page.locator('#jeu .demo-sphere').nth(i).dispatchEvent('click');
    await attendre(300);
    const finA = await page.locator('#jeu [data-demo-etat]').textContent();
    if (!/sur 3/.test(finA || '')) R.echec('mini-jeu', `accueil : pas de résultat (« ${finA} »)`, { page: '/', taille: '390×844' });
    if (!(await page.locator('#jeu [data-demo-suite]').isVisible())) R.echec('mini-jeu', 'accueil : la suite (prix, réserver) ne s’affiche pas après le jeu', { page: '/', taille: '390×844' });

    /* Mini-jeu : lancer, attendre le mélange, toucher trois sphères, un résultat s'affiche. */
    await page.goto(BASE + '/coaching-cognitif#jeu', { waitUntil: 'load' });
    await attendrePret(page);
    await page.locator('[data-demo-lancer]').click();
    await attendre(9500);
    const boutons = page.locator('.demo-sphere');
    for (let i = 0; i < 3; i++) await boutons.nth(i).click({ force: true });
    await attendre(300);
    const fin = await page.locator('[data-demo-etat]').textContent();
    if (!/sur 3/.test(fin || '')) R.echec('mini-jeu', `pas de résultat après trois choix (« ${fin} »)`, { page: '/coaching-cognitif', taille: '390×844' });
  } finally { await ctx.close(); }
}
