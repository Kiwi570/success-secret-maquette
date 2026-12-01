/* Page 404 : le ballon oublié au poteau de corner. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: 'Un ballon oublié au pied du poteau de corner, la nuit', cadrage: '72% 60%', priorite: true, sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur">
    <div data-iris-centre>
      <p class="sur masque-petit" data-anime>${c.t('introuvable.sur')}</p>
      <h1 data-anime="lignes">${c.t('introuvable.titre')}</h1>
      <p class="intro masque-petit masque-ecran-tres-bas" data-anime>${c.t('introuvable.texte')}</p>
      <p data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
      <p class="liens-404 masque-petit masque-ecran-tres-bas">${c.t('introuvable.liens')} ${c.lien('bilans')} · ${c.lien('reserver')} · ${c.lien('contact')}</p>
      <p class="tete-info" data-info-cle>${c.t('commun.ecrire')} <span class="email-texte">${c.site.contact.email}</span></p>
    </div>
  </div>
</section>
`;
