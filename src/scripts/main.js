/* Автошкола — клієнтський скрипт (без залежностей) */
(() => {
  'use strict';
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const CFG = window.SITE_CFG || {};
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  window.dataLayer = window.dataLayer || [];
  const track = (event, data = {}) => {
    window.dataLayer.push({ event, ...data });
    if (event === 'lead_submit' && window.fbq) window.fbq('track', 'Lead');
    if (event === 'click_call' && window.fbq) window.fbq('track', 'Contact');
  };

  /* ---------- Header ---------- */
  const header = $('[data-header]');
  const onScroll = () => header && header.classList.toggle('is-scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Мобільне меню ---------- */
  const burger = $('[data-burger]');
  const mnav = $('[data-mnav]');
  const setMenu = (open) => {
    if (!burger || !mnav) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Закрити меню' : 'Відкрити меню');
    if (open) {
      const r = header.getBoundingClientRect();
      mnav.style.setProperty('--mnav-top', `${Math.max(0, r.bottom)}px`);
      mnav.hidden = false;
      mnav.classList.add('is-open');
      document.documentElement.style.overflow = 'hidden';
    } else {
      mnav.hidden = true;
      mnav.classList.remove('is-open');
      document.documentElement.style.overflow = '';
    }
  };
  burger && burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  mnav && mnav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && burger && burger.getAttribute('aria-expanded') === 'true') { setMenu(false); burger.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 1180 && burger && burger.getAttribute('aria-expanded') === 'true') setMenu(false); });

  /* ---------- Модальні вікна ---------- */
  const openModal = (dlg, opener) => {
    if (!dlg) return;
    setMenu(false);
    if (typeof dlg.showModal !== 'function') { dlg.setAttribute('open', ''); return; }
    if (!dlg.open) dlg.showModal();
    document.documentElement.classList.add('has-modal');
    dlg._opener = opener;
    const first = $('input:not([type=hidden])', dlg);
    if (first && matchMedia('(hover: hover)').matches) setTimeout(() => first.focus(), 60);
  };
  $$('dialog').forEach((dlg) => {
    dlg.addEventListener('click', (e) => {
      if (e.target === dlg && !dlg.classList.contains('lightbox')) dlg.close();
      if (e.target.closest('[data-close]')) dlg.close();
    });
    dlg.addEventListener('close', () => {
      document.documentElement.classList.remove('has-modal');
      const form = $('form', dlg);
      if (form && form.classList.contains('is-sent')) setTimeout(() => resetForm(form), 300);
      if (dlg._opener && document.contains(dlg._opener)) dlg._opener.focus({ preventScroll: true });
    });
  });
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-open]');
    if (!btn) return;
    e.preventDefault();
    const dlg = document.getElementById(`modal-${btn.dataset.open}`);
    if (!dlg) return;
    const form = $('form', dlg);
    if (form) {
      const sel = $('select[name=filial]', form);
      if (sel && btn.dataset.branch) sel.value = btn.dataset.branch;
      const interest = $('input[name=interest]', form);
      if (interest) interest.value = btn.dataset.interest || interest.defaultValue;
    }
    track('open_form', { form: btn.dataset.open });
    openModal(dlg, btn);
  });

  /* ---------- Телефонна маска ---------- */
  // Нормалізація до 10 цифр національного формату 0XXXXXXXXX
  const normPhone = (raw) => {
    const v = String(raw).trim();
    let d = v.replace(/\D/g, '');
    if (v.startsWith('+38') || (d.startsWith('380') && d.length >= 12)) d = d.slice(2);
    else if (d.startsWith('80') && d.length === 11) d = d.slice(1);
    if (d.startsWith('00')) d = d.slice(1);
    if (d.length > 11) d = d.slice(-9); // повний номер вставлено поверх префікса
    if (d && d[0] !== '0') d = '0' + d;
    return d.slice(0, 10);
  };
  const formatPhone = (raw) => {
    const d = normPhone(raw);
    if (!d) return '';
    let out = '+38 (' + d.slice(0, 3);
    if (d.length >= 3) out += ')';
    if (d.length > 3) out += ' ' + d.slice(3, 6);
    if (d.length > 6) out += '-' + d.slice(6, 8);
    if (d.length > 8) out += '-' + d.slice(8, 10);
    return out;
  };
  const phoneDigits = (v) => normPhone(v);
  $$('input[type=tel]').forEach((inp) => {
    inp.addEventListener('focus', () => { if (!inp.value) inp.value = '+38 (0'; });
    inp.addEventListener('paste', (e) => {
      const text = (e.clipboardData || window.clipboardData).getData('text');
      if (/\d{6,}|\d{3}\D+\d{3}/.test(text)) { e.preventDefault(); inp.value = formatPhone(text); inp.dispatchEvent(new Event('input', { bubbles: true })); }
    });
    inp.addEventListener('blur', () => { if (phoneDigits(inp.value).length <= 1) inp.value = ''; });
    inp.addEventListener('input', (e) => {
      if (e.inputType && e.inputType.startsWith('delete')) return;
      inp.value = formatPhone(inp.value);
    });
  });

  /* ---------- Форми заявок ---------- */
  const setError = (input, msg) => {
    const field = input.closest('.field');
    field.classList.toggle('is-invalid', !!msg);
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    const err = $('.field__error', field);
    if (err) err.textContent = msg || '';
  };
  const validate = (form) => {
    let ok = true;
    const name = form.elements.name;
    const phone = form.elements.phone;
    if (name.value.trim().length < 2) { setError(name, 'Вкажіть, будь ласка, ваше ім’я'); ok = false; } else setError(name, '');
    const digits = phoneDigits(phone.value);
    if (!/^0\d{9}$/.test(digits)) { setError(phone, 'Вкажіть номер у форматі +38 (0XX) XXX-XX-XX'); ok = false; } else setError(phone, '');
    if (!ok) (form.querySelector('[aria-invalid=true]') || name).focus();
    return ok;
  };
  const resetForm = (form) => {
    form.reset();
    form.classList.remove('is-sent');
    $('.lead-form__success', form).hidden = true;
    $('.lead-form__fail', form).hidden = true;
  };
  const send = async (body) => {
    const sameOrigin = /(^|\.)autoschool\.co\.ua$/.test(location.hostname);
    const ctrl = new AbortController();
    const t = setTimeout(() => ctrl.abort(), 15000);
    try {
      if (sameOrigin) {
        const res = await fetch('thanks.php', { method: 'POST', body, signal: ctrl.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
      } else {
        // Інший домен (превʼю) — відправляємо на робочий обробник; відповідь непрозора, але заявка доходить
        await fetch(CFG.endpoint, { method: 'POST', mode: 'no-cors', body, signal: ctrl.signal });
      }
    } finally { clearTimeout(t); }
  };
  $$('[data-lead-form]').forEach((form) => {
    form.addEventListener('input', (e) => { if (e.target.closest('.field.is-invalid')) setError(e.target, ''); });
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (form.dataset.busy) return;
      if (!validate(form)) return;
      const btn = $('.lead-form__submit', form);
      const fd = new FormData(form);
      const body = new URLSearchParams();
      body.set('name', fd.get('name').trim());
      body.set('phone', fd.get('phone'));
      body.set('filial', fd.get('filial') || '');
      body.set('interest', fd.get('interest') || '');
      body.set('form', form.dataset.leadForm);
      body.set('page', location.pathname);
      form.dataset.busy = '1';
      btn.classList.add('is-loading');
      $('.lead-form__fail', form).hidden = true;
      try {
        await send(body);
        form.classList.add('is-sent');
        const ok = $('.lead-form__success', form);
        ok.hidden = false;
        ok.focus({ preventScroll: true });
        if (!form.closest('dialog')) ok.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
        track('lead_submit', { form: form.dataset.leadForm, branch: body.get('filial'), interest: body.get('interest') });
      } catch (err) {
        $('.lead-form__fail', form).hidden = false;
        track('lead_error', { form: form.dataset.leadForm });
      } finally {
        delete form.dataset.busy;
        btn.classList.remove('is-loading');
      }
    });
  });

  document.addEventListener('click', (e) => { if (e.target.closest('[data-track=call]')) track('click_call'); });

  /* ---------- Таби розкладу ---------- */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role=tab]', root);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', on);
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
        if (dir) { e.preventDefault(); select(tabs[(i + dir + tabs.length) % tabs.length], true); }
        if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
        if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
      });
    });
  });

  /* ---------- Горизонтальні скролери ---------- */
  $$('[data-fleet]').forEach((root) => {
    const track_ = $('[data-scroller]', root);
    const btns = $$('[data-scroll]', root);
    const update = () => {
      const max = track_.scrollWidth - track_.clientWidth - 2;
      btns.forEach((b) => { b.disabled = b.dataset.scroll === '-1' ? track_.scrollLeft <= 2 : track_.scrollLeft >= max; });
    };
    btns.forEach((b) => b.addEventListener('click', () => {
      const card = $('.car:not([hidden])', track_);
      const step = card ? card.getBoundingClientRect().width + 20 : 300;
      track_.scrollBy({ left: step * Number(b.dataset.scroll), behavior: reduceMotion ? 'auto' : 'smooth' });
    }));
    track_.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    update();
    $$('[data-filter]', root).forEach((f) => f.addEventListener('click', () => {
      $$('[data-filter]', root).forEach((x) => { x.classList.toggle('is-active', x === f); x.setAttribute('aria-pressed', x === f); });
      $$('.car', root).forEach((c) => { c.hidden = f.dataset.filter !== 'all' && c.dataset.gear !== f.dataset.filter; });
      track_.scrollTo({ left: 0 });
      update();
    }));
  });

  /* ---------- Фільтр філій ---------- */
  $$('[data-city-filter]').forEach((root) => {
    $$('[data-city]', root).forEach((chip) => chip.addEventListener('click', () => {
      $$('[data-city]', root).forEach((x) => { x.classList.toggle('is-active', x === chip); x.setAttribute('aria-pressed', x === chip); });
      $$('.branch').forEach((b) => { b.hidden = chip.dataset.city !== 'all' && b.dataset.city !== chip.dataset.city; });
    }));
  });

  /* ---------- Карти (ліниве завантаження) ---------- */
  const loadMap = (box) => {
    const src = box.dataset.map;
    let frame = $('iframe', box);
    if (!frame) {
      frame = document.createElement('iframe');
      frame.loading = 'lazy';
      frame.referrerPolicy = 'no-referrer-when-downgrade';
      frame.allowFullscreen = true;
      box.appendChild(frame);
    }
    frame.title = box.dataset.title || 'Карта';
    frame.src = src;
    box.classList.add('is-loaded');
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-map-load]');
    if (b) { loadMap(b.closest('[data-map]')); track('map_open'); }
    const pick = e.target.closest('[data-map-pick]');
    if (pick) {
      const wrap = $('[data-map-switch] [data-map]');
      wrap.dataset.map = pick.dataset.mapPick;
      const label = $('[data-map-label]', wrap);
      if (label) label.innerHTML = pick.dataset.label;
      $$('.addr').forEach((a) => { const on = a.contains(pick); a.classList.toggle('is-active', on); $('[data-map-pick]', a).setAttribute('aria-pressed', on); });
      loadMap(wrap);
    }
  });

  /* ---------- Галерея + лайтбокс ---------- */
  const lb = $('#lightbox');
  let lbList = [];
  let lbIdx = 0;
  const lbShow = (i) => {
    lbIdx = (i + lbList.length) % lbList.length;
    const it = lbList[lbIdx];
    const img = $('[data-lb-img]', lb);
    img.src = it.src;
    img.alt = it.cap;
    $('[data-lb-cap]', lb).textContent = it.cap;
  };
  const lbOpen = (list, i, opener) => {
    if (!lb) return;
    lbList = list;
    lb.classList.toggle('is-single', list.length < 2);
    lbShow(i);
    if (typeof lb.showModal === 'function') lb.showModal(); else lb.setAttribute('open', '');
    lb._opener = opener;
  };
  if (lb) {
    $('[data-lb-prev]', lb).addEventListener('click', () => lbShow(lbIdx - 1));
    $('[data-lb-next]', lb).addEventListener('click', () => lbShow(lbIdx + 1));
    lb.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') lbShow(lbIdx - 1); if (e.key === 'ArrowRight') lbShow(lbIdx + 1); });
    lb.addEventListener('click', (e) => { if (e.target === lb || e.target.closest('.lightbox__fig')) lb.close(); });
    let x0 = null;
    lb.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) lbShow(lbIdx + (dx < 0 ? 1 : -1)); x0 = null; });
  }
  document.addEventListener('click', (e) => {
    const g = e.target.closest('[data-lightbox]');
    if (g) {
      const items = $$('[data-lightbox]').filter((b) => !b.closest('[hidden]'));
      lbOpen(items.map((b) => ({ src: b.dataset.lightbox, cap: b.dataset.caption || '' })), items.indexOf(g), g);
    }
    const s = e.target.closest('[data-lightbox-single]');
    if (s) lbOpen([{ src: s.dataset.lightboxSingle, cap: s.dataset.caption || '' }], 0, s);
  });
  $$('[data-gallery-filter]').forEach((root) => {
    $$('[data-cat]', root).forEach((chip) => chip.addEventListener('click', () => {
      $$('[data-cat]', root).forEach((x) => { x.classList.toggle('is-active', x === chip); x.setAttribute('aria-pressed', x === chip); });
      $$('[data-gallery] .gallery__item').forEach((it) => { it.hidden = chip.dataset.cat !== 'all' && it.dataset.cat !== chip.dataset.cat; });
    }));
  });

  /* ---------- Поява блоків і лічильники ---------- */
  const countUp = (el) => {
    const to = Number(el.dataset.count);
    if (reduceMotion || !to) return;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        $$('[data-count]', en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.reveal, .step, .hero__facts').forEach((el) => io.observe(el));

    // Ховаємо мобільну CTA-панель, коли видно фінальну форму або футер
    const bar = $('[data-mobile-cta]');
    const targets = $$('.cta-final, .site-footer');
    if (bar && targets.length) {
      const vis = new Set();
      const io2 = new IntersectionObserver((entries) => {
        entries.forEach((en) => (en.isIntersecting ? vis.add(en.target) : vis.delete(en.target)));
        bar.classList.toggle('is-hidden', vis.size > 0);
      });
      targets.forEach((t) => io2.observe(t));
    }
  } else {
    $$('.reveal').forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Аналітика (відкладене завантаження) ---------- */
  const loadAnalytics = () => {
    if (window.__analyticsLoaded || /localhost|127\.0\.0\.1/.test(location.hostname) || navigator.webdriver) return;
    window.__analyticsLoaded = true;
    if (CFG.gtm) {
      window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
      const s = document.createElement('script');
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtm.js?id=${CFG.gtm}`;
      document.head.appendChild(s);
    }
    if (CFG.pixel) {
      /* eslint-disable */
      !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
      /* eslint-enable */
      window.fbq('init', CFG.pixel);
      window.fbq('track', 'PageView');
    }
  };
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500));
  if (document.readyState === 'complete') idle(loadAnalytics); else addEventListener('load', () => idle(loadAnalytics));
  ['pointerdown', 'keydown', 'scroll'].forEach((ev) => addEventListener(ev, loadAnalytics, { once: true, passive: true }));
})();
