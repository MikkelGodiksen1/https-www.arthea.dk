/* ═══════════════════════════════════════════════════════
   ARTHEA hair studio – Main JS
   ═══════════════════════════════════════════════════════ */

'use strict';

/* ── HERO VIDEO: force autoplay ── */
(function initHeroVideo() {
  const video = document.querySelector('.hero__bg video');
  if (!video) return;
  video.muted = true;
  const promise = video.play();
  if (promise !== undefined) {
    promise.catch(() => {
      document.addEventListener('click', () => video.play(), { once: true });
      document.addEventListener('touchstart', () => video.play(), { once: true });
    });
  }
})();

/* ── NAV: Scroll state ── */
(function initNav() {
  const nav = document.getElementById('nav');
  if (!nav) return;

  const onScroll = () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

/* ── NAV: Mobile burger ── */
(function initBurger() {
  const burger = document.querySelector('.nav__burger');
  if (!burger) return;

  const mobile = document.createElement('nav');
  mobile.className = 'nav__mobile';
  mobile.setAttribute('aria-label', 'Mobilnavigation');

  const links = [
    { href: '#behandlinger', label: 'Behandlinger' },
    { href: '#extensions',   label: 'Extensions' },
    { href: '#brudepakker',  label: 'Brudepakker' },
    { href: '#om-os',        label: 'Om os' },
    { href: '#team',         label: 'Team' },
    { href: '#anmeldelser',  label: 'Anmeldelser' },
    { href: '#kontakt',      label: 'Kontakt' },
    { href: 'https://arthea.planway.com/', label: 'Book tid →', external: true },
  ];

  links.forEach(({ href, label, external }) => {
    const a = document.createElement('a');
    a.href = href;
    a.textContent = label;
    if (external) { a.target = '_blank'; a.rel = 'noopener'; }
    a.addEventListener('click', close);
    mobile.appendChild(a);
  });

  document.body.appendChild(mobile);

  function open() {
    burger.classList.add('open');
    burger.setAttribute('aria-expanded', 'true');
    mobile.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function close() {
    burger.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
    mobile.classList.remove('open');
    document.body.style.overflow = '';
  }

  burger.addEventListener('click', () => {
    burger.classList.contains('open') ? close() : open();
  });

  window.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
})();

/* ── SCROLL REVEAL ── */
(function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  const io = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  els.forEach(el => io.observe(el));
})();

/* ── SERVICE CARDS: 3D tilt ── */
(function initCardTilt() {
  const cards = document.querySelectorAll('.service-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect  = card.getBoundingClientRect();
      const x     = (e.clientX - rect.left) / rect.width  - 0.5;
      const y     = (e.clientY - rect.top)  / rect.height - 0.5;
      const tiltX = y * 4;
      const tiltY = -x * 4;
      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateZ(4px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();

/* ── INSTAGRAM KARRUSEL ── */
(function initIgCarousel() {
  const track     = document.getElementById('igTrack');
  const dotsWrap  = document.getElementById('igDots');
  if (!track || !dotsWrap) return;

  const btnPrev = track.closest('.ig-carousel').querySelector('.ig-carousel__btn--prev');
  const btnNext = track.closest('.ig-carousel').querySelector('.ig-carousel__btn--next');
  const slides  = Array.from(track.querySelectorAll('.ig-carousel__slide'));
  if (!slides.length) return;

  let current  = 0;
  let perView  = 3;

  function getSlidesPerView() {
    if (window.innerWidth < 600) return 1;
    if (window.innerWidth < 900) return 2;
    return 3;
  }

  function getMaxIndex() {
    return Math.max(0, slides.length - perView);
  }

  function buildDots() {
    dotsWrap.innerHTML = '';
    const pages = getMaxIndex() + 1;
    for (let i = 0; i < pages; i++) {
      const btn = document.createElement('button');
      btn.className = 'ig-carousel__dot' + (i === current ? ' active' : '');
      btn.setAttribute('aria-label', 'Side ' + (i + 1));
      btn.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(btn);
    }
  }

  function goTo(idx) {
    const maxIdx = getMaxIndex();
    current = Math.max(0, Math.min(idx, maxIdx));

    const slideWidth = slides[0].getBoundingClientRect().width;
    const gap = 16; // 1rem
    track.style.transform = `translateX(-${current * (slideWidth + gap)}px)`;

    dotsWrap.querySelectorAll('.ig-carousel__dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === current);
    });
    if (btnPrev) btnPrev.disabled = current === 0;
    if (btnNext) btnNext.disabled = current >= maxIdx;
  }

  function init() {
    perView = getSlidesPerView();
    buildDots();
    goTo(current);
  }

  if (btnPrev) btnPrev.addEventListener('click', () => goTo(current - 1));
  if (btnNext) btnNext.addEventListener('click', () => goTo(current + 1));

  // Touch / swipe
  let touchStartX = 0;
  track.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
  }, { passive: true });

  window.addEventListener('resize', init, { passive: true });
  init();
})();

/* ── ACTIVE nav link highlight on scroll ── */
(function initActiveLinks() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a[href^="#"]');
  if (!navLinks.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const link = document.querySelector(`.nav__links a[href="#${entry.target.id}"]`);
        if (link) link.classList.add('active');
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => io.observe(s));
})();
