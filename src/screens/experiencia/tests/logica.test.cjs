const { test } = require('node:test');
const assert = require('node:assert/strict');
const { perfilValido } = require('../types.ts');
const { alternarNecesidad } = require('../diagnostico.ts');
const { generarRuta, calcularAvance } = require('../ruta.ts');

const perfil = { nombre: 'Coffee Book', rubro: 'alimentos', gestion: 'cuaderno' };

test('precisa nombre, rubro y administración', () => {
  assert.equal(perfilValido(perfil), true);
  assert.equal(perfilValido({ ...perfil, nombre: '  ' }), false);
  assert.equal(perfilValido({ ...perfil, rubro: null }), false);
  assert.equal(perfilValido({ ...perfil, gestion: null }), false);
});
test('seleccionar y deseleccionar no modifica el arreglo anterior', () => {
  const necesidades = ['ventas'];
  const siguiente = alternarNecesidad(necesidades, 'stock');
  assert.deepEqual(necesidades, ['ventas']);
  assert.deepEqual(siguiente, ['ventas', 'stock']);
  assert.deepEqual(alternarNecesidad(siguiente, 'ventas'), ['stock']);
});
test('orientación es exclusiva', () => {
  assert.deepEqual(alternarNecesidad(['ventas', 'stock'], 'orientacion'), ['orientacion']);
  assert.deepEqual(alternarNecesidad(['orientacion'], 'stock'), ['stock']);
  assert.deepEqual(alternarNecesidad(['orientacion'], 'orientacion'), []);
});
test('registro manual prioriza finanzas sin duplicar acciones', () => {
  assert.deepEqual(generarRuta(perfil, ['stock', 'finanzas', 'ventas']).map((p) => p.id), ['finanzas', 'stock', 'ventas']);
  assert.deepEqual(generarRuta(perfil, ['stock']).map((p) => p.id), ['finanzas', 'stock']);
});
test('con registro digital respeta las necesidades elegidas', () => {
  assert.deepEqual(generarRuta({ ...perfil, gestion: 'aplicacion' }, ['posicionamiento', 'ventas']).map((p) => p.id), ['posicionamiento', 'ventas']);
});
test('ruta inicial para quien no sabe qué necesita', () => {
  assert.deepEqual(generarRuta(perfil, ['orientacion']).map((p) => p.id), ['finanzas', 'ventas', 'asesor']);
});
test('los ejemplos se adaptan al rubro', () => {
  const venta = (rubro) => generarRuta({ ...perfil, rubro }, ['ventas']).find((p) => p.id === 'ventas').instructions[0];
  assert.match(venta('alimentos'), /café/);
  assert.match(venta('comercio'), /prenda/);
  assert.match(venta('servicios'), /servicio/);
  assert.match(venta('produccion'), /artículo terminado/);
  assert.match(venta('otro'), /producto o servicio/);
});
test('avance cuenta solo acciones activas sin duplicar ni superar 100%', () => {
  const pasos = generarRuta(perfil, ['ventas', 'stock']);
  assert.deepEqual(calcularAvance(pasos, ['ventas', 'ventas', 'rrhh']), { total: 3, hechos: 1, porcentaje: 33 });
  assert.deepEqual(calcularAvance(pasos, ['ventas', 'finanzas', 'stock']), { total: 3, hechos: 3, porcentaje: 100 });
  assert.deepEqual(calcularAvance([], ['ventas']), { total: 0, hechos: 0, porcentaje: 0 });
});
