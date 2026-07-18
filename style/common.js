(function () {
  var bar = document.getElementById('floatBar');
  if (bar) {
    var threshold = 300;
    var ticking = false;

    function updateBar() {
      if (window.scrollY > threshold) {
        bar.classList.add('visible');
      } else {
        bar.classList.remove('visible');
      }
      ticking = false;
    }

    window.addEventListener('scroll', function () {
      if (!ticking) {
        window.requestAnimationFrame(updateBar);
        ticking = true;
      }
    }, { passive: true });

    updateBar();
  }

  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('siteNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = !nav.classList.contains('is-open');
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
})();

/* 加载全站统计 */
(function () {
  if (document.getElementById('site-la-collect')) return;
  var s = document.createElement('script');
  s.id = 'site-la-collect';
  s.src = 'https://tp1022.github.io/style/la-collect.js';
  (document.head || document.documentElement).appendChild(s);
})();
