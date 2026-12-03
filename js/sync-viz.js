/* Visual animado de integração: linhas do hub para os canais, pedidos chegando e estoque atualizando */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('[data-sync-viz]').forEach(function (fig) {
    var svg = fig.querySelector('.sv-lines'), hub = fig.querySelector('.sv-hub');
    var nodes = [].slice.call(fig.querySelectorAll('.sv-node'));
    var paths = [];
    function draw() {
      var r = fig.getBoundingClientRect(), h = hub.getBoundingClientRect();
      svg.setAttribute('viewBox', '0 0 ' + r.width + ' ' + r.height);
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      paths = [];
      var hx = h.left - r.left + h.width / 2, hy = h.top - r.top + h.height / 2;
      nodes.forEach(function (n, i) {
        var b = n.getBoundingClientRect();
        var nx = b.left - r.left + b.width / 2, ny = b.top - r.top + b.height / 2;
        var cx = (hx + nx) / 2 + (ny - hy) * 0.18, cy = (hy + ny) / 2 - (nx - hx) * 0.18;
        var p = document.createElementNS(NS, 'path');
        p.setAttribute('d', 'M' + nx + ',' + ny + ' Q' + cx + ',' + cy + ' ' + hx + ',' + hy);
        p.id = 'svp' + Math.random().toString(36).slice(2, 8);
        svg.appendChild(p); paths.push(p);
        if (!reduce) {
          var c = document.createElementNS(NS, 'circle'); c.setAttribute('r', '3.2');
          var m = document.createElementNS(NS, 'animateMotion');
          m.setAttribute('dur', (2.4 + (i % 3) * 0.6) + 's'); m.setAttribute('repeatCount', 'indefinite'); m.setAttribute('begin', (i * 0.45) + 's');
          var mp = document.createElementNS(NS, 'mpath'); mp.setAttributeNS('http://www.w3.org/1999/xlink', 'href', '#' + p.id); mp.setAttribute('href', '#' + p.id);
          m.appendChild(mp); c.appendChild(m); svg.appendChild(c);
        }
      });
    }
    draw();
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(draw, 150); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);

    var toast = fig.querySelector('.sv-toast'), txt = toast && toast.querySelector('span'), ico = toast && toast.querySelector('i');
    var events = []; try { events = JSON.parse(fig.getAttribute('data-events') || '[]'); } catch (e) {}
    var counters = [].slice.call(fig.querySelectorAll('[data-sv-count]'));
    if (!toast || !events.length) return;
    var k = 0;
    function step() {
      var ev = events[k % events.length]; k++;
      toast.classList.add('hide');
      setTimeout(function () {
        txt.textContent = ev.t; ico.textContent = ev.i || '✓';
        toast.classList.remove('hide');
        nodes.forEach(function (n, i) { var on = i === ev.n; n.classList.toggle('on', on); if (paths[i]) paths[i].classList.toggle('on', on); });
        counters.forEach(function (c) {
          var d = parseInt(c.getAttribute('data-step') || '1', 10), min = parseInt(c.getAttribute('data-min') || '0', 10), max = parseInt(c.getAttribute('data-max') || '999', 10);
          var v = parseInt(c.textContent, 10) + d; if (v < min || v > max) v = parseInt(c.getAttribute('data-sv-count'), 10);
          c.textContent = v; c.classList.add('tick'); setTimeout(function () { c.classList.remove('tick'); }, 600);
        });
      }, 350);
    }
    step();
    if (!reduce) setInterval(step, 2800);
  });
})();
