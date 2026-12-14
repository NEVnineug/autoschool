import { SITE } from '../data.mjs';
import { page, icon } from '../layout.mjs';

const body = `<section class="notfound">
  <div class="container notfound__inner">
    <p class="notfound__code" aria-hidden="true">404</p>
    <h1 class="h1">Схоже, ви з’їхали з маршруту</h1>
    <p class="lead">Сторінку не знайдено. Поверніться на головну або одразу запишіться на навчання.</p>
    <div class="notfound__btns">
      <a class="btn btn--primary btn--lg" href="index.html"><span>На головну</span>${icon('arrow', 'btn__arrow')}</a>
      <a class="btn btn--outline-light btn--lg" href="${SITE.phoneHref}">${icon('phone')} ${SITE.phone}</a>
    </div>
  </div>
</section>`;

export default () => page({ title: 'Сторінку не знайдено — Автошкола', description: 'Сторінку не знайдено.', path: '404.html', body }).replace('<head>', '<head>\n<meta name="robots" content="noindex">\n<base href="/">');
