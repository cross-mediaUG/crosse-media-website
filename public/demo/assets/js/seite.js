// Virtual Visions · Demo „Durchblick“: AR-Linse über der Werkbank.
// Maus: Linse folgt dem Zeiger. Tippen: Linse springt an die Stelle. Tastatur: Pfeiltasten verschieben, 1–4 wählt den Schritt.
// Vorführ-Schalter: ?schritt=1 … 4
(function () {
  var linse = document.querySelector('.linse');
  if (!linse) return;
  var buehne = linse.querySelector('.linse__buehne');
  var hinweis = linse.querySelector('.linse__hinweis');
  var knoepfe = Array.prototype.slice.call(linse.querySelectorAll('[data-ziel]'));
  var SCHRITTE = {
    1: { x: 52.5, y: 59, text: 'Schritt 1 von 4 · Werkstück einspannen: Rohteil mittig in den Schraubstock legen und festziehen.' },
    2: { x: 44.4, y: 46.7, text: 'Schritt 2 von 4 · Schutztür schließen: Erst wenn die Tür zu ist, gibt die Maschine die Spindel frei.' },
    3: { x: 81.4, y: 25, text: 'Schritt 3 von 4 · Nullpunkt setzen: Fräser an die Werkstückkante fahren und am Pult als Nullpunkt speichern.' },
    4: { x: 82, y: 42, text: 'Schritt 4 von 4 · Programm starten: Start-Taste drücken und den ersten Durchlauf beobachten.' }
  };
  var aktuell = 1, pos = { x: SCHRITTE[1].x, y: SCHRITTE[1].y };

  function setze(x, y) {
    pos.x = Math.max(4, Math.min(96, x));
    pos.y = Math.max(5, Math.min(95, y));
    buehne.style.setProperty('--x', pos.x + '%');
    buehne.style.setProperty('--y', pos.y + '%');
  }
  function schritt(n, ansage) {
    aktuell = n;
    var s = SCHRITTE[n];
    setze(s.x, s.y);
    linse.setAttribute('data-schritt', n);
    knoepfe.forEach(function (k) { k.setAttribute('aria-pressed', String(Number(k.dataset.ziel) === n)); });
    if (ansage !== false) hinweis.textContent = s.text;
  }
  function ausZeiger(e) {
    var r = buehne.getBoundingClientRect();
    return { x: (e.clientX - r.left) / r.width * 100, y: (e.clientY - r.top) / r.height * 100 };
  }

  knoepfe.forEach(function (k) {
    k.addEventListener('click', function () { schritt(Number(k.dataset.ziel)); });
  });
  buehne.addEventListener('pointermove', function (e) {
    if (e.pointerType !== 'mouse') return;
    buehne.classList.add('folgt');
    var p = ausZeiger(e); setze(p.x, p.y);
  });
  buehne.addEventListener('pointerleave', function (e) {
    if (e.pointerType !== 'mouse') return;
    buehne.classList.remove('folgt');
    schritt(aktuell, false);
  });
  buehne.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse') return;
    var p = ausZeiger(e); setze(p.x, p.y);
  });
  buehne.addEventListener('keydown', function (e) {
    var d = e.shiftKey ? 8 : 3;
    var w = { ArrowLeft: [-d, 0], ArrowRight: [d, 0], ArrowUp: [0, -d], ArrowDown: [0, d] }[e.key];
    if (w) { e.preventDefault(); setze(pos.x + w[0], pos.y + w[1]); return; }
    if (SCHRITTE[e.key]) { e.preventDefault(); schritt(Number(e.key)); }
  });

  var q = Number(new URLSearchParams(location.search).get('schritt'));
  schritt(SCHRITTE[q] ? q : 1, !!SCHRITTE[q]);
})();
