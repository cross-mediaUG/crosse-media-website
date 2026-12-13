/* Virtual Visions – „Brille aufsetzen“: Der Regler führt die beiden Augenbilder zu einem Bild zusammen.
   Ohne JS steht das zusammengeführte Bild da. Vorführ-Schalter: ?brille=0…100 */
(function () {
  'use strict';
  var feld = document.querySelector('[data-stereo]');
  var regler = document.querySelector('[data-brille]');
  var text = document.querySelector('[data-brille-text]');
  if (!feld || !regler) return;

  var q = new URLSearchParams(location.search).get('brille');
  var start = q !== null && /^\d{1,3}$/.test(q) ? Math.min(100, +q) : 0;

  function setze(wert) {
    var v = wert / 100;
    feld.style.setProperty('--v', v.toFixed(3));
    regler.setAttribute('aria-valuetext', wert >= 98 ? 'Brille auf' : wert <= 2 ? 'Zwei Augenbilder' : wert + ' Prozent');
    text.textContent = wert >= 98
      ? 'In der Brille: ein Raum, den man greifen kann.'
      : wert <= 2
        ? 'Zwei Bilder, eins pro Auge. Ziehen Sie den Regler nach rechts.'
        : 'Die Bilder rücken zusammen …';
  }
  regler.value = start;
  setze(start);
  regler.addEventListener('input', function () { setze(+regler.value); });
})();
