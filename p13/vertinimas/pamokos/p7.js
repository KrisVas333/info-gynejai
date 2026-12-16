PAMOKOS.p7 = {
  pavadinimas: 'Klaido bėgimas',
  pav: 'k3.jpg',
  zaidimas: { pavadinimas: 'Klaido bėgimas', failas: 'zaidimai/klaido-begimas.html', pav: 'zaidimas.jpg', kvietimas: 'nesk' },
  T: {
    k1:   { t: 'Klaidas vijosi Dingailę. Kas nutiko paskui?' },
    a1:   { t: 'Kaukė nuslysta… tai šešėlis! Pūkšt!', g: 'v-nuslysta' },
    k2:   { t: 'Kokia buvo didžioji Klaido klaida?', g: 'v-klaida-kl' },
    a2:   { t: 'Didžioji Klaido klaida buvo: jis paliko draugus nepažįstamoje vietoje, todėl liko vienas.' },
    k3:   { t: 'O ką jūs darėte, gavę šias žinutes?' },
    a3:   { t: 'Bėgome vietoje arba sustingome!' },
    sg:   { t: 'Pasakysiu suaugusiam', g: 'v-suaugusiam' },
    nesk: { t: 'Bėk, šok ir neišduok paslapčių!' }
  },
  KADRAI: h => {
    const zin = (x, y, kas, t) => `<div style="position:absolute;top:${y}rem;left:${x}rem;width:46rem;height:17rem;background:#fff;color:#1b1440;border-radius:3rem;display:flex;align-items:center;justify-content:center;gap:1.4rem;font-size:4.6rem;font-weight:900;line-height:1.1"><span style="font-size:7rem;line-height:1">${kas}</span><span>${t}</span></div>`;
    const ZIN = y => zin(5, y, '⚡', 'bėk greičiau!') + zin(56, y, '🎭', 'Kur tavo<br>namai?');
    const jud = (x, f, t, sp, d) => `<div class="uz" style="position:absolute;top:25rem;left:${x}rem;width:46rem;height:31rem;border-radius:3rem;border:1rem solid ${sp};background:#fff;color:#1b1440;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1rem;font-size:4.6rem;font-weight:900;animation-delay:${d}s"><img src="${h.m}e-${f}.webp" alt="" style="height:19rem">${t}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Klaidas vejasi Dingailę džiunglių taku'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Nuslydo Dingailės kaukė, po ja — juodas šešėlis', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k3.jpg', 'Klaidas bėga pirmas, Mistė ir Baitas toli už nugaros'),
        ats(kd, po) {
          kd.innerHTML = h.img('k4.jpg', 'Mistė ir Baitas šaukia tolstantį Klaidą', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2');
          h.veliau(3500, () => { kd.insertAdjacentHTML('beforeend', h.img('k5.jpg', 'Klaidas vienas tarp šešėlių', 'uz')); });
        } },
      { kl: 'k3', zal: 1, kadras: () => ZIN(21),
        async ats(kd, po, gyva) {
          kd.innerHTML = ZIN(5) + jud(5, 'bega', 'Bėgam vietoje', '#1FB47A', 0) + jud(56, 'statula', 'Sustingstam!', '#E8503F', 1.2);
          po.innerHTML = h.eil('a3');
          if (!await h.sakyk('a3') || !gyva()) return;
          h.veliau(4500, () => { po.innerHTML = h.eil('sg'); h.sakyk('sg'); });
        } }
    ];
  }
};
