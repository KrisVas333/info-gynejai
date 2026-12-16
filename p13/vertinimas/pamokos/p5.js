PAMOKOS.p5 = {
  pavadinimas: 'Baitas ir Dingailė',
  pav: 'k6.jpg',
  zaidimas: { pavadinimas: 'Baito vizorius', failas: 'zaidimai/baito-vizorius.html', pav: 'zaidimas.jpg', kvietimas: 'nesk' },
  T: {
    k1:     { t: 'Kas čia nutiko? Papasakok draugui.', v: 'Kas čia nutiko? Papasakok garsiai.' },
    a1:     { t: 'Atbėgo Baitas: „Aš galiu padėti!“', g: 'v-atbego' },
    k2:     { t: 'Kokia buvo didžioji Baito klaida?', g: 'v-klaida-kl' },
    a2:     { t: 'Didžioji Baito klaida buvo — jis visiems papasakojo VISKĄ.' },
    a2b:    { t: 'O šešėlis klausėsi.', g: 'v-seselis' },
    k3:     { t: 'O ką jūs darėte su šiomis kortelėmis?' },
    a3:     { t: 'Pele nešėme korteles: VIEŠA ar SLAPTA?' },
    ledai:  { t: 'Mėgstami ledai.', g: 'v-ledai' },
    viesa:  { t: 'Vieša! Galima rodyti.', g: 'v-viesa' },
    namai:  { t: 'Kur gyvena — namai.', g: 'v-namai' },
    slapta: { t: 'Slapta! Tik man ir tėvams.', g: 'v-slapta' },
    nesk:   { t: 'Prisimeni Baito vizorių? Nešk kortelę į dėžę!', g: 'v-nesk' }
  },
  KADRAI: h => {
    const krt = (f, kur, st = '') => `<div class="krt ${kur}" style="${st}"><img src="${h.m}d-${f}.webp" alt=""></div>`;
    const SUO = `<img class="sun" src="${h.m}baitas.webp" alt="Baitas">`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Baitas bėga prie Klaido ir Mistės'),
        ats(kd, po) { kd.innerHTML = h.img('k3.jpg', 'Baitas kalba su Klaidu ir Miste', 'uz') + h.bb(33, 5, 20, 24, 'Aš galiu<br>padėti!'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k4.jpg', 'Baitas kalba su beždžione') + h.bb(53, 7, 20, 20, '?', 'kl'),
        ats(kd, po) {
          kd.innerHTML = h.img('k5.jpg', 'Baitas rodo papūgai ir varlei Dingailės veidą, namus ir laikrodį', 'uz') + h.bb(8, 10, 16, 25, 'Ji žaidžia<br>15 val.!');
          po.innerHTML = h.klaida('a2'); h.sakyk('a2');
          h.veliau(5500, () => { kd.insertAdjacentHTML('beforeend', h.img('k6.jpg', 'Šešėlis klausosi už medžio', 'uz') + h.antr('a2b')); h.sakyk('a2b'); });
        } },
      { kl: 'k3', zal: 1, kadras: () => SUO + ['ledai', 'namai', 'kamuolys', 'telefonas'].map((f, i) => krt(f, '', `top:${i % 2 ? 32 : 6}rem;margin-left:${[-48, -42, 25, 31][i]}rem;transform:rotate(${[-6, 5, 6, -5][i]}deg) scale(1.2)`)).join(''),
        async ats(kd, po, gyva) {
          kd.innerHTML = `<div class="deze v"><div class="p">🧺</div>VIEŠA<small>galima rodyti</small></div>${SUO}<div class="deze s"><div class="p"><img src="${h.m}skrynia.webp" alt=""></div>SLAPTA<small>tik man ir tėvams</small></div>`;
          po.innerHTML = h.eil('a3');
          if (!await h.sakyk('a3')) return;
          for (const [f, kur, sp] of [['ledai', 'v', 'viesa'], ['namai', 's', 'slapta']]) { if (!gyva()) return; kd.insertAdjacentHTML('beforeend', krt(f, kur)); if (!await h.sakyk(f, sp)) return; }
        } }
    ];
  }
};
