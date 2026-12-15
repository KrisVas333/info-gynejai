/* Info Gynėjai v2 · jokio sekimo, jokių slapukų.
   Vaikų įvertinimai: kai turėsim tikrus duomenis, kviesk
     igZvaigzdes("klaido-misija", 4.6, 23)
   (žaidimo id, vidurkis iš 5, kiek vaikų įvertino). Be duomenų kortelėje lieka „Įvertinimų dar nėra“. */
window.igZvaigzdes = function (id, vidurkis, kiek) {
  var vieta = document.querySelector('.zvaigzdes[data-zaidimas="' + id + '"]');
  if (!vieta || !(kiek > 0) || !(vidurkis >= 0 && vidurkis <= 5)) return false;
  var balas = String(Math.round(vidurkis * 10) / 10).replace('.', ',');
  vieta.querySelectorAll('path').forEach(function (z, i) {
    var pilna = i < Math.floor(vidurkis);
    z.setAttribute('fill', pilna ? '#FFD84D' : 'none');
    z.setAttribute('stroke', pilna ? '#FFD84D' : 'currentColor');
    z.removeAttribute('stroke-dasharray');
  });
  vieta.lastChild.textContent = balas + ' iš 5 · įvertino: ' + kiek;
  return true;
};
