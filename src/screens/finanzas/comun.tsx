import { View, Pressable, StyleSheet } from 'react-native';
import { AppText, Button } from '@/components/atoms';
import { ScreenContainer } from '@/components/templates';
import { colors, spacing } from '@/theme';
import type { ReactNode } from 'react';
import {
  historialFinanciero as meses,
  resumenFinanciero as actual,
  type Gasto,
} from './datosFinancieros';
import {
  calcularTotalGastos,
  calcularGanancia,
  calcularVariacion,
} from './calculosFinancieros';
export const pct = (n: number) => n.toFixed(2).replace('.', ',') + ' %';
export const numero = (v: string) =>
  /^\d{1,7}([.,]\d{1,2})?$/.test(v.trim()) ? Number(v.replace(',', '.')) : NaN;
export function periodos(lista: Gasto[]) {
  return meses.map((m, i) => {
    const gastos = m.mes === actual.mes ? calcularTotalGastos(lista) : m.gastos;
    const neto = calcularGanancia(m.ingresos, gastos);
    const previo = meses[i - 1];
    const cambio = previo
      ? calcularVariacion(
          neto,
          calcularGanancia(previo.ingresos, previo.gastos),
        )
      : null;
    return {
      ...m,
      gastos,
      neto,
      tendencia:
        cambio === null
          ? 'Sin comparación disponible'
          : (cambio > 0 ? '+' : '') +
            pct(cambio) +
            ' vs. ' +
            previo.mes.toLowerCase(),
    };
  });
}
export const s = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: spacing.sm,
    justifyContent: 'space-between',
  },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  title: { fontWeight: '800', color: colors.navy },
  chip: {
    minHeight: 48,
    minWidth: 48,
    paddingHorizontal: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 14,
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
  },
});
export function Opciones({
  datos,
  valor,
  cambiar,
}: {
  datos: string[];
  valor: string;
  cambiar: (v: string) => void;
}) {
  return (
    <View style={s.wrap}>
      {datos.map((x) => (
        <Pressable
          key={x}
          accessibilityRole="button"
          accessibilityState={{ selected: x === valor }}
          onPress={() => cambiar(x)}
          style={[s.chip, x === valor && { backgroundColor: colors.navy }]}
        >
          <AppText style={{ color: x === valor ? colors.card : colors.navy }}>
            {x}
          </AppText>
        </Pressable>
      ))}
    </View>
  );
}
export function Pagina({
  titulo,
  volver,
  children,
}: {
  titulo: string;
  volver: () => void;
  children: ReactNode;
}) {
  return (
    <ScreenContainer maxWidth={460}>
      <View style={s.row}>
        <Button label="Volver" variant="secondary" onPress={volver} />
        <AppText variant="title" accessibilityRole="header" style={s.title}>
          {titulo}
        </AppText>
      </View>
      {children}
    </ScreenContainer>
  );
}
