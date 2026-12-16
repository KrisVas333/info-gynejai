PAMOKOS.p3 = {
  pavadinimas: 'Mistė norėjo padėti',
  pav: 'k4.jpg',
  zaidimas: null,
  zaidimoPastaba: 'Klavišų šokis įvertintas prie 2 pamokos',
  T: {
    k1: { t: 'Kas čia nutiko? Papasakok draugui.', v: 'Kas čia nutiko? Papasakok garsiai.' },
    a1: { t: 'Atėjo Mistė: „Sveikas! Aš tau padėsiu!“' },
    k2: { t: 'Kokia buvo didžioji Mistės klaida?' },
    a2: { t: 'Didžioji Mistės klaida buvo — ji labai norėjo padėti, bet pati dar nežinojo pakankamai, ir jie abu dar labiau susipainiojo.' },
    k3: { t: 'Kaip ištaisėme šiuos žodžius?' },
    a3: { t: 'Ištrynėme raidę ir padėjome tarpą.' }
  },
  KADRAI: h => {
    const eil = (bl, ger, spal, kl) => `<div style="display:flex;align-items:center;gap:3rem"><span class="zd" style="background:#fff;color:#1b1440;border:.8rem solid ${ger ? '#1FB47A' : '#E8503F'};border-radius:2.4rem;padding:1.6rem 3rem;font-size:7.3rem;line-height:1.1;width:76rem;text-align:center;white-space:nowrap">${ger || bl}</span><span style="background:#FFC53D;color:#1b1440;border-radius:2rem;width:21rem;height:11rem;display:grid;place-items:center;font-size:${spal};visibility:${ger ? 'visible' : 'hidden'}">${kl}</span></div>`;
    const lauk = g => `<div class="${g ? 'uz' : ''}" style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3rem">${eil('EEKRANAS', g && 'EKRANAS', '7rem', '⌫')}${eil('BAITTAS', g && 'BAITAS', '7rem', '⌫')}${eil('MOKYTOJALEKTA', g && 'MOKYTOJA LEKTA', '4rem', 'TARPAS')}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Liūdnas Klaidas galvoja apie Dingailę, už jo Mistė'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Mistė tiesia ranką Klaidui', 'uz') + h.bb(40, 4, 24, 19, 'Aš tau<br>padėsiu!'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k4.jpg', 'Mistė spaudo visus klavišus, Klaidas išsigandęs'),
        ats(kd, po) { kd.innerHTML = h.img('k3.jpg', 'Klaidas pyksta, Mistė susigėdusi', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => lauk(0),
        ats(kd, po) { kd.innerHTML = lauk(1); po.innerHTML = h.eil('a3'); h.sakyk('a3'); } }
    ];
  }
};
