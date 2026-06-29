(function () {
  var bar = document.getElementById('floatBar');
  if (!bar) return;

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
})();
