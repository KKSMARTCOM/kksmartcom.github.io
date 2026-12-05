/* Animations KK SMART COM : curseur personnalisé, flèches, apparitions au défilement */
(function () {
  var doc = document.documentElement;
  doc.classList.add('kk-js');
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var en = document.body && document.body.dataset.lang === 'en';

  function ready(fn) { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fn); else fn(); }

  ready(function () {
    // 1. Flèches : on isole la flèche au début du texte des liens et boutons pour l'animer
    var arrows = { '→': '', '↗': 'diag' };
    document.querySelectorAll('a, button').forEach(function (el) {
      var n = el.firstChild;
      while (n && n.nodeType === 3 && !n.nodeValue.trim()) n = n.nextSibling;
      if (!n || n.nodeType !== 3) return;
      var t = n.nodeValue.replace(/^\s+/, ''), c = t.charAt(0);
      if (!(c in arrows)) return;
      var s = document.createElement('span'); s.className = 'kk-arr' + (arrows[c] ? ' ' + arrows[c] : ''); s.textContent = c;
      n.nodeValue = t.slice(1);
      el.insertBefore(s, n);
    });

    // 2. Apparition au défilement : titres, cartes de projets, blocs de section
    var targets = document.querySelectorAll('h1, h2, article, .kk-rail, .kk-article, #contact form, footer > div > div');
    if (!reduce && 'IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      targets.forEach(function (el, i) {
        var r = el.getBoundingClientRect();
        if (r.top < window.innerHeight) return; // déjà visible : pas d'animation
        el.classList.add('kk-reveal'); io.observe(el);
      });
      // les cartes d'articles du blog sont ajoutées après coup
      var box = document.getElementById('linkedin-posts');
      if (box && 'MutationObserver' in window) {
        new MutationObserver(function () {
          box.querySelectorAll('.kk-article:not(.kk-reveal), .kk-post:not(.kk-reveal)').forEach(function (el) {
            if (el.getBoundingClientRect().top < window.innerHeight) return;
            el.classList.add('kk-reveal'); io.observe(el);
          });
        }).observe(box, { childList: true, subtree: true });
      }
    }

    // 3. Curseur personnalisé (souris uniquement)
    if (reduce || !(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
    var cur = document.createElement('div'); cur.id = 'kk-cursor'; cur.setAttribute('aria-hidden', 'true');
    var label = document.createElement('span'); cur.appendChild(label);
    document.body.appendChild(cur);
    doc.classList.add('kk-cursor-on');
    var x = -100, y = -100, cx = -100, cy = -100, raf = null;
    function loop() { cx += (x - cx) * 0.25; cy += (y - cy) * 0.25; cur.style.transform = 'translate(' + (cx - 0) + 'px,' + (cy - 0) + 'px) translate(-50%,-50%)'; raf = (Math.abs(x - cx) + Math.abs(y - cy) > 0.3) ? requestAnimationFrame(loop) : null; }
    document.addEventListener('mousemove', function (e) { x = e.clientX; y = e.clientY; cur.classList.add('on'); if (!raf) raf = requestAnimationFrame(loop); }, { passive: true });
    document.addEventListener('mouseleave', function () { cur.classList.remove('on'); });
    function isDark(el) {
      while (el && el !== document.body) {
        var bg = getComputedStyle(el).backgroundColor;
        if (bg && bg !== 'transparent' && bg !== 'rgba(0, 0, 0, 0)') {
          var m = bg.match(/\d+/g); if (!m) return false;
          return (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) < 90;
        }
        el = el.parentElement;
      }
      return false;
    }
    document.addEventListener('mouseover', function (e) {
      var t = e.target, a = t.closest('a, button, label, [data-action]');
      cur.classList.remove('link', 'voir', 'talk');
      label.textContent = '';
      if (t.closest('article') || t.closest('.kk-article')) { cur.classList.add('voir'); label.textContent = en ? 'view' : 'voir'; }
      else if (a && a.href && a.href.indexOf('kevinahiavee.com/#rdv') > -1 && !a.closest('header') && !a.classList.contains('kk-float')) { cur.classList.add('talk'); label.textContent = en ? "Let's talk" : 'Parlons !'; }
      else if (a) { cur.classList.add('link'); }
      cur.classList.toggle('dark', isDark(t));
    }, { passive: true });
  });
})();

/* Vidéo d'accueil : version légère sur mobile ou connexion lente, lecture relancée si le navigateur l'a bloquée */
(function () {
  function start() {
    var v = document.getElementById('kk-hero-video'); if (!v) return;
    var c = navigator.connection || {};
    var small = window.innerWidth < 760 || c.saveData || /(^|-)2g$/.test(c.effectiveType || '');
    if (small && v.dataset.small && v.getAttribute('src') !== v.dataset.small) { v.src = v.dataset.small; v.load(); }
    v.muted = true; v.defaultMuted = true; v.playsInline = true; v.setAttribute('muted', ''); v.setAttribute('playsinline', '');
    function tryPlay() { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
    tryPlay();
    v.addEventListener('canplay', tryPlay, { once: true });
    // relance au premier geste si le navigateur a bloqué la lecture (mode économie d'énergie…)
    ['touchstart', 'pointerdown', 'scroll', 'keydown'].forEach(function (ev) {
      window.addEventListener(ev, function once() { if (v.paused) tryPlay(); window.removeEventListener(ev, once); }, { passive: true });
    });
    // pause quand la vidéo n'est plus visible, reprise quand elle revient
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) { if (e[0].isIntersecting) tryPlay(); else v.pause(); }, { threshold: 0.1 }).observe(v);
    }
    document.addEventListener('visibilitychange', function () { if (!document.hidden) tryPlay(); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
