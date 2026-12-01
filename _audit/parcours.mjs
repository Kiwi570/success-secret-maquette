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

    /* Réservation : offre préremplie par l'adresse, trois étapes, message simulé. */
    await page.goto(BASE + '/reserver?offre=abo-elite#reservation', { waitUntil: 'load' });
    await attendrePret(page);
    const offre = await page.locator('#r-offre').inputValue();
    if (offre !== 'abo-elite') R.echec('réservation', `offre préremplie « ${offre} » au lieu de abo-elite`, { page: '/reserver', taille: '390×844' });
    const onglet = await page.locator('#onglet-abos').getAttribute('aria-selected');
    if (onglet !== 'true') R.echec('réservation', 'l’onglet Abonnements ne s’ouvre pas pour une offre d’abonnement', { page: '/reserver' });
    await page.locator('.etape.active [data-suivant]').click();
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
