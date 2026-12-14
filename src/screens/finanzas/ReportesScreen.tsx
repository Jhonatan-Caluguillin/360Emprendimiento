import { useState } from 'react';
import { AppText, Surface, ProgressBar } from '@/components/atoms';
import { AdvisorNote } from '@/components/molecules';
import { colors } from '@/theme';
import type { Gasto } from './datosFinancieros';
import {
  formatoMoneda as usd,
  calcularMargen,
  agruparGastosPorCategoria,
  generarConsejoFinanciero,
} from './calculosFinancieros';
import { Pagina, Opciones, periodos, pct, s } from './comun';
export default function ReportesScreen({
  lista,
  volver,
}: {
  lista: Gasto[];
  volver: () => void;
}) {
  const meses = periodos(lista);
  const [id, elegir] = useState(meses.length - 1);
  const m = meses[id];
  const margen = calcularMargen(m.ingresos, m.gastos);
  const max = Math.max(1, ...meses.map((x) => Math.abs(x.neto)));
  return (
    <Pagina titulo="Reportes" volver={volver}>
      <Opciones
        datos={meses.map((x) => x.mes)}
        valor={m.mes}
        cambiar={(v) => elegir(meses.findIndex((x) => x.mes === v))}
      />
      <Surface>
        <AppText variant="subtitle">{m.mes} · Resultado</AppText>
        <AppText variant="metric" style={s.title}>
          {usd(m.neto)}
        </AppText>
        <AppText>{m.tendencia}</AppText>
        <AppText>Ingresos · {usd(m.ingresos)}</AppText>
        <AppText>Gastos · {usd(m.gastos)}</AppText>
        <AppText>
          Margen · {margen === null ? 'Sin ingresos' : pct(margen)}
        </AppText>
      </Surface>
      <AdvisorNote message={generarConsejoFinanciero(m.ingresos, m.gastos)} />
      <Surface>
        <AppText variant="subtitle">Resultado mensual</AppText>
        <AppText>Longitud relativa al mayor importe en valor absoluto.</AppText>
        {meses.map((x) => (
          <Surface key={x.mes} style={{ padding: 6, borderWidth: 0 }}>
            <AppText style={x === m ? s.title : undefined}>
              {x.mes} · {x.neto < 0 ? 'Pérdida ' : ''}
              {usd(x.neto)}
            </AppText>
            <ProgressBar
              label={x.mes}
              value={(100 * Math.abs(x.neto)) / max}
              color={x.neto < 0 ? colors.danger : colors.primary}
            />
          </Surface>
        ))}
      </Surface>
      {id === meses.length - 1 && lista.length > 0 ? (
        <Surface>
          <AppText variant="subtitle">Gastos de {m.mes.toLowerCase()}</AppText>
          {agruparGastosPorCategoria(lista).map((c) => (
            <AppText key={c.categoria}>
              {c.categoria} · {usd(c.monto)} · {pct(c.porcentaje)}
            </AppText>
          ))}
        </Surface>
      ) : null}
    </Pagina>
  );
}
