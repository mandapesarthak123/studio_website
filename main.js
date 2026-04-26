/* ============================================
   BLAZE PHOTO STUDIO — main.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── LOADER ── */
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader').classList.add('hidden');
    }, 1800);
  });

  /* ── CUSTOM CURSOR ── */
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let fx = 0, fy = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    fx = e.clientX; fy = e.clientY;
    cursor.style.left = (fx - 6) + 'px';
    cursor.style.top  = (fy - 6) + 'px';
  });

  (function animateFollower() {
    cx += (fx - cx) * 0.12;
    cy += (fy - cy) * 0.12;
    follower.style.left = (cx - 18) + 'px';
    follower.style.top  = (cy - 18) + 'px';
    requestAnimationFrame(animateFollower);
  })();

  document.querySelectorAll('a, button, .service-card, .gallery-item, .filter-btn').forEach(el => {
    el.addEventListener('mouseenter', () => { cursor.classList.add('expand'); follower.classList.add('expand'); });
    el.addEventListener('mouseleave', () => { cursor.classList.remove('expand'); follower.classList.remove('expand'); });
  });

  /* ── STICKY NAV ── */
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  /* ── HAMBURGER ── */
  const hamburger = document.getElementById('hamburger');
  const navLinks  = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });

  /* ── SCROLL REVEAL ── */
  const reveals  = document.querySelectorAll('.reveal');
  const revealOb = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
  }, { threshold: 0.1 });
  reveals.forEach(el => revealOb.observe(el));

  /* ── GALLERY FILTER ── */
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
      const filter = this.dataset.filter;
      document.querySelectorAll('.gallery-item').forEach(item => {
        const match = filter === 'all' || item.dataset.cat === filter;
        item.style.opacity   = match ? '1' : '0.2';
        item.style.transform = match ? 'scale(1)' : 'scale(0.97)';
      });
    });
  });

  /* ── STATS COUNTER ANIMATION ── */
  function animateCounters() {
    document.querySelectorAll('.stat-num').forEach(counter => {
      const raw    = counter.textContent.trim();
      const suffix = raw.replace(/[0-9]/g, '');          // "+", "%", etc.
      const target = parseInt(raw);
      let current  = 0;
      const step   = target / 60;
      const timer  = setInterval(() => {
        current = Math.min(current + step, target);
        counter.textContent = Math.floor(current) + suffix;
        if (current >= target) clearInterval(timer);
      }, 25);
    });
  }

  const statsSection = document.querySelector('.about-stats');
  if (statsSection) {
    const statsOb = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) { animateCounters(); statsOb.disconnect(); }
    }, { threshold: 0.5 });
    statsOb.observe(statsSection);
  }

  /* ── SMOOTH SCROLL ── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

});
