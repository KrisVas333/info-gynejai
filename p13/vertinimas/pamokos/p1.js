PAMOKOS.p1 = {
  pavadinimas: 'Įvadas į džiungles',
  pav: 'k1.jpg',
  zaidimas: null,
  zaidimoPastaba: 'žaidimo nebuvo',
  T: {
    k1: { t: 'Kas čia nutiko? Papasakok draugui.', v: 'Kas čia nutiko? Papasakok garsiai.' },
    a1: { t: 'Įlipo du, išlipo vienas!' },
    k2: { t: 'Ko Klaidas ieško džiunglėse?' },
    a2: { t: 'Klaidas ieško sesės Dingailės.' },
    k3: { t: 'Kokie pavojai tyko skaitmeniniame pasaulyje?' },
    a3: { t: 'Skaitmeniniame pasaulyje tyko daug pavojų!' }
  },
  KADRAI: h => {
    // keturi pavojai – iš p1/deck.html skaidrės „Skaitmeniniame pasaulyje tyko daug pavojų“
    const PAV = [['😵‍💫', 'Melas'], ['💔', 'Įskaudinimas'], ['🎣', 'Apgaulės'], ['🗣️', 'Prisikalbėjimas']];
    const pavojai = () => `<div style="position:absolute;inset:0;background:#0b1030;display:grid;grid-template-columns:1fr 1fr;gap:2.4rem;padding:2.4rem">${PAV.map(([e, t], i) => `<div class="uz" style="animation-delay:${i * .35}s;background:#fff;color:#1b1440;border-radius:2.6rem;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:6rem;font-weight:900;line-height:1.1"><span style="font-size:13rem">${e}</span>${t}</div>`).join('')}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Dingailė lipa į švytintį ekraną'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Klaidas prie ekrano stovi vienas', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k3.jpg', 'Klaidas vienas eina nuo ekrano'),
        ats(kd, po) { kd.innerHTML = `<div class="uz" style="position:absolute;inset:0;background:#fff;display:grid;place-items:center"><img src="${h.m}dingaile.jpg" alt="Dingailė" style="height:56rem"></div>`; po.innerHTML = h.eil('a2'); h.sakyk('a2'); } },
      { kl: 'k3', kadras: () => h.img('k1.jpg', 'Dingailė lipa į švytintį ekraną'),
        ats(kd, po) { kd.innerHTML = pavojai(); po.innerHTML = h.eil('a3'); h.sakyk('a3'); } }
    ];
  }
};
