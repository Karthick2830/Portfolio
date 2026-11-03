/* Shared effects: particles, scroll reveal, page transitions, cursor ring, magnetic buttons */
(function () {
  'use strict';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const canHover = window.matchMedia('(hover: hover)').matches;
  const isHome = document.body.classList.contains('index-page');

  // ---------- page transition ----------
  const wipe = document.createElement('div');
  wipe.className = 'fx-wipe';
  document.body.appendChild(wipe);
  if (!reduce && !isHome) { wipe.className = 'fx-wipe out'; }

  document.addEventListener('click', function (e) {
    const a = e.target.closest && e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || a.target === '_blank') return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname || /\.(pdf|png|jpe?g|webp)$/i.test(url.pathname)) return;
    if (a.hasAttribute('download')) return;
    e.preventDefault();
    wipe.className = 'fx-wipe in';
    setTimeout(function () { location.href = a.href; }, 450);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) wipe.className = 'fx-wipe'; });

  if (reduce) return;

  // ---------- scroll reveal ----------
  if ('IntersectionObserver' in window && !isHome) {
    const sel = '.section-title, .about .content, .about .col-lg-4, .skills .skills-content, .resume .resume-item, .resume .resume-title, .contact .info-item, .contact .php-email-form, .services .service-item';
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('fx-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll(sel).forEach(function (el, i) {
      if (el.hasAttribute('data-aos')) el.removeAttribute('data-aos');
      el.classList.add('fx-reveal');
      el.style.transitionDelay = (i % 4) * 80 + 'ms';
      io.observe(el);
    });
    document.documentElement.classList.add('fx-reveal-on');
  }

  // ---------- particles ----------
  {
    const c = document.createElement('canvas');
    c.id = 'fx-particles';
    document.body.prepend(c);
    const ctx = c.getContext('2d');
    let w, h, ps;
    const cols = ['168,85,247', '79,195,247', '106,90,205'];
    function size() {
      w = c.width = window.innerWidth;
      h = c.height = window.innerHeight;
      ps = Array.from({ length: Math.min(60, Math.floor(w / 28)) }, function () {
        return { x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.8 + 0.5,
                 v: Math.random() * 0.35 + 0.1, a: Math.random() * 0.5 + 0.2, c: cols[(Math.random() * 3) | 0], p: Math.random() * 6 };
      });
    }
    size();
    window.addEventListener('resize', size);
    let t = 0;
    (function frame() {
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      ps.forEach(function (p) {
        p.y -= p.v; p.x += Math.sin(t + p.p) * 0.25;
        if (p.y < -5) { p.y = h + 5; p.x = Math.random() * w; }
        ctx.beginPath();
        ctx.fillStyle = 'rgba(' + p.c + ',' + p.a + ')';
        ctx.shadowColor = 'rgba(' + p.c + ',0.9)'; ctx.shadowBlur = 8;
        ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      });
      requestAnimationFrame(frame);
    })();
  }

  if (!canHover) return;

  // ---------- cursor ring ----------
  const ring = document.createElement('div');
  ring.className = 'fx-cursor-ring';
  document.body.appendChild(ring);
  let rx = innerWidth / 2, ry = innerHeight / 2, tx = rx, ty = ry;
  window.addEventListener('mousemove', function (e) { tx = e.clientX; ty = e.clientY; });
  (function follow() {
    rx += (tx - rx) * 0.2; ry += (ty - ry) * 0.2;
    ring.style.transform = 'translate(' + rx + 'px,' + ry + 'px)';
    requestAnimationFrame(follow);
  })();
  const hotSel = 'a, button, .portfolio-filters li, input, textarea, [role="button"]';
  document.addEventListener('mouseover', function (e) { if (e.target.closest && e.target.closest(hotSel)) ring.classList.add('hot'); });
  document.addEventListener('mouseout', function (e) { if (e.target.closest && e.target.closest(hotSel)) ring.classList.remove('hot'); });

  // ---------- magnetic buttons ----------
  document.querySelectorAll('button[type="submit"], .quest-link, .hero-btn, .social-links a').forEach(function (el) {
    el.addEventListener('mousemove', function (e) {
      const r = el.getBoundingClientRect();
      el.style.transform = 'translate(' + (e.clientX - r.left - r.width / 2) * 0.25 + 'px,' + (e.clientY - r.top - r.height / 2) * 0.25 + 'px)';
    });
    el.addEventListener('mouseleave', function () { el.style.transform = ''; });
  });
})();
