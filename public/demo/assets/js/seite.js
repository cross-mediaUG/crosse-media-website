// Virtual Visions · Demo Fassung 2: Zielwahl, Projektvorschau, Menü
(function () {
  // Zielwahl: Knopf wählt Fall und Bild in der Linse
  var wahl = document.querySelector('[data-wahl]');
  if (wahl) {
    var knoepfe = wahl.querySelectorAll('[data-ziel]');
    var faelle = wahl.querySelectorAll('[data-fall]');
    var bilder = wahl.querySelectorAll('[data-bild]');
    knoepfe.forEach(function (k) {
      k.addEventListener('click', function () {
        var z = k.dataset.ziel;
        knoepfe.forEach(function (x) { x.setAttribute('aria-pressed', String(x === k)); });
        faelle.forEach(function (f) { f.hidden = f.dataset.fall !== z; });
        bilder.forEach(function (b) { b.classList.toggle('an', b.dataset.bild === z); });
      });
    });
    var q = new URLSearchParams(location.search).get('ziel');
    var start = q && wahl.querySelector('[data-ziel="' + q + '"]');
    if (start) start.click();
  }
  // Projektindex: Vorschau in der Linse wechselt bei Zeiger und Fokus
  var vorschau = document.querySelector('.projekte__vorschau img');
  if (vorschau) {
    var aktuell = vorschau.getAttribute('src');
    var zeige = function (src) {
      if (!src || src === aktuell) return;
      aktuell = src;
      vorschau.classList.add('wechselt');
      setTimeout(function () { vorschau.src = src; vorschau.classList.remove('wechselt'); }, 180);
    };
    document.querySelectorAll('.index a').forEach(function (a) {
      var src = a.dataset.vorschau;
      a.addEventListener('mouseenter', function () { zeige(src); });
      a.addEventListener('focus', function () { zeige(src); });
    });
  }
  // Menü schließt nach Klick auf einen Link
  var menue = document.querySelector('.menue');
  if (menue) menue.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menue.open = false; });
  });
})();
