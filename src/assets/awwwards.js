/* Copyright (c) 2026 Ryvont. All rights reserved. This code is the proprietary property of Ryvont. Unauthorized copying or distribution is prohibited. */
/* RYVONT motion layer — additive only. Never touches app/tree logic. */
(function () {
  'use strict';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function ready(fn) {
    if (document.readyState !== 'loading') fn();
    else document.addEventListener('DOMContentLoaded', fn);
  }

  /* ---------- white splash, then content entrance ---------- */
  function runCurtain() {
    if (reduceMotion) {
      document.body.classList.add('rv-ready');
      return;
    }
    // The chat bundle (static tag) mounts by itself once its 3D model arrives;
    // the splash covers the wait. Failsafe so content never sticks hidden.
    setTimeout(function () {
      document.documentElement.classList.add('is-ready');
      document.body.classList.add('rv-ready');
    }, 2400);
    setTimeout(function () {
      document.documentElement.classList.add('is-ready');
      document.body.classList.add('rv-ready');
    }, 9000);
  }

  /* ---------- word-split stagger for static hero lines ---------- */
  function splitWords(el, baseDelay) {
    if (!el || reduceMotion) return;
    var fullText = el.textContent.trim().replace(/\s+/g, ' ');
    el.setAttribute('aria-label', fullText);
    // Preserve <br> line breaks: walk child nodes so font/line layout stays identical.
    var nodes = Array.prototype.slice.call(el.childNodes);
    el.innerHTML = '';
    var i = 0;
    function addWord(w) {
      var mask = document.createElement('span');
      mask.className = 'rv-w-mask';
      var inner = document.createElement('span');
      inner.className = 'rv-w';
      inner.style.setProperty('--rv-d', (baseDelay + i * 0.045) + 's');
      inner.textContent = w;
      mask.appendChild(inner);
      el.appendChild(mask);
      el.appendChild(document.createTextNode(' '));
      i++;
    }
    nodes.forEach(function (n) {
      if (n.nodeName === 'BR') { el.appendChild(document.createElement('br')); return; }
      var words = (n.textContent || '').trim().replace(/\s+/g, ' ').split(' ');
      words.forEach(function (w) { if (w) addWord(w); });
    });
  }

  /* ---------- scroll reveals (static shell only — Vue DOM untouched) ---------- */
  function initReveals() {
    var targets = document.querySelectorAll('.ryvont-top-wordmark, #ryvont-mobile-intro .ryvont-mobile-copy, #ryvont-mobile-intro .ryvont-social, .site-head');
    targets.forEach(function (t) { t.setAttribute('data-rv', ''); });
    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach(function (t) { t.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15 });
    targets.forEach(function (t) { io.observe(t); });
  }

  /* ---------- magnetic hover (buttons/pills/socials) ---------- */
  function initMagnetic() {
    if (reduceMotion || !finePointer) return;
    var els = document.querySelectorAll('.c-ryvont_button, .c-ryvont_checkbox, .c-header_cta, .ryvont-social a, .ryvont-top-wordmark');
    els.forEach(function (el) {
      el.classList.add('rv-mag');
      var raf = null;
      el.addEventListener('mousemove', function (e) {
        if (raf) return;
        raf = requestAnimationFrame(function () {
          raf = null;
          var r = el.getBoundingClientRect();
          var x = (e.clientX - (r.left + r.width / 2)) / r.width;
          var y = (e.clientY - (r.top + r.height / 2)) / r.height;
          el.style.transform = 'translate(' + (x * 7).toFixed(1) + 'px,' + (y * 7).toFixed(1) + 'px)';
        });
      });
      el.addEventListener('mouseleave', function () {
        if (raf) { cancelAnimationFrame(raf); raf = null; }
        el.style.transform = '';
      });
    });
  }

  /* ---------- custom cursor ring ---------- */
  function initCursor() {
    if (reduceMotion || !finePointer) return;
    var cur = document.createElement('div');
    cur.id = 'rv-cursor';
    document.body.appendChild(cur);
    var x = -100, y = -100, cx = -100, cy = -100, shown = false;
    document.addEventListener('mousemove', function (e) {
      x = e.clientX; y = e.clientY;
      if (!shown) { shown = true; cur.classList.add('on'); cx = x; cy = y; }
      var t = e.target && e.target.closest ? e.target.closest('a,button,.c-ryvont_button,input,textarea,select') : null;
      cur.classList.toggle('big', !!t);
    });
    (function loop() {
      cx += (x - cx) * 0.2; cy += (y - cy) * 0.2;
      cur.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  /* ---------- live device tiers (foldables, rotation, resize, desktop-mode) ---------- */
  function applyTiers() {
    var mq = window.matchMedia ? window.matchMedia.bind(window) : null;
    var coarse = !!(mq && mq('(pointer: coarse)').matches);
    var smallSide = Math.min(window.screen.width || 9999, window.screen.height || 9999);
    var narrowCss = !!(mq && mq('(max-width: 699px)').matches);
    var portrait = window.innerHeight > window.innerWidth;
    // Small screens: lighter behavior + cheaper GPU treatment.
    var lite = narrowCss || (coarse && smallSide <= 820 && portrait);
    window.__RYVONT_LITE = lite;
    document.documentElement.classList.toggle('rv-lite', !!lite);
    document.body.classList.toggle('rv-lite', !!lite);
    // Only small phones forcing a very wide viewport get the stripped mobile
    // experience. Anything 1024px and below already shows the touch landing
    // via CSS; full web runs above that size.
    var forceMobile = coarse && smallSide <= 500 &&
      window.innerWidth > 1024 && portrait;
    document.documentElement.classList.toggle('rv-force-mobile', !!forceMobile);
  }

  /* ---------- chat boot hint: visible until Vue mounts the dialog ---------- */
  function bootHintTick() {
    var done = document.querySelector('.c-ryvont-step_dialog');
    if (done && done.textContent.replace(/\s/g, '')) {
      var h = document.querySelector('.rv-boot-hint');
      if (h && h.parentNode) h.parentNode.removeChild(h);
      return true;
    }
    return false;
  }

  /* ---------- social dock: clone mobile badges (pixel-perfect, zero duplication) ---------- */
  function initSocialDock() {
    var dock = document.getElementById('ryvont-social-dock');
    var src = document.querySelector('#ryvont-mobile-intro .ryvont-social');
    if (!dock || dock.children.length || !src || dock.dataset.done) return;
    dock.dataset.done = '1';
    dock.appendChild(src.cloneNode(true));
  }

  ready(function () {
    try {
      (function () {
        var main = document.querySelector('.c-ryvont_main');
        if (main && !main.querySelector('.rv-boot-hint')) {
          var d = document.createElement('div');
          d.className = 'rv-boot-hint';
          d.setAttribute('aria-hidden', 'true');
          d.innerHTML = '<span></span><span></span><span></span>';
          main.appendChild(d);
        }
        var n = 0;
        var iv = setInterval(function () {
          n++;
          if (bootHintTick() || n > 50) clearInterval(iv);
        }, 400);
      })();
      initSocialDock();
      // Device tiers, re-evaluated LIVE (fold/unfold, rotate, resize never reload):
      // folded cover = mobile UI, unfolded portrait = touch tablet UI,
      // unfolded landscape / desktop = full web UI.
      applyTiers();
      var rzT = null;
      window.addEventListener('resize', function () {
        clearTimeout(rzT);
        rzT = setTimeout(applyTiers, 250);
      });
      window.addEventListener('orientationchange', function () {
        setTimeout(applyTiers, 350);
      });
      runCurtain();
      var about = document.querySelector('#ryvont-mobile-intro .ryvont-mobile-about');
      splitWords(about, 0.55);
      initReveals();
      initMagnetic();
      initCursor();
    } catch (e) { /* motion must never break the site */
      try { document.body.classList.add('rv-ready'); } catch (_) {}
    }
  });
})();
