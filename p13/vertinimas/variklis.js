{
'use strict';
/* ═══ Vertinimo variklis. Pamokų duomenys — pamokos/pN.js (žr. KONTRAKTAS.md). Laidas renka tempas.js, siunčia duomenys.js (kol KONFIG.SIUSTI = false, niekas neišeina). ═══ */
const T = {                                   // bendros eilutės; g — media/bendra/<g>.mp3, v — kai vaikas vienas
  kviet:    { t: 'Vertinam kartu!' },
  pradedam: { t: 'Pradedam' },
  tarkitZ:  { t: 'Kurio žodžio trūksta? Pasitarkit!' },
  tarkitP:  { t: 'Pasitarkit ir rinkitės!' },
  darK:     { t: 'Dar kartą! Pasitarkit!' },
  toliau:   { t: 'Toliau' },
  zvP:      { t: 'Kiek žvaigždučių duosit pamokai?' },
  zvZ:      { t: 'Kiek žvaigždučių duosit žaidimui?' },
  z1:       { t: 'Visai nepatiko' }, z2: { t: 'Nelabai patiko' }, z3: { t: 'Vidutiniškai' }, z4: { t: 'Patiko' }, z5: { t: 'Labai patiko' },
  nebuvau:  { t: 'Nebuvom' },
  nezaid:   { t: 'Nežaidėm' },
  zoP:      { t: 'Kaip buvo pamokoje? Rinkitės!' },
  juokinga: { t: 'juokinga', e: '😂' },
  daug:     { t: 'daug judėjom', e: '🏃' },
  ismokau:  { t: 'išmokau kažko naujo', e: '💡' },
  sunku:    { t: 'per sunku', e: '😵' },
  nuobodu:  { t: 'nuobodu', e: '🥱' },
  keiskit:  { t: 'Apsikeiskit!' },
  laikas:   { t: 'Laikas! Einam toliau!', g: 'v-laikas' },
  visos:    { t: 'Prisiminėte visas pamokas!' },
  visa:     { t: 'Dabar – apie visą Info gynybą.' },
  kasPatiko:{ t: 'Kas jums labiausiai patiko?' },
  neViena:  { t: 'Galit rinktis ne vieną!' },
  kodel:    { t: 'Kodėl?' },
  rJuok:    { t: 'juokinga', e: '😂', s: 'nes buvo juokinga' },
  rDaug:    { t: 'daug judėjom', e: '🏃', s: 'nes daug judėjom' },
  rIsm:     { t: 'išmokau kažko naujo', e: '💡', s: 'nes išmokau kažko naujo' },
  rDra:     { t: 'su draugu', e: '🤝', s: 'nes dirbom kartu' },
  noreciau: { t: 'Info gynyboje norim daugiau…' },
  nZai:     { t: 'žaidimų', e: '🎮' },
  nKla:     { t: 'istorijų apie Klaidą', p: 'media/bendra/klaidas.webp' },
  nVid:     { t: 'video', e: '🎬' },
  nJud:     { t: 'judėjimo', e: '🏃' },
  nDra:     { t: 'darbo su draugu', e: '🤝' },
  zinute:   { t: 'Jūsų žinutė' },
  keisti:   { t: 'Keisti' },
  tinka:    { t: 'Tinka' },
  rasyk:    { t: 'Ką dar norit pasakyti?' },
  vardo:    { t: 'Rašykit ramiai. Vardų nerašom.' },
  baigiau:  { t: 'Baigėm' },
  aciu:     { t: 'Ačiū už jūsų nuomonę!' },
  jega:     { t: 'Info gynyba – jėga!', g: 'v-jega' },
  zaidK:    { t: 'Žaidžiam' },
  isnaujo:  { t: 'Iš naujo' },
  pertr:    { t: 'Pertrauka! Atsistojam!' },
  ekranas:  { t: 'Žiūrim į didelį ekraną!' },
  tesiam:   { t: 'Tęsiam' }
};
const ZODZIAI = ['juokinga', 'daug', 'ismokau', 'sunku', 'nuobodu'];
const $ = s => document.querySelector(s), M = $('#m'), B = document.body;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const VISOS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter(n => PAMOKOS['p' + n]);
const P = n => PAMOKOS['p' + n], md = n => `media/p${n}/`;

/* ═══ Nustatymai: ?pamokos=1-6&nuo=4&baigiam=14:14&bandymas=10 (tinka ir po #) arba „test“ meniu ═══ */
const K = window.KONFIG, TP = window.TEMPAS, N = { pamokos: VISOS.slice(), nuo: 0, baigiam: '' }, RAKTAS = 'ig13-vertinimas2';
let G = 1;                                    // bandymas=10: laikrodis 10 kartų greitesnis, žaidimai tik imituojami, niekas nesiunčiama
const isrink = s => { const r = new Set(); String(s).split(',').forEach(d => { const [a, b] = d.replace(/p/gi, '').split('-').map(Number); if (a) for (let i = a; i <= Math.min(b || a, 11); i++) r.add(i); }); return VISOS.filter(n => r.has(n)); };
const galVal = s => /^([01]?\d|2[0-3])[:.][0-5]\d$/.test(s || '') ? s.replace('.', ':') : '';
try {
  const q = new URLSearchParams(location.search.slice(1) + '&' + location.hash.slice(1)), p = isrink(q.get('pamokos') || '');
  if (p.length) N.pamokos = p; N.nuo = +q.get('nuo') || 0; N.baigiam = galVal(q.get('baigiam')); G = Math.max(1, Math.min(60, +q.get('bandymas') || 1));
} catch (e) {}

/* ═══ Laikrodis: serverio laikas, jei pavyko gauti; tvarkaraštis — tas pats kaip gyvuose žaidimuose ═══ */
const R0 = Date.now(); let V0 = R0, tvark = K.tvarkarastis;
const laik = () => V0 + (Date.now() - R0) * G, po = (f, ms) => setTimeout(f, ms / G);
const sek = t => { const p = String(t).split(':').map(Number); return p[0] * 3600 + (p[1] || 0) * 60 + (p[2] || 0); };
function vilnius(ms) {
  const d = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Vilnius', weekday: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).formatToParts(new Date(ms)), g = t => d.find(p => p.type === t).value;
  return { d: { Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6, Sun: 7 }[g('weekday')], s: (+g('hour') % 24) * 3600 + +g('minute') * 60 + +g('second') };
}
function pabaigosLaikas() {                   // [kada baigiam (ms), iš kur žinom]
  const t = laik(), v = vilnius(t);
  if (N.baigiam) { let l = sek(N.baigiam) - v.s; if (l < -43200) l += 86400; return [t + l * 1000, 'ranka']; }
  const p = tvark.find(r => +r.sav_diena === v.d && v.s >= sek(r.nuo) - 300 && v.s < sek(r.iki));
  return p ? [t + (sek(p.iki) - v.s - (K.lipdukai_min + K.kompiuteriai_min) * 60) * 1000, 'tvarkaraštis'] : [t + K.be_pamokos_min * 60000, 'ne pamoka'];
}
try {
  fetch(K.adresas + 'bcjr_tvarkarastis_v?select=sav_diena,nuo,iki', { headers: { apikey: K.raktas, Authorization: 'Bearer ' + K.raktas }, cache: 'no-store' }).then(r => {
    const d = r.headers.get('Date'); if (r.ok && d && G === 1) {                                      // kompiuterio laikrodis gali meluoti: pasislenka viskas kartu
      const x = new Date(d).getTime() - laik(); V0 += x; if (S.fin) { S.prad += x; kada += x; judejo += x; if (S.kur !== 'ranka') S.fin += x; }
    } return r.ok ? r.json() : null;
  }).then(r => { if (Array.isArray(r) && r.length) { tvark = r; if (S.fin && !N.baigiam) { const [f, k] = pabaigosLaikas(); if (k === 'tvarkaraštis') [S.fin, S.kur] = [f, k]; } else if (S.fin) [S.fin, S.kur] = pabaigosLaikas(); saugok(); } }).catch(() => {});
} catch (e) {}

/* ═══ Būsena: po kiekvieno paspaudimo įrašoma šiame kompiuteryje, todėl perkrovus tęsiama toje pačioje vietoje ═══ */
let D, S, Z = [], nr = 0, karta = 0, valyk = null, kada = 0, apsauga = 0, LN = 0, baigta = false;
function pradek() {
  D = { m: { p: {}, zinute: null } };                       // viena nuomonė kompiuteriui: pora tariasi ir spaudžia kartu
  const L = N.pamokos.slice();                              // maišomos tik pamokos; žaidimas visada eina kartu su savo pamoka (Gabrielius 2026-12-18)
  if (K.maisyti) for (let i = L.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [L[i], L[j]] = [L[j], L[i]]; }
  const i = L.indexOf(N.nuo); if (i > 0) L.unshift(...(K.maisyti ? L.splice(i, 1) : L.splice(i)));   // „nuo=N“ – ši pirma
  S = { sesija: DUOMENYS.id(), eil: L, ver: {}, finL: {}, fin: 0, kur: '', faktas: 0, laukta: 0, pertBuvo: false, pert: null, sek: {}, siusta: {} }; baigta = false;
}
const saugok = () => { try { if (S.fin && !baigta) localStorage.setItem(RAKTAS, JSON.stringify({ D, S, nr, v: laik(), o: V0 - R0, N: N.pamokos })); else localStorage.removeItem(RAKTAS); } catch (e) {} };
const ivert = (c, n) => D[c].p[n] || (D[c].p[n] = { pz: 0, zz: 0, zodis: null, neb: false, nez: false });
const tempas = () => TP.tempas(S.faktas, S.laukta), vaiku = () => 1, liko = () => (S.fin - laik()) / 1000;
const arZ = n => !!P(n).zaidimas && S.ver[n] !== 'greita';
function parinkLaida(n) {
  const i = S.eil.indexOf(n);
  S.ver[n] = TP.laida({ T: liko(), liko: S.eil.slice(i).map(x => { const z = P(x).zaidimas; return z ? (z.priminimas ? z.priminimas.sek || 8 : true) : false; }), v: vaiku(), k: tempas(), pertrauka: laukiaPert(), po: i ? S.ver[S.eil[i - 1]] : '' });
}

/* ═══ Eilutės: pamokos T → bendras T; „pam:5“ ir „zai:5“ — pavadinimai ═══ */
const E = k => { const e = E0(k), b = BALSAI[e.t]; return b ? { ...e, g: 'media/balsas/' + b } : e; };   // V4 įrašas pagal ekrano tekstą
function E0(k) {
  const d = /^(pam|zai):(\d+)$/.exec(k); if (k[0] === '=') return { t: k.slice(1) };   // „=tekstas“ – laisva eilutė
  if (d) { const L = P(d[2]), za = d[1] === 'zai', x = L.T[za ? 'pavZ' : 'pavP'] || {}; return { t: za ? L.zaidimas.pavadinimas : L.pavadinimas, g: x.g && md(d[2]) + x.g, p: md(d[2]) + (za ? L.zaidimas.pav : L.pav) }; }
  const l = LN && P(LN).T[k]; if (l) return { ...l, g: l.g && md(LN) + l.g };
  const b = T[k]; if (!b) throw new Error('nėra eilutės „' + k + '“');
  return { ...b, g: b.g && 'media/bendra/' + b.g };
}

/* ═══ Balsas: įrašas → lietuviškas naršyklės balsas → tyliai, lieka tekstas ═══ */
const au = new Audio(); let seka = 0, pabaik = null;
const ltBalsas = tikVietinis => { try { return speechSynthesis.getVoices().find(v => /^lt/i.test(v.lang) && (!tikVietinis || v.localService)); } catch (e) { return null; } };
try { speechSynthesis.getVoices(); speechSynthesis.onvoiceschanged = () => document.querySelectorAll('.spk[data-s]').forEach(zymek); } catch (e) {}
const txt = k => E(k).t;
function tylos() {
  seka++; au.pause(); try { speechSynthesis.cancel(); } catch (e) {}
  if (pabaik) pabaik();
  document.querySelectorAll('.sako').forEach(e => e.classList.remove('sako'));
}
const trukme = k => txt(k).length / 12.2 + .4;
function viena(k, sava) {                     // sava — vaiko žinutė: ją skaito TIK kompiuteryje esantis balsas, ne internetinis
  return new Promise(ok => {
    let t = 0; const gal = () => { clearTimeout(t); if (pabaik === gal) pabaik = null; ok(); };
    pabaik = gal;
    const e = sava ? null : E(k);
    if (G > 1) { t = po(gal, (sava ? sava.length / 12.2 : trukme(k)) * 1000); return; }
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

/* ═══ Žingsniai. Laida (S.ver) parenkama įeinant į pamoką, todėl keičiasi tik tai, kas dar priešaky ═══ */
function zingsniai() {
  const z = [[0, 'Pradžia', start, 0]];
  S.eil.forEach(n => {
    const L = P(n), l = S.ver[n] || 'pilna', d = (...x) => z.push([n, ...x]);
    d('Prisimeni?', l === 'greita' ? vardas(n) : prim(n, l), TP.PRIM[l]);
    if (arZ(n)) d('Žaidimas', zaisk(), 0);
    d('Vertina', vertink('m', l), TP.vert(l, !!L.zaidimas) + TP.EILE[l] - 2);
  });
  const g = (...x) => z.push([99, ...x]);
  g('Visa Info gynyba', visa, 0);
  { const c = 'm', y = S.finL[c] || 3;
    g('Kas patiko', kas(c), 0); if (y > 1) { g('Kodėl', kodel(c), 0); g('Norim daugiau', nor(c), 0); }
    if (y > 2) { g('Žinutė', zinute(c), 0); g('Savo žodžiai', rasyk(c), 0); }
  }
  g('Pabaiga', pabaiga, 0);
  return z.map(([n, vardas, f, e]) => ({ n, vardas, f, e }));
}
/* tempas: matuojam ne žaidimo žingsnius; ilga tyla (>55 s be pelės ir klavišų) — ne lėtumas */
let judejo = 0, tyla = 0;
const judesys = () => { const t = laik(); if (judejo && nr && t - judejo > 55000 && Z[nr].vardas !== 'Žaidimas') { tyla += t - judejo; } judejo = t; };
['pointermove', 'pointerdown', 'keydown'].forEach(e => addEventListener(e, judesys, true));
const laikm = [];
function pamatuok() {
  const z = Z[nr]; if (!z || !kada || !nr || S.pert) return; judesys(); const t = laik() - kada;
  if (z.n && z.n < 99) S.sek[z.n] = (S.sek[z.n] || 0) + t / 1000;
  if (z.e) { S.faktas += Math.max(0, Math.min(t - tyla, 180000)) / 1000; S.laukta += z.e; }
}
function rodyk(i) {
  pamatuok(); S.pert = null;
  tylos(); if (valyk) { const f = valyk; valyk = null; f(); }
  laikm.splice(0).forEach(clearTimeout);
  karta++; Z = zingsniai(); nr = Math.max(0, Math.min(i, Z.length - 1)); kada = laik(); tyla = 0; judejo = kada;
  const n = Z[nr].n, v = Z[nr].vardas; LN = n > 0 && n < 99 ? n : 0; H.m = LN ? md(LN) : '';
  if (LN && v === 'Prisimeni?' && !S.ver[LN]) { parinkLaida(LN); Z = zingsniai(); }
  if (v === 'Visa Info gynyba') { S.finL.m = TP.finLygis((liko() - 5 - (laukiaPert() ? TP.PERTRAUKA : 0)) / vaiku(), 1, tempas()); Z = zingsniai(); }
  $('#kas').innerHTML = ''; $('#eiga').innerHTML = nr ? zemelapis() : '';
  M.className = ''; M.style.animation = 'none'; void M.offsetWidth; M.style.animation = '';
  ruoskis(); saugok();
  Z[nr].f();
  if (!n) ikelk(S.eil[0]); else if (LN && /Vertina|Žaidimas/.test(v)) ikelk(S.eil[S.eil.indexOf(LN) + 1]);
}
/* Kitas žaidimas kraunamas iš anksto: kai tik užsidaro ankstesnis (per vertinimą ir priminimą). Gyvas visada tik vienas. */
function ruoskis() {
  if (G > 1) return; let n = 0;
  for (let j = nr; j < Z.length && Z[j].n < 99; j++) if (Z[j].vardas === 'Žaidimas') { n = Z[j].n; break; }
  if (n) ruoskZaidima(n); else ismeskZaidima();
}
const zemelapis = () => { const n = Z[nr].n, j = S.eil.indexOf(n); return S.eil.map((p, i) => `<i class="${p === n ? 'on' : n === 99 || i < j ? 'buvo' : ''}">${n === 99 || i < j ? '✓' : p}</i>`).join('') + `<i class="${n === 99 ? 'on' : ''}">💬</i>`; };
const toliau = (n = 1) => rodyk(nr + n);
const gyvas = () => { const k = karta; return () => k === karta; };
$('#app').addEventListener('click', e => { if (laik() - kada < 350) { e.stopPropagation(); e.preventDefault(); } }, true);   // dvigubas spustelėjimas neperšoka ekrano

const eil = (k, tag = 'h1', cls = '') => `<div class="eil" data-e="${k}"><${tag} class="${cls}">${esc(txt(k))}</${tag}>${spk(k)}</div>`;
const mygt = (id, k, pries = '', po = '', cls = '', dis = false) => `<span class="su" data-e="${k}"><button class="btn ${cls}" id="${id}" ${dis ? 'disabled' : ''}>${pries}${esc(txt(k))}${po}</button>${spk(k)}</span>`;
const mToliau = dis => mygt('ok', 'toliau', '', ' ➜', '', dis);

/* ═══ Pagalbininkai pamokų failams (h) — žr. KONTRAKTAS.md ═══ */
const H = {
  m: '',                                                                  // 'media/pN/'
  img: (f, alt, c = '') => `<img class="pilnas ${c}" src="${H.m}${f}" alt="${alt}">`,
  bb: (x, y, w, h, t, k = '') => `<div class="burb ${k}" style="left:${x}%;top:${y}%;width:${w}%;height:${h}%"><span>${t}</span></div>`,
  eil,
  klaida: k => eil(k, 'div', 'klaida' + (txt(k).length > 64 ? ' ilga' : '')),                       // ilgas sakinys – dvi eilutės
  antr: (k, st = '') => `<div class="antr uz" style="${st}">${eil(k, 'div')}</div>`,
  sakyk,
  veliau: (ms, f) => { const g = gyvas(); laikm.push(po(() => g() && f(), ms * .3)); },
  vienas: () => false
};

/* ─── pradžia ─── */
function start() {
  M.innerHTML = `${eil('kviet')}<div class="pora"><span>🧒</span><span>🧒</span><span>⭐</span></div><div class="apacia">${mygt('ok', 'pradedam', '▶ ')}</div>`;
  $('#ok').onclick = () => { cakt(); einam(); };
  sakyk('kviet');
}
function einam() { S.prad = laik(); [S.fin, S.kur] = pabaigosLaikas(); if (liko() < 20) return baik(); toliau(); }

/* ─── ekranai, kurie patys eina toliau ─── */
function patsToliau(raktai, ms) {
  const g = gyvas(), eik = () => { if (g()) toliau(); }; let t = 0;
  Promise.all([sakyk(...raktai), new Promise(r => { t = po(r, ms); })]).then(([visa]) => po(eik, visa ? 150 : 2000));
  M.onclick = e => { if (laik() - kada > 400 && !e.target.closest('.spk')) eik(); };
  valyk = () => { clearTimeout(t); M.onclick = null; };
}
const vardas = n => () => {
  const k = 'pam:' + n;
  M.innerHTML = `<div class="nrp">${n} pamoka</div><img class="vpv" src="${E(k).p}" alt="">${eil(k)}`;
  patsToliau([k], 2600);
};

/* ─── prisimeni? Vienas ekranas: klausimas → istorija, didžioji klaida, ką darėm patys ─── */
const antraste = n => { $('#kas').innerHTML = `<span class="eil" data-e="pam:${n}"><span>${n}. ${esc(P(n).pavadinimas)}</span>${spk('pam:' + n)}</span>`; };
const ikelta = {};
function ikelk(n) {                             // kitos pamokos paveikslai įkeliami iš anksto, kad lėtame kompiuteryje neatsirastų vėluodami
  if (!n || ikelta[n]) return; const b = ikelta[n] = document.createElement('div'), [l0, m0] = [LN, H.m]; LN = n; H.m = md(n);
  const h = { ...H, sakyk: () => Promise.resolve(false), veliau: () => {} };
  try { P(n).KADRAI(h).forEach(k => { const a = document.createElement('div'); a.innerHTML = k.kadras(); const d = document.createElement('div'); d.innerHTML = a.innerHTML; b.append(a, d); k.ats(d, document.createElement('div'), () => false); }); } catch (e) {}
  for (const u of Object.values(P(n).UZD)) u.v.forEach(([, e]) => { if (/^media/.test(e)) { const i = new Image(); i.src = e; b.append(i); } });
  for (const x of Object.values(P(n).T)) { const f = BALSAI[x.t]; if (f) fetch('media/balsas/' + f + '.mp3').catch(() => {}); }          // balsai iš anksto
  for (const k of ['pam:' + n, ...(P(n).zaidimas ? ['zai:' + n] : [])]) { const i = new Image(); i.src = E(k).p; b.append(i); }
  LN = l0; H.m = m0;
}
function atskleisk(n, i, kd) {                  // pamokos kadras nusipiešia pats; jo eilutę pasiimam, o sako ją variklis
  const x = { k: '', html: '' }, pz = document.createElement('div');
  const h = { ...H, sakyk: k => { if (!x.k) { x.k = k; x.html = pz.innerHTML; } return Promise.resolve(true); } }, B1 = P(n).KADRAI(h)[i];
  kd.className = 'kadras' + (B1.zal ? ' zal' : ''); B1.ats(kd, pz, gyvas());
  return x;
}
/* Užduotis: pora renkasi vieną iš trijų. Klaida nieko nekainuoja: kortelė užgęsta ir tariamasi iš naujo; ilgai delsiant viena klaidinga užgęsta pati. */
let vieta = -1, teisK = '';
const prim = (n, l) => async () => {
  const g = gyvas(); antraste(n);
  if (l === 'pilna') { await uzduotis(n, 'a', g); if (!g()) return; await new Promise(r => po(r, 900)); if (!g()) return; }
  await uzduotis(n, 'b', g); if (!g()) return;
  $('#vg').innerHTML = arZ(n) ? mygt('ok', 'zaidK', '🎮 ') : mToliau(); $('#ok').onclick = () => toliau();
};
const uzduotis = (n, r, g) => new Promise(gata => {
  const u = P(n).UZD[r], K1 = P(n).KADRAI(H)[u.i], kl = 'u' + r, zod = u.kl.includes('___'), tark = zod ? 'tarkitZ' : 'tarkitP';
  let v; do { v = Math.random() * 3 | 0; } while (v === vieta); vieta = v;                          // teisingas niekada ne toje pačioje vietoje iš eilės
  const kitos = Math.random() < .5 ? [1, 2] : [2, 1], eile = [0, 1, 2].map(i => i === v ? 0 : kitos.shift());
  const sak = esc(u.kl).replace('___', '<b class="tarpas">?</b>');
  teisK = kl + 0;
  M.innerHTML = `<div class="uzd"><div class="kadras ${K1.zal ? 'zal' : ''}">${u.k ? `<img class="pilnas" src="${u.k}" alt="">` : K1.kadras()}</div><div class="eil" data-e="${kl}"><div class="${/^Didžioji/.test(u.kl) ? 'klaida' + (u.kl.length > 64 ? ' ilga' : '') : 'ukl' + (u.kl.length > 50 ? ' ilga' : '')}">${sak}</div>${spk(kl)}</div>
    <div class="tark" id="tark">${eil(tark, 'div')}</div><div class="zod laukia">${eile.map(i => korta(kl + i)).join('')}</div></div>`;
  const kort = M.querySelector('.zod'), klaidingos = () => [...kort.querySelectorAll('.pick')].filter(b => b.dataset.k !== teisK && !b.disabled);
  let jau = false;
  laikm.push(po(() => g() && kort.classList.remove('laukia'), 2000),                                // pirma pasikalba, tada spaudžia
    po(() => { if (g() && !jau && klaidingos().length === 2) klaidingos()[0].disabled = true; }, 25000),
    po(() => { if (g() && !jau) kort.querySelector(`[data-k="${teisK}"]`).classList.add('mirksi'); }, 45000));
  kort.querySelectorAll('.pick').forEach(b => b.onclick = async () => {
    if (jau || b.disabled || kort.classList.contains('laukia')) return; cakt();
    if (b.dataset.k !== teisK) { b.classList.add('ne'); b.disabled = true; $('#tark').innerHTML = eil('darK', 'div'); sakyk('darK'); return; }
    jau = true; tylos(); b.setAttribute('aria-pressed', 'true'); const t = M.querySelector('.tarpas'); if (t) { t.textContent = txt(teisK); t.classList.add('yra'); }
    await new Promise(r => po(r, 1100)); if (!g()) return;
    M.innerHTML = `<div class="trys viena"><div class="dalis on"><div></div><div class="po"></div></div></div><div class="apacia" id="vg"></div>`;
    const d = M.querySelector('.dalis'), x = atskleisk(n, u.i, d.firstChild); d.lastChild.innerHTML = x.html;
    if (r === 'b') gata();                                                                          // po didžiosios klaidos mygtukas matomas iš karto
    await Promise.all([sakyk(x.k), new Promise(r => po(r, Math.min(5500, trukme(x.k) * 1000 + 500)))]); gata();
  });
  sakyk(kl, tark, ...eile.map(i => kl + i));                                                        // ir visi trys variantai – neskaitantiems; paspaudus nutyla
});

/* ─── vertinimas: vienas ekranas, bendras poros atsakymas ─── */
const ZVG = '<svg viewBox="-60 -60 120 120" aria-hidden="true"><path d="M0-52 15-17 52-14 24 11 33 47 0 27-33 47-24 11-52-14-15-17Z"/></svg>';
const korta = k => { const e = E(k); return `<div class="kort" data-e="${k}"><button class="pick" data-k="${k}" aria-pressed="false"><span class="e">${e.p ? `<img src="${e.p}" alt="">` : e.e}</span><span class="z">${esc(e.t)}</span></button>${spk(k)}</div>`; };
const vertink = (c, l) => () => {
  const n = LN, x = ivert(c, n), z = !!P(n).zaidimas, zo = l === 'pilna'; let pask = ''; antraste(n);
  const E2 = [['p', 'pam:' + n, 'zvP', 'nebuvau', 'pz', 'neb'], ...(z ? [['z', 'zai:' + n, 'zvZ', 'nezaid', 'zz', 'nez']] : [])];
  M.innerHTML = `<div class="vert ${zo ? 'su' : ''} ${z ? '' : 'viena'}">${E2.map(([r, k, kl, ne]) => `<div class="ve" id="v${r}"><img class="pv" src="${E(k).p}" alt=""><div class="vv"><div class="eil kl" data-e="${kl}"><span>${r === 'z' ? '🎮 ' : ''}${esc(E(k).t)}</span>${spk(kl)}</div><div class="zv">${[1, 2, 3, 4, 5].map(i => `<button data-n="${i}" aria-label="${i} ${i === 1 ? 'žvaigždutė' : 'žvaigždutės'}: ${T['z' + i].t.toLowerCase()}">${ZVG}</button>`).join('')}</div></div><button class="btn pilkas ne" aria-pressed="false">${esc(T[ne].t)}</button></div>`).join('')}
    ${zo ? `<div class="vz">${eil('zoP', 'div')}<div class="zod">${ZODZIAI.map(korta).join('')}</div></div>` : ''}</div><div class="apacia">${mToliau(true)}</div>`;
  const pies = () => {
    for (const [r, , , , zv, ne] of E2) { const e = $('#v' + r); e.querySelectorAll('.zv button').forEach(b => b.classList.toggle('on', +b.dataset.n <= x[zv])); e.querySelector('.ne').setAttribute('aria-pressed', x[ne]); }
    if (zo) M.querySelectorAll('.pick').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === x.zodis));
    const truksta = !(x.pz || x.neb) ? 'zvP' : z && !(x.zz || x.nez) ? 'zvZ' : zo && !x.zodis && !x.neb ? 'zoP' : '';   // ko dar nepadaryta — tą ir pasako, ir paryškina
    M.querySelectorAll('.ve,.vz').forEach(e => e.classList.toggle('dabar', !!truksta && !!e.querySelector(`[data-e="${truksta}"]`)));
    $('#ok').disabled = !!truksta; if (truksta !== pask) truksta ? sakyk(truksta) : tylos(); pask = truksta; siuskPamoka(c, n, true); saugok();
  };
  for (const [r, , , , zv, ne] of E2) {
    $('#v' + r).querySelectorAll('.zv button').forEach(b => b.onclick = () => { x[zv] = +b.dataset.n; x[ne] = false; cakt(); pies(); });
    $('#v' + r).querySelector('.ne').onclick = () => { x[ne] = !x[ne]; x[zv] = 0; if (x.neb) x.zodis = null; cakt(); pies(); };
  }
  M.querySelectorAll('.pick').forEach(b => b.onclick = () => { x.zodis = b.dataset.k; cakt(); pies(); });
  $('#ok').onclick = () => { siuskPamoka(c, n); toliau(); };
  pies();
};

/* ─── eilutės duomenų bazei (bcjr-duomenys): be vardų, sesija — atsitiktinis numeris ─── */
function siuskPamoka(c, n, nebaigta = false) {
  const x = D[c].p[n], r = c + n, kas = x && [x.pz, x.zz, x.zodis, x.neb, x.nez].join();
  if (!x || (!S.siusta[r] && !(x.pz || x.zz || x.neb || x.nez))) return;
  if (S.siusta[r] === kas && (nebaigta || (S.baig = S.baig || {})[r] === kas)) return;             // po kiekvieno paspaudimo, bet tos pačios nuomonės nekartojam
  S.siusta[r] = kas; if (!nebaigta) (S.baig = S.baig || {})[r] = kas; S.zn = (S.zn || 0) + 1;
  const dabar = Z[nr] && Z[nr].n === n ? (laik() - kada) / 1000 : 0;
  DUOMENYS.siusk({ sesija: S.sesija, tipas: 'pamoka', pamoka: n, pamokos_zv: x.pz || null, zaidimo_zv: x.zz || null, zodis: x.zodis, nebuvo: x.neb, nezaide: x.nez, laida: S.ver[n] || 'pilna', sekundes: Math.max(0, Math.min(3600, Math.round((S.sek[n] || 0) + dabar))), zingsnis: S.zn, nebaigta });
}
function siuskZinute(c, nebaigta = false) {
  const z = D[c].zinute; if (!z || S.siusta['z' + c]) return; S.siusta['z' + c] = 1;
  DUOMENYS.siusk({ sesija: S.sesija, tipas: 'zinute', patiko: rinko(z).join(',') || null, kodel: z.kodel || null, noriu: z.nor || null, savo_zodziai: z.sava || null, sekundes: Math.max(0, Math.min(3600, Math.round((laik() - S.prad) / 1000))), nebaigta });
}
/* laikas baigėsi: viskas, kas jau paspausta, lieka; ramiai į padėkos ekraną */
function baik() {
  if (baigta) return;
  const t = nr > 0; S.eil.forEach(n => siuskPamoka('m', n, true)); siuskZinute('m', true);
  uzdaryk(); rodyk(1e9); if (t) sakyk('laikas', 'aciu');
}
setInterval(() => { if (S.fin && nr > 0 && !baigta && liko() <= 0) baik(); }, Math.max(60, 500 / G));

/* ─── judesio pertrauka: visi kompiuteriai sustoja tą pačią minutę (pabaiga − KONFIG.pertrauka_liko_min) ir rodo į didelį ekraną (Gabrielius 2026-12-17).
   „Tęsiam“ atsiranda po KONFIG.pertrauka_sek; pats puslapis netęsia. Grįžtam ten, kur sustojom; žaidimas, žaistas > 30 s, nekartojamas.
   Sustoja VISI: ir vėlai pradėję, ir jau baigę, ir dar nepaspaudę „Pradedam“ (Gabrielius 2026-12-18: 12-18 pertraukos nebuvo, nes visi pradėjo 13:21, o ji buvo 13:20). ─── */
const pertKada = () => {                      // dar nepradėjus pabaigą sako tvarkaraštis; ne pamokos metu – niekada
  let f = S.fin; if (!f) { const [t, k] = pabaigosLaikas(); f = k === 'tvarkaraštis' ? t : 0; }
  return f ? f - K.pertrauka_liko_min * 60000 : Infinity;
};
const laukiaPert = () => !S.pertBuvo && laik() < pertKada();
function pertrauka(nuo = laik()) {
  const i = Z[nr].vardas === 'Žaidimas' && frPr && laik() - frPr > 30000 ? nr + 1 : nr;
  pamatuok(); S.pertBuvo = true; S.pert = { i, nuo }; uzdaryk(); rodykPertrauka();
}
function rodykPertrauka() {
  tylos(); if (valyk) { const f = valyk; valyk = null; f(); }
  laikm.splice(0).forEach(clearTimeout); karta++; kada = laik(); M.className = ''; $('#kas').innerHTML = ''; $('#eiga').innerHTML = zemelapis(); saugok();
  M.innerHTML = `<div class="pertr"><img src="media/bendra/klaidas.webp" alt="Klaidas"><div>${eil('pertr')}${eil('ekranas', 'div')}<div class="didelis" aria-hidden="true">👀 📺</div></div></div><div class="apacia" id="pa"></div>`;
  const g = gyvas(), i = S.pert.i;
  laikm.push(po(() => { if (!g()) return; $('#pa').innerHTML = mygt('tes', 'tesiam', '▶ '); $('#tes').onclick = () => { cakt(); rodyk(i); }; }, Math.max(0, K.pertrauka_sek * 1000 - (laik() - S.pert.nuo))));
  if (baigta || !nr) laikm.push(po(() => g() && rodyk(i), 3 * 60000));                                  // baigusi pora galėjo nueiti: ekranas grįžta pats
  sakyk('pertr', 'ekranas');
}
setInterval(() => { if (S.pertBuvo) return; const p = pertKada(), t = laik(); if (t >= p && t < p + K.pertrauka_sek * 1000) pertrauka(p); }, Math.max(60, 250 / G));   // „Tęsiam“ visur atsiranda tą pačią akimirką

/* ─── priminimas prieš žaidimą (Gabrielius 2026-12-18): pirštas spaudžia 1 – Mistė pašoka žemai, spaudžia 2 – aukščiau; du kartus. Pirštas, sprite'ai ir šuolio fizika – iš tools/mr-intro/tutorial.block.html ir miste-runner.html ─── */
function rodykPriminima(raktas, sek) {
  const D = document.createElement('div'); D.id = 'prim'; D.innerHTML = eil(raktas) + '<canvas></canvas>'; B.append(D);
  const cv = D.querySelector('canvas'), cx = cv.getContext('2d'), t0 = laik();
  const GY = 282, ST = 32, GR = 1260, MX = 160, MH = 32, RX = 118, ly = k => GY - (k + 1) * ST;            // kaip žaidime
  const KUN = ['...####...', '..######..', '..##.###..', '..######..', '...####...', '....##....', '..######..', '.########.', '#..####..#', '#..####..#', '...####...'];
  const SPR = { b1: KUN.concat(['..###.##..', '..##...##.', '.##.....#.', '.#.......#', '##........']), b2: KUN.concat(['..##.###..', '.##...##..', '.#.....##.', '#.......#.', '........##']), s: KUN.concat(['..##..##..', '.##....##.', '.##....##.', '..........', '..........']) };
  const RANKA = ['.....##........', '....#nn#.......', '....#oo#.......', '....#oo#.......', '....#oo#.......', '....#oo####....', '....#oo#oo###..', '.##.#oo#oo#oo#.', '#oo##oo#oo#oo##', '#ooo#oooooooo#.', '.#ooooooooooo#.', '.#ooooooooooo#.', '..#ooooooooo#..', '..#ooooooooo#..', '...#########...', '...#sssssss#...', '...#sssssss#...', '...#########...'];
  const INK = '#535353', MUT = '#8f8f8f', GUI = '#c9c9c9', BG = '#f7f7f7', ZAL = '#3e9b4f', ZAL2 = '#2a6e37', GELT = '#FFC53D';
  const SP = [[1.05, 1], [2.65, 2], [4.45, 1], [6.05, 2]];                                                       // [kada spaudžia, kurį klavišą] (8 s laiko juostoje)
  const PR = [[0, 1, 1.7], [.2, 1, 1.7], [.65, 1, .2], [.95, 1, .2], [1.05, 1, -.1], [1.45, 1, -.1], [1.7, 1, .2], [2.1, 1, .2], [2.5, 2, .2], [2.65, 2, -.1], [3.05, 2, -.1], [3.3, 2, .2], [3.9, 2, .2], [4.3, 1, .2], [4.45, 1, -.1], [4.85, 1, -.1], [5.1, 1, .2], [5.6, 1, .2], [5.95, 2, .2], [6.05, 2, -.1], [6.45, 2, -.1], [6.7, 2, .2], [7.2, 2, .2], [7.7, 2, 1.7], [9, 2, 1.7]];   // piršto [laikas, klavišas, aukštis]: spaudžia ir palaiko ~.4 s
  const sm = x => x * x * (3 - 2 * x), v0 = k => Math.sqrt(2 * GR * k * ST);
  const fingeris = t => { let i = 1; while (i < PR.length - 1 && PR[i][0] < t) i++; const a = PR[i - 1], b = PR[i], u = sm(Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0] || 1)))); return { k: a[1] + (b[1] - a[1]) * u, o: a[2] + (b[2] - a[2]) * u }; };
  const piesk = () => {
    const DPR = devicePixelRatio || 1, W = innerWidth, H = innerHeight; if (cv.width !== Math.round(W * DPR) || cv.height !== Math.round(H * DPR)) { cv.width = Math.round(W * DPR); cv.height = Math.round(H * DPR); }
    const t = (typeof window.__primT === 'number' ? window.__primT : (laik() - t0) / 1000) * 8 / sek;            // __primT – tik bandymams (kadras sustabdomas)
    cx.setTransform(DPR, 0, 0, DPR, 0, 0); cx.imageSmoothingEnabled = false; cx.fillStyle = BG; cx.fillRect(0, 0, W, H);
    const y0 = ly(5) - 8, y1 = GY + 16, x0 = RX - 60, x1 = MX + 300, hpx = .53 * H, k = Math.min(hpx / (y1 - y0), W * .94 / (x1 - x0));
    const ox = Math.round(W / 2 - (x0 + x1) / 2 * k), oy = Math.round(.15 * H + (hpx - (y1 - y0) * k) / 2 - y0 * k), X = x => Math.round(ox + x * k), Y = y => Math.round(oy + y * k), lw = Math.max(2, Math.round(k * 2));
    let sok = null; for (const [pt, kk] of SP) if (t >= pt + .05) sok = { k: kk, d: t - pt - .05, pt };             // paskutinis šuolis
    let kojos = GY, lent = 0, ap = null;
    if (sok) { const h = v0(sok.k) * sok.d - .5 * GR * sok.d * sok.d, tap = v0(sok.k) / GR; if (h > 0) kojos = GY - h; if (sok.d >= tap && sok.d < tap + 1.1) ap = { k: sok.k, a: sok.d - tap }; }
    for (let j = 1; j <= 5; j++) {                                                                               // pagalbinės linijos
      const y = Y(ly(j) + 1), on = ap && ap.k === j;
      if (on) { cx.fillStyle = ZAL; cx.fillRect(X(RX + 2), y - lw, X(x1) - X(RX + 2), lw * 2); }
      else { cx.fillStyle = GUI; const d = Math.max(2, Math.round(k * 2)); for (let x = X(RX + 2); x < X(x1); x += d * 3) cx.fillRect(x, y - lw / 2, d, lw); }
    }
    cx.fillStyle = MUT; cx.fillRect(X(RX), Y(ly(5) - 6), lw, Y(GY) - Y(ly(5) - 6));
    const ns = Math.round(Math.min(28 * k / 2, (Y(ly(1)) - Y(ly(2))) * .8));
    for (let j = 1; j <= 5; j++) { const on = ap && ap.k === j, p = on ? 1 + .35 * Math.max(0, 1 - ap.a / .5) : 1, yy = Y(ly(j)); cx.fillStyle = MUT; cx.fillRect(X(RX - 6), yy, X(RX + 2) - X(RX - 6), lw);
      cx.font = '900 ' + Math.round(ns * p) + 'px Consolas,"Courier New",monospace'; cx.textAlign = 'right'; cx.textBaseline = 'middle'; cx.fillStyle = on ? ZAL : INK; cx.fillText(j, X(RX - 12), yy + lw / 2); }
    cx.fillStyle = INK; cx.fillRect(0, Y(GY), W, lw); cx.fillStyle = MUT;                                      // žemė su bėgančiais akmenukais
    for (let i = 0; i < 26; i++) { const x = (((i * 97 + 31) % 440 - t * 160) % 440 + 440) % 440; cx.fillRect(X(x0 + x), Y(GY + 6 + i % 9), Math.round((2 + i % 5) * k), lw); }
    const sp = !sok || kojos >= GY ? ((Math.floor(t * 8) % 2) ? SPR.b2 : SPR.b1) : SPR.s;                         // Mistė
    cx.fillStyle = INK; sp.forEach((r, ri) => { for (let c = 0; c < r.length; c++) if (r[c] === '#') { const x = X(MX + c * 2), y = Y(kojos - MH + ri * 2); cx.fillRect(x, y, X(MX + c * 2 + 2) - x, Y(kojos - MH + ri * 2 + 2) - y); } });
    const bh = Math.round(.2 * H), bw = Math.min(bh, Math.round(.15 * W)), gap = Math.round(.028 * W), x00 = Math.round(W / 2 - (5 * bw + 4 * gap) / 2), by = Math.round(.71 * H);   // klavišai 1–5
    for (let j = 1; j <= 5; j++) {
      const pa = SP.find(([pt, kk]) => kk === j && t >= pt && t < pt + .8), nu = pa && t < pa[0] + .4, bd = Math.max(3, Math.round(bw * .045)), dp = Math.max(4, Math.round(bw * .07)), dy = nu ? dp - bd : 0, x = x00 + (j - 1) * (bw + gap), y = by;
      cx.fillStyle = pa ? ZAL2 : MUT; cx.fillRect(x, y + dy, bw, bw - dy); cx.fillStyle = pa ? GELT : BG; cx.fillRect(x + bd, y + dy + bd, bw - 2 * bd, bw - dy - bd - (nu ? bd : dp));
      cx.font = '900 ' + Math.round(bw * .5) + 'px Consolas,"Courier New",monospace'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillStyle = INK; cx.fillText(j, x + bw / 2, y + dy + (bw - dp) / 2 + bd / 2);
    }
    const f = fingeris(t), u = Math.max(2, Math.round(bw / 18)), tx = x00 + (f.k - 1) * (bw + gap) + bw / 2, ty = by + bw * .88 + f.o * bw, ox2 = Math.round(tx - 5.5 * u), oy2 = Math.round(ty), col = { '#': INK, o: '#dcdcdc', s: MUT, n: BG };
    if (f.o < 1.5) RANKA.forEach((r, ri) => { for (let c = 0; c < r.length; c++) { const q = col[r[c]]; if (q) { cx.fillStyle = q; cx.fillRect(ox2 + c * u, oy2 + ri * u, u, u); } } });
  };
  piesk(); const iv = setInterval(piesk, 20);
  return () => { clearInterval(iv); D.remove(); };
}

/* ─── žaidimas ─── */
let frPr = 0;                                // kada pradėtas dabartinis žaidimas
let fr = null, frN = 0, frOk = false, frLaukia = null, frZaid = null;
function ruoskZaidima(n) { if (frN === n) return; ismeskZaidima(); frN = n; fr = document.createElement('iframe'); fr.title = P(n).zaidimas.pavadinimas; fr.allow = 'autoplay'; fr.src = P(n).zaidimas.failas; $('#zaid').append(fr); }
function ismeskZaidima() { $('#zaid').classList.remove('matosi'); if (fr) fr.remove(); fr = null; frN = 0; frOk = false; frLaukia = frZaid = null; }
addEventListener('message', e => {
  if (!fr || e.source !== fr.contentWindow) return;
  if (e.data === 'pasiruoses') { frOk = true; if (frLaukia) frLaukia(); }
  if (e.data === 'zaidziam' && frZaid) frZaid();
  if (e.data === 'meniu') meniu();
});
const zaisk = () => () => {
  const L = P(LN).zaidimas, SK = 60, ln = LN, g = gyvas(), t00 = performance.now(); let t0 = 0, iv = 0, tt = 0, bg = false, kt = false, ats = 0, pt = 0, nuimkPr = null; frPr = 0;
  const pr = L.priminimas && L.kvietimas ? L.priminimas : null; let priOk = !pr;       // priminimas (pirštas spaudžia 1, 2) rodomas prieš 60 s; kol rodomas, laikas nebėga
  $('#eiga').innerHTML = '';
  M.innerHTML = `<div class="zjuosta"><span id="kz" class="eil"><span>${esc(L.pavadinimas)}</span></span><div class="laikas"><i></i></div><span class="sek" id="sk" role="timer" aria-label="Liko sekundžių">${SK}</span>${L.kvietimas ? spk(L.kvietimas) : ''}</div>`;
  const nuimk = () => document.querySelectorAll('.toast').forEach(x => x.remove());
  const toast = (h, cls, ms) => { nuimk(); const d = document.createElement('div'); d.className = 'toast ' + cls; d.innerHTML = h; B.append(d); if (ms) po(() => d.remove(), ms); };
  const gana = () => {
    if (bg) return; bg = true; clearInterval(iv); if (fr && frOk) fr.contentWindow.postMessage('stop', '*'); $('#zaid').style.pointerEvents = 'none'; $('#sk').textContent = 0;
    toast('Laikas!<br>Einam toliau!', 'n', 0); sakyk('laikas'); tt = po(() => g() && toliau(), 2300);
  };
  frZaid = () => {
    if (t0) return; t0 = frPr = laik(); (window.__ikiZaidimo = window.__ikiZaidimo || {})[ln] = Math.round(performance.now() - t00);
    iv = setInterval(() => {
      const l = SK - (laik() - t0) / 1000; $('#sk').textContent = Math.max(0, Math.ceil(l)); M.querySelector('.laikas i').style.width = Math.max(0, l / SK * 100) + '%';
      if (!kt && l <= SK / 2) { kt = true; toast('🔁 Apsikeiskit!', 'mm', 2200); if (turi('keiskit')) sakyk('keiskit'); }   // pelę perima draugas
      if (l <= 0) gana();
    }, 200 / G);
  };
  const nuimPr = () => { if (nuimkPr) nuimkPr(); nuimkPr = null; };
  const startas = () => {                                         // priminimas baigėsi (arba jo nėra) – žaidimo nuo čia laukiam kaip anksčiau
    priOk = true;
    frLaukia = () => { nuimPr(); $('#zaid').classList.add('matosi'); fr.contentWindow.postMessage('zaisti', '*'); fr.focus(); if (L.kvietimas && !pr) sakyk(L.kvietimas); };
    if (G > 1) po(() => g() && (nuimPr(), frZaid()), 1500); else if (frOk) frLaukia();
    ats = G > 1 ? 0 : setTimeout(() => { if (!t0) { (window.__beAtsako = window.__beAtsako || []).push(ln); nuimPr(); $('#zaid').classList.add('matosi'); if (frZaid) frZaid(); } }, 15000);   // jei žaidimas neatsilieptų, laikas vis tiek eina ir pora neįstringa
  };
  if (pr) { nuimkPr = rodykPriminima(L.kvietimas, pr.sek || 8); sakyk(L.kvietimas); pt = po(() => g() && startas(), (pr.sek || 8) * 1000); } else startas();
  const fok = () => setTimeout(() => { if (g() && fr && priOk && $('#lang').hidden) fr.focus(); }, 0); document.addEventListener('click', fok); addEventListener('focus', fok);   // po spustelėjimo juostoje klavišai vėl eina į žaidimą
  valyk = () => { document.removeEventListener('click', fok); removeEventListener('focus', fok); clearInterval(iv); clearTimeout(tt); clearTimeout(ats); clearTimeout(pt); nuimPr(); nuimk(); $('#zaid').style.pointerEvents = ''; ismeskZaidima(); };
};

/* ─── viena žinutė apie visą Info gynybą ─── */
function visa() {
  M.innerHTML = `<div class="vpvs">${N.pamokos.map(n => `<img src="${E('pam:' + n).p}" alt="">`).join('')}</div>${eil('visos')}${eil('visa', 'div')}`;
  patsToliau(['visos', 'visa'], 3200);
}
const Zn = c => D[c].zinute || (D[c].zinute = { kas: '', kodel: '', nor: '', sava: '' });
const rinko = z => z.kas.split(',').filter(k => /^(pam|zai):\d/.test(k));      // pasirinkti mėgstamiausi
const kas = c => () => {                       // siūlom tik tai, ką pora įvertino; rinktis galima kelis (Gabrielius 2026-12-18), z.kas – „zai:4,pam:7“
  const mat = (n, ko) => { const x = D[c].p[n]; return x && (ko === 'pamoka' ? x.pz : x.zz); };
  let r = N.pamokos.flatMap(n => [...(mat(n, 'pamoka') ? ['pam:' + n] : []), ...(mat(n, 'zaidimas') ? ['zai:' + n] : [])]);
  if (!r.length) r = N.pamokos.flatMap(n => ['pam:' + n, ...(P(n).zaidimas ? ['zai:' + n] : [])]);      // nieko neįvertino – siūlom viską (be „niekas“, Gabrielius 2026-12-18)
  const st = r.length <= 4 ? r.length : r.length <= 12 ? 4 : 5, ei = Math.ceil(r.length / st), sel = new Set(D[c].zinute ? rinko(D[c].zinute).filter(k => r.includes(k)) : []);
  M.innerHTML = eil('kasPatiko') + `<div class="neviena">${T.neViena.t}</div>` + `<div class="megst" style="--st:${st};--ei:${ei}">${r.map(k => { const e = E(k); return `<button class="mg" data-k="${k}" data-e="${k}" aria-pressed="false">${e.p ? `<img src="${e.p}" alt="">` : `<span class="e">${e.e}</span>`}${k.startsWith('zai') ? '<span class="zb">🎮</span>' : ''}<span class="z${st > 4 && e.t.length > 16 ? ' il' : ''}">${esc(e.t)}</span></button>`; }).join('')}</div><div class="apacia">${mToliau(true)}</div>`;
  const zym = () => { M.querySelectorAll('.mg').forEach(x => x.setAttribute('aria-pressed', sel.has(x.dataset.k))); $('#ok').disabled = !sel.size; };
  M.querySelectorAll('.mg').forEach(b => b.onclick = () => {
    const k = b.dataset.k; cakt(); if (!sel.delete(k)) sel.add(k);
    if (sel.size) Zn(c).kas = r.filter(x => sel.has(x)).join(','); else D[c].zinute = null; saugok(); zym();          // išsaugom iškart: baigsis laikas – pasirinkimas liks
  });
  $('#ok').onclick = () => { Zn(c).kodel = ''; gale(c, 1); };
  zym(); sakyk('kasPatiko');                    // balsu tik klausimas (Gabrielius 2026-12-18)
};
const gale = (c, y) => { if ((S.finL[c] || 3) === y) siuskZinute(c); toliau(); };   // paskutinis šio vaiko žingsnis
function rinktis(c, kl, kortos, gauk) {
  const g = gyvas(); let jau = false;
  M.innerHTML = eil(kl) + `<div class="zod">${kortos.map(korta).join('')}</div>`;
  M.querySelectorAll('.pick').forEach(b => b.onclick = () => { if (jau) return; jau = true; b.setAttribute('aria-pressed', 'true'); cakt(); tylos(); gauk(b.dataset.k); po(() => g() && (kl === 'noreciau' ? gale(c, 2) : toliau()), 450); });
  sakyk(kl, ...kortos);
}
const kodel = c => () => rinktis(c, 'kodel', ['rJuok', 'rDaug', 'rIsm', 'rDra'], k => { Zn(c).kodel = k; });
const nor = c => () => rinktis(c, 'noreciau', ['nZai', 'nKla', 'nVid', 'nJud', 'nDra'], k => { Zn(c).nor = k; });
const vienodi = k => { const L = P(k.slice(4)); return !!L.zaidimas && L.zaidimas.pavadinimas === L.pavadinimas; };                 // pamoka ir jos žaidimas tuo pačiu vardu (7, 9, 11)
const beKartojimo = m => m.filter(k => !(k.startsWith('zai') && vienodi(k) && m.includes('pam:' + k.slice(4))));
function sakinys(z) {
  const m = rinko(z), v = m.length < 2 ? [] : beKartojimo(m).map(k => { const t = `„${E(k).t}“`; return !vienodi(k) ? t : k.startsWith('pam') && m.includes('zai:' + k.slice(4)) ? t + ' (pamoka ir žaidimas)' : (k.startsWith('zai') ? 'žaidimas ' : 'pamoka ') + t; });
  const a = v.length ? `Mums labiausiai patiko ${v.slice(0, -1).join(', ')}${v.length > 1 ? ' ir ' : ''}${v[v.length - 1]}` : m.length ? `Mums labiausiai patiko ${m[0].startsWith('zai') ? 'žaidimas' : 'pamoka'} „${E(m[0]).t}“` : '';
  return (a && a + (T[z.kodel] ? `, ${T[z.kodel].s}.` : '.')) + (z.nor ? ` Norim daugiau ${T[z.nor].t}.` : '');
}
const zinute = c => () => {
  const z = Zn(c), be = false, sk = sakinys(z), keli = rinko(z);
  M.innerHTML = eil('zinute') + `<div class="zin${sk.length > 260 ? ' ilga2' : sk.length > 150 ? ' ilga' : ''}"><p>${esc(sk)}</p><button class="spk ${be ? 'be' : ''}" id="kl" aria-label="Klausyk žinutės" title="${be ? 'Įrašo dar nėra' : 'Klausyk'}">🔊</button></div>
    <div class="apacia">${mygt('kei', 'keisti', '↺ ', '', 'pilkas')}${mygt('ok', 'tinka', '✔ ')}</div>`;
  const skaityk = () => sakyk(...(!keli.length ? [] : keli.length > 1 ? ['=Mums labiausiai patiko', ...beKartojimo(keli)] : ['=Mums labiausiai patiko ' + (keli[0].startsWith('zai') ? 'žaidimas' : 'pamoka'), keli[0]]), ...(T[z.kodel] ? ['=' + T[z.kodel].s] : []), ...(z.nor ? ['=Norim daugiau', z.nor] : []));
  $('#kl').onclick = skaityk; $('#ok').onclick = () => toliau(); $('#kei').onclick = () => toliau(-3);
  sakyk('zinute').then(v => v && skaityk());
};
const rasyk = c => () => {
  const z = Zn(c);
  M.innerHTML = eil('rasyk') + `<textarea id="sava" maxlength="150" spellcheck="false" autocomplete="off" aria-label="Savo žodžiai, be vardo" placeholder="✏️ Rašyk čia"></textarea>${eil('vardo', 'div')}<div class="apacia">${mygt('ok', 'baigiau', '✔ ')}</div>`;
  const sv = $('#sava'); sv.value = z.sava; sv.oninput = () => { z.sava = sv.value.trim().slice(0, 150); saugok(); }; sv.focus();
  $('#ok').onclick = () => gale(c, 3); sakyk('rasyk', 'vardo');
};

/* ─── pabaiga ─── */
const min = x => { const s = Math.round((x || 0) / 1000); return Math.floor(s / 60) + ' min ' + s % 60 + ' s'; };
function isNaujo() { pradek(); kada = 0; nr = 0; rodyk(0); }
function pabaiga() {
  M.innerHTML = `<div class="pab"><img src="media/bendra/aciu.jpg" alt="Baitas"><div class="t">${eil('aciu')}${eil('jega', 'div')}</div></div><div class="apacia">${mygt('isn', 'isnaujo', '↻ ', '', 'pilkas')}</div>`;
  baigta = true; saugok(); const g = gyvas(); $('#isn').onclick = isNaujo; laikm.push(po(() => g() && isNaujo(), 12 * 60000));       // kitai klasei ekranas grįžta į pradžią pats
  sakyk('aciu', 'jega');
}
function mentorius() {
  const v = ['m'], zv = (a, ne, t) => a ? a + ' ★' : ne ? t : '–';
  const lang = (c, n, z) => { const x = D[c].p[n] || {}; return `<td class="${c}">${z ? zv(x.zz, x.nez, 'nežaidė') : zv(x.pz, x.neb, 'nebuvo') + (x.zodis ? ' · ' + T[x.zodis].t : '')}</td>`; };
  langas(`<h2>Šios poros atsakymai</h2><table><tr><th></th>${v.map(c => `<th>Pamoka</th>`).join('')}${v.map(c => `<th>Žaidimas</th>`).join('')}<th>Laida</th><th>Truko</th></tr>
    ${S.eil.map(n => `<tr><th>${n}. ${esc(P(n).pavadinimas)}</th>${v.map(c => lang(c, n)).join('')}${P(n).zaidimas ? v.map(c => lang(c, n, 1)).join('') : `<td colspan="${v.length}" class="nz">${esc(P(n).zaidimoPastaba || 'be žaidimo')}</td>`}<td>${S.ver[n] || '–'}</td><td>${min((S.sek[n] || 0) * 1000)}</td></tr>`).join('')}</table>
    ${v.map(c => { const z = D[c].zinute; return `<p class="past"><b>Žinutė:</b> ${z ? esc(sakinys(z)) + (z.sava ? ' <i>Savo žodžiais: ' + esc(z.sava) + '</i>' : '') : 'žinutės nėra'}</p>`; }).join('')}
    <p class="past">${DUOMENYS.siunciam() ? `Atsakymai siunčiami be vardų. Dar laukia išsiuntimo: ${DUOMENYS.laukia()}.` : 'Siuntimas išjungtas: atsakymai lieka tik šiame kompiuteryje.'}</p>`, 'plat');
}
const uzdaryk = () => { $('#lang').hidden = true; $('#lang').innerHTML = ''; };
function langas(h, cls = '') { const l = $('#lang'); l.innerHTML = `<div class="d ${cls}" role="dialog" aria-modal="true">${h}<button class="x">✖ Uždaryti</button></div>`; l.hidden = false; l.querySelector('.x').onclick = uzdaryk; l.onclick = e => { if (e.target === l) uzdaryk(); }; l.querySelector('.x').focus(); }

/* ─── „test“ — mentoriaus nustatymai ir šuolis į bet kurį žingsnį ─── */
const laikr = ms => { const v = vilnius(ms).s; return String(Math.floor(v / 3600)).padStart(2, '0') + ':' + String(Math.floor(v % 3600 / 60)).padStart(2, '0'); };
function meniu() {
  let p = new Set(N.pamokos), gr = Z[nr].n, nuo = N.nuo, bg = N.baigiam;
  const A = VISOS, b1 = isrink('1-6'), b2 = isrink('7-11');
  const pie = () => {
    const yra = a => a.length > 0 && a.length === p.size && a.every(n => p.has(n)), mg = (d, t, on) => `<button ${d} aria-pressed="${!!on}">${t}</button>`;
    langas(`<h2>Mentoriui</h2>
      <p class="past">${S.fin ? `Baigiam <b>${laikr(S.fin)}</b> (${S.kur}), liko ${Math.max(0, Math.round(liko() / 60))} min. Poros tempas ${tempas().toFixed(2).replace('.', ',')} (1 – įprastas, daugiau – lėčiau).` : 'Pora dar nepradėjo. Pabaigos laikas ateina iš tvarkaraščio.'}</p>
      <div class="nst"><b>Baigiam</b><input id="bgl" placeholder="14:14" maxlength="5" aria-label="Kada baigiam, valandos ir minutės" value="${esc(bg)}"><button class="pr" id="bgok">Nustatyti laiką</button><span></span><button id="ats">Šios poros atsakymai</button></div>
      <h3>Kurias pamokas vertina šis kompiuteris?</h3><div class="nst">${mg('data-v="v"', 'Visas', yra(A))}${mg('data-v="1"', '1–6', yra(b1))}${mg('data-v="2"', '7–11', yra(b2))}<span></span>${A.map(n => mg(`data-p="${n}"`, n, p.has(n))).join('')}</div>
      <h3>Kuri pamoka pirma? Kitos eina ${K.maisyti ? 'atsitiktine tvarka' : 'iš eilės'}.</h3><div class="nst">${mg('data-u="0"', K.maisyti ? 'Atsitiktinė' : 'Nuo pirmos', !nuo)}${[...p].sort((a, b) => a - b).map(n => mg(`data-u="${n}"`, n, nuo === n)).join('')}<span></span><button class="pr" id="taik" ${p.size ? '' : 'disabled'}>Pradėti iš naujo</button></div>
      <h3>Žaidimų pavyzdžiai (60 s)</h3><div class="mn zd">${VISOS.filter(n => P(n).zaidimas && S.eil.includes(n)).map(n => `<button data-zd="${n}"><b>${n}</b> ${esc(P(n).zaidimas.pavadinimas)}</button>`).join('')}</div>
      <h3>Eiti į žingsnį (atsakymai lieka)</h3><div class="nst">${mg('data-g="0"', 'Pradžia', gr === 0)}${S.eil.map(n => mg(`data-g="${n}"`, n, gr === n)).join('')}${mg('data-g="99"', 'Žinutė', gr === 99)}<button id="prt" ${S.fin && nr && !baigta ? '' : 'disabled'}>Pertrauka</button></div>
      <div class="mn">${Z.map((z, i) => z.n === gr ? `<button data-i="${i}">${z.vardas}</button>` : '').join('')}</div>`);
    const ant = (q, f) => $('#lang').querySelectorAll(q).forEach(b => b.onclick = () => f(b.dataset));
    ant('[data-v]', d => { p = new Set(d.v === 'v' ? A : d.v === '1' ? b1 : b2); pie(); });
    ant('[data-p]', d => { const n = +d.p; p.has(n) ? p.delete(n) : p.add(n); pie(); });
    ant('[data-u]', d => { nuo = +d.u; pie(); });
    ant('[data-g]', d => { gr = +d.g; pie(); });
    ant('[data-zd]', d => {                                                                            // tiesiai į žaidimą, net jei lėtai porai jis būtų praleistas
      const n = +d.zd; uzdaryk(); if (!S.fin) { S.prad = laik(); [S.fin, S.kur] = pabaigosLaikas(); }
      if (S.ver[n] === 'greita') S.ver[n] = 'trumpa'; rodyk(zingsniai().findIndex(z => z.n === n && z.vardas === 'Žaidimas'));
    });
    ant('[data-i]', d => { uzdaryk(); if (!S.fin) { S.prad = laik(); [S.fin, S.kur] = pabaigosLaikas(); } rodyk(+d.i); });
    $('#prt').onclick = () => pertrauka(); $('#ats').onclick = mentorius; $('#bgl').oninput = e => { bg = e.target.value; };
    $('#bgok').onclick = () => { N.baigiam = galVal(bg); bg = N.baigiam; if (S.fin) { [S.fin, S.kur] = pabaigosLaikas(); saugok(); } pie(); };
    $('#taik').onclick = () => { N.pamokos = VISOS.filter(n => p.has(n)); N.nuo = nuo; uzdaryk(); ismeskZaidima(); isNaujo(); };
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

/* perkrovus — toliau nuo tos pačios vietos, jei šios poros laikas dar nesibaigė */
pradek();
try {
  const b = JSON.parse(localStorage.getItem(RAKTAS) || 'null');
  if (b && b.S && b.S.fin) {
    V0 = G > 1 ? b.v : R0 + (b.o || 0);
    if (b.S.fin > laik() && b.S.eil.every(n => P(n))) { D = b.D; S = b.S; N.pamokos = b.N; nr = b.nr; }
    else { const s = [D, S]; D = b.D; S = b.S; S.eil.forEach(n => siuskPamoka('m', n, true)); siuskZinute('m', true); [D, S] = s; localStorage.removeItem(RAKTAS); }   // ankstesnės klasės paskutinis paspaudimas
  }
} catch (e) {}
window.__v = { ikelk, ikelta, T, N, VISOS, D: () => D, S: () => S, kur: () => Z[nr].vardas, n: () => Z[nr].n, teis: () => teisK, nr: () => nr, Z: () => Z.map(z => [z.n, z.vardas]), viso: () => Z.length, rodyk, toliau, liko, tempas, G };
if (S.pert) { Z = zingsniai(); LN = Z[nr].n > 0 && Z[nr].n < 99 ? Z[nr].n : 0; H.m = LN ? md(LN) : ''; rodykPertrauka(); } else rodyk(nr);
}
