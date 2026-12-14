import { test } from 'node:test';
import assert from 'node:assert/strict';
import * as f from './calculosFinancieros.ts';

test('Cierre de diciembre y margen', () => {
  assert.equal(f.calcularGanancia(48250,31780),16470);
  assert.equal(f.calcularMargen(48250,31780),34.13);
  assert.equal(f.calcularMargen(0,20),null);
  assert.equal(f.obtenerEstadoFinanciero(10,20),'En pérdida');
});
test('Gastos decimales sin doble conteo', () => {
  const gastos=[0.1,0.2].map(monto=>({monto,categoria:'Materia prima'}));
  assert.equal(f.calcularTotalGastos(gastos),0.3);
  assert.equal(f.agruparGastosPorCategoria(gastos)[0].porcentaje,100);
});
test('Equilibrio de un combo y entradas inválidas', () => {
  const meta=f.calcularPuntoEquilibrio(1500,2.5,1,30);
  assert.equal(meta.unidades,1000);
  assert.equal(meta.unidadesDiarias,34);
  assert.equal(meta.ventasNecesarias,2500);
  assert.equal(f.calcularPuntoEquilibrio(1500,1,1),null);
  assert.equal(f.calcularPuntoEquilibrio(1500,2,1,0),null);
});
test('Proyección de pan sobrante', () => {
  assert.equal(f.calcularDesperdicio(12,0.15,30).perdidaMensual,54);
  assert.equal(f.calcularDesperdicio(-1,0.15),null);
});
