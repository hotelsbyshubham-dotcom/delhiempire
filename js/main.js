/* ==========================================================================
   Hotel Delhi Empire DX — Shared JS
   Handles: mobile nav toggle, header scroll state, current-year stamp,
            gallery filters + lightbox, contact form validation.
   ========================================================================== */
(function () {
  'use strict';

  // ---- Mobile nav toggle ----
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.querySelector('.nav__menu');
  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    // Close menu when a link is clicked
    menu.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        menu.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Header scroll state ----
  const header = document.querySelector('.site-header');
  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // ---- Auto-stamp current year in footer ----
  const yearEl = document.querySelector('[data-year]');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // ---- Mark active nav link ----
  const here = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav__menu a[href]').forEach((a) => {
    const href = a.getAttribute('href').toLowerCase();
    if (href === here || (here === '' && href === 'index.html')) {
      a.setAttribute('aria-current', 'page');
    }
  });

  // ---- Gallery: category filtering ----
  const filterBar = document.querySelector('.gallery-filters');
  if (filterBar) {
    const items = document.querySelectorAll('.masonry__item');
    filterBar.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      filterBar.querySelectorAll('button').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const filter = btn.getAttribute('data-filter');
      items.forEach((item) => {
        const cats = (item.getAttribute('data-category') || '').split(/\s+/);
        const show = filter === 'all' || cats.includes(filter);
        item.style.display = show ? '' : 'none';
      });
    });
  }

  // ---- Lightbox ----
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lbImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox__close');
    const prevBtn = lightbox.querySelector('.lightbox__nav--prev');
    const nextBtn = lightbox.querySelector('.lightbox__nav--next');
    const visibleItems = () =>
      Array.from(document.querySelectorAll('.masonry__item'))
        .filter((it) => it.style.display !== 'none');
    let idx = 0;

    const open = (i) => {
      const items = visibleItems();
      if (!items.length) return;
      idx = (i + items.length) % items.length;
      const img = items[idx].querySelector('img');
      lbImg.src = img.dataset.full || img.src;
      lbImg.alt = img.alt || '';
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    };
    const close = () => {
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    document.querySelectorAll('.masonry__item').forEach((item, i) => {
      item.addEventListener('click', () => {
        const items = visibleItems();
        const visibleIndex = items.indexOf(item);
        open(visibleIndex >= 0 ? visibleIndex : 0);
      });
    });

    closeBtn && closeBtn.addEventListener('click', close);
    prevBtn  && prevBtn .addEventListener('click', () => open(idx - 1));
    nextBtn  && nextBtn .addEventListener('click', () => open(idx + 1));
    lightbox.addEventListener('click', (e) => { if (e.target === lightbox) close(); });
    document.addEventListener('keydown', (e) => {
      if (!lightbox.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') open(idx - 1);
      if (e.key === 'ArrowRight') open(idx + 1);
    });
  }

  // ---- Contact form (client-side validation; mailto fallback) ----
  const form = document.querySelector('form[data-contact-form]');
  if (form) {
    const status = form.querySelector('.form-status');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      status.className = 'form-status';

      const data = new FormData(form);
      const name = (data.get('name') || '').toString().trim();
      const email = (data.get('email') || '').toString().trim();
      const phone = (data.get('phone') || '').toString().trim();
      const message = (data.get('message') || '').toString().trim();
      const checkin = (data.get('checkin') || '').toString().trim();
      const guests = (data.get('guests') || '').toString().trim();

      if (!name || !email || !message) {
        status.classList.add('is-error');
        status.textContent = 'Please fill in your name, email, and message.';
        return;
      }
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
        status.classList.add('is-error');
        status.textContent = 'Please enter a valid email address.';
        return;
      }

      // Compose a mailto link as a no-backend fallback so the form actually works.
      const subject = encodeURIComponent('Enquiry from ' + name + ' — Hotel Delhi Empire DX');
      const body = encodeURIComponent(
        'Name: ' + name + '\n' +
        'Email: ' + email + '\n' +
        'Phone: ' + phone + '\n' +
        'Check-in: ' + checkin + '\n' +
        'Guests: ' + guests + '\n\n' +
        'Message:\n' + message
      );
      window.location.href = 'mailto:gm@hoteldelhiempiredx.in?subject=' + subject + '&body=' + body;

      status.classList.add('is-success');
      status.textContent = 'Thank you! Your email client will open to send the message. We typically reply within a few hours.';
      form.reset();
    });
  }
})();
