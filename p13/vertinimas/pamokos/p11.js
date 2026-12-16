PAMOKOS.p11 = {
  pavadinimas: 'Reklamų urvas',
  pav: 'k1.jpg',
  zaidimas: { pavadinimas: 'Reklamų urvas', failas: 'zaidimai/reklamu-urvas.html', pav: 'zaidimas.jpg', kvietimas: 'nesk' },
  T: {
    k1:    { t: 'Klaidas krenta į urvą. Ant ko jis nusileis?' },
    a1:    { t: 'Bum! Jis nusileido ant didžiulio mygtuko.', g: 'v-bum' },
    k2:    { t: 'Kokia buvo didžioji Klaido klaida?', g: 'v-klaida-kl' },
    a2:    { t: 'Didžioji Klaido klaida buvo — pirko viską, ką matė reklamose.' },
    k3:    { t: 'Ko jūs ieškojote šioje reklamoje?' },
    a3:    { t: 'Pirštu rodėme keturis reklamos įkalčius!' },
    nesk:  { t: 'Surasiu, kur čia slepiasi reklamos!', g: 'v-surasiu' }
  },
  KADRAI: h => {
    const REK = su => `<img src="${h.m}reklama.jpg" alt="Vienaragio reklama" style="position:absolute;left:${su ? 2 : 13.5}rem;top:${su ? 9 : 5}rem;width:${su ? 67 : 80}rem;border:.8rem solid #fff;border-radius:2rem">`;
    const IK = [['kaina', 'Kaina'], ['pirk', 'PIRK'], ['firma', 'Firmos ženklas'], ['nauja', 'NAUJA']];
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Klaidas krenta per rožinį urvą, aplink ekranai'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Klaidas stovi ant didžiulio mygtuko PIRK', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k3.jpg', 'Klaidas rodo į tris reklamas'),
        ats(kd, po) { kd.innerHTML = h.img('k4.jpg', 'Nuliūdęs Klaidas su pilna pirkinių kuprine', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => REK(0),
        ats(kd, po) {
          // žiedai ant pačios reklamos + tie patys įkalčiai dešinėje
          const z = (x, y, w, a, i) => `<div class="uz" style="position:absolute;left:${x}rem;top:${y}rem;width:${w}rem;height:${a}rem;border:.9rem solid #E8503F;border-radius:50%;animation-delay:${i * .9}s"></div>`;
          kd.innerHTML = REK(1) + z(39, 23, 25, 14, 0) + z(39, 37.4, 25, 12.4, 1) + z(4, 10.6, 11, 11, 2) + z(27, 9.4, 10, 10, 3)
            + IK.map(([f, t], i) => `<div class="uz" style="position:absolute;left:72rem;top:${2 + i * 14.2}rem;width:33.4rem;height:13rem;background:#fff;color:#1b1440;border-radius:2.4rem;display:flex;align-items:center;gap:1rem;padding:0 1rem;font-size:4.2rem;font-weight:900;line-height:1;text-align:left;animation-delay:${i * .9}s"><img src="${h.m}${f}.webp" alt="" style="height:11rem;flex:none"><span>${t}</span></div>`).join('');
          po.innerHTML = h.eil('a3'); h.sakyk('a3');
        } }
    ];
  }
};
