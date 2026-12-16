{
'use strict';
/* ═══ Vertinimo variklis. Pamokų duomenys — pamokos/pN.js (žr. KONTRAKTAS.md). Niekas nesiunčiama ir niekur neįrašoma. ═══ */
const T = {                                   // bendros eilutės; g — media/bendra/<g>.mp3, v — kai vaikas vienas
  kasKas:   { t: 'Kas mėlynas? Kas geltonas?' },
  melynas:  { t: 'Mėlynas!', g: 'v-melynas' },
  geltonas: { t: 'Geltonas!', g: 'v-geltonas' },
  vienas:   { t: 'Šiandien esu vienas' },
  pm:       { t: 'Mėlynas primena geltonam', v: 'Prisimeni?' },
  pg:       { t: 'Geltonas primena mėlynam', v: 'Prisimeni?' },
  pabu:     { t: 'Prisiminkite abu', v: 'Prisimeni?' },
  parodyk:  { t: 'Parodyk!' },
  toliau:   { t: 'Toliau' },
  eile:     { t: 'Tavo eilė! Draugas nežiūri.' },
  zvP:      { t: 'Kiek žvaigždučių duosi pamokai?' },
  zvZ:      { t: 'Kiek žvaigždučių duosi žaidimui?' },
  z1:       { t: 'Visai nepatiko' }, z2: { t: 'Nelabai patiko' }, z3: { t: 'Vidutiniškai' }, z4: { t: 'Patiko' }, z5: { t: 'Labai patiko' },
  nebuvau:  { t: 'Nebuvau' },
  nezaid:   { t: 'Nežaidžiau' },
  zoP:      { t: 'Kaip buvo pamokoje? Rinkis!' },
  zoZ:      { t: 'Kaip buvo žaidime? Rinkis!' },
  juokinga: { t: 'juokinga', e: '😂' },
  daug:     { t: 'daug judu', e: '🏃' },
  ismokau:  { t: 'išmokau naują', e: '💡' },
  sunku:    { t: 'per sunku', e: '😵' },
  nuobodu:  { t: 'nuobodu', e: '🥱' },
  keiskitG: { t: 'Apsikeiskit! Žaidžia geltonas.' },
  keiskitM: { t: 'Apsikeiskit! Žaidžia mėlynas.' },
  laikas:   { t: 'Laikas! Einam toliau!', g: 'v-laikas' },
  visos:    { t: 'Prisiminėte visas pamokas!', v: 'Prisiminei visas pamokas!' },
  visa:     { t: 'Dabar – apie visą Info gynybą.' },
  kasPatiko:{ t: 'Kas tau labiausiai patiko?' },
  pNie:     { t: 'niekas', e: '🤷' },
  kodel:    { t: 'Kodėl?' },
  rJuok:    { t: 'juokinga', e: '😂', s: 'nes buvo juokinga' },
  rDaug:    { t: 'daug judu', e: '🏃', s: 'nes daug judėjau' },
  rIsm:     { t: 'išmokau naują', e: '💡', s: 'nes išmokau naują dalyką' },
  rDra:     { t: 'su draugu', e: '🤝', s: 'nes buvau su draugu' },
  rSun:     { t: 'per sunku', e: '😵', s: 'nes buvo per sunku' },
  rNuo:     { t: 'nuobodu', e: '🥱', s: 'nes buvo nuobodu' },
  rNes:     { t: 'nespėjau', e: '⏱️', s: 'nes nespėjau' },
  noreciau: { t: 'Info gynyboje norėčiau daugiau…' },
  nZai:     { t: 'žaidimų', e: '🎮' },
  nKla:     { t: 'istorijų apie Klaidą', p: 'media/bendra/klaidas.webp' },
  nVid:     { t: 'video', e: '🎬' },
  nJud:     { t: 'judėjimo', e: '🏃' },
  nDra:     { t: 'darbo su draugu', e: '🤝' },
  zinute:   { t: 'Tavo žinutė' },
  keisti:   { t: 'Keisti' },
  tinka:    { t: 'Tinka' },
  rasyk:    { t: 'Ką dar nori pasakyti?' },
  vardo:    { t: 'Rašyk ramiai. Vardo nerašom.' },
  baigiau:  { t: 'Baigiau' },
  aciu:     { t: 'Ačiū už jūsų nuomonę!', v: 'Ačiū už tavo nuomonę!' },
  jega:     { t: 'Info gynyba – jėga!', g: 'v-jega' },
  isnaujo:  { t: 'Iš naujo' }
};
const ZODZIAI = ['juokinga', 'daug', 'ismokau', 'sunku', 'nuobodu'];
const VARDAS = { m: 'Mėlynas', g: 'Geltonas' }, kitas = c => c === 'm' ? 'g' : 'm';
const $ = s => document.querySelector(s), M = $('#m'), B = document.body;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const VISOS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(n => PAMOKOS['p' + n]);
const P = n => PAMOKOS['p' + n], md = n => `media/p${n}/`;

/* ═══ Nustatymai: ?pamokos=1-6&sekundes=30 (tinka ir po #) arba „test“ meniu ═══ */
const N = { pamokos: VISOS.slice(), sekundes: 60 };
const isrink = s => { const r = new Set(); String(s).split(',').forEach(d => { const [a, b] = d.replace(/p/gi, '').split('-').map(Number); if (a) for (let i = a; i <= Math.min(b || a, 11); i++) r.add(i); }); return VISOS.filter(n => r.has(n)); };
try {
  const q = new URLSearchParams(location.search.slice(1) + '&' + location.hash.slice(1)), p = isrink(q.get('pamokos') || ''), s = q.get('sekundes');
  if (p.length) N.pamokos = p; if (s && +s >= 0 && +s <= 300) N.sekundes = Math.round(+s);
} catch (e) {}

/* ═══ Atsakymai: tik šio puslapio atmintyje ═══ */
let D, Z = [], nr = 0, karta = 0, valyk = null, kada = 0, apsauga = 0, LN = 0, laikai = {};
const pradek = () => { D = { vienas: false, m: { p: {}, zinute: null }, g: { p: {}, zinute: null } }; laikai = {}; };
const ivert = (c, n) => D[c].p[n] || (D[c].p[n] = { pamoka: null, zaidimas: null });

/* ═══ Eilutės: pamokos T → bendras T; „pam:5“ ir „zai:5“ — pavadinimai ═══ */
function E(k) {
  const d = /^(pam|zai):(\d+)$/.exec(k);
  if (d) { const L = P(d[2]), za = d[1] === 'zai', x = L.T[za ? 'pavZ' : 'pavP'] || {}; return { t: za ? L.zaidimas.pavadinimas : L.pavadinimas, g: x.g && md(d[2]) + x.g, p: md(d[2]) + (za ? L.zaidimas.pav : L.pav) }; }
  const l = LN && P(LN).T[k]; if (l) return { ...l, g: l.g && md(LN) + l.g };
  const b = T[k]; if (!b) throw new Error('nėra eilutės „' + k + '“');
  return { ...b, g: b.g && 'media/bendra/' + b.g };
}

/* ═══ Balsas: įrašas → lietuviškas naršyklės balsas → tyliai, lieka tekstas ═══ */
const au = new Audio(); let seka = 0, pabaik = null;
const ltBalsas = tikVietinis => { try { return speechSynthesis.getVoices().find(v => /^lt/i.test(v.lang) && (!tikVietinis || v.localService)); } catch (e) { return null; } };
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => document.querySelectorAll('.spk[data-s]').forEach(zymek); } catch (e) {}
const txt = k => { const e = E(k); return (D.vienas && e.v) || e.t; };
function tylos() {
  seka++; au.pause(); try { speechSynthesis.cancel(); } catch (e) {}
  if (pabaik) pabaik();
  document.querySelectorAll('.sako').forEach(e => e.classList.remove('sako'));
}
function viena(k, sava) {                     // sava — vaiko žinutė: ją skaito TIK kompiuteryje esantis balsas, ne internetinis
  return new Promise(ok => {
    let t = 0; const gal = () => { clearTimeout(t); if (pabaik === gal) pabaik = null; ok(); };
    pabaik = gal;
    const e = sava ? null : E(k);
    if (e && e.g) { au.src = e.g + '.mp3'; au.onended = au.onerror = gal; t = setTimeout(gal, 12000); const p = au.play(); if (p) p.catch(gal); return; }
    const b = ltBalsas(!!sava); if (!b) return gal();
    const u = new SpeechSynthesisUtterance(sava || txt(k)); u.lang = 'lt-LT'; u.voice = b; u.rate = .95; u.onend = u.onerror = gal;
    t = setTimeout(gal, 14000); speechSynthesis.speak(u);
  });
}
const eilute = k => document.querySelector('[data-e="' + k + '"]');
const turi = k => !!(E(k).g || ltBalsas());
async function sakyk(...raktai) {             // grąžina false, jei pertraukė
  tylos(); const s = seka;
  for (const k of raktai) {
    const el = eilute(k); if (el && turi(k)) el.classList.add('sako');
    await viena(k); if (s !== seka) return false;
    if (el) el.classList.remove('sako');
  }
  return true;
}
const pav = k => turi(k) ? 'Klausyk' : 'Įrašo dar nėra';
function zymek(b) { const k = b.dataset.s; b.classList.toggle('be', !turi(k)); b.title = pav(k); }
const spk = k => `<button class="spk${turi(k) ? '' : ' be'}" data-s="${k}" aria-label="Klausyk: ${esc(txt(k))}" title="${pav(k)}">🔊</button>`;
document.addEventListener('click', e => {
  const b = e.target.closest('.spk[data-s]'); if (!b) return;
  const k = b.dataset.s; sakyk(k);
  if (!turi(k)) { const el = eilute(k); if (el) { el.classList.add('sako'); setTimeout(() => el.classList.remove('sako'), 1000); } }   // be įrašo bent sujuda eilutė
});
let AC; function cakt() {
  try { AC = AC || new AudioContext(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.type = 'triangle'; o.frequency.value = 520;
    g.gain.setValueAtTime(.06, t); g.gain.exponentialRampToValueAtTime(.0001, t + .12); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + .13); } catch (e) {}
}

/* ═══ Žingsniai ═══ */
function zingsniai() {
  const z = [[0, 'Pradžia', start]];
  N.pamokos.forEach((n, i) => {
    const L = P(n), a = D.vienas || i % 2 === 0 ? 'm' : 'g', v = D.vienas ? ['m'] : [a, kitas(a)], d = (...x) => z.push([n, ...x]);   // pradedantis vaikas keičiasi kas pamoką
    const vertink = (ko, apie) => v.forEach(c => {
      if (!D.vienas) d(VARDAS[c] + ': eilė', eile(c));
      d(VARDAS[c] + ': žvaigždutės ' + apie, zvaigzdes(c, ko)); d(VARDAS[c] + ': žodžiai ' + apie, zodziai(c, ko));
    });
    d('Pavadinimas', vardas(n));
    [0, 1, 2].forEach(j => d('Prisimeni? ' + (j + 1), prim(n, j, j === 0 ? a : j === 1 ? kitas(a) : '')));
    vertink('pamoka', 'pamokai');
    if (L.zaidimas) { if (N.sekundes) d('Žaidimas', zaisk(a)); vertink('zaidimas', 'žaidimui'); }
  });
  const g = (...x) => z.push([99, ...x]);
  g('Visa Info gynyba', visa);
  (D.vienas ? ['m'] : ['m', 'g']).forEach(c => {
    if (!D.vienas) g(VARDAS[c] + ': eilė', eile(c));
    g(VARDAS[c] + ': kas patiko', kas(c)); g(VARDAS[c] + ': kodėl', kodel(c)); g(VARDAS[c] + ': norėčiau', nor(c)); g(VARDAS[c] + ': žinutė', zinute(c)); g(VARDAS[c] + ': savo žodžiai', rasyk(c));
  });
  g('Pabaiga', pabaiga);
  return z.map(([n, vardas, f]) => ({ n, vardas, f }));
}
const laikm = [];
function rodyk(i) {
  const dabar = performance.now(); if (Z[nr] && kada) laikai[Z[nr].n] = (laikai[Z[nr].n] || 0) + dabar - kada;
  tylos(); if (valyk) { const f = valyk; valyk = null; f(); }
  laikm.splice(0).forEach(clearTimeout);
  karta++; Z = zingsniai(); nr = Math.max(0, Math.min(i, Z.length - 1)); kada = dabar;
  const n = Z[nr].n; LN = n > 0 && n < 99 ? n : 0; H.m = LN ? md(LN) : '';
  spalva(''); $('#kas').innerHTML = ''; $('#eiga').innerHTML = nr ? zemelapis() : '';
  M.className = ''; M.style.animation = 'none'; void M.offsetWidth; M.style.animation = '';
  if (LN && P(LN).zaidimas && N.sekundes && !Z.slice(0, nr).some(z => z.n === LN && z.vardas === 'Žaidimas')) ruoskZaidima(LN); else ismeskZaidima();
  Z[nr].f();
}
const zemelapis = () => { const n = Z[nr].n, j = N.pamokos.indexOf(n); return N.pamokos.map((p, i) => `<i class="${p === n ? 'on' : n === 99 || i < j ? 'buvo' : ''}">${n === 99 || i < j ? '✓' : p}</i>`).join('') + `<i class="${n === 99 ? 'on' : ''}">💬</i>`; };
const toliau = (n = 1) => rodyk(nr + n);
const gyvas = () => { const k = karta; return () => k === karta; };
$('#app').addEventListener('click', e => { if (performance.now() - kada < 400) { e.stopPropagation(); e.preventDefault(); } }, true);   // dvigubas spustelėjimas neperšoka ekrano

const spalva = c => { B.classList.toggle('m', c === 'm'); B.classList.toggle('g', c === 'g'); };
const eil = (k, tag = 'h1', cls = '') => `<div class="eil" data-e="${k}"><${tag} class="${cls}">${esc(txt(k))}</${tag}>${spk(k)}</div>`;
const mygt = (id, k, pries = '', po = '', cls = '', dis = false) => `<span class="su" data-e="${k}"><button class="btn ${cls}" id="${id}" ${dis ? 'disabled' : ''}>${pries}${esc(txt(k))}${po}</button>${spk(k)}</span>`;
const mToliau = dis => mygt('ok', 'toliau', '', ' ➜', '', dis);
const vaikas = (c, ka = 'Renkasi') => { if (D.vienas) return; spalva(c); $('#kas').innerHTML = `<span class="tsk ${c}"></span><span>${ka} ${VARDAS[c].toLowerCase()}</span>`; };

/* ═══ Pagalbininkai pamokų failams (h) — žr. KONTRAKTAS.md ═══ */
const H = {
  m: '',                                                                  // 'media/pN/'
  img: (f, alt, c = '') => `<img class="pilnas ${c}" src="${H.m}${f}" alt="${alt}">`,
  bb: (x, y, w, h, t, k = '') => `<div class="burb ${k}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${t}</span></div>`,
  eil,
  klaida: k => eil(k, 'div', 'klaida' + (txt(k).length > 64 ? ' ilga' : '')),                       // ilgas sakinys – dvi eilutės
  antr: (k, st = '') => `<div class="antr uz" style="${st}">${eil(k, 'div')}</div>`,
  sakyk,
  veliau: (ms, f) => { const g = gyvas(); laikm.push(setTimeout(() => g() && f(), ms)); },
  vienas: () => D.vienas
};

/* ─── pradžia ─── */
function start() {
  const yra = {}, g = gyvas();
  M.innerHTML = eil('kasKas') + `<div class="du">${['m', 'g'].map(c => { const k = c === 'm' ? 'melynas' : 'geltonas';
    return `<div class="su" data-e="${k}"><button class="vaikas ${c}" data-c="${c}" aria-pressed="false"><span class="ik">🙋</span>${VARDAS[c]}</button>${spk(k)}</div>`; }).join('')}</div>
    <div class="apacia">${mygt('vien', 'vienas', '', '', 'pilkas')}</div>`;
  M.querySelectorAll('.vaikas').forEach(b => b.onclick = () => {
    const c = b.dataset.c; if (yra[c]) return; yra[c] = 1;
    b.classList.add('yra'); b.setAttribute('aria-pressed', 'true'); b.querySelector('.ik').textContent = '✅'; cakt();
    const s = sakyk(c === 'm' ? 'melynas' : 'geltonas');
    if (yra.m && yra.g) { D.vienas = false; s.then(() => setTimeout(() => g() && toliau(), 250)); }
  });
  $('#vien').onclick = () => { cakt(); D.vienas = true; toliau(); };
  sakyk('kasKas');
}

/* ─── ekranai, kurie patys eina toliau ─── */
function patsToliau(raktai, ms) {
  const g = gyvas(), eik = () => { if (g()) toliau(); }; let t = 0;
  Promise.all([sakyk(...raktai), new Promise(r => { t = setTimeout(r, ms); })]).then(([visa]) => setTimeout(eik, visa ? 200 : 2500));
  M.onclick = e => { if (performance.now() - kada > 400 && !e.target.closest('.spk')) eik(); };
  valyk = () => { clearTimeout(t); M.onclick = null; };
}
const vardas = n => () => {
  const k = 'pam:' + n;
  M.innerHTML = `<div class="nrp">${n} pamoka</div><img class="vpv" src="${E(k).p}" alt="">${eil(k)}`;
  patsToliau([k], 2200);
};
const eile = c => () => {
  const k = c === 'm' ? 'melynas' : 'geltonas'; spalva(c); M.className = 'eile';
  M.innerHTML = `<span class="tsk ${c}"></span><div class="eil" data-e="${k}"><h1>${esc(T[k].t.toUpperCase())}</h1>${spk(k)}</div>${eil('eile', 'div')}`;
  patsToliau([k, 'eile'], 2400);
};

/* ─── prisimeni? ─── */
const prim = (n, j, c) => () => {
  const K = P(n).KADRAI(H)[j], g = gyvas(), e = c ? 'p' + c : 'pabu'; spalva(D.vienas ? '' : c);
  $('#kas').innerHTML = `${c && !D.vienas ? `<span class="tsk ${c}"></span>` : ''}<span class="eil" data-e="${e}"><span>${esc(txt(e))}</span>${spk(e)}</span>`;
  M.innerHTML = `<div class="kadras ${K.zal ? 'zal' : ''}">${K.kadras()}</div><div id="po">${eil(K.kl)}</div><div class="apacia" id="vg">${mygt('rod', 'parodyk', '👀 ')}</div>`;
  $('#rod').onclick = () => {
    cakt(); apsauga = performance.now(); $('#vg').innerHTML = mToliau(); $('#ok').onclick = () => { if (performance.now() - apsauga > 400) toliau(); };
    K.ats(M.querySelector('.kadras'), $('#po'), g);
  };
  sakyk(K.kl);
};

/* ─── vertinimas: žvaigždutės, tada žodžiai ─── */
const KO = { pamoka: { n: 'pam:', zv: 'zvP', zo: 'zoP', ne: 'nebuvau' }, zaidimas: { n: 'zai:', zv: 'zvZ', zo: 'zoZ', ne: 'nezaid' } };
const ZVG = '<svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="M0-52 15-17 52-14 24 11 33 47 0 27-33 47-24 11-52-14-15-17Z"/></svg>';
const zvaigzdes = (c, ko) => () => {
  const K = KO[ko], L = LN, kv = K.n + L; let n = 0; vaikas(c);
  M.innerHTML = `<div class="ka"><img class="pv" src="${E(kv).p}" alt="">${eil(kv)}</div>${eil(K.zv, 'div')}
    <div class="zv">${[1, 2, 3, 4, 5].map(i => `<button data-n="${i}" aria-label="${i} ${i === 1 ? 'žvaigždutė' : 'žvaigždutės'}: ${T['z' + i].t.toLowerCase()}">${ZVG}</button>`).join('')}</div>
    <div id="zz" aria-live="polite"></div>
    <div class="apacia">${mygt('neb', K.ne, '', '', 'pilkas')}${mToliau(true)}</div>`;
  M.querySelectorAll('.zv button').forEach(b => b.onclick = () => {
    n = +b.dataset.n; cakt(); tylos(); $('#zz').innerHTML = eil('z' + n, 'div'); $('#ok').disabled = false;
    M.querySelectorAll('.zv button').forEach(x => x.classList.toggle('on', +x.dataset.n <= n));
  });
  $('#ok').onclick = () => { ivert(c, L)[ko] = { zvaigzdutes: n, zodziai: [] }; toliau(); };
  $('#neb').onclick = () => { cakt(); ivert(c, L)[ko] = { nebuvo: true }; toliau(2); };
  sakyk(kv, K.zv);
};
const korta = k => { const e = E(k); return `<div class="kort" data-e="${k}"><button class="pick" data-k="${k}" aria-pressed="false"><span class="e">${e.p ? `<img src="${e.p}" alt="">` : e.e}</span><span class="z">${esc(e.t)}</span></button>${spk(k)}</div>`; };
const zodziai = (c, ko) => () => {
  const K = KO[ko], L = LN, r = new Set(); vaikas(c);
  M.innerHTML = eil(K.zo) + `<div class="zod">${ZODZIAI.map(korta).join('')}</div><div class="apacia">${mToliau(true)}</div>`;
  M.querySelectorAll('.pick').forEach(b => b.onclick = () => { const k = b.dataset.k; r.has(k) ? r.delete(k) : r.add(k); cakt(); tylos(); b.setAttribute('aria-pressed', r.has(k)); $('#ok').disabled = !r.size; });
  $('#ok').onclick = () => { const x = ivert(c, L); x[ko] = { ...(x[ko] || {}), zodziai: ZODZIAI.filter(k => r.has(k)).map(k => T[k].t) }; toliau(); };
  sakyk(K.zo, ...ZODZIAI);
};

/* ─── žaidimas ─── */
let fr = null, frN = 0, frOk = false, frLaukia = null, frZaid = null;
function ruoskZaidima(n) { if (frN === n) return; ismeskZaidima(); frN = n; fr = document.createElement('iframe'); fr.title = P(n).zaidimas.pavadinimas; fr.allow = 'autoplay'; fr.src = P(n).zaidimas.failas; $('#zaid').append(fr); }
function ismeskZaidima() { $('#zaid').classList.remove('matosi'); if (fr) fr.remove(); fr = null; frN = 0; frOk = false; frLaukia = frZaid = null; }
addEventListener('message', e => {
  if (!fr || e.source !== fr.contentWindow) return;
  if (e.data === 'pasiruoses') { frOk = true; if (frLaukia) frLaukia(); }
  if (e.data === 'zaidziam' && frZaid) frZaid();
  if (e.data === 'meniu') meniu();
});
const zaisk = a => () => {
  const L = P(LN).zaidimas, S = N.sekundes, ln = LN, du = !D.vienas, keis = du && S >= 60, g = gyvas(), t00 = performance.now(); let t0 = 0, iv = 0, tt = 0, bg = false, kt = false;
  spalva(du ? a : ''); $('#eiga').innerHTML = '';
  M.innerHTML = `<div class="zjuosta"><span id="kz" class="eil"></span><div class="laikas"><i></i></div><span class="sek" id="sk" role="timer" aria-label="Liko sekundžių">${S}</span>${L.kvietimas ? spk(L.kvietimas) : ''}<button class="btn pilkas" id="ok">Toliau ➜</button></div>`;
  const kieno = c => { $('#kz').innerHTML = du ? `<span class="tsk ${c}"></span><span>Žaidžia ${VARDAS[c].toLowerCase()}</span>` : `<span>${esc(L.pavadinimas)}</span>`; }; kieno(a);
  const nuimk = () => document.querySelectorAll('.toast').forEach(x => x.remove());
  const toast = (h, cls, ms) => { nuimk(); const d = document.createElement('div'); d.className = 'toast ' + cls; d.innerHTML = h; B.append(d); if (ms) setTimeout(() => d.remove(), ms); };
  const gana = () => {
    if (bg) return; bg = true; clearInterval(iv); if (fr) fr.contentWindow.postMessage('stop', '*'); $('#zaid').style.pointerEvents = 'none'; $('#sk').textContent = 0;
    toast('Laikas!<br>Einam toliau!', 'n', 0); sakyk('laikas'); tt = setTimeout(() => g() && toliau(), 2300);
  };
  frZaid = () => {
    if (t0) return; t0 = performance.now(); (window.__ikiZaidimo = window.__ikiZaidimo || {})[ln] = Math.round(t0 - t00);
    iv = setInterval(() => {
      const l = S - (performance.now() - t0) / 1000; $('#sk').textContent = Math.max(0, Math.ceil(l)); M.querySelector('.laikas i').style.width = Math.max(0, l / S * 100) + '%';
      if (keis && !kt && l <= S / 2) { const b = kitas(a), k = b === 'g' ? 'keiskitG' : 'keiskitM'; kt = true; spalva(b); kieno(b); toast(`Apsikeiskit!<br>Žaidžia ${VARDAS[b].toLowerCase()}.`, b === 'm' ? 'mm' : '', 2200); if (turi(k)) sakyk(k); }
      if (l <= 0) gana();
    }, 200);
  };
  frLaukia = () => { $('#zaid').classList.add('matosi'); fr.contentWindow.postMessage('zaisti', '*'); fr.focus(); if (L.kvietimas) sakyk(L.kvietimas); };
  if (frOk) frLaukia();
  const ats = setTimeout(() => { if (!t0) { (window.__beAtsako = window.__beAtsako || []).push(ln); $('#zaid').classList.add('matosi'); if (frZaid) frZaid(); } }, 15000);   // jei žaidimas neatsilieptų, laikas vis tiek eina ir pora neįstringa
  $('#ok').onclick = () => toliau();
  const fok = () => setTimeout(() => { if (g() && fr && $('#lang').hidden) fr.focus(); }, 0); document.addEventListener('click', fok); addEventListener('focus', fok);   // po spustelėjimo juostoje klavišai vėl eina į žaidimą
  valyk = () => { document.removeEventListener('click', fok); removeEventListener('focus', fok); clearInterval(iv); clearTimeout(tt); clearTimeout(ats); nuimk(); $('#zaid').style.pointerEvents = ''; ismeskZaidima(); };
};

/* ─── viena žinutė apie visą Info gynybą ─── */
function visa() {
  M.innerHTML = `<div class="vpvs">${N.pamokos.map(n => `<img src="${E('pam:' + n).p}" alt="">`).join('')}</div>${eil('visos')}${eil('visa', 'div')}`;
  patsToliau(['visos', 'visa'], 3200);
}
const Zn = c => D[c].zinute || (D[c].zinute = { kas: 'pNie', kodel: 'rSun', nor: 'nZai', sava: '' });
const kas = c => () => {                       // siūlom tik tai, ką šis vaikas įvertino
  const mat = (n, ko) => { const x = D[c].p[n]; return x && x[ko] && !x[ko].nebuvo; }; let sel = null; vaikas(c);
  const r = [...N.pamokos.flatMap(n => [...(mat(n, 'pamoka') ? ['pam:' + n] : []), ...(mat(n, 'zaidimas') ? ['zai:' + n] : [])]), 'pNie'];
  const st = r.length <= 4 ? r.length : r.length <= 12 ? 4 : 5, ei = Math.ceil(r.length / st);
  M.innerHTML = eil('kasPatiko') + `<div class="megst" style="--st:${st};--ei:${ei}">${r.map(k => { const e = E(k); return `<button class="mg" data-k="${k}" data-e="${k}" aria-pressed="false">${e.p ? `<img src="${e.p}" alt="">` : `<span class="e">${e.e}</span>`}${k.startsWith('zai') ? '<span class="zb">🎮</span>' : ''}<span class="z${st > 4 && e.t.length > 16 ? ' il' : ''}">${esc(e.t)}</span></button>`; }).join('')}</div><div class="apacia">${mToliau(true)}</div>`;
  M.querySelectorAll('.mg').forEach(b => b.onclick = () => { sel = b.dataset.k; cakt(); M.querySelectorAll('.mg').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#ok').disabled = false; sakyk(sel); });
  $('#ok').onclick = () => { Zn(c).kas = sel; toliau(); };
  sakyk('kasPatiko');
};
function rinktis(c, kl, kortos, gauk) {
  const g = gyvas(); let jau = false; vaikas(c);
  M.innerHTML = eil(kl) + `<div class="zod">${kortos.map(korta).join('')}</div>`;
  M.querySelectorAll('.pick').forEach(b => b.onclick = () => { if (jau) return; jau = true; b.setAttribute('aria-pressed', 'true'); cakt(); tylos(); gauk(b.dataset.k); setTimeout(() => g() && toliau(), 450); });
  sakyk(kl, ...kortos);
}
const kodel = c => () => rinktis(c, 'kodel', Zn(c).kas === 'pNie' ? ['rSun', 'rNuo', 'rNes'] : ['rJuok', 'rDaug', 'rIsm', 'rDra'], k => { Zn(c).kodel = k; });
const nor = c => () => rinktis(c, 'noreciau', ['nZai', 'nKla', 'nVid', 'nJud', 'nDra'], k => { Zn(c).nor = k; });
function sakinys(z) {
  const a = z.kas === 'pNie' ? 'Man niekas nepatiko' : `Man labiausiai patiko ${z.kas.startsWith('zai') ? 'žaidimas' : 'pamoka'} „${E(z.kas).t}“`;
  return `${a}, ${T[z.kodel].s}. Norėčiau daugiau ${T[z.nor].t}.`;
}
const zinute = c => () => {
  const z = Zn(c), be = !ltBalsas(true); vaikas(c);
  M.innerHTML = eil('zinute') + `<div class="zin"><p>${esc(sakinys(z))}</p><button class="spk ${be ? 'be' : ''}" id="kl" aria-label="Klausyk žinutės" title="${be ? 'Įrašo dar nėra' : 'Klausyk'}">🔊</button></div>
    <div class="apacia">${mygt('kei', 'keisti', '↺ ', '', 'pilkas')}${mygt('ok', 'tinka', '✔ ')}</div>`;
  const skaityk = () => { tylos(); viena(null, sakinys(z)); };
  $('#kl').onclick = skaityk; $('#ok').onclick = () => toliau(); $('#kei').onclick = () => toliau(-3);
  sakyk('zinute').then(v => v && skaityk());
};
const rasyk = c => () => {
  const z = Zn(c); vaikas(c, 'Rašo');
  M.innerHTML = eil('rasyk') + `<textarea id="sava" maxlength="150" spellcheck="false" autocomplete="off" aria-label="Savo žodžiai, be vardo" placeholder="✏️ Rašyk čia"></textarea>${eil('vardo', 'div')}<div class="apacia">${mygt('ok', 'baigiau', '✔ ')}</div>`;
  const sv = $('#sava'); sv.value = z.sava; sv.oninput = () => { z.sava = sv.value.trim(); }; sv.focus();
  $('#ok').onclick = () => toliau(); sakyk('rasyk', 'vardo');
};

/* ─── pabaiga ─── */
const min = x => { const s = Math.round((x || 0) / 1000); return Math.floor(s / 60) + ' min ' + s % 60 + ' s'; };
function pabaiga() {
  M.innerHTML = `<div class="pab"><img src="media/bendra/aciu.jpg" alt="Baitas"><div class="t">${eil('aciu')}${eil('jega', 'div')}</div></div><div class="apacia">${mygt('isn', 'isnaujo', '↻ ', '', 'pilkas')}<button class="ment" id="me">▸ Ką matys mentorius</button></div>`;
  $('#isn').onclick = () => { pradek(); rodyk(0); }; $('#me').onclick = mentorius;
  sakyk('aciu', 'jega');
}
function mentorius() {
  const r = (o, ne) => !o ? '–' : o.nebuvo ? ne : `${o.zvaigzdutes ? o.zvaigzdutes + ' ★' : '–'}${o.zodziai.length ? ' · ' + o.zodziai.join(', ') : ''}`;
  const v = D.vienas ? ['m'] : ['m', 'g'], vd = c => D.vienas ? 'vaikas' : VARDAS[c].toLowerCase();
  const lang = (c, n, ko) => `<td class="${c}">${r((D[c].p[n] || {})[ko], ko === 'pamoka' ? 'nebuvo' : 'nežaidė')}</td>`;
  langas(`<h2>Ką matys mentorius</h2><table><tr><th></th>${v.map(c => `<th>Pamoka: ${vd(c)}</th>`).join('')}${v.map(c => `<th>Žaidimas: ${vd(c)}</th>`).join('')}<th>Truko</th></tr>
    ${N.pamokos.map(n => `<tr><th>${n}. ${esc(P(n).pavadinimas)}</th>${v.map(c => lang(c, n, 'pamoka')).join('')}${P(n).zaidimas ? v.map(c => lang(c, n, 'zaidimas')).join('') : `<td colspan="${v.length}" class="nz">${esc(P(n).zaidimoPastaba || 'be žaidimo')}</td>`}<td>${min(laikai[n])}</td></tr>`).join('')}</table>
    ${v.map(c => { const z = D[c].zinute; return `<p class="past"><b>${D.vienas ? 'Vaikas' : VARDAS[c]}:</b> ${z ? esc(sakinys(z)) + (z.sava ? ' <i>Savo žodžiais: ' + esc(z.sava) + '</i>' : '') : 'žinutės nėra'}</p>`; }).join('')}
    <p class="past">Iš viso ${min(Object.values(laikai).reduce((a, b) => a + b, 0))}. Atsakymai yra tik šiame lange ir niekur nesiunčiami: perkrovus puslapį jie dingsta.</p>`, 'plat');
}
const uzdaryk = () => { $('#lang').hidden = true; $('#lang').innerHTML = ''; };
function langas(h, cls = '') { const l = $('#lang'); l.innerHTML = `<div class="d ${cls}" role="dialog" aria-modal="true">${h}<button class="x">✖ Uždaryti</button></div>`; l.hidden = false; l.querySelector('.x').onclick = uzdaryk; l.onclick = e => { if (e.target === l) uzdaryk(); }; l.querySelector('.x').focus(); }

/* ─── „test“ — mentoriaus nustatymai ir šuolis į bet kurį žingsnį ─── */
function meniu() {
  let p = new Set(N.pamokos), s = N.sekundes, gr = Z[nr].n;
  const A = VISOS, b1 = isrink('1-6'), b2 = isrink('7-11');
  const pie = () => {
    const yra = a => a.length > 0 && a.length === p.size && a.every(n => p.has(n)), mg = (d, t, on) => `<button ${d} aria-pressed="${!!on}">${t}</button>`;
    langas(`<h2>Mentoriui</h2>
      <h3>Kurias pamokas vertina šis kompiuteris?</h3><div class="nst">${mg('data-v="v"', 'Visas', yra(A))}${mg('data-v="1"', '1–6', yra(b1))}${mg('data-v="2"', '7–11', yra(b2))}<span></span>${A.map(n => mg(`data-p="${n}"`, n, p.has(n))).join('')}</div>
      <h3>Kiek sekundžių žaisti kiekvieną žaidimą?</h3><div class="nst">${[60, 30, 0].map(x => mg(`data-s="${x}"`, x || 'Nežaisti', x === s)).join('')}<span></span><button class="pr" id="taik" ${p.size ? '' : 'disabled'}>Pradėti iš naujo su šiais nustatymais</button></div>
      <h3>Eiti į žingsnį (atsakymai lieka)</h3><div class="nst">${mg('data-g="0"', 'Pradžia', gr === 0)}${N.pamokos.map(n => mg(`data-g="${n}"`, n, gr === n)).join('')}${mg('data-g="99"', 'Žinutė', gr === 99)}</div>
      <div class="mn">${Z.map((z, i) => z.n === gr ? `<button data-i="${i}">${z.vardas}</button>` : '').join('')}</div>`);
    const ant = (q, f) => $('#lang').querySelectorAll(q).forEach(b => b.onclick = () => f(b.dataset));
    ant('[data-v]', d => { p = new Set(d.v === 'v' ? A : d.v === '1' ? b1 : b2); pie(); });
    ant('[data-p]', d => { const n = +d.p; p.has(n) ? p.delete(n) : p.add(n); pie(); });
    ant('[data-s]', d => { s = +d.s; pie(); });
    ant('[data-g]', d => { gr = +d.g; pie(); });
    ant('[data-i]', d => { uzdaryk(); rodyk(+d.i); });
    $('#taik').onclick = () => { N.pamokos = VISOS.filter(n => p.has(n)); N.sekundes = s; uzdaryk(); ismeskZaidima(); rodyk(0); pradek(); };
  };
  pie();
}
let rasyta = '';
addEventListener('keydown', e => {
  if (e.key === 'Escape' && !$('#lang').hidden) return uzdaryk();
  if (/INPUT|TEXTAREA/.test(e.target.tagName) || !e.key || e.key.length !== 1) return;
  rasyta = (rasyta + e.key.toLowerCase()).slice(-4); if (rasyta === 'test') { rasyta = ''; meniu(); }
});
addEventListener('dragstart', e => e.preventDefault());

window.__v = { T, N, VISOS, D: () => D, kur: () => Z[nr].vardas, n: () => Z[nr].n, nr: () => nr, Z: () => Z.map(z => [z.n, z.vardas]), viso: () => Z.length, rodyk, laikai: () => laikai };
pradek(); rodyk(0);
}
