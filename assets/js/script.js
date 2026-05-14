/* ================================================================
   OUROBOROS · The Pentester's Cycle
   Interactivity layer — nav highlight, search, progress, persistence
   ================================================================ */

(() => {
  'use strict';

  // ---------- Scrollspy nav ----------
  const navItems = document.querySelectorAll('.nav-item');
  const sections = document.querySelectorAll('.phase');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navItems.forEach((n) => n.classList.toggle('active', n.getAttribute('href') === `#${id}`));
        }
      });
    },
    { rootMargin: '-30% 0px -60% 0px', threshold: 0 }
  );
  sections.forEach((s) => observer.observe(s));

  // ---------- Search filter ----------
  const search = document.getElementById('searchInput');
  const blocks = document.querySelectorAll('.block, .phase-header');

  search?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase();
    if (!q) {
      blocks.forEach((b) => b.classList.remove('dimmed'));
      sections.forEach((s) => (s.style.display = ''));
      return;
    }
    sections.forEach((section) => {
      const text = section.textContent.toLowerCase();
      section.style.display = text.includes(q) ? '' : 'none';
    });
  });

  // ---------- Progress checklist ----------
  const STORAGE_KEY = 'ouroboros.progress';
  const checks = document.querySelectorAll('.check');
  const totalEl = document.getElementById('progressTotal');
  const countEl = document.getElementById('progressCount');
  const valEl = document.getElementById('progressVal');

  totalEl.textContent = checks.length;

  const saved = (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}'); }
    catch { return {}; }
  })();

  const updateProgress = () => {
    const done = document.querySelectorAll('.check.done').length;
    const total = checks.length;
    countEl.textContent = done;
    valEl.textContent = `${Math.round((done / total) * 100)}%`;
  };

  checks.forEach((c) => {
    const id = c.dataset.id;
    if (saved[id]) c.classList.add('done');
    c.addEventListener('click', () => {
      c.classList.toggle('done');
      saved[id] = c.classList.contains('done');
      localStorage.setItem(STORAGE_KEY, JSON.stringify(saved));
      updateProgress();
    });
  });
  updateProgress();

  // ---------- Subtle parallax on hero ring ----------
  const ring = document.querySelector('.hero-ring');
  if (ring && window.matchMedia('(prefers-reduced-motion: no-preference)').matches) {
    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      if (y < 800) ring.style.transform = `translateY(${y * 0.15}px)`;
    }, { passive: true });
  }
})();
