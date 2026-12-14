import { AppText, StampGrid } from '@/components/atoms';
import { AdvisorNote, KpiCard } from '@/components/molecules';
import { ModuleHeader, ModuleMenu } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import {
  calcularCumplimientoMeta,
  calcularTicketPromedio,
  metas,
  recompensas,
  ventasDiciembre,
} from '@/data/ventasData';
import { colors, spacing } from '@/theme';
import { StyleSheet, View } from 'react-native';

type Props = {
  onBack?: () => void;
  onOpenRegistrarVenta?: () => void;
  onOpenClientes?: () => void;
  onOpenAnalisis?: () => void;
  onOpenResumen?: () => void;
};

const iconVentas = { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up' } as const;

export function VentasMenuScreen({
  onBack,
  onOpenRegistrarVenta,
  onOpenClientes,
  onOpenAnalisis,
  onOpenResumen,
}: Props) {
  const ticketPromedio = calcularTicketPromedio(ventasDiciembre);
  const cumplimiento = calcularCumplimientoMeta(ventasDiciembre, metas.mensual);

  return (
    <ScreenContainer>
      <ModuleHeader
        title="Ventas"
        description="Gestiona, analiza y aumenta tus ventas"
        accent={colors.ventas}
        icon={iconVentas}
        onBack={onBack}
      />

      {/* Resumen rápido: 2 KPIs lado a lado */}
      <View style={styles.kpiRow}>
        <KpiCard
          label="Ticket promedio"
          value={`$${ticketPromedio.toFixed(2)}`}
          detail="Diciembre"
          accent={colors.ventas}
        />
        <KpiCard
          label="Cumplimiento meta"
          value={`${cumplimiento.toFixed(0)}%`}
          detail={`Meta $${metas.mensual}`}
          trend={cumplimiento >= 80 ? 'En ritmo' : 'Bajo ritmo'}
          trendTone={cumplimiento >= 80 ? 'success' : 'warning'}
          accent={colors.ventas}
        />
      </View>

      {/* Tarjeta de fidelidad con sellos (átomo reutilizado) */}
      <View style={styles.fidelidadCard}>
        <AppText variant="subtitle" tone="brand">Fidelidad por sellos</AppText>
        <AppText variant="caption" tone="muted">
          {recompensas.sellosParaPremio} sellos = {recompensas.premio}
        </AppText>
        <StampGrid total={recompensas.sellosParaPremio} filled={3} accent={colors.ventas} />
      </View>

{/* Menú de herramientas en grid */}
<ModuleMenu
  title="Herramientas"
  description="Elige una herramienta para empezar"
  layout="grid"
  items={[
    {
      id: 'registrar',
      title: 'Registrar venta',
      description: 'Añade un movimiento del día',
      icon: { ios: 'plus.circle.fill', android: 'add_circle' },
      accent: colors.ventas,
      onPress: onOpenRegistrarVenta ?? (() => {}),
    },
    {
      id: 'clientes',
      title: 'Clientes y fidelidad',
      description: 'Ocasionales, frecuentes y sellos',
      icon: { ios: 'person.2.fill', android: 'group' },
      accent: colors.ventas,
      onPress: onOpenClientes ?? (() => {}),
    },
    {
      id: 'analisis',
      title: 'Análisis de productos',
      description: 'Más vendidos vs. más rentables',
      icon: { ios: 'chart.bar.fill', android: 'bar_chart' },
      accent: colors.ventas,
      onPress: onOpenAnalisis ?? (() => {}),
    },
    {
      id: 'resumen',
      title: 'Resumen de ventas',
      description: 'Ticket promedio y mezcla',
      icon: { ios: 'doc.text.fill', android: 'description' },
      accent: colors.ventas,
      onPress: onOpenResumen ?? (() => {}),
    },
  ]}
/>

      <AdvisorNote
        message="Registra cada venta el mismo día y asocia al cliente: así el asesor 360 puede avisarte a tiempo si te alejas de la meta o si un cliente frecuente deja de venir."
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  kpiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  fidelidadCard: {
    backgroundColor: colors.card,
    borderRadius: 20,
    padding: spacing.md,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: colors.border,
    gap: spacing.sm,
  },
});