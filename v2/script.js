/* Info Gynėjai v2 · žaidimų kortelės (sekimas atskirai: sekimas.js).
   Vaikų įvertinimai: ateina gyvai iš ivertinimai.js, kuris kviečia
     igZvaigzdes("klaido-misija", 4.6, 23)
   (žaidimo id, vidurkis iš 5, kiek porų įvertino). Be duomenų kortelėje lieka „Įvertinimų dar nėra“. */
/* „Tėvams“ ir „Testas tėveliams“ geltoni ir juda dvi savaites: 2026-12-17 iki 2026-12-30 imtinai. Paskui nustoja patys. */
(function () {
  var d = Date.now();
  if (d >= Date.parse('2026-12-17T00:00:00+02:00') && d < Date.parse('2026-12-31T00:00:00+02:00')) document.documentElement.classList.add('tevu-savaites');
})();

window.igZvaigzdes = function (id, vidurkis, kiek) {
  var vieta = document.querySelector('.zvaigzdes[data-zaidimas="' + id + '"]');
  if (!vieta || !(kiek > 0) || !(vidurkis >= 0 && vidurkis <= 5)) return false;
  var balas = String(Math.round(vidurkis * 10) / 10).replace('.', ',');
  vieta.querySelectorAll('path').forEach(function (z, i) {
    var pilna = i < Math.floor(vidurkis);
    z.setAttribute('fill', pilna ? '#FFD84D' : 'none');
    z.setAttribute('stroke', pilna ? '#FFD84D' : 'currentColor');
    z.removeAttribute('stroke-dasharray');
  });
  vieta.lastChild.textContent = balas + ' iš 5 · balsų: ' + kiek;
  return true;
};

/* Žaidimo peržiūra, kaip „YouTube“: užvedus pelę kortelėje pasileidžia trumpas tikro žaidimo įrašas be garso.
   Telefone pelės nėra, todėl leidžiam tą kortelę, kuri yra ekrano viduryje.
   Įrašo adresas: <div class="kadras" data-perziura="img/perziuros/<id>.mp4">. Testai (1, 8, 12) įrašo neturi. */
(function () {
  var kadrai = document.querySelectorAll('.kadras[data-perziura]'), dabar = null, laikmatis = 0;
  function stok() {
    clearTimeout(laikmatis);
    if (!dabar) return;
    var v = dabar.querySelector('video');
    dabar.classList.remove('groja');
    dabar = null;
    if (v) v.pause();
  }
  function leisk(k) {
    if (dabar === k) return;
    stok();
    dabar = k;
    var v = k.querySelector('video');
    if (!v) {
      v = document.createElement('video');
      v.muted = v.loop = v.playsInline = true;
      v.setAttribute('aria-hidden', 'true');
      v.src = k.dataset.perziura;
      k.appendChild(v);
    }
    v.currentTime = 0;
    var p = v.play();
    if (p) p.then(function () { if (dabar === k) k.classList.add('groja'); else v.pause(); }, function () {});
  }
  kadrai.forEach(function (k) {
    var kortele = k.closest('.zaidimas');
    kortele.addEventListener('pointerenter', function (e) {
      if (e.pointerType === 'touch') return;
      clearTimeout(laikmatis);
      laikmatis = setTimeout(leisk, 180, k);
    });
    kortele.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') stok(); });
    kortele.addEventListener('focusin', function (e) { if (e.target.matches(':focus-visible')) leisk(k); });
    kortele.addEventListener('focusout', stok);
  });
  window.addEventListener('pagehide', stok);
  var taupo = navigator.connection && navigator.connection.saveData;
  if (matchMedia('(hover:none)').matches && !taupo && !matchMedia('(prefers-reduced-motion:reduce)').matches && window.IntersectionObserver) {
    var stebi = new IntersectionObserver(function (irasai) {
      irasai.forEach(function (i) { if (i.isIntersecting) leisk(i.target); else if (dabar === i.target) stok(); });
    }, { rootMargin: '-42% 0px -42% 0px' });
    kadrai.forEach(function (k) { stebi.observe(k); });
  }
})();
