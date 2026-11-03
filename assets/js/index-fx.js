/* Home page: Solo Leveling style loader */
(function () {
  'use strict';

  // ---------- System loader ----------
  const loader = document.getElementById('system-loader');
  if (loader) {
    let seen = false;
    try { seen = sessionStorage.getItem('sl-seen') === '1'; } catch (e) { /* storage blocked */ }

    const text = loader.querySelector('.sl-text');
    const bar = loader.querySelector('.sl-bar span');
    const pct = loader.querySelector('.sl-pct');
    const lines = [
      'Welcome, Player.',
      'Loading portfolio data...',
      'Player has been awakened.'
    ];

    let loaded = document.readyState === 'complete';
    window.addEventListener('load', function () { loaded = true; });
    setTimeout(function () { loaded = true; }, 6000);   // never trap visitors if a resource hangs

    function finish() {
      try { sessionStorage.setItem('sl-seen', '1'); } catch (e) { /* ignore */ }
      loader.classList.add('sl-done');
      setTimeout(function () { loader.remove(); }, 1000);
    }

    if (seen) {
      finish();
    } else {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let progress = 0;
      let lineIdx = 0;
      let charIdx = 0;
      const node = document.createTextNode('');
      text.appendChild(node);

      // typewriter, one line after another
      (function type() {
        if (lineIdx >= lines.length) return;
        const line = lines[lineIdx];
        node.nodeValue = line.slice(0, ++charIdx);
        if (charIdx < line.length) {
          setTimeout(type, reduce ? 0 : 38);
        } else {
          setTimeout(function () { lineIdx++; charIdx = 0; type(); }, 650);
        }
      })();

      // progress bar: eases to 90% then waits for the page to finish loading
      const start = performance.now();
      const minTime = reduce ? 400 : 3200;
      (function tick(now) {
        const t = (now - start) / minTime;
        const target = loaded ? 100 : 90;
        progress += (Math.min(t, 1) * target - progress) * 0.12;
        if (progress > 99.4 && t >= 1 && loaded) progress = 100;
        bar.style.width = progress + '%';
        pct.textContent = Math.floor(progress) + '%';
        if (progress >= 100) {
          loader.classList.add('sl-arising');
          setTimeout(finish, reduce ? 0 : 1250);
        } else {
          requestAnimationFrame(tick);
        }
      })(start);
    }
  }
})();
