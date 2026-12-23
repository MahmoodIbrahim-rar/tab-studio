/**
 * TAB Creative Studio v2 — responsive scroll-driven story controller.
 * - All scroll animations stay active across phones, tablets, and desktops with scaled amplitudes.
 * - Live scroll-synced navbar + mobile drawer highlight + global progress bar.
 * - Pinned 4-stage Craft preview with iPhone 15 reveal.
 * - 8 emerging industry illustrations + process rail lighting.
 */

import { initPlanner } from './planner.js';

export const CONTACT_CONFIG = {
  whatsapp: '',
  phone: '',
  instagram: ''
};

function initHeaderAndDrawer() {
  const header = document.getElementById('site-header');
  const menuBtn = document.getElementById('menu-btn');
  const drawer = document.getElementById('mobile-drawer');
  const navLinks = Array.from(document.querySelectorAll('.nav-links a[href^="#"], .drawer a[href^="#"]'));
  const progressFill = document.getElementById('header-progress-fill');

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener('click', (e) => {
      const id = a.getAttribute('href');
      if (!id || id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  const uniqueIds = [...new Set(navLinks.map((a) => a.getAttribute('href')))];
  const sections = uniqueIds.map((id) => document.querySelector(id)).filter(Boolean);

  const syncHeader = () => {
    const sy = window.scrollY;
    if (header) header.classList.toggle('scrolled', sy > 18);

    if (progressFill) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressFill.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / maxScroll)).toFixed(4)})`;
    }

    const probe = sy + window.innerHeight * 0.34;
    let activeId = sections.length ? `#${sections[0].id}` : '';
    for (const sec of sections) {
      if (sec.offsetTop <= probe) activeId = `#${sec.id}`;
    }
    navLinks.forEach((a) => {
      const active = a.getAttribute('href') === activeId;
      a.classList.toggle('active', active);
      a.setAttribute('aria-current', active ? 'true' : 'false');
    });
  };

  window.addEventListener('scroll', syncHeader, { passive: true });
  window.addEventListener('resize', syncHeader, { passive: true });
  syncHeader();

  if (!menuBtn || !drawer) return;
  const setOpen = (open) => {
    drawer.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menuBtn.addEventListener('click', () => setOpen(menuBtn.getAttribute('aria-expanded') !== 'true'));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });
}

function initScrollStory() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.getElementById('top');
  const deckA = document.querySelector('.deck-card.back-a');
  const deckB = document.querySelector('.deck-card.back-b');
  const deckFront = document.querySelector('.deck-card.front');

  const sig = document.getElementById('craft');
  const stepsCol = sig ? sig.querySelector('.sig-steps') : null;
  const steps = sig ? Array.from(sig.querySelectorAll('.sig-step[data-step]')) : [];
  const chips = sig ? Array.from(sig.querySelectorAll('.sig-chip[data-min-stage]')) : [];
  const numEl = document.getElementById('sig-stage-num');
  const fillEl = document.getElementById('sig-fill');

  const processSec = document.getElementById('process');
  const railFill = document.getElementById('process-rail-fill');
  const procCards = Array.from(document.querySelectorAll('.proc-card'));

  const dirSign = document.documentElement.dir === 'rtl' ? -1 : 1;

  let currentStage = 0;
  const applyStage = (n) => {
    const stage = Math.max(1, Math.min(4, Number(n) || 1));
    if (stage === currentStage || !sig) return;
    currentStage = stage;
    sig.dataset.stage = String(stage);
    if (numEl) numEl.textContent = String(stage);
    if (fillEl) fillEl.style.width = `${(stage / 4) * 100}%`;
    steps.forEach((el) => el.classList.toggle('active', Number(el.dataset.step) === stage));
    chips.forEach((c) => c.classList.toggle('unlocked', stage >= Number(c.dataset.minStage)));
  };

  if (reduced) {
    applyStage(4);
    if (railFill) railFill.style.transform = 'scaleX(1)';
    procCards.forEach((c) => c.classList.add('lit'));
    return;
  }

  let ticking = false;
  const update = () => {
    ticking = false;
    const vw = window.innerWidth;
    const isPhone = vw <= 640;
    const isTablet = vw <= 1024;

    // Responsive fan distance for the hero illustration deck (active on phone, tablet & desktop!)
    if (hero && deckA && deckB && deckFront) {
      const sy = Math.min(540, Math.max(0, window.scrollY));
      const p = sy / 540;
      const fanX = isPhone ? 18 : isTablet ? 26 : 34;
      const fanY = isPhone ? 12 : 20;
      const sBack = isPhone ? 0.84 : 0.88;
      deckA.style.transform = `translate3d(${(-p * fanX * dirSign).toFixed(1)}px, ${(-p * fanY).toFixed(1)}px, 0) rotate(${(-5 - p * 4).toFixed(2)}deg) scale(${sBack})`;
      deckB.style.transform = `translate3d(${(p * fanX * dirSign).toFixed(1)}px, ${(p * (fanY + 2)).toFixed(1)}px, 0) rotate(${(5 + p * 4).toFixed(2)}deg) scale(${(sBack + 0.02).toFixed(2)})`;
      deckFront.style.transform = `translate3d(0, ${(-p * (isPhone ? 10 : 18)).toFixed(1)}px, 0) rotate(${(-1 + p * 1.5).toFixed(2)}deg)`;
    }

    // Pinned 4-stage Craft preview — adjusts trigger point cleanly on mobile stacked layout
    if (stepsCol) {
      const r = stepsCol.getBoundingClientRect();
      const triggerY = isTablet ? window.innerHeight * 0.62 : window.innerHeight * 0.36;
      const span = Math.max(1, r.height - window.innerHeight * (isPhone ? 0.35 : 0.45));
      const passed = Math.max(0, Math.min(span, triggerY - r.top));
      const ratio = passed / span;
      applyStage(Math.min(4, Math.max(1, Math.floor(ratio * 3.99) + 1)));
    }

    // Process progress rail & lighting cards
    if (processSec && railFill) {
      const p = processSec.getBoundingClientRect();
      const total = Math.max(1, p.height + window.innerHeight * 0.15);
      const seen = Math.max(0, Math.min(total, window.innerHeight * 0.8 - p.top));
      const ratio = seen / total;
      railFill.style.transform = `scaleX(${ratio.toFixed(3)})`;
      const litCount = Math.ceil(ratio * procCards.length);
      procCards.forEach((c, idx) => c.classList.toggle('lit', idx < litCount));
    }
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  update();
}

function initReveals() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');
  const indCards = document.querySelectorAll('.ind-card');

  if (reduced || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    indCards.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const rObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -36px 0px', threshold: 0.08 }
  );
  reveals.forEach((el) => rObs.observe(el));

  const indObs = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.1 }
  );
  indCards.forEach((el) => indObs.observe(el));
}

function initFAQ() {
  const list = document.querySelector('.faq-list');
  if (!list) return;
  list.addEventListener('click', (event) => {
    const btn = event.target.closest('.faq-btn');
    if (!btn) return;
    const panel = document.getElementById(btn.getAttribute('aria-controls'));
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    if (panel) panel.hidden = expanded;
  });
}

function initContactChannels() {
  const container = document.getElementById('contact-pills');
  if (!container) return;
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const labels = {
    en: { wa: 'WhatsApp', ph: 'Phone', ig: 'Instagram', pending: 'Not yet configured' },
    ar: { wa: 'واتساب', ph: 'الهاتف', ig: 'إنستغرام', pending: 'غير مُعدّ بعد' },
    tr: { wa: 'WhatsApp', ph: 'Telefon', ig: 'Instagram', pending: 'Henüz yapılandırılmadı' }
  }[lang] || { wa: 'WhatsApp', ph: 'Phone', ig: 'Instagram', pending: 'Not yet configured' };

  const entries = [
    { label: labels.wa, href: CONTACT_CONFIG.whatsapp ? `https://wa.me/${CONTACT_CONFIG.whatsapp.replace(/\D/g, '')}` : '' },
    { label: labels.ph, href: CONTACT_CONFIG.phone ? `tel:${CONTACT_CONFIG.phone}` : '' },
    { label: labels.ig, href: CONTACT_CONFIG.instagram || '' }
  ];

  container.innerHTML = entries
    .map((e) =>
      e.href
        ? `<a class="btn btn-secondary" href="${e.href}" target="_blank" rel="noopener">${e.label}</a>`
        : `<span class="status-pill">${e.label} · ${labels.pending}</span>`
    )
    .join('');
}

function boot() {
  document.documentElement.classList.add('js-enabled');
  initHeaderAndDrawer();
  initScrollStory();
  initReveals();
  initFAQ();
  initContactChannels();
  initPlanner();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
