import { REVIEWS, GALLERY, GALLERY_CATS } from '../data.mjs';
import { page, icon, ctaBlock, orgSchema, breadcrumbs, pageHero, esc } from '../layout.mjs';
import { reviewCard } from './index.mjs';

const body = `
${pageHero({
  eyebrow: 'Відгуки та фото',
  title: 'Відгуки учнів та частинка життя автошколи',
  lead: 'Понад 4000 учнів за 5 років. Ось що кажуть ті, хто вже отримав посвідчення, — і як виглядає навчання зсередини.',
  crumbs: ['Відгуки'],
})}

<section class="section reviews reviews--page" aria-labelledby="rev-title">
  <div class="container">
    <h2 class="visually-hidden" id="rev-title">Відгуки в Google</h2>
    <div class="reviews__grid">${REVIEWS.map(reviewCard).join('')}</div>
  </div>
</section>

<section class="section gallery" id="galereya" aria-labelledby="gal-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div><p class="eyebrow">Галерея</p><h2 class="h2" id="gal-title">Наші випускники, класи та автомобілі</h2></div>
      <div class="chips" role="group" aria-label="Фільтр галереї" data-gallery-filter>
        ${GALLERY_CATS.map(([k, l], i) => `<button type="button" class="chip${i === 0 ? ' is-active' : ''}" data-cat="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
      </div>
    </div>
    <ul class="gallery__grid" data-gallery>
      ${GALLERY.map(
        (g) => `<li class="gallery__item" data-cat="${g.cat}">
        <button type="button" class="gallery__btn" data-lightbox="assets/img/gallery/g${String(g.id).padStart(2, '0')}.webp" data-caption="${esc(g.alt)}" aria-label="Відкрити фото: ${esc(g.alt)}">
          <img src="assets/img/gallery/g${String(g.id).padStart(2, '0')}-sm.webp" srcset="assets/img/gallery/g${String(g.id).padStart(2, '0')}-xs.webp 320w, assets/img/gallery/g${String(g.id).padStart(2, '0')}-sm.webp 480w" sizes="(max-width: 760px) 46vw, (max-width: 1240px) 24vw, 240px" alt="${esc(g.alt)}" width="480" height="480" loading="lazy" decoding="async">
          <span class="gallery__zoom" aria-hidden="true">${icon('zoom')}</span>
        </button>
      </li>`
      ).join('')}
    </ul>
  </div>
</section>

${ctaBlock({ id: 'rev-cta', title: 'Наступне фото з посвідченням — ваше', text: 'Залиште заявку — і вже за 12 тижнів ви зможете сфотографуватися з власним посвідченням водія.' })}
`;

export default () =>
  page({
    title: 'Відгуки учнів автошколи та фото випускників',
    description: 'Справжні відгуки учнів автошколи у Google та фото випускників з посвідченнями водія. Понад 4000 випускників за 5 років.',
    path: 'vidguky.html',
    active: 'vidguky',
    schema: [orgSchema(), breadcrumbs([['Головна', ''], ['Відгуки', 'vidguky.html']])],
    body,
  });
