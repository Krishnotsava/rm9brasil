/* Visor de câmera animado: timecode, troca de formato e modo drone */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-rec-viz]').forEach(function (fig) {
    var tc = fig.querySelector('[data-rv-tc]'), frame = fig.querySelector('.rv-frame');
    var mode = fig.querySelector('[data-rv-mode]'), alt = fig.querySelector('[data-rv-alt]');
    var chips = [].slice.call(fig.querySelectorAll('[data-rv-f]'));
    var start = Date.now();
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function tick() {
      var ms = Date.now() - start, s = Math.floor(ms / 1000);
      tc.textContent = pad(Math.floor(s / 3600)) + ':' + pad(Math.floor(s / 60) % 60) + ':' + pad(s % 60) + ':' + pad(Math.floor((ms % 1000) / 1000 * 60));
    }
    var f = 0;
    function format() {
      frame.classList.remove('f1', 'f2'); if (f) frame.classList.add('f' + f);
      chips.forEach(function (c, i) { c.classList.toggle('on', i === f); });
      var drone = f === 1;
      mode.textContent = drone ? 'DRONE' : 'CÂMERA';
      alt.textContent = drone ? 'ALT 60 m · 4K' : '';
      f = (f + 1) % 3;
    }
    format(); tick();
    if (reduce) return;
    setInterval(tick, 50);
    setInterval(format, 3200);
  });
})();
