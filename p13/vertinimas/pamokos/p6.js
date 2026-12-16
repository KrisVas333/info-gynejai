PAMOKOS.p6 = {
  pavadinimas: 'Kaukė',
  pav: 'k5.jpg',
  zaidimas: { pavadinimas: 'Kaukių vartai', failas: 'zaidimai/kaukiu-vartai/index.html', pav: 'zaidimas.jpg' },
  T: {
    k1: { t: 'Ko reikia, kad įeitum pro duris?' },
    a1: { t: 'Reikia slaptažodžio IR kaukės!' },
    k2: { t: 'Kokia buvo didžioji Mistės klaida?' },
    a2: { t: 'Didžioji Mistės klaida buvo — ji norėjo, kad ją atpažintų, todėl kaukę padarė iš savo veido.' },
    k3: { t: 'Kurie slapyvardžiai yra geros kaukės?' },
    a3: { t: 'Gera kaukė neišduoda, kas aš.' }
  },
  KADRAI: h => {
    const V = [['GeltonasDramblys', 1], ['Miste2005', 0], ['KosminisZaliukas', 1], ['Ona7metai', 0]];
    const lauk = a => `<div style="position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr;gap:3rem;padding:6rem 3rem;align-content:center">${V.map(([v, g], i) => `<div class="${a ? 'uz' : ''}" style="animation-delay:${a ? i * .6 : 0}s;background:#fff;color:#1b1440;border:1.1rem solid ${a ? g ? '#1FB47A' : '#E8503F' : '#fff'};border-radius:3rem;height:22rem;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:4.6rem">${a ? `<span style="font-size:9rem;line-height:1.15">${g ? '🎭' : '✋'}</span>` : ''}${v}</div>`).join('')}</div>`;
    return [
      { kl: 'k1', kadras: () => h.img('k1.jpg', 'Užrakintos durys su rakto ir kaukės ženklais'),
        ats(kd, po) { kd.innerHTML = h.img('k2.jpg', 'Klaidas užsideda geltono dramblio kaukę', 'uz'); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => h.img('k4.jpg', 'Šešėlis su Dingailės kauke moja Mistei'),
        ats(kd, po) { kd.innerHTML = h.img('k3.jpg', 'Mistė laiko kaukę iš savo veido', 'uz'); po.innerHTML = h.klaida('a2'); h.sakyk('a2'); } },
      { kl: 'k3', zal: 1, kadras: () => lauk(0),
        ats(kd, po) { kd.innerHTML = lauk(1); po.innerHTML = h.eil('a3'); h.sakyk('a3'); } }
    ];
  }
};
