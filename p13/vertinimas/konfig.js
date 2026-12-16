/* ═══ Vienintelė vieta, kurią reikia keisti ═══ */
window.KONFIG = {
  SIUSTI: false,                       // true — pradėti siųsti atsakymus (tik kai paleistas LENTELE.sql)
  versija: 'vertinimas-2026-12-16',
  adresas: 'https://iiekmeylpppczicrsxho.supabase.co/rest/v1/',
  raktas: 'sb_publishable_iJC59f30YJm7hU4OwZsLDQ_9FN-ygzF',      // viešas raktas, tas pats kaip žaidimuose: tik rašo
  lentele: 'bcjr_vertinimas',
  vietos: /(\.github\.io|^(www\.)?infogynejai\.lt)$/,            // siunčiama tik iš čia, ne iš failo ir ne iš rėmelio
  lipdukai_min: 5,                     // paskutinės minutės lipdukams ir tėvų testui
  kompiuteriai_min: 1,                 // išjungti ir grįžti
  be_pamokos_min: 26,                  // atidarius ne pamokos metu
  // Atsarginis tvarkaraštis (perskaitytas iš bcjr_tvarkarastis_v 2026-12-16), jei tinklas neatsako
  tvarkarastis: [
    { sav_diena: 4, nuo: '13:35', iki: '14:20' }, { sav_diena: 4, nuo: '14:30', iki: '15:15' },
    { sav_diena: 5, nuo: '12:55', iki: '13:40' }, { sav_diena: 5, nuo: '13:50', iki: '14:35' }, { sav_diena: 5, nuo: '14:45', iki: '15:30' }
  ]
};
