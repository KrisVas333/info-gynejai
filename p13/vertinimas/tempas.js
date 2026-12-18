/* ═══ Tempas: kurią pamokos laidą rinktis, kad visos pamokos gautų įvertinimą ═══
   Sekundės — tipinei 6–8 m. porai. k — šios poros tempas (1 = tipinis, 1,5 = pusantro karto lėtesnė). */
window.TEMPAS = (() => {
  'use strict';
  const PRIM = { pilna: 38, trumpa: 20, greita: 4 }, EILE = { pilna: 5, trumpa: 4, greita: 4 }, ZAID = 60 + 2.5 + 3;   // žaidimas visada 60 s
  const vert = (l, z) => l === 'pilna' ? (z ? 26 : 18) : (z ? 14 : 8);                                                    // pora tariasi ir spaudžia kartu
  const FIN = [0, 25, 50, 115];                                                                                            // porai: 1 tik „kas patiko“ · 2 be rašymo · 3 su rašymu
  const VISA = 4, ATSARGA = 15, PERTRAUKA = 60;
  const pam = (l, z, v, k) => k * (PRIM[l] + v * (EILE[l] + vert(l, z))) + (z && l !== 'greita' ? ZAID + (z > 1 ? z : 0) : 0);        // z: true – žaidimas; skaičius – žaidimas + tiek sekundžių priminimo prieš jį
  const fin = (lyg, v, k) => k * (VISA + v * FIN[lyg]);
  /* T — sekundės iki pabaigos; liko — [false | true | sekundės: ar pamoka turi žaidimą; skaičius = žaidimas su tiek sekundžių priminimo], pirma = dabartinė; pertrauka — ar judesio pertrauka dar laukia */
  function laida({ T, liko, v = 1, k = 1, pertrauka = false, po = '' }) {
    const t = T - ATSARGA - (pertrauka ? PERTRAUKA : 0), vis = l => liko.reduce((a, z) => a + pam(l, z, v, k), 0), P = vis('pilna'), R = vis('trumpa');
    if (P + fin(3, v, k) <= t) return 'pilna';
    if (R + fin(3, v, k) <= t) return (t - R - fin(3, v, k)) / (P - R) >= .5 ? 'pilna' : 'trumpa';
    if (R + fin(1, v, k) <= t) return 'trumpa';                                  // pirma nukrenta rašymas, tada „kodėl“, žaidimai lieka
    if (!liko[0]) return 'greita';
    const G = vis('greita'), vienas = pam('trumpa', true, v, k) - pam('greita', true, v, k), n = liko.filter(Boolean).length;
    const telpa = Math.floor((t - G - fin(1, v, k)) / vienas);                   // kiek žaidimų dar telpa
    return telpa >= 1 && (telpa >= n / 2 || po !== 'trumpa') ? 'trumpa' : 'greita';
  }
  const finLygis = (T, v, k) => [3, 2].find(l => fin(l, v, k) - k * VISA <= T - 4) || 1;
  /* matuojam tik ne žaidimo žingsnius; pradžioje remiamės tipine pora (90 s svoris) */
  const tempas = (faktas, laukta) => Math.max(.4, Math.min(4, (90 + faktas) / (90 + laukta)));
  return { PRIM, EILE, vert, FIN, VISA, ZAID, PERTRAUKA, pam, fin, laida, finLygis, tempas };
})();
