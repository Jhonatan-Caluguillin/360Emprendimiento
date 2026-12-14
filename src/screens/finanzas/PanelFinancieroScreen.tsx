import { View } from 'react-native';
import { AppText, AppIcon, Button } from '@/components/atoms';
import { AdvisorNote } from '@/components/molecules';
import { ScreenContainer } from '@/components/templates';
import { colors, spacing } from '@/theme';
import { negocioFinanciero, type Gasto } from './datosFinancieros';
import {
  agruparGastosPorCategoria,
  generarConsejoFinanciero,
} from './calculosFinancieros';
import { periodos, s } from './comun';
import CarruselFinanciero from './CarruselFinanciero';
export type Destino = 'inicio' | 'nuevo' | 'gastos' | 'reportes' | 'calculos';
type Props = {
  gastos: Gasto[];
  ir: (destino: Destino) => void;
  onBack?: () => void;
};
export default function PanelFinancieroScreen({ gastos, ir, onBack }: Props) {
  const categorias = agruparGastosPorCategoria(gastos);
  const top = categorias[0];
  const meses = periodos(gastos);
  const m = meses[meses.length - 1];
  return (
    <ScreenContainer maxWidth={460}>
      {onBack && (
        <Button label="Volver al inicio" variant="secondary" onPress={onBack} />
      )}
      <View style={[s.wrap, { alignItems: 'center' }]}>
        <AppIcon
          icon={{ ios: 'chart.line.uptrend.xyaxis', android: 'monitoring' }}
          size={26}
          color={colors.navy}
        />
        <View style={{ flex: 1 }}>
          <AppText variant="title" tone="brand" accessibilityRole="header">
            Finanzas y reportes
          </AppText>
          <AppText>
            {negocioFinanciero.nombre} · {m.mes} 2026
          </AppText>
        </View>
      </View>
      <View>
        <CarruselFinanciero mes={m} categorias={categorias} />
        <View style={s.wrap}>
          <Button label="Registrar gasto" icon={{ ios: 'plus', android: 'add' }}
            style={acceso} onPress={() => ir('nuevo')} />
          <Button label="Mis gastos" icon={{ ios: 'list.bullet', android: 'list' }}
            variant="outline" style={acceso} onPress={() => ir('gastos')} />
          <Button label="Reportes" icon={{ ios: 'chart.bar.fill', android: 'bar_chart' }}
            variant="outline" style={acceso} onPress={() => ir('reportes')} />
          <Button label="Calculadoras" icon={{ ios: 'function', android: 'calculate' }}
            variant="outline" style={acceso} onPress={() => ir('calculos')} />
        </View>
      </View>
      <AdvisorNote
        message={
          top && m.neto > 0
            ? top.categoria === 'Materia prima'
              ? 'Tu mayor gasto es la materia prima. Anota cuánto pan sobra antes de ajustar la próxima hornada.'
              : `Tu mayor gasto es ${top.categoria.toLowerCase()}. Revisa sus movimientos en Mis gastos.`
            : generarConsejoFinanciero(m.ingresos, m.gastos)
        }
      />
    </ScreenContainer>
  );
}

const acceso = { flexBasis: '47%' as const, flexGrow: 1, paddingHorizontal: spacing.xs };
