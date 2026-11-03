/* Single-page portfolio behaviour: nav, reveals, parallax, snow, filters, modal */
(function () {
  'use strict';

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  if (hasGsap) gsap.registerPlugin(ScrollTrigger);
  const $ = function (s, r) { return (r || document).querySelector(s); };
  const $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  // ---------- header, nav, active section ----------
  const header = $('#header');
  const nav = $('#nav');
  const links = $$('#nav a');
  const ind = $('.nav-ind');
  const toggle = $('.nav-toggle');
  const toTop = $('.to-top');
  const sections = links.map(function (a) { return $(a.getAttribute('href')); });

  function moveIndicator() {
    const a = $('#nav a.active');
    if (!a || !ind || getComputedStyle(ind).display === 'none') return;
    ind.style.width = a.offsetWidth - 20 + 'px';
    ind.style.transform = 'translateX(' + (a.offsetLeft + 10) + 'px)';
  }

  function setActive(i) {
    links.forEach(function (a, n) { a.classList.toggle('active', n === i); });
    moveIndicator();
  }

  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 30);
    toTop.classList.toggle('show', y > 600);
    // active = last section whose top has passed the reading line
    const line = y + window.innerHeight * 0.35;
    let cur = 0;
    sections.forEach(function (s, i) { if (s && s.offsetTop <= line) cur = i; });
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) cur = sections.length - 1;
    if (!links[cur].classList.contains('active')) setActive(cur);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', moveIndicator);
  window.addEventListener('load', function () { onScroll(); moveIndicator(); });
  onScroll();

  toggle.addEventListener('click', function () {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.firstElementChild.className = open ? 'bi bi-x' : 'bi bi-list';
  });
  links.forEach(function (a) {
    a.addEventListener('click', function () {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.firstElementChild.className = 'bi bi-list';
    });
  });

  // ---------- typed role ----------
  const typedEl = $('.typed');
  if (typedEl && window.Typed) {
    new Typed('.typed', {
      strings: typedEl.getAttribute('data-typed-items').split(','),
      loop: true, typeSpeed: 70, backSpeed: 35, backDelay: 2000
    });
  } else if (typedEl) {
    typedEl.textContent = typedEl.getAttribute('data-typed-items').split(',')[0];
  }

  // ---------- skill bars + counters ----------
  function fillBar(el) { el.style.width = el.getAttribute('data-w') + '%'; }
  function count(el) {
    const end = +el.getAttribute('data-end');
    if (reduce || !hasGsap) { el.textContent = end; return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 1.6, ease: 'power2.out', onUpdate: function () { el.textContent = Math.round(o.v); } });
  }

  // ---------- reveals ----------
  const revealEls = $$('.reveal');
  function show(el) {
    el.classList.add('in');
    $$('.fill', el).forEach(fillBar);
    $$('.num', el).forEach(count);
    if (el.classList.contains('fill')) fillBar(el);
  }

  if (reduce) {
    revealEls.forEach(show);
  } else if (hasGsap) {
    revealEls.forEach(function (el, i) {
      el.classList.remove('reveal'); // GSAP drives the motion instead of the CSS transition
      gsap.set(el, { opacity: 0, y: 36 });
      ScrollTrigger.create({
        trigger: el, start: 'top 90%', once: true,
        onEnter: function () {
          gsap.to(el, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', delay: (i % 3) * 0.06 });
          $$('.fill', el).forEach(fillBar);
          $$('.num', el).forEach(count);
        }
      });
    });
  } else if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { show(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(show);
  }

  // ---------- hero intro + parallax ----------
  const layers = $$('.layer');
  if (!reduce) {
    if (hasGsap) {
      gsap.from('.hero-rail, .hero h1 .hello, .hero h1 .iam, .hero-role, .hero-quote, .hero-thumbs, .hero-foot', {
        y: 36, opacity: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out', delay: 0.2
      });
      gsap.from('.layer', { y: 60, opacity: 0, duration: 1.4, stagger: 0.12, ease: 'power2.out' });
      layers.forEach(function (l) {
        gsap.to(l, {
          y: function () { return window.innerHeight * parseFloat(l.getAttribute('data-speed')) * 0.9; },
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
        });
      });
    } else {
      window.addEventListener('scroll', function () {
        const y = Math.min(window.scrollY, window.innerHeight);
        layers.forEach(function (l) { l.style.transform = 'translateY(' + y * parseFloat(l.getAttribute('data-speed')) + 'px)'; });
      }, { passive: true });
    }
  }

  // ---------- snow + leaves ----------
  const canvas = $('#snow');
  if (canvas && !reduce) {
    const ctx = canvas.getContext('2d');
    let w, h, flakes = [], visible = true;
    function size() {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
      flakes = Array.from({ length: Math.min(110, Math.floor(w / 12)) }, make);
    }
    function make() {
      const leaf = Math.random() < 0.08;
      return { x: Math.random() * w, y: Math.random() * h, r: leaf ? 4 + Math.random() * 3 : 1 + Math.random() * 2.6,
               v: 0.4 + Math.random() * 1.1, d: Math.random() * 6.28, leaf: leaf };
    }
    size();
    window.addEventListener('resize', size);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }).observe(canvas);
    }
    let t = 0;
    (function frame() {
      requestAnimationFrame(frame);
      if (!visible) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      flakes.forEach(function (f) {
        f.y += f.v; f.x += Math.sin(t * 2 + f.d) * 0.6 + 0.25;
        if (f.y > h + 8) { f.y = -8; f.x = Math.random() * w; }
        if (f.x > w + 8) f.x = -8;
        ctx.beginPath();
        if (f.leaf) {
          ctx.fillStyle = 'rgba(160, 30, 30, 0.85)';
          ctx.ellipse(f.x, f.y, f.r, f.r * 0.55, f.d + t * 2, 0, 6.2832);
        } else {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
          ctx.arc(f.x, f.y, f.r, 0, 6.2832);
        }
        ctx.fill();
      });
    })();
  }

  // ---------- portfolio filters ----------
  const cards = $$('.card');
  const fbtns = $$('.filters button');
  fbtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      fbtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      const f = btn.getAttribute('data-filter');
      const keep = cards.filter(function (c) { return f === '*' || c.getAttribute('data-cat').split(' ').indexOf(f) > -1; });
      cards.forEach(function (c) {
        if (keep.indexOf(c) > -1) {
          c.classList.remove('gone');
          requestAnimationFrame(function () { c.classList.remove('hide'); });
        } else {
          c.classList.add('hide');
          setTimeout(function () { if (c.classList.contains('hide')) c.classList.add('gone'); }, 350);
        }
      });
      if (hasGsap && !reduce) {
        gsap.fromTo(keep, { y: 30, scale: 0.94 }, { y: 0, scale: 1, duration: 0.6, stagger: 0.06, ease: 'power3.out', overwrite: 'auto' });
      }
      if (hasGsap) setTimeout(function () { ScrollTrigger.refresh(); }, 420);
    });
  });

  // 3D tilt on desktop
  if (hasGsap && !reduce && window.matchMedia('(hover: hover)').matches) {
    cards.forEach(function (c) {
      const rx = gsap.quickTo(c, 'rotationX', { duration: 0.4 });
      const ry = gsap.quickTo(c, 'rotationY', { duration: 0.4 });
      gsap.set(c, { transformPerspective: 900 });
      c.addEventListener('mousemove', function (e) {
        const r = c.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * 8);
        rx((0.5 - (e.clientY - r.top) / r.height) * 8);
      });
      c.addEventListener('mouseleave', function () { rx(0); ry(0); });
    });
  }

  // ---------- project modal ----------
  const modal = $('#modal');
  const mImg = $('img', modal);
  const mTitle = $('h3', modal);
  const mTags = $('.tags', modal);
  const mBody = $('.modal-body', modal);
  const mClose = $('.modal-close', modal);
  let lastFocus = null;

  function openModal(card) {
    const isImage = card.getAttribute('data-type') === 'image';
    const link = card.getAttribute('data-link');
    mImg.src = isImage ? link : $('img', card).getAttribute('src');
    mImg.alt = card.getAttribute('data-title');
    mTitle.textContent = card.getAttribute('data-title');
    mTags.innerHTML = '';
    card.getAttribute('data-tags').split(' | ').forEach(function (t) {
      const s = document.createElement('span'); s.textContent = t; mTags.appendChild(s);
    });
    const old = $('.btn', mBody); if (old) old.remove();
    if (!isImage) {
      const a = document.createElement('a');
      a.className = 'btn btn-red'; a.href = link; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = 'View Project <i class="bi bi-box-arrow-up-right"></i>';
      mBody.appendChild(a);
    }
    lastFocus = document.activeElement;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    mClose.focus();
  }
  function closeModal() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }
  cards.forEach(function (c) {
    c.addEventListener('click', function () { openModal(c); });
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openModal(c); } });
  });
  mClose.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'Tab') {
      const f = $$('button, a[href]', modal), first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
