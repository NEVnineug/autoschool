import { SITE, PRICES, BRANCHES, CARS, REVIEWS, STEPS, FAQ } from '../data.mjs';
import { page, icon, esc, leadForm, ctaBlock, orgSchema, routeUrl } from '../layout.mjs';

export const img = (id, alt, { cls = '', sizes = '(max-width: 760px) 92vw, 480px', eager = false, w = 960, h = 960 } = {}) =>
  `<img class="${cls}" src="assets/img/gallery/g${String(id).padStart(2, '0')}.webp" srcset="assets/img/gallery/g${String(id).padStart(2, '0')}-sm.webp 480w, assets/img/gallery/g${String(id).padStart(2, '0')}.webp 960w" sizes="${sizes}" alt="${esc(alt)}" width="${w}" height="${h}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

const fmt = (n) => n.toLocaleString('uk-UA').replace(/\s/g, ' ');

export const startBadge = (g) =>
  g.start
    ? `<span class="badge badge--go">${icon('calendar')} Старт ${g.start}</span>`
    : g.rolling
      ? `<span class="badge badge--go">${icon('refresh')} Круговий набір</span>`
      : `<span class="badge badge--wait">${g.days === 'За запитом' ? 'Формуємо групу' : 'Плануємо дату старту'}</span>`;

export const schedulePanel = (b) => `<div class="sched-panel__head">
    <div>
      <p class="sched-panel__city">${b.city}</p>
      <h3 class="sched-panel__place">${b.place}</h3>
      <p class="sched-panel__addr">${icon('pin')} ${b.address}</p>
    </div>
    <a class="btn btn--ghost btn--sm" href="${routeUrl(b)}" target="_blank" rel="noopener">${icon('route')} Маршрут</a>
  </div>
  ${b.theoryPrice ? `<p class="sched-panel__promo">${icon('wallet')}<span>У цій філії теорія — всього <b>${fmt(b.theoryPrice)}&nbsp;грн</b></span></p>` : ''}
  <ul class="groups">
    ${b.groups
      .map(
        (g) => `<li class="group">
      <div class="group__type">${g.type}</div>
      <div class="group__time"><b>${g.days.replace(' · ', '<br>')}</b>${g.time ? `<span>${g.time}</span>` : ''}</div>
      <div class="group__start">${startBadge(g)}</div>
      ${g.note ? `<p class="group__note">${g.note}</p>` : ''}
    </li>`
      )
      .join('')}
  </ul>
  <button type="button" class="btn btn--primary btn--block-sm" data-open="lead" data-branch="${esc(b.formValue)}">Записатися в цю філію ${icon('arrow', 'btn__arrow')}</button>`;

export const scheduleTabs = (idPrefix = 'sch') => `<div class="sched" data-tabs>
  <div class="sched__tabs" role="tablist" aria-label="Філії">
    ${BRANCHES.map(
      (b, i) => `<button type="button" role="tab" class="sched__tab" id="${idPrefix}-tab-${b.id}" aria-controls="${idPrefix}-panel-${b.id}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">
      <span class="sched__tab-city">${b.city}</span>
      <span class="sched__tab-place">${b.place}</span>
      <span class="sched__tab-next">${(() => {
        const s = b.groups.map((g) => g.start).filter(Boolean);
        return s.length ? `Старт ${[...new Set(s)].join(' · ')}` : b.groups.some((g) => g.rolling) ? 'Круговий набір' : 'Набір триває';
      })()}</span>
    </button>`
    ).join('')}
  </div>
  ${BRANCHES.map(
    (b, i) => `<div class="sched-panel" role="tabpanel" id="${idPrefix}-panel-${b.id}" aria-labelledby="${idPrefix}-tab-${b.id}"${i === 0 ? '' : ' hidden'}>${schedulePanel(b)}</div>`
  ).join('')}
</div>`;

export const carCard = (c) => `<article class="car" data-gear="${c.gear}">
  <div class="car__img"><img src="assets/img/cars/${c.img}.webp" alt="Навчальний автомобіль ${esc(c.name)}" width="480" height="480" loading="lazy" decoding="async"></div>
  <div class="car__body">
    <h3 class="car__name">${c.name}</h3>
    <p class="car__meta"><span>${c.body}</span><span class="car__gear car__gear--${c.gear}">${c.gear === 'auto' ? 'Автомат' : 'Механіка'}</span></p>
  </div>
</article>`;

export const fleet = () => `<div class="fleet" data-fleet>
  <div class="seg" role="group" aria-label="Фільтр за типом КПП">
    <button type="button" class="seg__btn is-active" data-filter="all" aria-pressed="true">Усі <span>${CARS.length}</span></button>
    <button type="button" class="seg__btn" data-filter="auto" aria-pressed="false">Автомат <span>${CARS.filter((c) => c.gear === 'auto').length}</span></button>
    <button type="button" class="seg__btn" data-filter="manual" aria-pressed="false">Механіка <span>${CARS.filter((c) => c.gear === 'manual').length}</span></button>
  </div>
  <div class="fleet__track" data-scroller tabindex="0" aria-label="Автомобілі автошколи">
    ${CARS.map(carCard).join('')}
  </div>
  <div class="scroller-nav" aria-hidden="false">
    <button type="button" class="scroller-nav__btn scroller-nav__btn--prev" data-scroll="-1" aria-label="Попередні">${icon('chevron')}</button>
    <button type="button" class="scroller-nav__btn" data-scroll="1" aria-label="Наступні">${icon('chevron')}</button>
  </div>
</div>`;

export const reviewCard = (r, i) => `<article class="review reveal" style="--d:${i * 80}ms">
  <div class="review__stars" role="img" aria-label="Оцінка 5 з 5">${icon('star')}${icon('star')}${icon('star')}${icon('star')}${icon('star')}</div>
  <blockquote class="review__quote">«${r.short}»</blockquote>
  <details class="review__more">
    <summary>Читати відгук повністю</summary>
    <p>${r.text}</p>
  </details>
  <footer class="review__foot">
    <span class="review__avatar" aria-hidden="true">${r.name[0]}</span>
    <span><b>${r.name}</b><small>${icon('google')} Відгук у Google · ${r.date}</small></span>
    <button type="button" class="review__src" data-lightbox-single="assets/img/gallery/${r.img}.webp" data-caption="Оригінал відгуку: ${esc(r.name)}" aria-label="Переглянути скриншот відгуку">${icon('zoom')}</button>
  </footer>
</article>`;

export const gradsStrip = (ids = [14, 23, 20, 26, 28, 30, 27, 25]) => `<div class="grads" data-scroller tabindex="0" aria-label="Фото випускників">
  ${ids.map((id) => `<figure class="grads__item"><img src="assets/img/gallery/g${String(id).padStart(2, '0')}-sm.webp" srcset="assets/img/gallery/g${String(id).padStart(2, '0')}-xs.webp 320w, assets/img/gallery/g${String(id).padStart(2, '0')}-sm.webp 480w" sizes="(max-width: 760px) 190px, 250px" alt="Випускник автошколи з посвідченням водія" width="480" height="480" loading="lazy" decoding="async"></figure>`).join('')}
</div>`;

export const faqBlock = (items = FAQ) => `<div class="faq__list">
  ${items
    .map(
      ([q, a], i) => `<details class="faq__item"${i === 0 ? ' open' : ''}>
    <summary><span>${q}</span><i aria-hidden="true">${icon('plus')}</i></summary>
    <div class="faq__a"><p>${a}</p></div>
  </details>`
    )
    .join('')}
</div>`;

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

const body = `
<section class="hero" aria-labelledby="hero-title">
  <div class="hero__bg" aria-hidden="true"><span></span><span></span><span></span></div>
  <div class="container hero__grid">
    <div class="hero__content">
      <p class="hero__kicker"><span class="h-sign" aria-hidden="true">Н</span> Автошкола категорії «В» · 6 філій біля дому</p>
      <h1 class="hero__title" id="hero-title">Посвідчення водія <span class="nowrap">категорії «В»</span> <em>вже через 12&nbsp;тижнів</em></h1>
      <p class="hero__lead">Теорія в класі або онлайн, водіння з атестованим інструктором на екзаменаційних маршрутах СЦ&nbsp;3246. Ведемо вас від першого заняття до посвідчення — з першого по останній крок.</p>
      <div class="hero__ctas">
        <button type="button" class="btn btn--primary btn--xl" data-open="lead"><span>Записатися на навчання</span>${icon('arrow', 'btn__arrow')}</button>
        <a class="btn btn--outline-light btn--xl" href="#rozklad">${icon('calendar')} Розклад груп</a>
      </div>
      <ul class="hero__facts">
        <li><b>${fmt(PRICES.theory)}&nbsp;₴</b><span>перший внесок — теорія</span></li>
        <li><b>${PRICES.lesson45}&nbsp;₴</b><span>водіння, 45&nbsp;хв</span></li>
        <li><b><span data-count="4000">4000</span>+</b><span>випускників за 5&nbsp;років</span></li>
      </ul>
    </div>
    <div class="hero__visual">
      <figure class="hero__photo">${img(15, 'Учениця за кермом навчального авто автошколи з написом «Учбовий»', { eager: true, sizes: '(max-width: 760px) 90vw, 560px' })}</figure>
      <div class="hero__card hero__card--start">
        <span class="hero__card-ico">${icon('calendar')}</span>
        <span><small>Найближчі старти груп</small><b>${[...new Set(BRANCHES.flatMap((b) => b.groups.map((g) => g.start)).filter(Boolean))].sort((a, b) => a.split('.').reverse().join('').localeCompare(b.split('.').reverse().join(''))).slice(0, 2).join(' · ') || 'Набір триває'}</b></span>
      </div>
      <div class="hero__card hero__card--gear">
        <span class="hero__card-ico hero__card-ico--dark">${icon('gear')}</span>
        <span><small>КПП на ваш вибір</small><b>Механіка або автомат</b></span>
      </div>
    </div>
  </div>
</section>

<section class="quick" aria-label="Швидкий запис">
  <div class="container">
    <div class="quick__card reveal">
      <div class="quick__intro">
        <p class="quick__title">Запишіться за 30 секунд</p>
        <p class="quick__text">Передзвонимо, підберемо філію та зручну групу.</p>
      </div>
      ${leadForm({ id: 'quick', compact: true, submit: 'Записатися' })}
    </div>
    <p class="quick__areas">Запрошуємо жителів: ${SITE.areas.map((a) => `<span>${a}</span>`).join('')} та всіх бажаючих</p>
  </div>
</section>

<section class="section perks" id="perevagy" aria-labelledby="perks-title">
  <div class="container">
    <div class="section-head reveal">
      <p class="eyebrow">Що ви отримуєте</p>
      <h2 class="h2" id="perks-title">Усе, щоб упевнено сісти за кермо</h2>
    </div>
    <ul class="perks__grid">
      ${[
        ['shield', 'Професійні атестовані інструктори', 'Понад 10 майстрів керування з різним графіком. Інструктори — і чоловіки, і жінки.'],
        ['route', 'Екзаменаційні маршрути СЦ 3246', 'Ретельно відпрацьовуємо саме ті маршрути, якими ви поїдете на іспиті.'],
        ['users', 'Супровід на теоретичний іспит', 'Після теорії їдемо групою в сервісний центр МВС — ви не залишаєтесь сам на сам.'],
        ['laptop', 'Теорія офлайн та онлайн', 'Займайтеся в класі філії або дистанційно — як вам зручніше.'],
        ['refresh', 'Відновлення навичок водіння', 'Індивідуальні заняття для тих, хто вже має посвідчення, але давно не їздив.'],
        ['heart', 'Дружня атмосфера навчання', 'Пояснюємо доступно, відповідаємо на всі питання і підтримуємо до самого іспиту.'],
      ]
        .map(
          ([ic, t, d], i) => `<li class="perk reveal" style="--d:${(i % 3) * 70}ms">
        <span class="perk__ico">${icon(ic)}</span>
        <h3 class="perk__title">${t}</h3>
        <p class="perk__text">${d}</p>
      </li>`
        )
        .join('')}
    </ul>
  </div>
</section>

<section class="section why" id="chomu" aria-labelledby="why-title">
  <div class="container why__grid">
    <div class="why__media reveal">
      <figure class="why__photo why__photo--a">${img(13, 'Клас для теоретичних занять автошколи', { sizes: '(max-width: 760px) 70vw, 420px' })}</figure>
      <figure class="why__photo why__photo--b">${img(14, 'Випускник автошколи з новим посвідченням водія', { sizes: '(max-width: 760px) 50vw, 300px' })}</figure>
      <p class="why__quote">Отримати посвідчення водія виявилося простіше, ніж вибрати автомобіль&nbsp;:)</p>
    </div>
    <div class="why__content">
      <div class="reveal">
        <p class="eyebrow">Чому обирають нас</p>
        <h2 class="h2" id="why-title">Нас знають і рекомендують як кращих у місті</h2>
      </div>
      <dl class="stats">
        <div class="stat reveal"><dt><span data-count="4000">4000</span>+</dt><dd>учнів випустили за 5 років</dd></div>
        <div class="stat reveal" style="--d:70ms"><dt>18–63</dt><dd>роки — вік наших учнів: навчимо в будь-якому віці</dd></div>
        <div class="stat reveal" style="--d:140ms"><dt>10+</dt><dd>майстрів керування з різним графіком</dd></div>
        <div class="stat reveal" style="--d:210ms"><dt>6</dt><dd>філій — оберіть найближчу до дому</dd></div>
      </dl>
      <ul class="checklist reveal">
        <li>${icon('check')} Механіка або автомат КПП — на ваш вибір</li>
        <li>${icon('check')} Інструктори — чоловіки та жінки</li>
        <li>${icon('check')} З першого по останній крок — ми з вами</li>
      </ul>
    </div>
  </div>
</section>

<section class="section road" id="kurs" aria-labelledby="road-title">
  <div class="container road__grid">
    <div class="road__aside reveal">
      <p class="eyebrow eyebrow--light">Курс категорії «В»</p>
      <h2 class="h2" id="road-title">Шість кроків від заявки до посвідчення</h2>
      <p class="lead">Ви вчитеся — організаційні питання беремо на себе: реєстрацію в базі МВС, супровід на іспит, авто для складання.</p>
      <div class="road__term"><b>≈12</b><span>тижнів<br>навчання</span></div>
      <button type="button" class="btn btn--primary btn--lg" data-open="lead"><span>Залишити заявку</span>${icon('arrow', 'btn__arrow')}</button>
    </div>
    <ol class="road__steps">
      ${STEPS.map(
        (s, i) => `<li class="step reveal">
        <span class="step__n">${String(i + 1).padStart(2, '0')}</span>
        <div class="step__body"><h3 class="step__title">${s.t}</h3><p>${s.d}</p></div>
      </li>`
      ).join('')}
    </ol>
  </div>
</section>

<section class="section pricing" id="ciny" aria-labelledby="price-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>
        <p class="eyebrow">Вартість</p>
        <h2 class="h2" id="price-title">Платите поетапно, а не всю суму одразу</h2>
      </div>
      <p class="lead">Теорія оплачується одразу — це перший внесок. Водіння — частинами, окремо за кожне заняття з інструктором.</p>
    </div>
    <div class="pricing__grid">
      <article class="price-card reveal">
        <header class="price-card__head">
          <span class="price-card__ico">${icon('book')}</span>
          <div><p class="price-card__kicker">Крок 1</p><h3 class="price-card__title">Теоретичне навчання</h3></div>
        </header>
        <p class="price-card__price"><b>${fmt(PRICES.theory)}</b> <span>грн за курс</span></p>
        <ul class="price-card__list">
          <li>${icon('check')} Заняття в групі — у класі або онлайн</li>
          <li>${icon('check')} Ранкові, вечірні групи та групи вихідного дня</li>
          <li>${icon('check')} Супровід групи на теоретичний іспит у СЦ МВС</li>
          <li>${icon('check')} Оплата одразу — це ваш перший внесок</li>
        </ul>
        <p class="price-card__promo">${icon('wallet')}<span>У Боярці (ТРЦ «Квартал») — <b>${fmt(PRICES.theoryBoyarka)}&nbsp;грн</b></span></p>
        <button type="button" class="btn btn--dark btn--block" data-open="lead"><span>Записатися на теорію</span>${icon('arrow', 'btn__arrow')}</button>
      </article>
      <article class="price-card price-card--accent reveal" style="--d:90ms">
        <header class="price-card__head">
          <span class="price-card__ico">${icon('wheel')}</span>
          <div><p class="price-card__kicker">Крок 2</p><h3 class="price-card__title">Практичне водіння</h3></div>
        </header>
        <div class="price-card__dual">
          <p class="price-card__price"><b>${PRICES.lesson45}</b> <span>грн / 45 хв</span></p>
          <p class="price-card__price price-card__price--alt"><b>${fmt(PRICES.lesson90)}</b> <span>грн / повний урок 90 хв</span></p>
        </div>
        <ul class="price-card__list">
          <li>${icon('check')} Оплата окремо за кожне водіння</li>
          <li>${icon('check')} Механіка або автомат — на ваш вибір</li>
          <li>${icon('check')} Відпрацювання маршрутів СЦ 3246</li>
          <li>${icon('check')} Навчальне авто на іспит у сервісний центр МВС</li>
        </ul>
        <button type="button" class="btn btn--primary btn--block" data-open="lead"><span>Хочу їздити</span>${icon('arrow', 'btn__arrow')}</button>
      </article>
    </div>
  </div>
</section>

<section class="section schedule" id="rozklad" aria-labelledby="sched-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>
        <p class="eyebrow">Розклад занять</p>
        <h2 class="h2" id="sched-title">Набір нових груп у наших філіях</h2>
      </div>
      <p class="lead">Оберіть філію поруч із домом і зручний час: ранок, вечір або вихідні. <a class="link-arrow" href="filii.html">Усі філії на карті ${icon('arrow')}</a></p>
    </div>
    <div class="reveal">${scheduleTabs('home')}</div>
  </div>
</section>

<section class="section fleet-sec" id="avtopark" aria-labelledby="fleet-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>
        <p class="eyebrow">Автопарк</p>
        <h2 class="h2" id="fleet-title">Навчайтеся на механіці або автоматі</h2>
      </div>
      <p class="lead">Сучасні автомобілі з автоматичною та механічною коробкою передач. На навчальному авто школи ви й складатимете іспит. <a class="link-arrow" href="vodinnia.html">Про практичне водіння ${icon('arrow')}</a></p>
    </div>
    <div class="reveal">${fleet()}</div>
  </div>
</section>

<section class="section reviews" id="vidguky" aria-labelledby="rev-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div>
        <p class="eyebrow">Відгуки учнів</p>
        <h2 class="h2" id="rev-title">«Здала з першого разу без жодних хабарів»</h2>
      </div>
      <p class="lead">Справжні відгуки наших учнів у Google — дослівно, без редагування. <a class="link-arrow" href="vidguky.html">Усі відгуки та фото ${icon('arrow')}</a></p>
    </div>
    <div class="reviews__grid">${REVIEWS.map(reviewCard).join('')}</div>
  </div>
  <div class="grads-wrap reveal">
    <div class="container grads-wrap__head">
      <h3 class="h3">Вони вже за кермом</h3>
      <a class="link-arrow" href="vidguky.html#galereya">Більше фото ${icon('arrow')}</a>
    </div>
    ${gradsStrip()}
  </div>
</section>

<section class="section faq" id="faq" aria-labelledby="faq-title">
  <div class="container faq__grid">
    <div class="faq__aside reveal">
      <p class="eyebrow">Питання та відповіді</p>
      <h2 class="h2" id="faq-title">Часті запитання</h2>
      <p class="lead">Не знайшли відповіді? Зателефонуйте — розкажемо все про навчання.</p>
      <a class="faq__phone" href="${SITE.phoneHref}" data-track="call">${icon('phone')} ${SITE.phone}</a>
      <p class="faq__hours">${SITE.hours}</p>
    </div>
    <div class="reveal">${faqBlock()}</div>
  </div>
</section>

${ctaBlock({ id: 'home-cta' })}
`;

export default () =>
  page({
    title: 'Автошкола у Вишневому, Крюківщині, Софіївській Борщагівці, Гатному, Боярці — категорія «В» за 12 тижнів',
    description: 'Навчання водінню категорії «В» за 12 тижнів. 6 філій: Вишневе, Крюківщина, Софіївська Борщагівка, Гатне, Боярка. Теорія 5000 грн, водіння 950 грн/45 хв. Механіка або автомат. ☎ +38 (093) 155 4000',
    path: '',
    active: '',
    schema: [orgSchema(), faqSchema],
    body,
  });
