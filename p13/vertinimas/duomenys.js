/* ═══ Siuntimas (bcjr-duomenys): anoniminės eilutės, tik rašom; nepavyko — eilė šiame kompiuteryje ir bandom vėl ═══ */
window.DUOMENYS = (() => {
  'use strict';
  const K = window.KONFIG, EILE = 'ig13-eile';
  const id = () => { try { return crypto.randomUUID(); } catch (e) { return 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, () => (Math.random() * 16 | 0).toString(16)); } };
  let remas = true; try { remas = window.self !== window.top; } catch (e) {}
  const siunciam = () => K.SIUSTI === true && !remas && K.vietos.test(location.hostname) && !/[?&#](nosend|bandymas)/.test(location.search + location.hash);
  let atm = [];                                                                  // jei saugyklos nėra, eilė gyvena atmintyje
  const skaityk = () => { try { return JSON.parse(localStorage.getItem(EILE) || '[]'); } catch (e) { return atm; } };
  const rasyk = q => { atm = q.slice(-200); try { localStorage.setItem(EILE, JSON.stringify(atm)); } catch (e) {} };
  let dirba = false;
  async function stumk() {
    if (dirba || !siunciam()) return; dirba = true;
    try {
      for (let r; (r = skaityk()[0]);) {
        const a = await fetch(K.adresas + K.lentele, { method: 'POST', keepalive: true, headers: { apikey: K.raktas, Authorization: 'Bearer ' + K.raktas, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(r) });
        if (a.ok || a.status === 409 || a.status === 400) rasyk(skaityk().filter(x => x.id !== r.id));      // 409 — jau įrašyta; 400 — sugadinta eilutė neužkemša eilės
        else break;
      }
    } catch (e) {}
    dirba = false;
  }
  function siusk(eilute) { const r = { id: id(), versija: K.versija, ...eilute }; (window.__eilutes = window.__eilutes || []).push(r); if (!siunciam()) return; rasyk([...skaityk(), r]); stumk(); }
  // uždarant skirtuką: viskas, kas dar eilėje, išeina iškart (pakartota eilutė = 409, dvigubai neįsirašo)
  addEventListener('pagehide', () => { if (siunciam()) skaityk().slice(0, 40).forEach(r => { try { fetch(K.adresas + K.lentele, { method: 'POST', keepalive: true, headers: { apikey: K.raktas, Authorization: 'Bearer ' + K.raktas, 'Content-Type': 'application/json', Prefer: 'return=minimal' }, body: JSON.stringify(r) }).catch(() => {}); } catch (e) {} }); });
  setInterval(stumk, 20000); addEventListener('online', stumk); setTimeout(stumk, 1500);
  return { id, siusk, stumk, siunciam, laukia: () => skaityk().length };
})();
