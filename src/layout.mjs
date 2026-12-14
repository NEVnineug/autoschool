import { SITE, BRANCHES } from './data.mjs';

export const esc = (s = '') => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// ---------- Іконки (SVG sprite) ----------
const ICONS = {
  phone: '<path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 0 0 6.1 6.1l1.4-2.3L20 15.5V19a1.5 1.5 0 0 1-1.6 1.5A16.5 16.5 0 0 1 3.5 5.6 1.5 1.5 0 0 1 5 4Z"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>',
  check: '<path d="m4.5 12.5 4.8 4.8L19.5 7"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  pin: '<path d="M12 21s-6.5-6.1-6.5-11a6.5 6.5 0 0 1 13 0c0 4.9-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="1.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  wheel: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="2"/><path d="M3.8 10.5c2.6-.9 5.3-1.3 8.2-1.3s5.6.4 8.2 1.3M10.3 13.6 6.5 19M13.7 13.6l3.8 5.4"/>',
  user: '<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20c.9-3.9 3.8-6 7.5-6s6.6 2.1 7.5 6"/>',
  users: '<circle cx="9" cy="8.5" r="3.3"/><path d="M2.8 19.5c.8-3.4 3.2-5.2 6.2-5.2s5.4 1.8 6.2 5.2"/><path d="M15.5 5.6a3.3 3.3 0 0 1 0 6M17.6 14.6c1.8.6 3 2.2 3.6 4.9"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.1 7.5 9.5 4.3-1.4 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12 2.2 2.2 4.2-4.4"/>',
  gear: '<path d="M6 4v16M12 4v16M18 4v8M6 12h12"/><circle cx="6" cy="4" r="1.3"/><circle cx="12" cy="4" r="1.3"/><circle cx="18" cy="4" r="1.3"/><circle cx="6" cy="20" r="1.3"/><circle cx="12" cy="20" r="1.3"/>',
  route: '<circle cx="6" cy="18" r="2.3"/><circle cx="18" cy="6" r="2.3"/><path d="M8.3 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.7"/>',
  book: '<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5v-13ZM20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5v-13Z"/>',
  laptop: '<rect x="4.5" y="5" width="15" height="10" rx="1.2"/><path d="M2.5 19h19"/>',
  refresh: '<path d="M19.5 12a7.5 7.5 0 1 1-2.2-5.3M19.5 4.5v4h-4"/>',
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z"/>',
  star: '<path d="m12 3.5 2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9-4.3-4.1 5.9-.8L12 3.5Z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  wallet: '<path d="M4 7.5A1.5 1.5 0 0 1 5.5 6h13A1.5 1.5 0 0 1 20 7.5v10a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 17.5v-10Z"/><path d="M16 12.5h4M7 6V4.8a1 1 0 0 1 1.2-1l8.6 2.2"/>',
  car: '<path d="M4 15.5v-3l2-5A1.6 1.6 0 0 1 7.5 6.5h9A1.6 1.6 0 0 1 18 7.5l2 5v3"/><rect x="3" y="12.5" width="18" height="5" rx="1.2"/><path d="M6 17.5V19M18 17.5V19"/><circle cx="7" cy="15" r=".6"/><circle cx="17" cy="15" r=".6"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r=".6"/>',
  facebook: '<path d="M14 8.5h2.5V5H14a3.5 3.5 0 0 0-3.5 3.5V11H8v3.5h2.5V21H14v-6.5h2.5L17 11h-3V9a.5.5 0 0 1 .5-.5Z"/>',
  google: '<path d="M20 12.2c0-.6-.1-1.2-.2-1.7H12v3.3h4.5a3.9 3.9 0 0 1-1.7 2.5v2h2.7C19 16.9 20 14.8 20 12.2Z"/><path d="M12 20.5c2.3 0 4.2-.8 5.5-2.1l-2.7-2a5 5 0 0 1-7.5-2.7H4.5v2.1A8.5 8.5 0 0 0 12 20.5Z"/><path d="M7.3 13.7a5 5 0 0 1 0-3.4V8.2H4.5a8.5 8.5 0 0 0 0 7.6l2.8-2.1Z"/><path d="M12 6.9c1.3 0 2.4.4 3.3 1.3l2.4-2.4A8.5 8.5 0 0 0 4.5 8.2l2.8 2.1A5 5 0 0 1 12 6.9Z"/>',
  zoom: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4M11 8v6M8 11h6"/>',
};

export const iconSprite = () =>
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`)
    .join('')}</defs></svg>`;

export const icon = (name, cls = '') => `<svg class="ico ${cls}" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export const logo = (variant = 'dark') =>
  `<img src="assets/img/brand/${variant === 'light' ? 'logo-light' : 'logo'}.svg" alt="Автошкола ФОП Скиба" width="200" height="84" class="logo-img">`;

// ---------- Навігація ----------
export const NAV = [
  { href: 'index.html#kurs', label: 'Навчання', key: 'kurs' },
  { href: 'index.html#ciny', label: 'Ціни', key: 'ciny' },
  { href: 'filii.html', label: 'Філії та розклад', key: 'filii' },
  { href: 'vodinnia.html', label: 'Водіння', key: 'vodinnia' },
  { href: 'vidguky.html', label: 'Відгуки', key: 'vidguky' },
  { href: 'kontakty.html', label: 'Контакти', key: 'kontakty' },
];

// ---------- Форма заявки ----------
let formCounter = 0;
export const branchOptions = (selected = '') =>
  `<option value="">Оберіть філію</option>` +
  BRANCHES.map((b) => `<option value="${esc(b.formValue)}"${b.formValue === selected ? ' selected' : ''}>${esc(b.city)} — ${esc(b.place)}</option>`).join('') +
  `<option value="Ще не визначився">Ще не визначився(-лась)</option>`;

export const leadForm = ({ id = 'form', title = '', submit = 'Записатися на навчання', branch = '', interest = 'Курс категорії B', compact = false, dark = false, withBranch = true } = {}) => {
  const n = ++formCounter;
  const f = (s) => `${id}-${s}-${n}`;
  return `<form class="lead-form${compact ? ' lead-form--compact' : ''}${dark ? ' lead-form--dark' : ''}" data-lead-form="${esc(id)}" novalidate>
  ${title ? `<p class="lead-form__title">${title}</p>` : ''}
  <input type="hidden" name="interest" value="${esc(interest)}">
  <div class="lead-form__fields">
    <div class="field">
      <label for="${f('name')}">Ваше ім’я</label>
      <input id="${f('name')}" name="name" type="text" autocomplete="name" placeholder="Як до вас звертатися" required minlength="2">
      <span class="field__error" role="alert"></span>
    </div>
    <div class="field">
      <label for="${f('phone')}">Телефон</label>
      <input id="${f('phone')}" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="+38 (0__) ___-__-__" required>
      <span class="field__error" role="alert"></span>
    </div>
    ${withBranch ? `<div class="field">
      <label for="${f('filial')}">Філія</label>
      <div class="select"><select id="${f('filial')}" name="filial">${branchOptions(branch)}</select></div>
    </div>` : ''}
    <button type="submit" class="btn btn--primary btn--lg lead-form__submit"><span>${submit}</span>${icon('arrow', 'btn__arrow')}</button>
  </div>
  <p class="lead-form__note">Натискаючи кнопку, ви погоджуєтесь з <a href="polityka.html">політикою конфіденційності</a>. Ми передзвонимо та підберемо зручну групу.</p>
  <div class="lead-form__success" hidden tabindex="-1">
    <span class="lead-form__success-icon">${icon('check')}</span>
    <div><p class="lead-form__success-title">Дякуємо! Заявку надіслано.</p>
    <p>Ми зателефонуємо вам найближчим часом (${SITE.hoursShort}). Якщо зручніше — подзвоніть самі: <a href="${SITE.phoneHref}">${SITE.phone}</a></p></div>
  </div>
  <div class="lead-form__fail" hidden>Не вдалося надіслати заявку. Будь ласка, зателефонуйте нам: <a href="${SITE.phoneHref}">${SITE.phone}</a></div>
</form>`;
};

// ---------- <head> ----------
export const head = ({ title, description, path = '', ogImage = 'assets/img/og.jpg', schema = [] }) => {
  const url = `${SITE.url}/${path}`;
  return `<!doctype html>
<html lang="uk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#111111">
<meta name="format-detection" content="telephone=no">
<meta property="og:type" content="website">
<meta property="og:locale" content="uk_UA">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="assets/img/brand/favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon.ico" sizes="any">
<link rel="apple-touch-icon" href="assets/img/brand/apple-touch-icon.png">
<link rel="preload" href="assets/fonts/montserrat-cyrillic-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="assets/fonts/golos-text-cyrillic-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<script>document.documentElement.classList.add('js')</script>
<link rel="stylesheet" href="assets/css/main.css?v=${BUILD_ID}">
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
</head>`;
};

export const BUILD_ID = Date.now().toString(36);

// ---------- Header ----------
export const header = (active = '') => `<a class="skip-link" href="#main">Перейти до змісту</a>
<div class="topbar">
  <div class="container topbar__inner">
    <p class="topbar__areas">${icon('pin')} 6 філій: Вишневе · Крюківщина · Софіївська Борщагівка · Гатне · Боярка</p>
    <div class="topbar__right">
      <span>${icon('clock')} ${SITE.hours}</span>
      <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
      <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
    </div>
  </div>
</div>
<header class="site-header" data-header>
  <div class="container site-header__inner">
    <a href="index.html" class="site-header__logo" aria-label="Автошкола — на головну">${logo()}</a>
    <nav class="nav" aria-label="Головне меню">
      <ul class="nav__list">
        ${NAV.map((n) => `<li><a class="nav__link${n.key === active ? ' is-active' : ''}" href="${n.href}"${n.key === active ? ' aria-current="page"' : ''}>${n.label}</a></li>`).join('')}
      </ul>
    </nav>
    <div class="site-header__actions">
      <div class="header-phone">
        <a class="header-phone__num" href="${SITE.phoneHref}" data-track="call">${SITE.phone}</a>
        <button type="button" class="header-phone__hint link-btn" data-open="callback">Передзвоніть мені</button>
      </div>
      <button type="button" class="btn btn--primary btn--sm site-header__cta" data-open="lead">Записатися</button>
      <button type="button" class="burger" aria-label="Відкрити меню" aria-expanded="false" aria-controls="mnav" data-burger><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="mnav" id="mnav" hidden data-mnav>
  <nav class="mnav__inner" aria-label="Мобільне меню">
    <ul class="mnav__list">
      ${NAV.map((n, i) => `<li style="--i:${i}"><a class="mnav__link${n.key === active ? ' is-active' : ''}" href="${n.href}">${n.label}${icon('chevron')}</a></li>`).join('')}
    </ul>
    <div class="mnav__foot">
      <a class="mnav__phone" href="${SITE.phoneHref}" data-track="call">${icon('phone')} ${SITE.phone}</a>
      <p class="mnav__hours">${SITE.hours}</p>
      <button type="button" class="btn btn--primary btn--lg btn--block" data-open="lead">Записатися на навчання</button>
      <div class="mnav__social">
        <a href="${SITE.instagram}" target="_blank" rel="noopener">${icon('instagram')} Instagram</a>
        <a href="${SITE.facebook}" target="_blank" rel="noopener">${icon('facebook')} Facebook</a>
      </div>
    </div>
  </nav>
</div>`;

// ---------- Фінальний CTA ----------
export const ctaBlock = ({ title = 'Почніть шлях до посвідчення вже цього тижня', text = 'Залиште номер — підберемо філію та групу за вашим графіком, розповімо про оплату та відповімо на всі питання.', id = 'cta', interest = 'Курс категорії B', submit = 'Записатися на навчання', points = ['Перший внесок — лише за теорію', 'Водіння оплачуєте за кожне заняття', '6 філій — оберіть найближчу'] } = {}) => `<section class="cta-final" id="zapys" aria-labelledby="${id}-title">
  <div class="container cta-final__grid">
    <div class="cta-final__text reveal">
      <p class="eyebrow eyebrow--light">Запис на навчання</p>
      <h2 class="h2" id="${id}-title">${title}</h2>
      <p class="lead">${text}</p>
      <ul class="cta-final__points">${points.map((p) => `<li>${icon('check')} ${p}</li>`).join('')}</ul>
      <a class="cta-final__phone" href="${SITE.phoneHref}" data-track="call"><span>${icon('phone')}</span><span><small>Або зателефонуйте</small>${SITE.phone}</span></a>
    </div>
    <div class="cta-final__form reveal">${leadForm({ id, interest, submit })}</div>
  </div>
</section>`;

// ---------- Footer ----------
export const footer = () => `<footer class="site-footer">
  <div class="container">
    <div class="site-footer__top">
      <div class="site-footer__brand">
        <a href="index.html" aria-label="На головну">${logo('light')}</a>
        <p>Навчаємо водінню категорії «В» з нуля та допомагаємо відновити навички. Шість філій у Вишневому, Крюківщині, Софіївській Борщагівці, Гатному та Боярці.</p>
        <div class="site-footer__social">
          <a href="${SITE.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon('instagram')}</a>
          <a href="${SITE.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon('facebook')}</a>
        </div>
      </div>
      <div class="site-footer__col">
        <p class="site-footer__h">Навігація</p>
        <ul>${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join('')}</ul>
      </div>
      <div class="site-footer__col site-footer__col--wide">
        <p class="site-footer__h">Філії</p>
        <ul class="site-footer__branches">${BRANCHES.map((b) => `<li><a href="filii.html#${b.id}"><b>${b.city}, ${b.place}</b><span>${b.address}</span></a></li>`).join('')}</ul>
      </div>
      <div class="site-footer__col">
        <p class="site-footer__h">Зв’язок</p>
        <a class="site-footer__phone" href="${SITE.phoneHref}" data-track="call">${SITE.phone}</a>
        <p class="site-footer__muted">${SITE.hours}</p>
        <button type="button" class="btn btn--light btn--sm" data-open="callback">Замовити дзвінок</button>
        <a class="site-footer__partner" href="${SITE.partner.url}" target="_blank" rel="noopener">
          <span>Наші партнери</span>
          <img src="assets/img/brand/rozvytok-avto.png" alt="Розвиток-Авто — автошкола" width="183" height="79" loading="lazy">
        </a>
      </div>
    </div>
    <div class="site-footer__bottom">
      <p>© 2021–${SITE.year} ${SITE.legal}. Всі права захищені.</p>
      <a href="polityka.html">Політика конфіденційності</a>
    </div>
  </div>
</footer>
<div class="mobile-cta" data-mobile-cta>
  <a href="${SITE.phoneHref}" class="mobile-cta__call" data-track="call">${icon('phone')}<span>Подзвонити</span></a>
  <button type="button" class="btn btn--primary mobile-cta__main" data-open="lead">Записатися на навчання</button>
</div>
<dialog class="modal" id="modal-lead" aria-labelledby="modal-lead-title">
  <div class="modal__box">
    <button type="button" class="modal__close" data-close aria-label="Закрити">${icon('close')}</button>
    <p class="eyebrow">Запис на навчання</p>
    <h2 class="modal__title" id="modal-lead-title">Залиште заявку — ми передзвонимо</h2>
    <p class="modal__text">Підберемо філію, групу та інструктора під ваш графік.</p>
    ${leadForm({ id: 'modal' })}
  </div>
</dialog>
<dialog class="modal" id="modal-callback" aria-labelledby="modal-cb-title">
  <div class="modal__box">
    <button type="button" class="modal__close" data-close aria-label="Закрити">${icon('close')}</button>
    <p class="eyebrow">Зворотний дзвінок</p>
    <h2 class="modal__title" id="modal-cb-title">Замовити дзвінок</h2>
    <p class="modal__text">Залиште номер — передзвонимо в робочий час (${SITE.hoursShort}).</p>
    ${leadForm({ id: 'callback', submit: 'Передзвоніть мені', interest: 'Зворотний дзвінок', withBranch: false })}
  </div>
</dialog>
<dialog class="lightbox" id="lightbox" aria-label="Перегляд фото">
  <button type="button" class="lightbox__close" data-close aria-label="Закрити">${icon('close')}</button>
  <button type="button" class="lightbox__nav lightbox__nav--prev" data-lb-prev aria-label="Попереднє фото">${icon('chevron')}</button>
  <figure class="lightbox__fig"><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
  <button type="button" class="lightbox__nav lightbox__nav--next" data-lb-next aria-label="Наступне фото">${icon('chevron')}</button>
</dialog>
${iconSprite()}
<script>window.SITE_CFG=${JSON.stringify({ endpoint: SITE.leadEndpoint, gtm: SITE.gtm, pixel: SITE.fbPixel })};</script>
<script src="assets/js/main.js?v=${BUILD_ID}" defer></script>`;

export const page = ({ title, description, path, active, schema, body, ogImage }) =>
  `${head({ title, description, path, schema, ogImage })}
<body>
${header(active)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>
`;

// ---------- Schema.org ----------
export const orgSchema = () => ({
  '@context': 'https://schema.org',
  '@type': 'DrivingSchool',
  name: SITE.name,
  alternateName: 'Автошкола Скиба',
  url: SITE.url + '/',
  logo: SITE.url + '/assets/img/brand/logo.svg',
  image: SITE.url + '/assets/img/og.jpg',
  telephone: '+380931554000',
  priceRange: '950–5000 UAH',
  areaServed: SITE.areas,
  sameAs: [SITE.facebook, SITE.instagram],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:00', closes: '20:00' }],
  department: BRANCHES.map((b) => ({
    '@type': 'DrivingSchool',
    name: `Автошкола — ${b.city}, ${b.place}`,
    telephone: '+380931554000',
    address: { '@type': 'PostalAddress', streetAddress: b.address, addressLocality: b.city, addressRegion: 'Київська область', addressCountry: 'UA' },
    geo: { '@type': 'GeoCoordinates', latitude: b.geo[0], longitude: b.geo[1] },
  })),
});

export const breadcrumbs = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}/${path}` })),
});

export const routeUrl = (b) => `https://www.google.com/maps/search/?api=1&query=${b.geo[0]},${b.geo[1]}`;

export const pageHero = ({ eyebrow, title, lead, crumbs = [], aside = '' }) => `<section class="page-hero">
  <div class="container page-hero__grid">
    <div class="page-hero__text">
      <nav class="crumbs" aria-label="Хлібні крихти"><a href="index.html">Головна</a>${crumbs.map((c) => `${icon('chevron')}<span>${c}</span>`).join('')}</nav>
      <p class="eyebrow eyebrow--light">${eyebrow}</p>
      <h1 class="h1">${title}</h1>
      ${lead ? `<p class="lead">${lead}</p>` : ''}
    </div>
    ${aside}
  </div>
</section>`;
