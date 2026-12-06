const { formatearEdadMascota, validarNombreMascota } = require('../src/mascotas');

describe('Pruebas unitarias de Patitas - Gestión de mascotas', () => {
  test('formatea edad de 0 meses como Recién nacido', () => {
    expect(formatearEdadMascota(0)).toBe('Recién nacido');
  });

  test('formatea edad menor a un año en meses', () => {
    expect(formatearEdadMascota(8)).toBe('8 meses');
  });

  test('formatea edad de 12 meses como 1 año', () => {
    expect(formatearEdadMascota(12)).toBe('1 año');
  });

  test('formatea edad mayor a 1 año en años plurales', () => {
    expect(formatearEdadMascota(24)).toBe('2 años');
  });

  test('rechaza nombres vacíos o con solo espacios', () => {
    expect(validarNombreMascota('   ')).toBe(false);
  });

  test('acepta nombres válidos de mascotas', () => {
    expect(validarNombreMascota('Luna')).toBe(true);
  });
});
