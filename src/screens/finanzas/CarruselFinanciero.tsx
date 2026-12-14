import { useState, useRef, type ComponentRef } from 'react';
import { View, ScrollView, Pressable, Platform } from 'react-native';
import { Surface, AppText, ProgressBar } from '@/components/atoms';
import { colors } from '@/theme';
import {
  agruparGastosPorCategoria,
  calcularMargen,
  formatoMoneda as usd,
} from './calculosFinancieros';
import type { Gasto } from './datosFinancieros';
import { periodos, pct, s } from './comun';
export default function CarruselFinanciero({ gastos }: { gastos: Gasto[] }) {
  const ref = useRef<ComponentRef<typeof ScrollView>>(null);
  const [ancho, medir] = useState(0);
  const [pagina, seleccionar] = useState(0);
  const paso = ancho - 16;
  const meses = periodos(gastos);
  const m = meses[meses.length - 1];
  const margen = calcularMargen(m.ingresos, m.gastos);
  const max = Math.max(1, m.ingresos, m.gastos);
  const lista = agruparGastosPorCategoria(gastos).slice(0, 3);
  const titulos = ['Resultado', 'Margen', 'Gastos'];
  const tarjeta = {
    width: paso - 12,
    flexShrink: 0,
    justifyContent: 'center' as const,
  };
  const snap =
    Platform.OS === 'web' ? ({ scrollSnapAlign: 'start' } as object) : {};
  return (
    <View
      onLayout={(e) => {
        const w = Math.round(e.nativeEvent.layout.width);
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
          snapToInterval={paso}
          decelerationRate="fast"
          style={
            Platform.OS === 'web'
              ? ({ scrollSnapType: 'x mandatory' } as object)
              : undefined
          }
          contentContainerStyle={{ gap: 12, paddingRight: 28 }}
          scrollEventThrottle={32}
          onScroll={(e) =>
            seleccionar(
              Math.min(
                2,
                Math.max(0, Math.round(e.nativeEvent.contentOffset.x / paso)),
              ),
            )
          }
        >
          <Surface style={[tarjeta, snap]}>
            <AppText variant="subtitle" style={s.title}>
              {m.neto < 0
                ? 'Pérdida'
                : m.neto === 0
                  ? 'En equilibrio'
                  : 'Ganancia'}{' '}
              · {m.mes}
            </AppText>
            <AppText variant="metric" style={[s.title, { fontSize: 28 }]}>
              {usd(m.neto)}
            </AppText>
            <AppText>{m.tendencia}</AppText>
            {[m.ingresos, m.gastos].map((v, i) => (
              <View key={i} style={s.row}>
                <AppText>{i ? 'Gastos' : 'Ingresos'}</AppText>
                <View style={{ flex: 1, minWidth: 32 }}>
                  <ProgressBar
                    value={(100 * v) / max}
                    label={
                      i
                        ? 'Gastos respecto al importe mayor'
                        : 'Ingresos respecto al importe mayor'
                    }
                    color={i ? colors.warning : colors.primary}
                  />
                </View>
                <AppText style={s.title}>{usd(v)}</AppText>
              </View>
            ))}
          </Surface>
          <Surface style={[tarjeta, snap]}>
            <AppText variant="subtitle" style={s.title}>
              ¿A dónde va tu dinero?
            </AppText>
            {margen === null ? (
              <AppText>Sin ingresos. Gastos de {usd(m.gastos)}.</AppText>
            ) : margen < 0 ? (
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
          <Surface style={[tarjeta, snap]}>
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
              ref.current?.scrollTo({ x: paso * i, animated: false })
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
