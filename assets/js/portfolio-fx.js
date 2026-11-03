/* Portfolio page effects: GSAP + ScrollTrigger */
(function () {
  'use strict';
  if (!window.gsap || !window.ScrollTrigger) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('fx-on');
  const canHover = window.matchMedia('(hover: hover)').matches;

  // Scroll progress bar + drifting background orbs
  const bar = document.createElement('div');
  bar.className = 'fx-progress';
  document.body.appendChild(bar);
  gsap.to(bar, { scaleX: 1, ease: 'none',
    scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: 0.3 } });

  ['o1', 'o2'].forEach(function (c) {
    const o = document.createElement('div');
    o.className = 'fx-orb ' + c;
    document.body.prepend(o);
    gsap.to(o, { x: c === 'o1' ? 160 : -160, y: c === 'o1' ? 120 : -140, duration: 9, ease: 'sine.inOut', repeat: -1, yoyo: true });
  });

  // Cursor glow
  if (canHover) {
    const glow = document.createElement('div');
    glow.className = 'fx-cursor';
    document.body.appendChild(glow);
    const mx = gsap.quickTo(glow, 'x', { duration: 0.5, ease: 'power3' });
    const my = gsap.quickTo(glow, 'y', { duration: 0.5, ease: 'power3' });
    window.addEventListener('mousemove', function (e) { mx(e.clientX); my(e.clientY); });
  }

  // Title: split into characters and drop in with a stagger
  const h1 = document.querySelector('.page-title h1');
  if (h1) {
    const text = h1.textContent;
    h1.setAttribute('aria-label', text);
    h1.innerHTML = '';
    text.split('').forEach(function (ch) {
      const s = document.createElement('span');
      s.className = 'fx-char';
      s.setAttribute('aria-hidden', 'true');
      s.textContent = ch === ' ' ? ' ' : ch;
      h1.appendChild(s);
    });
    gsap.from('.fx-char', { y: -60, rotationX: -90, opacity: 0, duration: 0.8, stagger: 0.06, ease: 'back.out(2)', delay: 0.2 });
  }
  gsap.fromTo('.page-title .heading p', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, delay: 0.8 });
  gsap.fromTo('.portfolio-filters li', { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, delay: 0.9 });

  // Cards
  const cards = gsap.utils.toArray('.portfolio-content');

  function reveal(targets) {
    gsap.fromTo(targets,
      { opacity: 0, y: 70, rotationX: 18, scale: 0.92, clipPath: 'inset(0 0 100% 0)' },
      { opacity: 1, y: 0, rotationX: 0, scale: 1, clipPath: 'inset(0 0 0% 0)',
        duration: 0.9, stagger: 0.09, ease: 'power3.out', overwrite: true, clearProps: 'clipPath' });
  }

  ScrollTrigger.batch(cards, { start: 'top 90%', once: true, onEnter: reveal });

  cards.forEach(function (card) {
    const img = card.querySelector('img');
    const info = card.querySelector('.portfolio-info');
    const glare = document.createElement('div');
    glare.className = 'fx-glare';
    card.appendChild(glare);

    // Image parallax while scrolling
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: card, start: 'top bottom', end: 'bottom top', scrub: true } });

    if (!canHover) return;

    // 3D tilt + moving glare
    const rx = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power2.out' });
    const ry = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power2.out' });
    gsap.set(card, { transformPerspective: 800 });

    card.addEventListener('mousemove', function (e) {
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      ry((px - 0.5) * 14);
      rx((0.5 - py) * 14);
      glare.style.setProperty('--gx', px * 100 + '%');
      glare.style.setProperty('--gy', py * 100 + '%');
    });
    card.addEventListener('mouseleave', function () { rx(0); ry(0); });

    // Overlay labels pop in
    card.addEventListener('mouseenter', function () {
      gsap.fromTo(info.children, { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power2.out', overwrite: true });
    });
  });

  // Replay the reveal when a filter is clicked
  document.querySelectorAll('.isotope-filters li').forEach(function (li) {
    li.addEventListener('click', function () {
      setTimeout(function () {
        const visible = cards.filter(function (c) {
          const item = c.closest('.isotope-item');
          return item && parseFloat(getComputedStyle(item).opacity) > 0.01;
        });
        reveal(visible);
        ScrollTrigger.refresh();
      }, 120);
    });
  });

  window.addEventListener('load', function () { setTimeout(ScrollTrigger.refresh, 400); });
})();
