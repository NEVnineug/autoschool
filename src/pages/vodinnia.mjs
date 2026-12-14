import { SITE, PRICES } from '../data.mjs';
import { page, icon, ctaBlock, orgSchema, breadcrumbs, pageHero } from '../layout.mjs';
import { img, fleet, faqBlock } from './index.mjs';

const fmt = (n) => n.toLocaleString('uk-UA').replace(/\s/g, ' ');

const body = `
${pageHero({
  eyebrow: 'Практичне керування',
  title: 'Водіння з інструктором і відновлення навичок',
  lead: 'Для учнів курсу категорії «В» і для тих, хто вже має посвідчення, але хоче впевнено повернутися за кермо. Індивідуальний графік, механіка або автомат.',
  crumbs: ['Водіння'],
  aside: `<div class="page-hero__price">
    <p class="page-hero__price-kicker">Вартість заняття</p>
    <p class="page-hero__price-main"><b>${PRICES.lesson45}</b> грн <span>/ 45 хв</span></p>
    <p class="page-hero__price-sub">Повний урок 90 хв — <b>${fmt(PRICES.lesson90)} грн</b></p>
    <button type="button" class="btn btn--primary btn--lg btn--block" data-open="lead" data-interest="Практичне водіння"><span>Хочу їздити</span>${icon('arrow', 'btn__arrow')}</button>
  </div>`,
})}

<section class="section drive" aria-labelledby="drive-title">
  <div class="container drive__grid">
    <div class="drive__media reveal">
      <figure>${img(10, 'Учениця за кермом навчального автомобіля', { sizes: '(max-width: 760px) 92vw, 520px' })}</figure>
      <figure>${img(16, 'Майданчик для відпрацювання навичок керування', { sizes: '(max-width: 760px) 45vw, 260px' })}</figure>
      <figure>${img(3, 'Навчальний автомобіль автошколи', { sizes: '(max-width: 760px) 45vw, 260px' })}</figure>
    </div>
    <div class="drive__content">
      <div class="reveal">
        <p class="eyebrow">Як це працює</p>
        <h2 class="h2" id="drive-title">Платите за кожне водіння окремо — без великих передоплат</h2>
      </div>
      <ul class="feature-list">
        ${[
          ['users', 'Понад 10 майстрів керування', 'Інструктори з різним графіком — порадимо та підберемо індивідуально під ваш час.'],
          ['gear', 'Механіка або автомат', 'Автомобілі з механічною та автоматичною коробкою передач — обирайте, на чому вчитися.'],
          ['route', 'Маршрути СЦ 3246 до автоматизму', 'Ретельно «вилизуємо» екзаменаційні маршрути, щоб на іспиті ніщо не стало несподіванкою.'],
          ['car', 'Авто на іспит', 'Подаємо навчальне авто на іспит у сервісний центр МВС.'],
          ['refresh', 'Відновлення навичок', 'Індивідуальне навчання для тих, хто має посвідчення, але втратив упевненість.'],
          ['clock', '1 урок — 90 хвилин', `Повноцінне заняття з інструктором: ${fmt(PRICES.lesson90)} грн. Можна брати й по 45 хв — ${PRICES.lesson45} грн.`],
        ]
          .map(([ic, t, d], i) => `<li class="feature reveal" style="--d:${(i % 2) * 70}ms"><span class="feature__ico">${icon(ic)}</span><div><h3>${t}</h3><p>${d}</p></div></li>`)
          .join('')}
      </ul>
    </div>
  </div>
</section>

<section class="section who" aria-labelledby="who-title">
  <div class="container">
    <div class="section-head reveal"><p class="eyebrow">Кому підійде</p><h2 class="h2" id="who-title">Два сценарії — один результат: впевнене водіння</h2></div>
    <div class="who__grid">
      <article class="who__card reveal">
        <span class="who__n">A</span>
        <h3>Ви вчитеся на категорію «В»</h3>
        <p>Після теоретичного іспиту школа реєструє вас на водіння в базі МВС. Далі — практика з атестованим інструктором, внутрішній іспит і державний іспит на авто школи.</p>
        <a class="link-arrow" href="index.html#kurs">Етапи навчання ${icon('arrow')}</a>
      </article>
      <article class="who__card who__card--dark reveal" style="--d:90ms">
        <span class="who__n">B</span>
        <h3>Маєте посвідчення, але не їздите</h3>
        <p>Індивідуальні заняття з відновлення навичок водіння — у вашому темпі. Порадимо та підберемо інструктора під ваш час.</p>
        <button type="button" class="link-arrow link-arrow--light" data-open="lead" data-interest="Відновлення навичок">Записатися на відновлення ${icon('arrow')}</button>
      </article>
    </div>
  </div>
</section>

<section class="section fleet-sec" id="avtopark" aria-labelledby="fleet-title">
  <div class="container">
    <div class="section-head section-head--split reveal">
      <div><p class="eyebrow">Автопарк</p><h2 class="h2" id="fleet-title">Оберіть авто для навчання</h2></div>
      <p class="lead">Сучасні автомобілі з автоматичною та механічною коробкою передач.</p>
    </div>
    <div class="reveal">${fleet()}</div>
  </div>
</section>

<section class="section faq" aria-labelledby="faq-title">
  <div class="container faq__grid">
    <div class="faq__aside reveal">
      <p class="eyebrow">Питання та відповіді</p>
      <h2 class="h2" id="faq-title">Про практичні заняття</h2>
      <a class="faq__phone" href="${SITE.phoneHref}" data-track="call">${icon('phone')} ${SITE.phone}</a>
      <p class="faq__hours">${SITE.hours}</p>
    </div>
    <div class="reveal">${faqBlock([
      ['Скільки коштує одне заняття?', `45 хвилин водіння — ${PRICES.lesson45} грн. Повний урок з інструктором триває 90 хвилин і коштує ${fmt(PRICES.lesson90)} грн.`],
      ['Як оплачувати водіння?', 'Окремо за кожне заняття з інструктором — жодних великих передоплат.'],
      ['Чи можна обрати автомат?', 'Так. У нашому автопарку є авто як з автоматичною, так і з механічною коробкою передач.'],
      ['Чи підійде мені, якщо я вже маю посвідчення?', 'Так, ми проводимо індивідуальне навчання з відновлення навичок водіння.'],
      ['На якому авто я складатиму іспит?', 'Подаємо навчальне авто школи на іспит у сервісний центр МВС.'],
    ])}</div>
  </div>
</section>

${ctaBlock({ id: 'drive-cta', title: 'Запишіться на перше водіння', text: 'Залиште номер — підберемо інструктора, авто та час, які підходять саме вам.', interest: 'Практичне водіння', submit: 'Записатися на водіння', points: ['Оплата окремо за кожне заняття', 'Механіка або автомат — на ваш вибір', 'Інструктора підберемо під ваш графік'] })}
`;

export default () =>
  page({
    title: 'Практичне водіння з інструктором та відновлення навичок — 950 грн / 45 хв',
    description: 'Заняття з водіння з атестованим інструктором: механіка або автомат, маршрути СЦ 3246, авто на іспит у сервісний центр МВС. Відновлення навичок водіння. 950 грн / 45 хв, урок 90 хв — 1900 грн.',
    path: 'vodinnia.html',
    active: 'vodinnia',
    schema: [orgSchema(), breadcrumbs([['Головна', ''], ['Водіння', 'vodinnia.html']])],
    body,
  });
