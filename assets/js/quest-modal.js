/* Portfolio: "View Details" quest modal built only from each card's existing data. */
(function () {
  'use strict';

  // hide filter buttons that have no projects
  document.querySelectorAll('.isotope-filters li').forEach(function (li) {
    const f = li.getAttribute('data-filter');
    if (f && f !== '*' && !document.querySelector('.isotope-item' + f)) li.style.display = 'none';
  });

  const modal = document.createElement('div');
  modal.className = 'quest-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-label', 'Project details');
  modal.innerHTML =
    '<div class="quest-box">' +
      '<button class="quest-close" type="button" aria-label="Close">&times;</button>' +
      '<img alt="">' +
      '<div class="quest-body"><h3></h3><div class="quest-tags"></div></div>' +
    '</div>';
  document.body.appendChild(modal);

  const box = modal.querySelector('.quest-box');
  const img = modal.querySelector('img');
  const title = modal.querySelector('h3');
  const tags = modal.querySelector('.quest-tags');
  const body = modal.querySelector('.quest-body');
  const closeBtn = modal.querySelector('.quest-close');
  let lastFocus = null;

  function close() {
    modal.classList.remove('open');
    document.body.style.overflow = '';
    if (lastFocus) lastFocus.focus();
  }

  function open(card, btn) {
    const info = card.querySelector('.portfolio-info');
    const link = info.querySelector('a.preview-link');
    const thumb = card.querySelector('img');
    const isImage = link && link.getAttribute('data-type') === 'image';

    img.src = isImage ? link.getAttribute('href') : thumb.getAttribute('src');
    img.alt = thumb.getAttribute('alt') || '';
    title.textContent = (info.querySelector('p') || {}).textContent || '';
    tags.innerHTML = '';
    info.querySelectorAll('h4').forEach(function (h) {
      const s = document.createElement('span');
      s.textContent = h.textContent;
      tags.appendChild(s);
    });

    const old = body.querySelector('.quest-link');
    if (old) old.remove();
    if (link && !isImage) {
      const a = document.createElement('a');
      a.className = 'quest-link';
      a.href = link.getAttribute('href');
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = 'View Project';
      body.appendChild(a);
    }

    lastFocus = btn;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    closeBtn.focus();
  }

  document.querySelectorAll('.portfolio-content').forEach(function (card) {
    const info = card.querySelector('.portfolio-info');
    if (!info) return;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'quest-details';
    b.textContent = 'View Details';
    b.addEventListener('click', function () { open(card, b); });
    info.appendChild(b);
  });

  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) { if (!box.contains(e.target)) close(); });
  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'Tab') {
      const f = modal.querySelectorAll('button, a[href]');
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
})();
