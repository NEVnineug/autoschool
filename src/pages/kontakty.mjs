import { SITE, BRANCHES } from '../data.mjs';
import { page, icon, esc, leadForm, orgSchema, breadcrumbs, routeUrl, pageHero } from '../layout.mjs';

const body = `
${pageHero({
  eyebrow: 'Контакти',
  title: 'Зв’яжіться з нами',
  lead: 'Телефонуйте, пишіть у соцмережах або залиште заявку — розповімо про навчання та підберемо зручну філію.',
  crumbs: ['Контакти'],
})}

<section class="section contacts" aria-label="Контактна інформація">
  <div class="container contacts__grid">
    <div class="contacts__main reveal">
      <div class="contact-tile contact-tile--phone">
        <p class="contact-tile__label">${icon('phone')} Телефон</p>
        <a class="contact-tile__big" href="${SITE.phoneHref}" data-track="call">${SITE.phone}</a>
        <p class="contact-tile__muted">${icon('clock')} ${SITE.hours}</p>
      </div>
      <div class="contact-tile">
        <p class="contact-tile__label">Соцмережі</p>
        <div class="contact-tile__social">
          <a href="${SITE.instagram}" target="_blank" rel="noopener">${icon('instagram')} <span>Instagram<small>@skyba_autoschool</small></span></a>
          <a href="${SITE.facebook}" target="_blank" rel="noopener">${icon('facebook')} <span>Facebook<small>autoschoolvyshneve</small></span></a>
        </div>
      </div>
      <div class="contact-tile contact-tile--form">
        <p class="contact-tile__label">Замовити дзвінок</p>
        ${leadForm({ id: 'contacts', submit: 'Передзвоніть мені', interest: 'Зворотний дзвінок' })}
      </div>
    </div>
    <div class="contacts__branches reveal">
      <h2 class="h3">Адреси філій</h2>
      <div class="contacts__map" data-map-switch>
        <div class="branch__map" data-map="${esc(BRANCHES[0].map)}" data-title="Карта філії">
          <div class="branch__map-ph">
            <span class="branch__map-pin">${icon('pin')}</span>
            <p data-map-label><b>${BRANCHES[0].city}, ${BRANCHES[0].place}</b><br>${BRANCHES[0].address}</p>
            <div class="branch__map-btns"><button type="button" class="btn btn--dark btn--sm" data-map-load>Показати на карті</button></div>
          </div>
        </div>
      </div>
      <ul class="addr-list">
        ${BRANCHES.map(
          (b, i) => `<li class="addr${i === 0 ? ' is-active' : ''}">
          <button type="button" class="addr__btn" data-map-pick="${esc(b.map)}" data-label="<b>${esc(b.city)}, ${esc(b.place)}</b><br>${esc(b.address)}" aria-pressed="${i === 0}">
            <span class="addr__pin">${icon('pin')}</span>
            <span><b>${b.city}, ${b.place}</b><small>${b.address}</small></span>
          </button>
          <a class="addr__route" href="${routeUrl(b)}" target="_blank" rel="noopener" aria-label="Маршрут до філії ${esc(b.place)}">${icon('route')}</a>
        </li>`
        ).join('')}
      </ul>
      <a class="link-arrow" href="filii.html">Розклад груп у кожній філії ${icon('arrow')}</a>
    </div>
  </div>
</section>
`;

export default () =>
  page({
    title: 'Контакти автошколи — телефон, адреси філій',
    description: `Телефон автошколи: ${SITE.phone}, ${SITE.hours}. Адреси філій у Вишневому, Крюківщині, Софіївській Борщагівці, Гатному та Боярці.`,
    path: 'kontakty.html',
    active: 'kontakty',
    schema: [orgSchema(), breadcrumbs([['Головна', ''], ['Контакти', 'kontakty.html']])],
    body,
  });
