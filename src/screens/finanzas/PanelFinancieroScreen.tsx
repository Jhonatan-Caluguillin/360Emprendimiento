import { View } from 'react-native';
import { AppText, AppIcon, Button } from '@/components/atoms';
import { AdvisorNote } from '@/components/molecules';
import { ModuleMenu } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { colors, radius, spacing } from '@/theme';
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
  const top = agruparGastosPorCategoria(gastos)[0];
  const meses = periodos(gastos);
  const m = meses[meses.length - 1];
  return (
    <ScreenContainer maxWidth={460}>
      {onBack && (
        <Button label="Volver al inicio" variant="secondary" onPress={onBack} />
      )}
      <View
        style={[
          s.wrap,
          {
            backgroundColor: colors.finanzas,
            padding: spacing.md,
            borderRadius: radius.lg,
            alignItems: 'center',
          },
        ]}
      >
        <AppIcon
          icon={{ ios: 'chart.line.uptrend.xyaxis', android: 'monitoring' }}
          size={30}
          color={colors.text}
        />
        <View style={{ flex: 1 }}>
          <AppText variant="title" accessibilityRole="header">
            Finanzas y reportes
          </AppText>
          <AppText>
            {negocioFinanciero.nombre} · {m.mes}
          </AppText>
        </View>
      </View>
      <View style={{ gap: 8 }}>
        <AppText variant="title" accessibilityRole="header" style={s.title}>
          Lo más destacado
        </AppText>
        <CarruselFinanciero gastos={gastos} />
      </View>
      <ModuleMenu
        layout="grid"
        items={[
          {
            id: 'nuevo',
            title: 'Registrar gasto',
            description: 'Anota una compra',
            icon: { ios: 'plus', android: 'add' },
            accent: colors.primary,
            onPress: () => ir('nuevo'),
          },
          {
            id: 'gastos',
            title: 'Mis gastos',
            description: 'Busca y corrige',
            icon: { ios: 'list.bullet', android: 'list' },
            accent: colors.posicionamiento,
            onPress: () => ir('gastos'),
          },
          {
            id: 'reportes',
            title: 'Reportes',
            description: 'Compara meses',
            icon: { ios: 'chart.bar.fill', android: 'bar_chart' },
            accent: colors.rrhh,
            onPress: () => ir('reportes'),
          },
          {
            id: 'calculos',
            title: 'Calculadoras',
            description: 'Metas y sobrantes',
            icon: { ios: 'function', android: 'calculate' },
            accent: colors.stock,
            onPress: () => ir('calculos'),
          },
        ]}
      />
      <AdvisorNote
        message={
          top && m.neto > 0
            ? 'El mayor gasto es ' +
              top.categoria.toLowerCase() +
              '. ' +
              (top.categoria === 'Materia prima'
                ? 'Compara el precio por kilo de harina y mide el pan que sobra al cierre.'
                : 'Revisa los movimientos de esta categoría antes de ajustar el presupuesto.')
            : generarConsejoFinanciero(m.ingresos, m.gastos)
        }
      />
    </ScreenContainer>
  );
}
