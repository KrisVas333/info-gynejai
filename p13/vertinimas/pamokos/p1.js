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
    k3: { t: 'Kaip jūs patys įjungėte kompiuterį?', v: 'Kaip tu pats įjungei kompiuterį?' },
    a3: { t: 'Ekranas, dėžė, ENTER: vienas, du, trys!' }
  },
  KADRAI: h => {
    // ženklai – iš p1/deck.html skaidrės „ĮEINAM 1 → 2 → 3“
    const Z = [
      '<rect x="12" y="28" width="176" height="120" rx="16" stroke="#C3B9F0" stroke-width="7"/><rect x="28" y="44" width="144" height="74" rx="7" fill="#ffffff14"/><circle cx="100" cy="133" r="11" fill="#FFC53D"/><path d="M100 148 v16 M62 172 h76" stroke="#C3B9F0" stroke-width="7" stroke-linecap="round"/>',
      '<path d="M135.6 61.2 A62 62 0 1 1 64.4 61.2" stroke="#FFC53D" stroke-width="15" stroke-linecap="round"/><path d="M100 30 V104" stroke="#FFC53D" stroke-width="15" stroke-linecap="round"/>',
      '<rect x="14" y="42" width="172" height="116" rx="20" stroke="#C3B9F0" stroke-width="7" fill="#ffffff10"/><path d="M150 72 V116 H74" stroke="#FFC53D" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M96 94 L74 116 L96 138" stroke="#FFC53D" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>'];
    const eile = ats => `<div style="position:absolute;inset:0;background:#0b1030;display:flex;align-items:center;justify-content:space-evenly">${Z.map((z, i) => `<div class="${ats ? 'uz' : ''}" style="text-align:center;animation-delay:${ats ? i * .7 : 0}s"><div style="font-size:11rem;line-height:1.1;color:#FFC53D">${i + 1}</div><div style="width:27rem;height:27rem;display:grid;place-items:center;font-size:16rem;color:#C3B9F0">${ats ? `<svg viewBox="0 0 200 200" fill="none" style="width:27rem">${z}</svg>` : '?'}</div></div>`).join('')}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Dingailė lipa į švytintį ekraną'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Klaidas prie ekrano stovi vienas', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k3.jpg', 'Klaidas vienas eina nuo ekrano'),
        ats(kd, po) { kd.innerHTML = `<div class="uz" style="position:absolute;inset:0;background:#fff;display:grid;place-items:center"><img src="${h.m}dingaile.jpg" alt="Dingailė" style="height:56rem"></div>`; po.innerHTML = h.eil('a2'); h.sakyk('a2'); } },
      { kl: 'k3', kadras: () => eile(false),
        ats(kd, po) { kd.innerHTML = eile(true); po.innerHTML = h.eil('a3'); h.sakyk('a3'); } }
    ];
  }
};
