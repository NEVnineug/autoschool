import { SITE, BRANCHES } from '../data.mjs';
import { page, icon, esc, ctaBlock, orgSchema, breadcrumbs, routeUrl, pageHero } from '../layout.mjs';
import { schedulePanel } from './index.mjs';

const cities = [...new Set(BRANCHES.map((b) => b.city))];

const body = `
${pageHero({
  eyebrow: 'Філії та розклад',
  title: 'Шість філій — оберіть найближчу',
  lead: 'Ранкові, вечірні групи та групи вихідного дня у Вишневому, Крюківщині, Софіївській Борщагівці, Гатному та Боярці. Теорію можна проходити й онлайн.',
  crumbs: ['Філії та розклад'],
  aside: `<div class="page-hero__aside">
    <a class="page-hero__phone" href="${SITE.phoneHref}" data-track="call">${icon('phone')}<span><small>Підкажемо зручну філію</small>${SITE.phone}</span></a>
    <button type="button" class="btn btn--primary btn--lg" data-open="lead"><span>Записатися</span>${icon('arrow', 'btn__arrow')}</button>
  </div>`,
})}

<section class="section branches" aria-labelledby="branches-title">
  <div class="container">
    <h2 class="visually-hidden" id="branches-title">Список філій і розклад груп</h2>
    <div class="chips" role="group" aria-label="Фільтр за населеним пунктом" data-city-filter>
      <button type="button" class="chip is-active" data-city="all" aria-pressed="true">Усі філії <span>${BRANCHES.length}</span></button>
      ${cities.map((c) => `<button type="button" class="chip" data-city="${esc(c)}" aria-pressed="false">${c} <span>${BRANCHES.filter((b) => b.city === c).length}</span></button>`).join('')}
    </div>
    <div class="branches__list">
      ${BRANCHES.map(
        (b) => `<article class="branch reveal" id="${b.id}" data-city="${esc(b.city)}">
        <div class="branch__info sched-panel">${schedulePanel(b)}</div>
        <div class="branch__map" data-map="${esc(b.map)}" data-title="Карта: ${esc(b.city)}, ${esc(b.place)}">
          <div class="branch__map-ph">
            <span class="branch__map-pin">${icon('pin')}</span>
            <p><b>${b.city}, ${b.place}</b><br>${b.address}</p>
            <div class="branch__map-btns">
              <button type="button" class="btn btn--dark btn--sm" data-map-load>Показати на карті</button>
              <a class="btn btn--ghost btn--sm" href="${routeUrl(b)}" target="_blank" rel="noopener">${icon('route')} Прокласти маршрут</a>
            </div>
          </div>
        </div>
      </article>`
      ).join('')}
    </div>
    <p class="branches__note">${icon('clock')} Дати старту груп регулярно оновлюються. Актуальний розклад уточнюйте за телефоном <a href="${SITE.phoneHref}">${SITE.phone}</a>.</p>
  </div>
</section>

${ctaBlock({ id: 'filii-cta', title: 'Не знаєте, яку групу обрати?', text: 'Залиште номер — підкажемо найближчу філію та групу, яка підійде під ваш графік роботи чи навчання.' })}
`;

export default () =>
  page({
    title: 'Філії та розклад груп — автошкола у Вишневому, Софіївській Борщагівці, Гатному, Боярці',
    description: 'Адреси 6 філій автошколи та розклад груп: Вишневе (ЖК Акварелі-1, Акварелі-2), Софіївська Борщагівка (Sofia Residence, ТРЦ Європарк), Гатне, Боярка. Ранкові, вечірні групи та групи вихідного дня.',
    path: 'filii.html',
    active: 'filii',
    schema: [orgSchema(), breadcrumbs([['Головна', ''], ['Філії та розклад', 'filii.html']])],
    body,
  });
