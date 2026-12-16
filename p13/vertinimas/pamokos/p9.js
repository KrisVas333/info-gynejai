PAMOKOS.p9 = {
  pavadinimas: 'Kas po kauke?',
  pav: 'k2.jpg',
  zaidimas: { pavadinimas: 'Kas po kauke?', failas: 'zaidimai/kas-po-kauke.html', pav: 'zaidimas.jpg', kvietimas: 'nesk' },
  T: {
    k1:   { t: 'Kodėl Klaidas įlipo į medį?' },
    a1:   { t: 'Bėk! Šešėliai vejasi!', g: 'v-vejasi' },
    k2:   { t: 'Kokia buvo didžioji Klaido klaida?', g: 'v-klaida-kl' },
    a2:   { t: 'Didžioji Klaido klaida: patikėjo pirmu protingu balsu.' },
    k3:   { t: 'O ką jūs rodėte rankomis?' },
    a3:   { t: 'Rodėme keturis pavojaus ženklus!' },
    a3b:  { t: 'STOP ir pasakau suaugusiam', g: 'v-stop' },
    nesk: { t: 'Kas po kauke? Dabar sužinosim!', g: 'v-suzinosim' }
  },
  KADRAI: h => {
    // dešinė kadro pusė uždengta, kol vaikas spėja
    const deng = nuo => `<div style="position:absolute;inset:0;background:linear-gradient(90deg,transparent ${nuo}%,#0C1030 ${nuo + 7}%)"></div><b style="position:absolute;left:${nuo + 7}%;right:0;top:0;bottom:0;display:grid;place-items:center;font-size:26rem;color:#FFD447">?</b>`;
    const ZN = [['klausia', 'Klausia<br>apie tave'], ['giria', 'Labai<br>giria'], ['dovana', 'Žada<br>dovanų'], ['kviecia', 'Kviečia<br>kitur']];
    const zen = su => ZN.map(([f, t], i) => `<div style="position:absolute;top:${su ? 4 : 13}rem;left:${2.6 + i * 25.8}rem;width:24rem;height:${su ? 34 : 34}rem;background:#fff;color:#1b1440;border-radius:3rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.6rem;font-size:4.6rem;font-weight:900;line-height:1.05;text-align:center"><img src="${h.m}e-${f}.webp" alt="" style="height:${su ? 15 : 19}rem;max-width:20rem;object-fit:contain">${su ? `<span class="uz" style="animation-delay:${i * .5}s">${t}</span>` : ''}</div>`).join('');
    return [
      { kl: 'k1', kadras: () => h.img('k2.jpg', 'Išsigandęs Klaidas medyje') + deng(43),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Klaidas medyje, o apačioje pilna šešėlių', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k4.jpg', 'Klaidas bėga per mišką') + deng(52),
        ats(kd, po) { kd.innerHTML = h.img('k4.jpg', 'Klaidas bėga paskui juodą botą į rožinę skylę', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => zen(0),
        async ats(kd, po, gyva) {
          kd.innerHTML = zen(1); po.innerHTML = h.eil('a3');
          if (!await h.sakyk('a3') || !gyva()) return;
          h.veliau(4500, () => {
            kd.insertAdjacentHTML('beforeend', `<div class="uz" style="position:absolute;left:30rem;bottom:2rem;width:47rem;height:18rem;border-radius:3rem;background:#B8332A;display:flex;align-items:center;justify-content:center;gap:2.4rem;font-size:8rem;font-weight:900"><img src="${h.m}e-stop.webp" alt="" style="height:14rem">STOP</div>`);
            po.innerHTML = h.eil('a3b'); h.sakyk('a3b');
          });
        } }
    ];
  }
};
