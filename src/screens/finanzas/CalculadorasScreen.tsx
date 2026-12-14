import { useState } from 'react';
import { AppText, Surface } from '@/components/atoms';
import { FormField, AdvisorNote } from '@/components/molecules';
import { productosPanaderia as productos } from './datosFinancieros';
import {
  calcularPuntoEquilibrio,
  calcularDesperdicio,
  formatoMoneda as usd,
} from './calculosFinancieros';
import { Pagina, Opciones, numero, s } from './comun';
export default function CalculadorasScreen({ volver }: { volver: () => void }) {
  const [modo, elegir] = useState('Equilibrio');
  const [nombre, producto] = useState(productos[0].nombre);
  const [campos, editar] = useState([
    '1500',
    '2,50',
    '1',
    '30',
    '12',
    String(productos[0].costo),
  ]);
  const [f, p, c, d, q, u] = campos.map(numero);
  const dias = Number.isInteger(d) && d >= 1 && d <= 31;
  const meta = dias ? calcularPuntoEquilibrio(f, p, c, d) : null;
  const perdida =
    dias && Number.isInteger(q) ? calcularDesperdicio(q, u, d) : null;
  function campo(i: number, label: string) {
    return (
      <FormField
        key={i}
        keyboardType="decimal-pad"
        label={label}
        value={campos[i]}
        onChangeText={(v) =>
          editar((prev) => prev.map((x, j) => (i === j ? v : x)))
        }
      />
    );
  }
  return (
    <Pagina titulo="Calculadoras" volver={volver}>
      <Opciones
        datos={['Equilibrio', 'Desperdicio']}
        valor={modo}
        cambiar={elegir}
      />
      {modo === 'Equilibrio' ? (
        <>
          <Surface>
            <AppText variant="subtitle">
              ¿Cuántos combos cubren los costos?
            </AppText>
            <AppText>
              Simulación para un solo producto con precio y costo constantes.
            </AppText>
            {campo(0, 'Costos fijos al mes ($)')}
            {campo(1, 'Precio por combo ($)')}
            {campo(2, 'Costo variable por combo ($)')}
            {campo(3, 'Días de trabajo al mes')}
            <AppText accessibilityLiveRegion="polite" style={s.title}>
              {meta
                ? meta.unidades +
                  ' combos al mes · ' +
                  meta.unidadesDiarias +
                  ' al día'
                : p <= c
                  ? 'El precio debe superar el costo variable.'
                  : 'Revisa los importes y usa entre 1 y 31 días enteros.'}
            </AppText>
            {meta && (
              <AppText>
                Aporte por combo · {usd(meta.margenContribucion)}
                {'\n'}Ventas necesarias · {usd(meta.ventasNecesarias)}
              </AppText>
            )}
          </Surface>
        </>
      ) : (
        <>
          <Opciones
            datos={productos.map((x) => x.nombre)}
            valor={nombre}
            cambiar={(v) => {
              producto(v);
              editar((prev) =>
                prev.map((x, i) =>
                  i === 5
                    ? String(productos.find((a) => a.nombre === v)?.costo ?? 0)
                    : x,
                ),
              );
            }}
          />
          <Surface>
            {campo(4, 'Unidades desperdiciadas al día')}
            {campo(5, 'Costo de producción por unidad ($)')}
            {campo(3, 'Días de trabajo al mes')}
            <AppText accessibilityLiveRegion="polite" style={s.title}>
              {perdida
                ? 'Costo diario · ' + usd(perdida.perdidaDiaria)
                : 'Revisa el costo, las unidades enteras y los días (1 a 31).'}
            </AppText>
            {perdida && (
              <AppText>
                Proyección de 7 días · {usd(perdida.perdidaSemanal)}
                {'\n'}Proyección mensual · {usd(perdida.perdidaMensual)}
              </AppText>
            )}
          </Surface>
          <AdvisorNote message="Compara los sobrantes por turno antes de ajustar la próxima hornada. Esta estimación no se suma a los gastos registrados." />
        </>
      )}
    </Pagina>
  );
}
