/* Black Gold Textures — app.js local (toolbar + lightbox + thème + police) */
(function () {
  'use strict';

  // ============================================
  // Restauration thème/police (sécurité doublon — déjà fait inline en <head>)
  // ============================================
  try {
    var savedTheme = localStorage.getItem('bb_theme');
    if (savedTheme) document.documentElement.setAttribute('data-theme', savedTheme);
    var savedFont = localStorage.getItem('bb_font');
    if (savedFont) document.documentElement.style.setProperty('--font-app', savedFont);
  } catch (e) {}

  // ============================================
  // Calcul chemin Accueil depuis meta bb-depth
  // ============================================
  function computeHome() {
    var meta = document.querySelector('meta[name="bb-depth"]');
    var depth = meta ? parseInt(meta.getAttribute('content'), 10) || 0 : 0;
    if (depth <= 0) return 'index.html';
    return '../'.repeat(depth) + 'index.html';
  }

  function computeMusicUrl() {
    var meta = document.querySelector('meta[name="bb-depth"]');
    var depth = meta ? parseInt(meta.getAttribute('content'), 10) || 0 : 0;
    if (depth <= 0) return 'musique/player.html';
    return '../'.repeat(depth) + 'musique/player.html';
  }

  // ============================================
  // Toggle thème
  // ============================================
  function toggleTheme() {
    var html = document.documentElement;
    var cur = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    html.setAttribute('data-theme', cur);
    try { localStorage.setItem('bb_theme', cur); } catch (e) {}
  }

  // ============================================
  // Cycle police (5 polices)
  // ============================================
  var FONTS = [
    '"Cinzel", "Playfair Display", serif',
    '"Georgia", "Times New Roman", serif',
    '"Segoe UI", "Helvetica Neue", Arial, sans-serif',
    '"Courier New", monospace',
    '"Trebuchet MS", "Verdana", sans-serif'
  ];
  function cycleFont() {
    var html = document.documentElement;
    var cur = html.style.getPropertyValue('--font-app') || FONTS[0];
    var idx = FONTS.indexOf(cur);
    var nextIdx = (idx + 1) % FONTS.length;
    if (idx === -1) nextIdx = 1;
    var next = FONTS[nextIdx];
    html.style.setProperty('--font-app', next);
    try { localStorage.setItem('bb_font', next); } catch (e) {}
  }

  // ============================================
  // Ouvrir lecteur musique en fenêtre indépendante
  // ============================================
  function openMusicWindow() {
    var url = computeMusicUrl();
    var feats = 'width=480,height=640,menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes';
    var w = window.open(url, 'bb_music_player', feats);
    if (w) {
      try { w.focus(); } catch (e) {}
    } else {
      window.location.href = url;
    }
  }

  // ============================================
  // Délégation événements — survit à menu.js réécrivant innerHTML du header
  // ============================================
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest && e.target.closest('#btn-music, #btn-font, #btn-home, #btn-theme, .music-cta');
    if (!btn) return;
    e.preventDefault();
    if (btn.classList && btn.classList.contains('music-cta')) {
      openMusicWindow();
      return;
    }
    switch (btn.id) {
      case 'btn-music': openMusicWindow(); break;
      case 'btn-font':  cycleFont(); break;
      case 'btn-home':  window.location.href = computeHome(); break;
      case 'btn-theme': toggleTheme(); break;
    }
  });

  // ============================================
  // Lightbox (galerie images)
  // ============================================
  var lbItems = [];
  var lbIdx = 0;
  var overlay = null;

  function buildOverlay() {
    if (overlay) return overlay;
    overlay = document.createElement('div');
    overlay.className = 'lb-overlay';
    overlay.innerHTML =
      '<button class="lb-close" type="button" aria-label="Fermer">✕</button>' +
      '<button class="lb-prev"  type="button" aria-label="Précédent">◀</button>' +
      '<button class="lb-next"  type="button" aria-label="Suivant">▶</button>' +
      '<img alt="">' +
      '<div class="lb-info"></div>';
    document.body.appendChild(overlay);

    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closeLb();
      else if (e.target.classList.contains('lb-close')) closeLb();
      else if (e.target.classList.contains('lb-prev')) navLb(-1);
      else if (e.target.classList.contains('lb-next')) navLb(1);
    });
    return overlay;
  }

  function refreshLb() {
    var it = lbItems[lbIdx];
    if (!it) return;
    var img = overlay.querySelector('img');
    var info = overlay.querySelector('.lb-info');
    img.src = it.full;
    img.alt = it.name || '';
    info.textContent = (it.name || '') + (it.info ? ' — ' + it.info : '') + '  (' + (lbIdx + 1) + ' / ' + lbItems.length + ')';
  }

  function openLb(idx) {
    buildOverlay();
    lbIdx = idx;
    refreshLb();
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeLb() {
    if (!overlay) return;
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  function navLb(delta) {
    if (!lbItems.length) return;
    lbIdx = (lbIdx + delta + lbItems.length) % lbItems.length;
    refreshLb();
  }

  function indexLightboxItems() {
    var cards = document.querySelectorAll('[data-lb-full]');
    lbItems = [];
    cards.forEach(function (c, i) {
      lbItems.push({
        full: c.getAttribute('data-lb-full'),
        name: c.getAttribute('data-lb-name') || '',
        info: c.getAttribute('data-lb-info') || ''
      });
      c.setAttribute('data-lb-idx', i);
    });
  }

  document.addEventListener('click', function (e) {
    var t = e.target && e.target.closest && e.target.closest('[data-lb-full]');
    if (!t) return;
    e.preventDefault();
    if (!lbItems.length) indexLightboxItems();
    var idx = parseInt(t.getAttribute('data-lb-idx'), 10) || 0;
    openLb(idx);
  });

  document.addEventListener('keydown', function (e) {
    if (!overlay || !overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft')  navLb(-1);
    else if (e.key === 'ArrowRight') navLb(1);
  });

  document.addEventListener('DOMContentLoaded', indexLightboxItems);
  if (document.readyState !== 'loading') indexLightboxItems();
})();
