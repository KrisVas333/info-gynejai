PAMOKOS.p8 = {
  pavadinimas: 'Gynėjų patikrinimas',
  pav: 'sakinys.jpg',
  zaidimas: null,
  zaidimoPastaba: 'Žaidimo nebuvo. Vertinama pamoka su istorijos žemėlapiu, ne testas.',
  T: {
    k1:  { t: 'Klaidas rado Mistę ir Baitą. Kas nutiko?' },
    a1:  { t: 'Nuo išgąsčio visi pamiršo, ką moka.' },
    k2:  { t: 'Ko Klaidas taip išsigando?' },
    a2:  { t: 'Šešėlis dingo VISAS... Kas buvo tas niekas?', g: 'v-dingo' },
    k3:  { t: 'O ką jūs darėte su šiuo žemėlapiu?' },
    a3:  { t: 'Visi kartu choru užbaigėme sakinius!' },
    a3b: { t: 'Klaidas nori visko iškart!' }
  },
  KADRAI: h => {
    const FON = 'position:absolute;inset:0;background:radial-gradient(#1d3f63,#0b1a33)';
    const fig = (f, alt, x, q) => `<img src="${h.m}${f}.webp" alt="${alt}" style="position:absolute;left:${x}rem;bottom:2rem;height:${f === 'baitas' ? 38 : 43}rem">` + (q ? `<b class="uz" style="position:absolute;left:${x + q}rem;top:.6rem;font-size:13rem;line-height:1;color:#FFD447">?</b>` : '');
    const trys = q => `<div style="${FON}"></div>` + fig('klaidas', 'Klaidas', 4, q && 12) + fig('miste', 'Mistė', 42, q && 9) + fig('baitas', 'Baitas', 70, q && 14);
    const pan = (f, alt, i, d) => `<img class="uz" src="${h.m}${f}.jpg" alt="${alt}" style="position:absolute;top:8rem;left:${2 + i * 35}rem;width:33rem;border:.5rem solid #fff;border-radius:1.6rem;animation-delay:${d}s">`;
    return [
      { kl: 'k1', kadras: () => trys(0),
        ats(kd, po) { kd.innerHTML = trys(1); po.innerHTML = h.eil('a1'); h.sakyk('a1'); } },
      { kl: 'k2', kadras: () => `<div style="${FON}"></div><img src="${h.m}k4.jpg" alt="Išsigandęs Klaidas laiko Dingailės kaukę" style="position:absolute;top:1rem;left:32rem;height:58rem;border-radius:2rem">`,
        ats(kd, po) {
          kd.innerHTML = `<div style="${FON}"></div>` + pan('k2', 'Netikra Dingailė byra į taškelius', 0, 0) + pan('k3', 'Ant tako liko tik kaukė', 1, .8) + pan('k4', 'Klaidas laiko kaukę', 2, 1.6);
          po.innerHTML = h.eil('a2'); h.sakyk('a2');
        } },
      { kl: 'k3', kadras: () => `<div style="position:absolute;inset:0;background:#0d1230"></div><img src="${h.m}zemelapis.jpg" alt="Istorijos žemėlapis: 21 paveikslėlis" style="position:absolute;left:0;top:6.5rem;width:100%">`,
        async ats(kd, po, gyva) {
          kd.innerHTML = h.img('sakinys.jpg', 'Klaidas prie kompiuterio. Jis nori…', 'uz'); po.innerHTML = h.eil('a3');
          if (!await h.sakyk('a3') || !gyva()) return;
          h.veliau(4000, () => {
            kd.insertAdjacentHTML('beforeend', '<div class="uz" style="position:absolute;left:66.8%;top:29%;width:25.2%;height:16.6%;border:1.1rem solid #3ddc7a;border-radius:3rem"></div>');
            po.innerHTML = h.eil('a3b'); h.sakyk('a3b');
          });
        } }
    ];
  }
};
