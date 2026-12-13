/* Ritterkeller – Demo „Plakatwand“
   1) Offen-Stempel nach Uhrzeit in Europe/Berlin. Vorführ-Schalter: ?jetzt=2026-12-18T22:30
   2) Plakatwand: oberstes Plakat abreißen, darunter liegt das ältere. */
(function () {
  'use strict';

  /* ---------- 1 Offen-Stempel ---------- */
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  // Regelzeiten: Wochentag -> [Beginn, Ende] in Stunden, Ende über Mitternacht als 24+x
  var REGEL = { 4: [20, 25], 5: [20, 27], 6: [20, 27] };

  function berlinJetzt() {
    var q = new URLSearchParams(location.search).get('jetzt');
    if (q && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(q)) {
      var p = q.split(/[-T:]/).map(Number);
      return { j: p[0], m: p[1], t: p[2], h: p[3], min: p[4] };
    }
    var teile = new Intl.DateTimeFormat('de-DE', {
      timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit', hourCycle: 'h23'
    }).formatToParts(new Date());
    var o = {};
    teile.forEach(function (x) { o[x.type] = x.value; });
    return { j: +o.year, m: +o.month, t: +o.day, h: +o.hour, min: +o.minute };
  }

  // Zwischen 23.12. und 2.1. täglich geöffnet (Aushang). Zeiten an sonst geschlossenen Tagen: 20–1 Uhr (angenommen).
  function zeitenFuer(d) {
    var wt = d.getUTCDay();
    if (REGEL[wt]) return REGEL[wt];
    var m = d.getUTCMonth() + 1, t = d.getUTCDate();
    if ((m === 12 && t >= 23) || (m === 1 && t <= 2)) return [20, 25];
    return null;
  }

  function status() {
    var n = berlinJetzt();
    var heute = new Date(Date.UTC(n.j, n.m - 1, n.t));
    var stunde = n.h + n.min / 60;
    // Nach Mitternacht zählt noch der Vorabend
    var gestern = new Date(heute.getTime() - 864e5);
    var zg = zeitenFuer(gestern);
    if (zg && stunde + 24 < zg[1]) return { offen: true, text: 'Jetzt offen · bis ' + (zg[1] - 24) + ' Uhr' };
    var zh = zeitenFuer(heute);
    if (zh && stunde >= zh[0]) return { offen: true, text: 'Jetzt offen · bis ' + (zh[1] - 24) + ' Uhr' };
    if (zh) return { offen: false, text: 'Heute ab ' + zh[0] + ' Uhr offen' };
    for (var i = 1; i <= 7; i++) {
      var d = new Date(heute.getTime() + i * 864e5);
      var z = zeitenFuer(d);
      if (z) return { offen: false, text: 'Heute zu · ' + (i === 1 ? 'morgen' : TAGE[d.getUTCDay()]) + ' ab ' + z[0] + ' Uhr' };
    }
    return null;
  }

  var stempel = document.querySelector('[data-status]');
  if (stempel) {
    var s = status();
    if (s) {
      stempel.textContent = s.text;
      stempel.classList.toggle('ist-offen', s.offen);
    }
  }

  /* ---------- 2 Plakatwand ---------- */
  var stapel = document.querySelector('[data-stapel]');
  var abreissen = document.querySelector('[data-abreissen]');
  var ankleben = document.querySelector('[data-ankleben]');
  var zaehler = document.querySelector('[data-zaehler]');
  if (!stapel || !abreissen) return;

  var flyer = Array.prototype.slice.call(stapel.querySelectorAll('.flyer'));
  var oben = 0;

  function zeigen() {
    flyer.forEach(function (f, i) {
      var weg = i < oben;
      f.classList.toggle('ist-weg', weg);
      f.classList.toggle('ist-oben', i === oben);
      f.setAttribute('aria-hidden', i === oben ? 'false' : 'true');
    });
    var letztes = oben >= flyer.length - 1;
    abreissen.disabled = letztes;
    abreissen.textContent = letztes ? 'Darunter: die Mauer von 1363' : 'Plakat abreißen';
    ankleben.hidden = oben === 0;
    var f = flyer[oben];
    zaehler.textContent = 'Schicht ' + (oben + 1) + ' von ' + flyer.length + ' · ' + (f.dataset.jahr === '1985' ? 'ab 1985' : f.dataset.jahr);
  }

  abreissen.addEventListener('click', function () {
    if (oben < flyer.length - 1) { oben++; zeigen(); }
  });
  ankleben.addEventListener('click', function () {
    oben = 0; zeigen(); abreissen.focus();
  });
  // Antippen des obersten Plakats reißt es ebenfalls ab
  stapel.addEventListener('click', function (e) {
    var f = e.target.closest('.flyer');
    if (f && f.classList.contains('ist-oben') && oben < flyer.length - 1) { oben++; zeigen(); }
  });
  zeigen();
})();
