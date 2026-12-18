PAMOKOS.p4 = {
  pavadinimas: 'Slaptas žodis',
  pav: 'k1.jpg',
  zaidimas: { pavadinimas: 'Mistė Runner', failas: 'zaidimai/miste-runner.html', pav: 'zaidimas.jpg', kvietimas: 'kv', priminimas: { sek: 8 } },   // prieš 60 s: ~8 s pirštas spaudžia 1, paskui 2 (balsas kv grojamas čia, ne žaidimo starte)
  T: {
    k1: { t: 'Kas čia nutiko? Papasakok draugui.', v: 'Kas čia nutiko? Papasakok garsiai.' },
    a1: { t: 'Tada atėjo šešėlis. Ir pasiėmė raktą.', g: 'v-seselis' },
    k2: { t: 'Kokia buvo didžioji Klaido klaida?', g: 'v-klaida-kl' },
    a2: { t: 'Didžioji Klaido klaida buvo — jis naudojo tą patį raktą viskam.' },
    k3: { t: 'Ką kūrėme iš trijų paveikslėlių?' },
    a3: { t: 'Ilgą ir juokingą slaptažodį!' },
    kv: { t: 'Spausk nuo 1 iki 5 ir šok!' }
  },
  KADRAI: h => {
    const trys = `<div style="display:flex;gap:4rem">${[['🐰', 'zuikis'], ['🍕', 'pica'], ['🌳', 'medis']].map(([e, z]) => `<div style="width:27rem;height:29rem;border-radius:3rem;background:#fff;color:#1b1440;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:5.4rem"><span style="font-size:15rem;line-height:1.2">${e}</span>${z}</div>`).join('')}</div>`;
    const lauk = x => `<div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4rem">${x}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k2.jpg', 'Klaidas bėga, jo raktas lieka ant žemės'),
        ats(kd, po) { kd.innerHTML = h.img('k3.jpg', 'Šešėlis laiko rastą raktą', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k3.jpg', 'Šešėlis laiko raktą'),
        ats(kd, po) { kd.innerHTML = h.img('k1.jpg', 'Klaidas vienu raktu rakina visas duris', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => lauk(trys),
        ats(kd, po) { kd.innerHTML = lauk(trys + '<div class="uz" style="background:#0b1030;color:#8CF0A0;border:.8rem solid #8CF0A0;border-radius:2.4rem;padding:1.4rem 4rem;font-size:8rem;line-height:1.1;font-family:Consolas,monospace">Zuikispicamedis7</div>'); po.innerHTML = h.eil('a3'); h.sakyk('a3'); } }
    ];
  }
};
