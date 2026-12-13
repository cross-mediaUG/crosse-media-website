// Cross-Media Demo: laufender Timecode im Programm-Monitor und Schnittplatz mit vier Spuren.
(function () {
  var ruhig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var zwei = function (n) { return (n < 10 ? '0' : '') + n; };

  // Timecode (25 Bilder pro Sekunde) ab dem Laden der Seite
  var tc = document.querySelector('[data-tc]');
  if (tc && !ruhig) {
    var start = performance.now();
    var tick = function (t) {
      var f = Math.floor((t - start) / 40), s = Math.floor(f / 25);
      tc.textContent = '00:' + zwei(Math.floor(s / 60) % 60) + ':' + zwei(s % 60) + ':' + zwei(f % 25);
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  } else if (tc) { tc.textContent = '00:00:10:00'; }

  // Schnittplatz
  var schnitt = document.querySelector('[data-schnitt]');
  if (!schnitt) return;
  var clips = [].slice.call(schnitt.querySelectorAll('[data-clip]'));
  var kopf = schnitt.querySelector('.timeline__kopf');
  var spurname = schnitt.querySelector('[data-spurname]');
  var spurtc = schnitt.querySelector('[data-spurtc]');
  var namen = { video: 'V1 · Video', web: 'V2 · Website', app: 'V3 · App', konzept: 'A1 · Konzept' };

  function waehle(id, fokus) {
    clips.forEach(function (c) {
      var an = c.getAttribute('data-clip') === id;
      c.classList.toggle('ist-aktiv', an);
      c.setAttribute('aria-pressed', an ? 'true' : 'false');
      c.setAttribute('tabindex', an ? '0' : '-1');
      if (an) {
        kopf.style.setProperty('--pos', Number(c.getAttribute('data-pos')) / 100);
        spurtc.textContent = c.getAttribute('data-tc');
        if (fokus) c.focus();
      }
    });
    spurname.textContent = namen[id];
    [].forEach.call(schnitt.querySelectorAll('[data-ansicht]'), function (a) { a.classList.toggle('ist-aktiv', a.getAttribute('data-ansicht') === id); });
    [].forEach.call(schnitt.querySelectorAll('[data-beschreibung]'), function (b) { b.classList.toggle('ist-aktiv', b.getAttribute('data-beschreibung') === id); });
  }

  clips.forEach(function (c, i) {
    c.setAttribute('role', 'button');
    c.setAttribute('aria-controls', c.getAttribute('href').slice(1));
    c.addEventListener('click', function (e) { e.preventDefault(); waehle(c.getAttribute('data-clip')); });
    c.addEventListener('keydown', function (e) {
      var n = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); waehle(c.getAttribute('data-clip')); return; }
      if (!n) return;
      e.preventDefault();
      waehle(clips[(i + n + clips.length) % clips.length].getAttribute('data-clip'), true);
    });
  });
  waehle('video');
})();
