/* basis.js – Bausteine. Nur übernehmen, was die Seite braucht.
   jetztBerlin(): aktuelle Zeit in Europe/Berlin, Vorführ-Schalter ?jetzt=JJJJ-MM-TTTHH:MM
   offenStatus(zeiten, sonder): Text wie „Jetzt offen · bis 3 Uhr“
     zeiten: { 4: [20, 25], 5: [20, 27] }  Wochentag (0 = So) -> [Beginn, Ende], Ende über Mitternacht als 24+x
     sonder: function(dateUTC) -> [Beginn, Ende] | null   für Feiertage, Sonderöffnungen */
(function () {
  'use strict';
  var TAGE = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  document.documentElement.classList.add('js');

  function jetztBerlin() {
    var q = new URLSearchParams(location.search).get('jetzt');
    if (q && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(q)) {
      var p = q.split(/[-T:]/).map(Number); return { j: p[0], m: p[1], t: p[2], h: p[3], min: p[4] };
    }
    var o = {};
    new Intl.DateTimeFormat('de-DE', { timeZone: 'Europe/Berlin', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
    return { j: +o.year, m: +o.month, t: +o.day, h: +o.hour, min: +o.minute };
  }

  function offenStatus(zeiten, sonder) {
    var fuer = function (d) { return (sonder && sonder(d)) || zeiten[d.getUTCDay()] || null; };
    var bis = function (e) { return (e >= 24 ? e - 24 : e) + ' Uhr'; };
    var n = jetztBerlin(), heute = new Date(Date.UTC(n.j, n.m - 1, n.t)), std = n.h + n.min / 60;
    var zg = fuer(new Date(heute - 864e5));
    if (zg && std + 24 < zg[1]) return { offen: true, text: 'Jetzt offen · bis ' + bis(zg[1]) };
    var zh = fuer(heute);
    if (zh && std >= zh[0] && std < zh[1]) return { offen: true, text: 'Jetzt offen · bis ' + bis(zh[1]) };
    if (zh && std < zh[0]) return { offen: false, text: 'Heute ab ' + zh[0] + ' Uhr offen' };
    for (var i = 1; i <= 7; i++) {
      var d = new Date(heute.getTime() + i * 864e5), z = fuer(d);
      if (z) return { offen: false, text: 'Heute zu · ' + (i === 1 ? 'morgen' : TAGE[d.getUTCDay()]) + ' ab ' + z[0] + ' Uhr' };
    }
    return null;
  }
  window.Basis = { jetztBerlin: jetztBerlin, offenStatus: offenStatus };
})();
