PAMOKOS.p10 = {
  pavadinimas: 'Mistė ir Baitas',
  pav: 'k4.jpg',
  zaidimas: { pavadinimas: 'Džiunglių obis', failas: 'zaidimai/dziungliu-obis.html', pav: 'zaidimas.jpg', kvietimas: 'nesk' },
  T: {
    k1:   { t: 'Ko čia ieško Mistė ir Baitas?' },
    a1:   { t: 'Klaidas dingo. Mistė ir Baitas jo ieško.' },
    k2:   { t: 'Kokia buvo didžioji Mistės klaida?' },
    a2:   { t: 'Didžioji Mistės klaida buvo — ji nušoko, nes nušoko draugas.' },
    k3:   { t: 'O ką jūs darėte už kėdžių?' },
    a3:   { t: 'Obį žaidėme savo kūnu!' },
    nesk: { t: 'Bėk per džiungles iki finišo!', g: 'v-bek' }
  },
  KADRAI: h => {
    const FON = '<div style="position:absolute;inset:0;background:radial-gradient(#12463f,#081c2b)"></div>';
    const pan = (f, alt, x, uz) => `<img class="${uz ? 'uz' : ''}" src="${h.m}${f}.jpg" alt="${alt}" style="position:absolute;top:3.6rem;left:${x}rem;height:51rem;border:.6rem solid #fff;border-radius:2rem">`;
    const JD = [['bega', 'BĖK!', 4, 2], ['sok', 'ŠOK!', 39, 2], ['rankos', 'RANKOS<br>AUKŠTYN!', 74, 2], ['koja', 'VIENA KOJA!', 21, 30], ['plok', 'PLOK!', 57, 30]];
    const jud = (nuo, su) => JD.slice(0, nuo).map(([f, t, x, y], i) => `<div class="${su ? 'uz' : ''}" style="position:absolute;left:${x}rem;top:${y}rem;width:30rem;height:26.4rem;background:#fff;color:#1b1440;border-radius:3rem;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;font-size:4.2rem;font-weight:900;line-height:1;text-align:center;animation-delay:${i * .6}s"><img src="${h.m}e-${f}.webp" alt="" style="height:14.5rem">${t}</div>`).join('');
    const kede = `<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:5rem;font-size:30rem;line-height:1"><img src="${h.m}e-kede.webp" alt="Kėdė" style="height:34rem"><b style="color:#FFD447">?</b></div>`;
    return [
      { kl: 'k1', kadras: () => FON + pan('k1', 'Mistė šaukia, Baitas šviečia akiniais', 28),
        ats(kd, po) { kd.innerHTML = FON + pan('k2', 'Klaidas bėga paskui botą į rožinę skylę', 1.6, 1) + pan('k1', 'Mistė ir Baitas ieško Klaido', 54.2); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k3.jpg', 'Baitas vienas prie rožinės skylės'),
        ats(kd, po) { kd.innerHTML = h.img('k4.jpg', 'Mistė šoka į skylę paskui Klaidą, Baitas ją stabdo', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => kede,
        ats(kd, po) { kd.innerHTML = jud(5, 1); po.innerHTML = h.eil('a3'); h.sakyk('a3'); } }
    ];
  }
};
