/* ═══ Prisiminimo užduotys: pora tariasi ir renkasi vieną iš trijų ═══
   a – ką darėm ar sužinojom · b – didžioji klaida (tik ši lieka, kai laiko mažai).
   i – kurį pamokos KADRĄ rodom (prieš atsakymą ir atsakius); kl – klausimas arba sakinys su ___; [0] variantas visada teisingas, ekrane vietos maišomos. */
{
const U = {
  p1: { a: { i: 1, kl: 'Ko Klaidas ieško džiunglėse?', v: [['Dingailės', 'media/p1/dingaile.jpg'], ['Mistės', 'media/p8/miste.webp'], ['Baito', 'media/p8/baitas.webp']] },
        b: { i: 2, kl: 'Skaitmeniniame pasaulyje tyko daug pavojų. Kas čia yra pavojus?', v: [['apgaulės', '🎣'], ['gėlės', '🌸'], ['kelio ženklai', '🚸']] } },
  p2: { a: { i: 2, kl: 'Kuris klavišas ištrina raidę?', v: [['Backspace', '⌫'], ['Enter', '⏎'], ['Tarpas', '<i></i>']] },
        b: { i: 1, kl: 'Didžioji Klaido klaida buvo — jis nelaukė ir spaudinėjo ___ iš eilės.', v: [['viską', '🎹'], ['raides', '🔤'], ['skaičius', '🔢']] } },
  p3: { a: { i: 2, kl: 'Kurio klavišo reikia tarp žodžių?', v: [['Tarpo', '<i></i>'], ['Enter', '⏎'], ['Backspace', '⌫']] },
        b: { i: 1, kl: 'Didžioji Mistės klaida buvo — ji norėjo padėti, bet pati dar ___ pakankamai.', v: [['nežinojo', '🤔'], ['nepailsėjo', '😴'], ['nepavalgė', '🍎']] } },
  p4: { a: { i: 2, kl: 'Kuris slaptažodis stipriausias?', v: [['Zuikispicamedis7', '🔑'], ['Klaidas', '🔑'], ['123456', '🔑']] },
        b: { i: 1, kl: 'Didžioji Klaido klaida buvo — jis naudojo ___ raktą viskam.', v: [['tą patį', '🔑'], ['svetimą', '👤'], ['per mažą', '🤏']] } },
  p5: { a: { i: 2, kl: 'Kuri kortelė yra SLAPTA?', v: [['namai', 'media/p5/d-namai.webp'], ['ledai', 'media/p5/d-ledai.webp'], ['kamuolys', 'media/p5/d-kamuolys.webp']] },
        b: { i: 1, kl: 'Didžioji Baito klaida buvo — jis ___ papasakojo VISKĄ.', v: [['visiems', '🌍'], ['tėvams', '🏠'], ['mokytojai', '🏫']] } },
  p6: { a: { i: 2, kl: 'Kuris slapyvardis yra gera kaukė?', v: [['GeltonasDramblys', '🎭'], ['Ona7metai', '🎭'], ['Miste2005', '🎭']] },
        b: { i: 1, kl: 'Didžioji Mistės klaida buvo — ji kaukę padarė iš savo ___.', v: [['veido', '🙂'], ['piešinio', '🖍️'], ['kuprinės', '🎒']] } },
  p7: { a: { i: 2, kl: 'Žinutė klausia: „Kur tavo namai?“ Ką darom?', v: [['Sustingstam', 'media/p7/e-statula.webp'], ['Bėgam vietoje', 'media/p7/e-bega.webp'], ['Parašom adresą', '✍️']] },
        b: { i: 1, kl: 'Didžioji Klaido klaida buvo: jis paliko ___ nepažįstamoje vietoje.', v: [['draugus', '👫'], ['raktą', '🔑'], ['kaukę', '🎭']] } },
  p8: { a: { i: 1, kl: 'Šešėlis dingo. Kas liko ant tako?', k: 'media/p8/k2.jpg', v: [['kaukė', '🎭'], ['raktas', '🔑'], ['telefonas', '📱']] },
        b: { i: 0, kl: 'Nuo išgąsčio visi ___, ką moka.', v: [['pamiršo', '💭'], ['parodė', '👉'], ['papasakojo', '💬']] } },
  p9: { a: { i: 2, kl: 'Pamatei pavojaus ženklą. Ką darai?', v: [['Pasakau suaugusiam', 'media/p9/e-stop.webp'], ['Pasiimu dovaną', 'media/p9/e-dovana.webp'], ['Einu kartu', 'media/p9/e-kviecia.webp']] },
        b: { i: 1, kl: 'Didžioji Klaido klaida: patikėjo pirmu protingu ___.', v: [['balsu', '🔊'], ['draugu', '🧒'], ['mokytoju', '🧑‍🏫']] } },
  p10: { a: { i: 0, kl: 'Kur dingo Klaidas?', v: [['skylėje', '🕳️'], ['upėje', '🌊'], ['medyje', '🌳']] },
        b: { i: 1, kl: 'Didžioji Mistės klaida buvo — ji nušoko, nes nušoko ___.', v: [['draugas', '🧒'], ['šešėlis', '👤'], ['šuo', '🐶']] } },
  p11: { a: { i: 2, kl: 'Kas išduoda, kad čia reklama?', v: [['kaina', 'media/p11/kaina.webp'], ['vienaragis', '🦄'], ['spalvos', '🌈']] },
        b: { i: 1, kl: 'Didžioji Klaido klaida buvo — ___ viską, ką matė reklamose.', v: [['pirko', '🛒'], ['piešė', '🖍️'], ['slėpė', '📦']] } }
};
for (const p in U) if (window.PAMOKOS[p]) {                      // eilutės patenka į pamokos T, todėl veikia tas pats garsiakalbis ir įrašai
  const L = window.PAMOKOS[p]; L.UZD = U[p];
  for (const r of ['a', 'b']) { const u = U[p][r]; L.T['u' + r] = { t: u.kl.replace('___', '…') }; u.v.forEach(([t, e], j) => { L.T['u' + r + j] = /^media/.test(e) ? { t, p: e } : { t, e }; }); }
}
}
