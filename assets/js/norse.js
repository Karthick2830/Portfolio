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

  // ---------- portfolio: gradient 3D carousel ----------
  const cards = $$('.card');
  const fbtns = $$('.filters button');
  const stage = $('#projects');
  const portfolio = $('#portfolio');
  const dotsEl = $('.car-dots');
  let visible = cards.slice();
  let active = 0;
  let dots = [];

  function layout() {
    const n = visible.length;
    cards.forEach(function (c) {
      if (visible.indexOf(c) === -1) { c.classList.add('gone'); c.setAttribute('aria-hidden', 'true'); }
    });
    visible.forEach(function (c, i) {
      c.classList.remove('gone');
      c.removeAttribute('aria-hidden');
      let off = i - active;
      if (off > n / 2) off -= n;
      if (off < -n / 2) off += n;
      const abs = Math.abs(off);
      c.classList.toggle('is-active', off === 0);
      c.style.setProperty('--off', off);
      c.style.setProperty('--abs', abs);
      c.style.zIndex = String(100 - abs);
      c.style.opacity = abs > 2 ? 0 : 1;
      c.style.pointerEvents = abs > 2 ? 'none' : 'auto';
      c.tabIndex = off === 0 ? 0 : -1;
    });
    dots.forEach(function (d, i) { d.classList.toggle('on', i === active); d.setAttribute('aria-selected', String(i === active)); });
    const t = visible[active] && visible[active].getAttribute('data-tint');
    if (t && portfolio) {
      const c = t.split(',');
      portfolio.style.setProperty('--tr', c[0]);
      portfolio.style.setProperty('--tg', c[1]);
      portfolio.style.setProperty('--tb', c[2]);
    }
  }

  function buildDots() {
    dotsEl.innerHTML = '';
    dots = visible.map(function (c, i) {
      const d = document.createElement('button');
      d.type = 'button'; d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', c.getAttribute('data-title'));
      d.addEventListener('click', function () { go(i); });
      dotsEl.appendChild(d);
      return d;
    });
  }

  function go(i) {
    const n = visible.length;
    if (!n) return;
    active = ((i % n) + n) % n;
    layout();
  }

  fbtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      fbtns.forEach(function (b) { b.classList.toggle('active', b === btn); });
      const f = btn.getAttribute('data-filter');
      visible = cards.filter(function (c) { return f === '*' || c.getAttribute('data-cat').split(' ').indexOf(f) > -1; });
      active = 0;
      buildDots();
      layout();
    });
  });

  $('.car-btn.prev').addEventListener('click', function () { go(active - 1); });
  $('.car-btn.next').addEventListener('click', function () { go(active + 1); });
  stage.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(active - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(active + 1); }
  });

  // drag / swipe
  let sx = null, moved = false;
  stage.addEventListener('pointerdown', function (e) { sx = e.clientX; moved = false; });
  stage.addEventListener('pointermove', function (e) {
    if (sx === null) return;
    const dx = e.clientX - sx;
    if (Math.abs(dx) > 60) { moved = true; go(active + (dx < 0 ? 1 : -1)); sx = e.clientX; }
  });
  window.addEventListener('pointerup', function () { sx = null; });
  stage.addEventListener('click', function (e) { if (moved) { e.stopPropagation(); e.preventDefault(); moved = false; } }, true);

  buildDots();
  layout();

  // ---------- project modal (content comes from projects.js) ----------
  const modal = $('#modal');
  const mMain = $('.m-main', modal);
  const mVideo = $('.m-video', modal);
  const mThumbs = $('.m-thumbs', modal);
  const mTitle = $('#m-title', modal);
  const mTags = $('.tags', modal);
  const mSections = $('.m-sections', modal);
  const mActions = $('.m-actions', modal);
  const mClose = $('.modal-close', modal);
  let lastFocus = null;

  function el(tag, cls, text) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  function section(label, node) {
    const wrap = el('div', 'm-sec');
    wrap.appendChild(el('h4', '', label));
    wrap.appendChild(node);
    mSections.appendChild(wrap);
  }
  function chipList(items) {
    const ul = el('ul', 'chips');
    items.forEach(function (t) { ul.appendChild(el('li', '', t)); });
    return ul;
  }

  function showShot(src, alt, isVideo) {
    mVideo.hidden = !isVideo;
    mMain.hidden = !!isVideo;
    if (isVideo) {
      if (mVideo.getAttribute('src') !== src) mVideo.src = src;
      mVideo.play().catch(function () {});
    } else {
      mVideo.pause();
      mMain.src = src; mMain.alt = alt;
    }
  }

  function openModal(id, trigger) {
    const d = (window.PROJECTS || {})[id];
    const card = $('.card[data-id="' + id + '"]');
    if (!d || !card) return;

    mTitle.textContent = d.title;
    mTags.innerHTML = '';
    (d.kind || '').split(' · ').forEach(function (t) { mTags.appendChild(el('span', '', t)); });

    // screenshots
    const shots = (d.screenshots && d.screenshots.length ? d.screenshots : [$('img', card).getAttribute('src')])
      .map(function (src) { return { src: src, thumb: src }; });
    if (d.video) shots.unshift({ src: d.video, thumb: d.poster || shots[0].src, video: true });
    showShot(shots[0].src, d.title, shots[0].video);
    mThumbs.innerHTML = '';
    mThumbs.style.display = shots.length > 1 ? 'flex' : 'none';
    shots.forEach(function (s, i) {
      const b = el('button', ((i === 0 ? 'on' : '') + (s.video ? ' is-video' : '')).trim());
      b.type = 'button';
      b.setAttribute('aria-label', s.video ? 'Gameplay video' : 'Screenshot ' + (i + 1));
      const im = document.createElement('img'); im.src = s.thumb; im.alt = ''; b.appendChild(im);
      b.addEventListener('click', function () {
        showShot(s.src, d.title, s.video);
        $$('button', mThumbs).forEach(function (x) { x.classList.toggle('on', x === b); });
      });
      mThumbs.appendChild(b);
    });

    // optional sections: only rendered when the data exists
    mSections.innerHTML = '';
    if (d.overview) section('Overview', el('p', '', d.overview));
    if (d.contribution && d.contribution.length) {
      const ul = el('ul', 'plain-list');
      d.contribution.forEach(function (t) { ul.appendChild(el('li', '', t)); });
      section('My Contribution', ul);
    }
    if (d.tools && d.tools.length) section('Tools', chipList(d.tools));
    if (d.workflow && d.workflow.length) {
      const ol = el('ol', 'steps');
      d.workflow.forEach(function (t) { ol.appendChild(el('li', '', t)); });
      section('Workflow', ol);
    }
    if (d.challenges) section('Challenges', el('p', '', d.challenges));
    if (d.skills && d.skills.length) section(d.skillsLabel || 'Skills', chipList(d.skills));

    // external video link
    mActions.innerHTML = '';
    const link = card.getAttribute('data-link');
    if (card.getAttribute('data-type') === 'video' && link) {
      const a = el('a', 'btn btn-red');
      a.href = link; a.target = '_blank'; a.rel = 'noopener';
      a.innerHTML = '<i class="bi bi-play-circle"></i> Watch Video';
      mActions.appendChild(a);
    }

    lastFocus = trigger || document.activeElement;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    mClose.focus();
  }
  function closeModal() {
    mVideo.pause();
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  cards.forEach(function (c) {
    function act() {
      if (c.classList.contains('is-active')) openModal(c.getAttribute('data-id'), c);
      else go(visible.indexOf(c));
    }
    c.addEventListener('click', act);
    c.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); } });
  });

  // featured environment panel
  const featBtn = $('.f-open');
  if (featBtn) featBtn.addEventListener('click', function () { openModal('medieval-market', featBtn); });

  // hero game reel: opens the same project modal; respects reduced motion
  const reel = $('.reel-media');
  if (reel) {
    const reelVideo = $('video', reel);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { reelVideo.removeAttribute('autoplay'); reelVideo.pause(); }
    reel.addEventListener('click', function () { reelVideo.pause(); openModal('bottle-boat-racers', reel); });
  }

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
