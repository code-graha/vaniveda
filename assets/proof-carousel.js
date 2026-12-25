// Arrow buttons + progress bar for [data-carousel] rows (attestations).
// The row itself is a native CSS scroll-snap track, so swiping and
// trackpad scrolling work without this script; this is an enhancement.
(function () {
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel-track');
    var controls = root.querySelector('.carousel-controls');
    var prev = root.querySelector('[data-carousel-prev]');
    var next = root.querySelector('[data-carousel-next]');
    var progress = root.querySelector('.carousel-progress');
    var bar = progress && progress.querySelector('span');
    if (!track || !prev || !next) return;

    function step() {
      var slide = track.querySelector('.carousel-slide');
      if (!slide) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return slide.getBoundingClientRect().width + gap;
    }

    function update() {
      var max = track.scrollWidth - track.clientWidth;
      var scrollable = max > 2;
      controls.hidden = !scrollable;
      if (progress) progress.hidden = !scrollable;
      prev.disabled = track.scrollLeft <= 2;
      next.disabled = track.scrollLeft >= max - 2;
      if (bar) {
        var visible = track.clientWidth / track.scrollWidth;
        var pos = max > 0 ? track.scrollLeft / max : 0;
        bar.style.width = Math.min(100, (visible + (1 - visible) * pos) * 100) + '%';
      }
    }

    prev.addEventListener('click', function () { track.scrollBy({ left: -step(), behavior: 'smooth' }); });
    next.addEventListener('click', function () { track.scrollBy({ left: step(), behavior: 'smooth' }); });
    track.addEventListener('keydown', function (e) {
      if (e.target !== track) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); next.click(); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); prev.click(); }
    });

    var ticking = false;
    track.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { ticking = false; update(); });
    }, { passive: true });
    window.addEventListener('resize', update);
    update();
  });
})();
