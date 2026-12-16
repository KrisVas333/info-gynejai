PAMOKOS.p2 = {
  pavadinimas: 'Klaidas ir klavišai',
  pav: 'k2.jpg',
  zaidimas: { pavadinimas: 'Klavišų šokis', failas: 'zaidimai/klavisu-sokis.html', pav: 'zaidimas.jpg', kvietimas: 'kv' },
  T: {
    k1: { t: 'Kas čia nutiko? Papasakok draugui.', v: 'Kas čia nutiko? Papasakok garsiai.' },
    a1: { t: 'Klaidas spaudinėjo viską iš eilės.' },
    k2: { t: 'Kokia buvo didžioji Klaido klaida?', g: 'v-klaida-kl' },
    a2: { t: 'Didžioji Klaido klaida buvo — jis nelaukė ir spaudinėjo viską iš eilės, todėl turėjo pradėti iš naujo.' },
    k3: { t: 'Kaip ištaisėme šį žodį?' },
    a3: { t: 'Žymeklis pirma. Trynimas antra.' },
    kv: { t: 'Spausk klavišą, kurį matai!' }
  },
  KADRAI: h => {
    const dez = 'display:inline-grid;place-items:center;min-width:13rem;height:13rem;padding:0 2rem;background:#fff;color:#1b1440;border-radius:2.4rem;box-shadow:0 1rem 0 #0006;font-size:8rem;line-height:1';
    const zod = x => `<div id="zod" style="background:#fff;color:#1b1440;border:1rem solid #FF8A1E;border-radius:3rem;padding:2rem 6rem;font-size:17rem;font-weight:900;letter-spacing:1rem;line-height:1.1;white-space:nowrap">${x}</div>`;
    const R = '<span style="color:#E8503F">T</span>', Y = '<span style="display:inline-block;width:1rem;height:14rem;background:#1F74E0;vertical-align:-2rem;margin:0 .4rem"></span>';
    const lauk = x => `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5rem">${x}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Klaidas prie kompiuterio'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Klaidas spaudinėja klavišus, viskas išlaksto', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k2.jpg', 'Klaidas spaudinėja klavišus'),
        ats(kd, po) { kd.innerHTML = h.img('k3.jpg', 'Klaidas pyksta, kompiuteris rūksta', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => lauk(zod('KATTĖ')),
        ats(kd, po) {
          kd.innerHTML = lauk(zod('KAT' + R + 'Ė' + Y) + `<div style="display:flex;gap:4rem"><span id="r" style="${dez}">←</span><span id="t" style="${dez}">⌫</span></div>`);
          po.innerHTML = h.eil('a3'); h.sakyk('a3');
          const z = kd.querySelector('#zod'), sp = id => { const e = kd.querySelector(id); e.style.background = '#FFC53D'; setTimeout(() => { e.style.background = '#fff'; }, 700); };
          h.veliau(1300, () => { sp('#r'); z.innerHTML = 'KAT' + R + Y + 'Ė'; });
          h.veliau(2900, () => { sp('#t'); z.innerHTML = 'KAT' + Y + 'Ė'; z.style.borderColor = '#1FB47A'; });
        } }
    ];
  }
};
