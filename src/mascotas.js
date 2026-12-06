function formatearEdadMascota(meses) {
  if (meses === 0) return 'Recién nacido';
  if (meses < 12) return `${meses} meses`;
  const anios = Math.floor(meses / 12);
  return anios === 1 ? '1 año' : `${anios} años`;
}

function validarNombreMascota(nombre) {
  return typeof nombre === 'string' && nombre.trim().length >= 2;
}

module.exports = {
  formatearEdadMascota,
  validarNombreMascota
};
