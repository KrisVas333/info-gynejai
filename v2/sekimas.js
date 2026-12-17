/* Info Gynėjai v2 · kaip matom, ar puslapis veikia (Kris, 2026-12-15).
   1. Visada: anoniminis skaičiavimas be slapukų (neuron-ar/track.js, eilutė <head> dalyje).
   2. Tik paspaudus „Leisti“: „Microsoft Clarity“ įrašai ir paspaudimų žemėlapiai.
      Projektas tas pats kaip infogynejai.lt ir žaidimų: yi612dyhxe. Filtras: irankis = v2-pradzia arba v2-mentorius.
   Jokių vardų, jokio clarity("identify"). Pakeisti pasirinkimą: mygtukas poraštėje. */
(function () {
  /* Kai lankytojo apsauga (pvz., „NordVPN“) skaitiklį užblokuoja tuščiu failu, track.js mestų klaidą. */
  document.addEventListener('load', function (e) {
    if (/umami/.test(e.target.src || '') && !window.umami) window.umami = { track: function () {} };
  }, true);

  var PROJEKTAS = 'yi612dyhxe', RAKTAS = 'ig-sutikimas', juosta = null, veikia = false;
  var q = new URLSearchParams(location.search);
  function skaityk() { try { return localStorage.getItem(RAKTAS); } catch (e) { return null; } }
  function rasyk(v) { try { if (v) localStorage.setItem(RAKTAS, v); else localStorage.removeItem(RAKTAS); } catch (e) {} }

  function ijunk() {
    if (veikia) return;
    veikia = true;
    window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
    window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.clarity.ms/tag/' + PROJEKTAS;
    document.head.appendChild(s);
    var zymos = {
      irankis: /mentorius/.test(location.pathname) ? 'v2-mentorius' : 'v2-pradzia',
      versija: 'v2',
      ekranas: innerWidth < 600 ? 'tel' : innerWidth < 1024 ? 'plansete' : 'kompas',
      saltinis: (q.get('src') || (document.referrer || '').split('/')[2] || 'tiesiogiai').slice(0, 40),
      rezimas: q.has('bandymas') || !/krisvas333\.github\.io|infogynejai\.lt/.test(location.hostname) ? 'dev' : 'lankytojas'
    };
    for (var z in zymos) window.clarity('set', z, zymos[z]);
  }

  function rinkis(v) {
    var buvo = veikia;
    rasyk(v);
    if (juosta) { juosta.remove(); juosta = null; }
    if (v === 'taip') ijunk();
    else if (buvo) { window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }); window.clarity('stop'); location.reload(); }
  }

  function klausk() {
    if (juosta) return;
    juosta = document.createElement('section');
    juosta.className = 'sutikimas';
    juosta.setAttribute('aria-label', 'Sutikimas dėl įrašymo');
    juosta.innerHTML = '<p><b>Suaugusiesiems:</b> ar galime įrašyti paspaudimus ir slinkimą? Matysime, kur puslapis painus („Microsoft Clarity“). Esi vaikas? Spausk „Ne“.</p>' +
      '<div><button type="button" class="mygtukas" data-v="taip">Leisti</button><button type="button" class="mygtukas" data-v="ne">Ne</button></div>';
    juosta.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) rinkis(b.dataset.v); });
    document.body.appendChild(juosta);
  }

  /* Kuris žaidimas atidarytas: vienas įvykis abiem skaitikliams. */
  document.addEventListener('click', function (e) {
    var a = e.target.closest('.zaidimas a'), k = a && a.closest('.zaidimas').id.slice(2);
    if (!k) return;
    if (window.bt) window.bt('value', { zaidimas: k });
    if (veikia) { window.clarity('set', 'zaidimas', k); window.clarity('event', 'zaisti'); }
  }, true);

  /* Tėvų testo mygtukas viršuje: kiek kartų paspaustas. */
  ['tevu-testas', 'tevu-testas-2', 'meniu-tevams', 'mes-vertinam'].forEach(function (id) {
    var testas = document.getElementById(id);
    if (testas) testas.addEventListener('click', function () {
      if (window.bt) window.bt('value', { mygtukas: id });
      if (veikia) window.clarity('event', id === 'tevu-testas' ? 'tevu_testas_mygtukas' : id.replace(/-/g, '_'));
    });
  });

  var keisti = document.getElementById('keisti-sutikima');
  if (keisti) keisti.addEventListener('click', klausk);
  var dabar = skaityk();
  if (dabar === 'taip') ijunk(); else if (dabar !== 'ne') klausk();
})();
