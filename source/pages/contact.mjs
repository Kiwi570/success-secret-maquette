/* Contact : page claire, e-mail en grand et formulaire dans le premier écran, puis le lieu. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'contact-ouverture-1280.webp' };

export default (c) => html`
<section class="clair tete-contact" id="debut">
  <div class="conteneur grille-2">
    <div>
      <p class="sur masque-ecran-bas" data-anime>${c.t('contact.tete.sur')}</p>
      <h1 data-anime="lignes">${c.t('contact.tete.titre1')} <em>${c.t('contact.tete.titre2')}</em></h1>
      <p class="intro masque-petit masque-ecran-bas" data-anime>${c.t('contact.tete.texte')}</p>
      <p class="actions" data-anime><a class="bouton" href="#message" data-sans-transition data-action-principale>${c.t('contact.tete.action')}</a></p>
      <div class="carte-email" data-anime data-iris-centre data-info-cle>
        <span>${c.t('contact.infos.email')}</span>
        <span class="email-texte">${c.site.contact.email}</span>
      </div>
      <p class="tete-info masque-petit" style="color:var(--texte-doux)">${c.t('contact.tete.info')}</p>
    </div>
    <form class="contact-form" id="message" data-formulaire action="#" method="post">
      <h2>${c.t('contact.form.titre')}</h2>
      <div class="champ"><label for="c-nom">${c.t('contact.form.nom')}</label><input id="c-nom" name="nom" autocomplete="name" required></div>
      <div class="champ"><label for="c-email">${c.t('contact.form.email')}</label><input id="c-email" name="email" type="email" autocomplete="email" required></div>
      <div class="champ"><label for="c-sujet">${c.t('contact.form.sujet')}</label>
        <select id="c-sujet" name="sujet"><option value="bilan">${c.t('contact.form.sBilan')}</option><option value="abonnement">${c.t('contact.form.sAbo')}</option><option value="camp">${c.t('contact.form.sCamp')}</option><option value="club">${c.t('contact.form.sClub')}</option><option value="autre">${c.t('contact.form.sAutre')}</option></select></div>
      <div class="champ"><label for="c-message">${c.t('contact.form.message')}</label><textarea id="c-message" name="message" rows="4" required></textarea></div>
      <p class="mention-donnees">${c.t('contact.form.donnees')}</p>
      <button type="submit" class="bouton">${c.t('contact.form.envoyer')}</button>
      <p data-message-envoi tabindex="-1" hidden style="margin-top:16px"></p>
    </form>
  </div>
</section>

<section class="section" id="lieu">
  <div class="conteneur">
    <p class="sur">${c.t('contact.infos.lieu')}</p>
    <h2 class="h2" data-anime="lignes">${c.t('contact.carte.titre')}</h2>
    <dl class="contact-infos" data-anime="cascade">
      <div><dt>${c.t('contact.infos.lieu')}</dt><dd>Success Center · ${c.site.contact.lieu}</dd></div>
      <div><dt>${c.t('contact.infos.courrier')}</dt><dd>Success Secret<br>${c.site.contact.adresse}</dd></div>
      <div><dt>${c.t('contact.infos.reseaux')}</dt><dd>${c.site.reseaux.map((r) => html`<a href="${r.url}" target="_blank" rel="noopener">${r.nom}<span class="visuellement-cache"> ${c.t('commun.nouvelOnglet')}</span></a>`)}</dd></div>
    </dl>
    <div class="lieu-grille">
      <figure class="plan" data-visuel style="margin:0">
        <svg viewBox="0 0 800 520" role="img" aria-label="${c.s('contact.carte.alt')}" data-fx="trace">
          <path d="M0 520 L0 330 C 70 318 120 300 170 300 C 240 300 280 250 340 232 C 400 214 430 196 470 190 C 540 180 600 150 660 150 C 720 150 770 170 800 176 L800 520 Z" fill="#1c3b73" opacity=".85"/>
          <path data-fx-trait d="M0 330 C 70 318 120 300 170 300 C 240 300 280 250 340 232 C 400 214 430 196 470 190 C 540 180 600 150 660 150 C 720 150 770 170 800 176" fill="none" stroke="#5FE0F0" stroke-width="3"/>
          <text x="560" y="330" fill="#9fb3e6" font-size="26" font-style="italic" font-family="Georgia, serif">Léman</text>
          <g font-family="Arial, sans-serif" font-weight="700" font-size="20" fill="#F4F3EF">
            <circle cx="70" cy="322" r="7" fill="#F4F3EF"/><text x="40" y="300">Genève</text>
            <circle cx="470" cy="190" r="7" fill="#F4F3EF"/><text x="470" y="170">Morges</text>
            <circle cx="680" cy="150" r="7" fill="#F4F3EF"/><text x="650" y="128">Lausanne</text>
          </g>
          <g>
            <circle cx="390" cy="218" r="26" fill="#5FE0F0" opacity=".25"/>
            <circle cx="390" cy="218" r="12" fill="#5FE0F0"/>
            <text x="330" y="270" font-family="Arial, sans-serif" font-weight="800" font-size="24" fill="#5FE0F0">Saint-Prex</text>
          </g>
        </svg>
        <figcaption class="plan-note">${c.t('contact.carte.illustratif')}</figcaption>
      </figure>
      ${c.media({ nom: 'contact-ouverture', alt: 'Analyse de la posture d’un joueur dans la salle du Success Center', cadrage: '50% 40%', sizes: '(max-width: 760px) 92vw, 34vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <p class="intro" style="margin-top:24px">${c.t('contact.carte.texte')}</p>
  </div>
</section>
`;
