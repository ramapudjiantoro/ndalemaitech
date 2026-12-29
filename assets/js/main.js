/* ==========================================================================
   Ndalem AI Tech — shared behaviour
   - Mobile menu toggle
   - Tema terang/gelap
   - Muncul bertahap, gerak mengikuti scroll, respons tombol (semua mati saat "kurangi gerakan")
   ========================================================================== */
(function () {
  'use strict';

  /* ---- Dark mode toggle -------------------------------------------------- */
  // Initial class is set by an inline script in <head> to avoid flash.
  var themeToggles = document.querySelectorAll('[data-theme-toggle]');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function commitTheme(isDark) {
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) {}
    themeToggles.forEach(function (b) { b.setAttribute('aria-pressed', String(isDark)); });
  }

  themeToggles.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var rect = btn.getBoundingClientRect();
      var cx = Math.round(rect.left + rect.width / 2);
      var cy = Math.round(rect.top + rect.height / 2);

      /* --- Modern path: View Transitions circular reveal --- */
      if (!reduceMotion && document.startViewTransition) {
        var vt = document.startViewTransition(function () {
          var isDark = document.documentElement.classList.toggle('dark');
          commitTheme(isDark);
        });
        vt.ready.then(function () {
          var maxR = Math.hypot(
            Math.max(cx, window.innerWidth - cx),
            Math.max(cy, window.innerHeight - cy)
          );
          document.documentElement.animate(
            { clipPath: ['circle(0px at ' + cx + 'px ' + cy + 'px)', 'circle(' + maxR + 'px at ' + cx + 'px ' + cy + 'px)'] },
            { duration: 480, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' }
          );
        });
        return;
      }

      /* --- Fallback: smooth colour transition via class --- */
      if (!reduceMotion) {
        document.documentElement.classList.add('theme-switching');
        setTimeout(function () { document.documentElement.classList.remove('theme-switching'); }, 500);
      }
      var isDark = document.documentElement.classList.toggle('dark');
      commitTheme(isDark);
    });
  });

  /* ---- Mobile menu (FR-02) ---------------------------------------------- */
  var toggle = document.getElementById('menu-toggle');
  var menu = document.getElementById('mobile-menu');
  if (toggle && menu) {
    var aturMenu = function (open) {
      menu.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', String(open));
      var openIcon = toggle.querySelector('[data-icon="open"]');
      var closeIcon = toggle.querySelector('[data-icon="close"]');
      if (openIcon && closeIcon) {
        openIcon.classList.toggle('hidden', open);
        closeIcon.classList.toggle('hidden', !open);
      }
    };
    toggle.addEventListener('click', function () { aturMenu(!menu.classList.contains('open')); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) { aturMenu(false); toggle.focus(); }
    });
    // Close after choosing a destination
    menu.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { aturMenu(false); });
    });
  }

  /* ---- Muncul bertahap ---------------------------------------------------- */
  // Anak .reveal di dalam [data-urut] muncul bergiliran (80ms, maks. 6 langkah).
  document.querySelectorAll('[data-urut]').forEach(function (grup) {
    grup.querySelectorAll('.reveal').forEach(function (el, i) {
      el.style.setProperty('--urut', Math.min(i, 5));
    });
  });
  var revealEls = document.querySelectorAll('.reveal');
  function tampilkan(el) {
    el.classList.add('is-visible');
    // Setelah selesai, lepas kelasnya supaya tidak mengganggu animasi lain.
    setTimeout(function () { el.classList.remove('reveal', 'is-visible'); }, 1300);
  }
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.remove('reveal'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { tampilkan(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  }
  window.__natSiap = true;   // dibaca skrip di <head>: isi halaman aman ditampilkan bertahap

  /* ---- Gerak mengikuti scroll --------------------------------------------- */
  // Tiap elemen [data-gerak] mendapat --p (0..1); bentuk geraknya diatur di CSS.
  //   keluar : 0 saat halaman di atas, 1 setelah lewat satu layar
  //   masuk  : 0 saat menyentuh bawah layar, 1 saat atasnya mencapai 45% layar
  if (!reduceMotion) {
    var gerak = [].slice.call(document.querySelectorAll('[data-gerak]'));
    var progres = document.querySelector('.progres');
    var dijadwalkan = false;
    var jepit = function (n) { return Math.max(0, Math.min(1, n)); };
    var hitung = function () {
      dijadwalkan = false;
      var tinggi = window.innerHeight;
      var sisa = document.documentElement.scrollHeight - tinggi;
      var nilai = gerak.map(function (el) {
        if (el.getAttribute('data-gerak') === 'keluar') return jepit(window.scrollY / tinggi);
        return jepit((tinggi - el.getBoundingClientRect().top) / (tinggi * 0.55));
      });
      gerak.forEach(function (el, i) { el.style.setProperty('--p', nilai[i].toFixed(4)); });
      if (progres) progres.style.setProperty('--p', sisa > 0 ? jepit(window.scrollY / sisa).toFixed(4) : 0);
    };
    var jadwalkan = function () {
      if (!dijadwalkan) { dijadwalkan = true; requestAnimationFrame(hitung); }
    };
    window.addEventListener('scroll', jadwalkan, { passive: true });
    window.addEventListener('resize', jadwalkan);
    window.addEventListener('load', jadwalkan);
    hitung();
  }

  /* ---- Tombol WhatsApp menjawab ------------------------------------------- */
  document.querySelectorAll('.btn[href*="wa.me"]').forEach(function (btn) {
    var jawab = document.createElement('span');
    jawab.className = 'btn-jawab';
    jawab.setAttribute('aria-hidden', 'true');
    jawab.textContent = 'Membuka WhatsApp…';
    btn.appendChild(jawab);
    var jeda;
    btn.addEventListener('click', function () {
      btn.classList.add('membuka');
      clearTimeout(jeda);
      jeda = setTimeout(function () { btn.classList.remove('membuka'); }, 2200);
    });
  });

  // Tombol mengambang hanya muncul bila tidak ada tombol WhatsApp lain di layar.
  var apung = document.querySelector('.wa-float');
  var waUtama = document.querySelectorAll('main .btn-wa');
  if (apung && waUtama.length && 'IntersectionObserver' in window) {
    var tampak = new Set();
    var ioWa = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) tampak.add(e.target); else tampak.delete(e.target); });
      apung.classList.toggle('sembunyi', tampak.size > 0);
    });
    waUtama.forEach(function (b) { ioWa.observe(b); });
  }

  /* ---- Footer year ------------------------------------------------------- */
  var yearEl = document.getElementById('year');
  if (yearEl) { yearEl.textContent = new Date().getFullYear(); }
})();
