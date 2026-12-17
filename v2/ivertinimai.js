/* Info Gynėjai v2 · gyvi vaikų įvertinimai iš P13 „Mes vertinam!“ (p13/vertinimas).
   Viena eilutė = viena pora prie kompiuterio. Įvertinta pamoka ar žaidimas įskaitomi iškart, net jei pora nebaigė viso vertinimo.
   Skaitom tik bendrus skaičius (vidurkis, balsai), tik iš pamokų laiko pagal tvarkaraštį. Atnaujinama kas 20 s.
   Žaidimai 1, 8 ir 12 (testai) nevertinami, todėl jų kortelėse lieka „Įvertinimų dar nėra“. */
(function () {
  var ADRESAS = window.IG_ADRESAS || 'https://iiekmeylpppczicrsxho.supabase.co/rest/v1/', RAKTAS = 'sb_publishable_iJC59f30YJm7hU4OwZsLDQ_9FN-ygzF';
  var ZAIDIMAI = { 2: 'klavisu-sokis', 4: 'miste-runner', 5: 'baito-vizorius', 6: 'kaukiu-vartai', 7: 'klaido-begimas', 9: 'kas-po-kauke', 10: 'dziungliu-obis', 11: 'reklamu-urvas' };
  var ZODZIAI = { juokinga: '😂 juokinga', daug: '🏃 daug judėjom', ismokau: '💡 išmokau kažko naujo', sunku: '😵 per sunku', nuobodu: '🥱 nuobodu' };
  var mentorius = /mentorius/.test(location.pathname), duom = null, zodz = [];
  function imk(kas) {
    return fetch(ADRESAS + kas, { headers: { apikey: RAKTAS, Authorization: 'Bearer ' + RAKTAS }, cache: 'no-store' })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
  }
  function sk(x) { return String(Math.round(x * 10) / 10).replace('.', ','); }
  function zv(x) { var n = Math.round(x); return '<span class="iv-zv" aria-hidden="true">' + '★★★★★'.slice(0, n) + '<i>' + '★★★★★'.slice(n) + '</i></span>'; }
  function balas(x, n) { return n > 0 ? zv(x) + ' <b>' + sk(x) + '</b> iš 5 <small>balsų: ' + n + '</small>' : 'Įvertinimų dar nėra'; }
  function rodyk() {
    if (!duom) return;
    if (!mentorius) { duom.forEach(function (e) { if (ZAIDIMAI[e.pamoka]) window.igZvaigzdes(ZAIDIMAI[e.pamoka], e.zaidimo_vidurkis, e.zaidimo_balsu); }); return; }
    for (var p = 1; p <= 11; p++) {
      var s = document.querySelector('.pamoka#p' + p); if (!s) return;                      // dar neatrakinta
      var v = s.querySelector('.ivert');
      if (!v) { v = document.createElement('div'); v.className = 'ivert'; s.querySelector('h2').insertAdjacentElement('afterend', v); }
      var e = duom.filter(function (x) { return x.pamoka === p; })[0] || {};
      var z = zodz.filter(function (x) { return x.pamoka === p && ZODZIAI[x.raktas]; }).sort(function (a, b) { return b.kiek - a.kiek; });
      var h = '<p><span>Pamoka</span> ' + balas(e.vidurkis, e.balsu) + '</p>' + (ZAIDIMAI[p] ? '<p><span>Žaidimas</span> ' + balas(e.zaidimo_vidurkis, e.zaidimo_balsu) + '</p>' : '') +
        (z.length ? '<p class="iv-zo">' + z.map(function (x) { return ZODZIAI[x.raktas] + ' ' + Number(x.kiek); }).join(' · ') + '</p>' : '');
      if (v.innerHTML !== h && v.dataset.h !== h) { v.innerHTML = h; v.dataset.h = h; }
    }
  }
  function atnaujink() {
    if (document.hidden) return;
    Promise.all([imk('bcjr_vertinimas_pamokos?select=*'), mentorius ? imk('bcjr_vertinimas_pasirinkimai?rusis=eq.zodis&select=*') : []])
      .then(function (r) { duom = r[0]; zodz = r[1]; rodyk(); }).catch(function () {});     // be tinklo lieka paskutiniai skaičiai
  }
  /* Tėvų testas (p13/tevams): kiek atlikta iš viso ir kuriomis dienomis. Tik mentoriaus puslapyje. */
  var tevai = null;
  function rodykTevus() {
    var a = document.getElementById('tevu-skaicius'); if (!a || !tevai) return;
    var s = tevai[0][0], h = 'Tėvų testas: atlikta ' + s.atlikta;
    function d(x, o) { return new Intl.DateTimeFormat('lt-LT', Object.assign({ timeZone: 'Europe/Vilnius' }, o)).format(new Date(x)); }
    if (s.atlikta) h += '<small>Šiandien: ' + s.siandien + '. Paskutinis: ' + d(s.paskutinis, { month: 'numeric', day: 'numeric', hour: '2-digit', minute: '2-digit' }) + '.' + (s.is_ju_pakartota ? ' Pakartota iš naujo: ' + s.is_ju_pakartota + '.' : '') + '</small><small>' +
      tevai[1].map(function (x) { return d(x.diena + 'T12:00:00Z', { month: 'numeric', day: 'numeric' }) + ': <b>' + x.atlikta + '</b>'; }).join(' · ') + '</small>';
    else h += '<small>Kai tėvai baigs pirmą testą, čia matysite skaičių ir dieną.</small>';
    if (a.dataset.h !== h) { a.innerHTML = h; a.dataset.h = h; }
  }
  function atnaujinkTevus() {
    if (document.hidden || !mentorius) return;
    Promise.all([imk('bcjr_tevu_testas_suvestine?select=*'), imk('bcjr_tevu_testas_dienos?select=*&order=diena.desc&limit=14')])
      .then(function (r) { tevai = r; rodykTevus(); }).catch(function () {});
  }
  atnaujinkTevus(); setInterval(atnaujinkTevus, 20000); document.addEventListener('visibilitychange', atnaujinkTevus);

  window.igIvertinimai = function () { rodyk(); rodykTevus(); };
  atnaujink(); setInterval(atnaujink, 20000); document.addEventListener('visibilitychange', atnaujink);
})();
