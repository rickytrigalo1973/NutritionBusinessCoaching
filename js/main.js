// Reviews slideshow: one review at a time, auto-advancing like the homepage.
(function () {
  var root = document.querySelector('[data-carousel]');
  if (!root) return;

  var slides = Array.prototype.slice.call(root.querySelectorAll('.rv-slide'));
  if (slides.length < 2) return;

  var current = 0;
  var timer = null;
  var INTERVAL_MS = 8000;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      var active = i === current;
      slide.classList.toggle('is-active', active);
      slide.setAttribute('aria-hidden', active ? 'false' : 'true');
    });
  }

  function stop() {
    clearInterval(timer);
    timer = null;
  }

  function start() {
    if (reduceMotion) return;
    stop();
    timer = setInterval(function () { show(current + 1); }, INTERVAL_MS);
  }

  root.querySelector('.rv-prev').addEventListener('click', function () { show(current - 1); start(); });
  root.querySelector('.rv-next').addEventListener('click', function () { show(current + 1); start(); });

  root.addEventListener('mouseenter', stop);
  root.addEventListener('mouseleave', start);
  root.addEventListener('focusin', stop);
  root.addEventListener('focusout', start);

  var touchX = null;
  root.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 40) { show(current + (dx < 0 ? 1 : -1)); start(); }
  }, { passive: true });

  show(0);
  start();
})();
