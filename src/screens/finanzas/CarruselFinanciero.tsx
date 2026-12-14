import { useState, useRef, type ComponentRef } from 'react';
import { View, ScrollView, Pressable } from 'react-native';
import { Surface, AppText, ProgressBar } from '@/components/atoms';
import { colors } from '@/theme';
import {
  agruparGastosPorCategoria,
  calcularMargen,
  formatoMoneda as usd,
} from './calculosFinancieros';
import { periodos, pct, s } from './comun';

const titulos = ['Resultado', 'Margen', 'Gastos'];
type Props = {
  mes: ReturnType<typeof periodos>[number];
  categorias: ReturnType<typeof agruparGastosPorCategoria>;
};

export default function CarruselFinanciero({ mes: m, categorias }: Props) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const [ancho, medir] = useState(0);
  const [pagina, seleccionar] = useState(0);
  const margen = calcularMargen(m.ingresos, m.gastos);
  const max = Math.max(1, m.ingresos, m.gastos);
  const lista = categorias.slice(0, 3);
  const perdida = m.neto < 0;
  const estado = perdida ? 'Perdiste' : m.neto > 0 ? 'Ganaste'
    : m.ingresos === 0 ? 'Sin movimientos' : 'En equilibrio';
  const tarjeta = {
    width: ancho,
    flexShrink: 0,
    justifyContent: 'center' as const,
    borderTopWidth: 3,
    borderTopColor: colors.finanzas,
  };
  return (
    <View
      onLayout={(e) => {
        const w = e.nativeEvent.layout.width;
        if (w !== ancho) {
          medir(w);
          seleccionar(0);
        }
      }}
    >
      {ancho > 40 && (
        <ScrollView
          key={ancho}
          ref={ref}
          horizontal
          showsHorizontalScrollIndicator={false}
          pagingEnabled
          directionalLockEnabled
          scrollEventThrottle={32}
          onScroll={(e) =>
            seleccionar(
              Math.min(
                titulos.length - 1,
                Math.max(0, Math.round(e.nativeEvent.contentOffset.x / ancho)),
              ),
            )
          }
        >
          <Surface style={tarjeta}>
            <AppText variant="subtitle" accessibilityRole="header" tone="brand">
              {estado}
            </AppText>
            <AppText variant="metric" style={{ color: perdida ? colors.danger : colors.navy }}>
              {usd(Math.abs(m.neto))}
            </AppText>
            <AppText>{m.tendencia.replace(' vs. ', ' frente a ')}</AppText>
            {[m.ingresos, m.gastos].map((v, i) => (
              <View key={i} style={{ gap: 4 }}>
                <View style={s.row}>
                  <AppText>{i ? 'Gastos' : 'Ingresos'}</AppText>
                  <AppText style={s.title}>{usd(v)}</AppText>
                </View>
                <ProgressBar
                  value={(100 * v) / max}
                  label={i ? 'Gastos respecto al importe mayor' : 'Ingresos respecto al importe mayor'}
                  color={i ? colors.warning : colors.primary}
                />
              </View>
            ))}
          </Surface>
          <Surface style={tarjeta}>
            <AppText variant="subtitle" style={s.title}>
              ¿A dónde va tu dinero?
            </AppText>
            {margen === null ? (
              <AppText>Sin ingresos. Gastos de {usd(m.gastos)}.</AppText>
            ) : perdida ? (
              <AppText>
                Te faltan {usd(-m.neto)} para cubrir los gastos.
              </AppText>
            ) : (
              <>
                <AppText>De cada $100 te quedan</AppText>
                <AppText variant="metric" style={s.title}>
                  {usd(margen)}
                </AppText>
                <View
                  style={{
                    height: 12,
                    flexDirection: 'row',
                    borderRadius: 6,
                    overflow: 'hidden',
                  }}
                >
                  <View
                    style={{
                      flex: 100 - margen,
                      backgroundColor: colors.warning,
                    }}
                  />
                  <View
                    style={{ flex: margen, backgroundColor: colors.success }}
                  />
                </View>
                <AppText>
                  Gastos {pct(100 - margen)} · Margen {pct(margen)}
                </AppText>
              </>
            )}
          </Surface>
          <Surface style={tarjeta}>
            <AppText variant="subtitle" style={s.title}>
              En qué gastaste más
            </AppText>
            {!lista.length && <AppText>Sin gastos registrados.</AppText>}
            {lista.map((c) => (
              <View key={c.categoria} style={{ gap: 5 }}>
                <View style={s.row}>
                  <AppText>{c.categoria}</AppText>
                  <AppText>{pct(c.porcentaje)}</AppText>
                </View>
                <ProgressBar
                  label={c.categoria}
                  value={c.porcentaje}
                  color={colors.finanzas}
                />
              </View>
            ))}
          </Surface>
        </ScrollView>
      )}
      <View style={[s.row, { justifyContent: 'center', gap: 0 }]}>
        {titulos.map((t, i) => (
          <Pressable
            key={t}
            accessibilityRole="button"
            accessibilityLabel={t + ', ' + (i + 1) + ' de 3'}
            accessibilityState={{ selected: i === pagina }}
            style={{
              width: 48,
              height: 48,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            onPress={() =>
              ref.current?.scrollTo({ x: ancho * i, animated: true })
            }
          >
            <View
              style={{
                width: i === pagina ? 22 : 8,
                height: 8,
                borderRadius: 5,
                backgroundColor:
                  i === pagina ? colors.primary : colors.textMuted,
              }}
            />
          </Pressable>
        ))}
      </View>
    </View>
  );
}
