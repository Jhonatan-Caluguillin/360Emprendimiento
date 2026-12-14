import {
  AppText, Badge, Button, ProgressBar, Surface, foregroundFor,
} from '@/components/atoms';
import { AdvisorNote, KpiCard, SectionHeading } from '@/components/molecules';
import { ModuleHeader } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { colors, spacing } from '@/theme';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useVentasStore } from './VentasStore';

type Props = {
  onBack?: () => void;
  onOpenRegistrarVenta?: () => void;
};

const iconAnalisis = { ios: 'chart.bar.fill', android: 'bar_chart' } as const;

type FilaProducto = {
  id: string;
  nombre: string;
  categoria: string;
  unidades: number;
  ingreso: number;
  margen: number; // 0..1
};

export function AnalisisProductosScreen({ onBack, onOpenRegistrarVenta }: Props) {
  const { productos, ventas } = useVentasStore();

  const filas: FilaProducto[] = useMemo(() => {
    return productos.map(p => {
      const unidades = ventas.reduce((s, v) => {
        const item = v.items.find(i => i.productoId === p.id);
        return s + (item ? item.cantidad : 0);
      }, 0);
      const ingreso = unidades * p.precio;
      const margen = p.precio > 0 ? (p.precio - p.costo) / p.precio : 0;
      return {
        id: p.id,
        nombre: p.nombre,
        categoria: p.categoria,
        unidades,
        ingreso,
        margen,
      };
    });
  }, [productos, ventas]);

  const masVendidos = useMemo(
    () => [...filas].sort((a, b) => b.unidades - a.unidades).slice(0, 5),
    [filas]
  );

  const masRentables = useMemo(
    () => [...filas].sort((a, b) => b.margen - a.margen).slice(0, 5),
    [filas]
  );

  const maxUnidades = Math.max(1, ...masVendidos.map(f => f.unidades));
  const maxMargen = Math.max(0.0001, ...masRentables.map(f => f.margen));

  const margenPromedio =
    filas.length ? filas.reduce((s, f) => s + f.margen, 0) / filas.length : 0;

  const topUnidades = masVendidos[0];
  const topMargen = masRentables[0];

  // Desalineados: top 3 en unidades que NO están en top 3 de margen
  const top3Unidades = new Set(masVendidos.slice(0, 3).map(f => f.id));
  const top3Margen = new Set(masRentables.slice(0, 3).map(f => f.id));
  const desalineados = masVendidos
    .slice(0, 3)
    .filter(f => !top3Margen.has(f.id));

  const hayDesalineacion = desalineados.length > 0;

  return (
    <ScreenContainer>
      <ModuleHeader
        title="Análisis de productos"
        description="Más vendidos vs. más rentables"
        accent={colors.ventas}
        icon={iconAnalisis}
        onBack={onBack}
        backLabel="Volver"
      />

      {/* KPIs */}
      <View style={styles.kpiRow}>
        <KpiCard
          label="Margen promedio"
          value={`${(margenPromedio * 100).toFixed(0)}%`}
          detail="Sobre precio de venta"
          accent={colors.ventas}
        />
        <KpiCard
          label="Más vendido (uds.)"
          value={topUnidades?.unidades ?? 0}
          detail={topUnidades?.nombre ?? '—'}
          accent={colors.ventas}
        />
        <KpiCard
          label="Más rentable"
          value={`${((topMargen?.margen ?? 0) * 100).toFixed(0)}%`}
          detail={topMargen?.nombre ?? '—'}
          accent={colors.success}
        />
      </View>

      {/* Aviso didáctico si "más vendido" ≠ "más rentable" */}
      {hayDesalineacion ? (
        <Surface style={[styles.avisoCard, { borderColor: colors.warning }]}>
          <AppText variant="subtitle" style={{ color: colors.warning }}>
            Ojo: lo que más vendes no es lo que más te deja
          </AppText>
          <AppText variant="caption" tone="muted">
            {desalineados.map(d => d.nombre).join(', ')} se vende bien, pero no está entre
            los 3 productos con mayor margen. Revisa si conviene promocionar los más rentables.
          </AppText>
        </Surface>
      ) : null}

      {/* Ranking 1: Más vendidos */}
      <SectionHeading
        title="Top 5 más vendidos"
        description="Por unidades vendidas en diciembre"
      />
      <View style={styles.lista}>
        {masVendidos.map((f, idx) => (
          <Surface key={f.id} style={styles.filaCard}>
            <View style={styles.filaHeader}>
              <View style={[styles.posicion, { backgroundColor: colors.ventas }]}>
                <AppText style={{ color: foregroundFor(colors.ventas), fontWeight: '800' }}>
                  {idx + 1}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="subtitle" tone="brand">{f.nombre}</AppText>
                <AppText variant="caption" tone="muted">
                  {f.categoria} · ${f.ingreso.toFixed(2)} en ingresos
                </AppText>
              </View>
              <AppText variant="subtitle" tone="brand">{f.unidades} uds.</AppText>
            </View>
            <ProgressBar value={(f.unidades / maxUnidades) * 100} color={colors.ventas} />
            <View style={styles.filaFooter}>
              <Badge
                label={`Margen ${(f.margen * 100).toFixed(0)}%`}
                tone={top3Margen.has(f.id) ? 'success' : 'neutral'}
              />
            </View>
          </Surface>
        ))}
      </View>

      {/* Ranking 2: Más rentables */}
      <SectionHeading
        title="Top 5 más rentables"
        description="Por margen sobre precio de venta"
      />
      <View style={styles.lista}>
        {masRentables.map((f, idx) => (
          <Surface key={f.id} style={styles.filaCard}>
            <View style={styles.filaHeader}>
              <View style={[styles.posicion, { backgroundColor: colors.success }]}>
                <AppText style={{ color: foregroundFor(colors.success), fontWeight: '800' }}>
                  {idx + 1}
                </AppText>
              </View>
              <View style={{ flex: 1 }}>
                <AppText variant="subtitle" tone="brand">{f.nombre}</AppText>
                <AppText variant="caption" tone="muted">
                  {f.categoria} · ${f.ingreso.toFixed(2)} en ingresos
                </AppText>
              </View>
              <AppText variant="subtitle" tone="brand">
                {(f.margen * 100).toFixed(0)}%
              </AppText>
            </View>
            <ProgressBar value={(f.margen / maxMargen) * 100} color={colors.success} />
            <View style={styles.filaFooter}>
              <Badge
                label={`${f.unidades} uds. vendidas`}
                tone={top3Unidades.has(f.id) ? 'info' : 'neutral'}
              />
            </View>
          </Surface>
        ))}
      </View>

      {onOpenRegistrarVenta ? (
        <Button
          label="Registrar nueva venta"
          onPress={onOpenRegistrarVenta}
          icon={{ ios: 'plus.circle.fill', android: 'add_circle' }}
        />
      ) : null}

      <AdvisorNote
        message={
          hayDesalineacion
            ? `Tus más vendidos no siempre son tus más rentables. ${topMargen?.nombre ?? 'Tu producto estrella'} deja ${((topMargen?.margen ?? 0) * 100).toFixed(0)}% de margen: ¿probamos una promo que lo destaque?`
            : 'Tus productos más vendidos también están entre los más rentables. Buen equilibrio: mantén la producción y prueba promociones suaves en el top 3.'
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  kpiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  avisoCard: { borderWidth: 1, gap: spacing.xs },
  lista: { gap: spacing.sm },
  filaCard: { gap: spacing.sm },
  filaHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  posicion: {
    width: 28, height: 28, borderRadius: 14,
    alignItems: 'center', justifyContent: 'center',
  },
  filaFooter: { flexDirection: 'row', gap: spacing.xs, flexWrap: 'wrap' },
});