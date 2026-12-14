import {
    AppText, Badge, Button, ProgressBar, Surface,
} from '@/components/atoms';
import { AdvisorNote, KpiCard, SectionHeading } from '@/components/molecules';
import { ModuleHeader } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { colors, radius, spacing } from '@/theme';
import { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { useVentasStore } from './VentasStore';

type Props = {
  onBack?: () => void;
  onOpenRegistrarVenta?: () => void;
};

const iconResumen = { ios: 'doc.text.fill', android: 'description' } as const;

// Paleta de acentos por categoría (reutiliza colores del tema)
const colorCategoria: Record<string, string> = {
  'Cafés': colors.ventas,
  'Bebidas': colors.finanzas,
  'Salados': colors.stock,
  'Dulces': colors.experiencia,
};

function etiquetaDia(fechaISO: string) {
  const d = new Date(fechaISO);
  const dias = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  return `${dias[d.getDay()]} ${d.getDate()}`;
}

export function ResumenVentasScreen({ onBack, onOpenRegistrarVenta }: Props) {
  const { ventas, productos, metas, recompensas } = useVentasStore();

  // --- KPIs ---
  const ingresosTotales = useMemo(
    () => ventas.reduce((s, v) => s + v.total, 0),
    [ventas]
  );
  const ticketPromedio = ventas.length ? ingresosTotales / ventas.length : 0;
  const cumplimiento = metas.mensual > 0 ? (ingresosTotales / metas.mensual) * 100 : 0;

  const clientesAtendidos = useMemo(() => {
    const set = new Set(ventas.map(v => v.clienteId));
    return set.size;
  }, [ventas]);

  // --- Mezcla por categoría ---
  const categorias = useMemo(() => {
    const mapa: Record<string, number> = {};
    ventas.forEach(v => {
      v.items.forEach(item => {
        const p = productos.find(x => x.id === item.productoId);
        if (!p) return;
        const subtotal = p.precio * item.cantidad;
        mapa[p.categoria] = (mapa[p.categoria] ?? 0) + subtotal;
      });
    });
    const total = Object.values(mapa).reduce((s, x) => s + x, 0) || 1;
    return Object.entries(mapa)
      .map(([categoria, monto]) => ({
        categoria,
        monto,
        porcentaje: (monto / total) * 100,
      }))
      .sort((a, b) => b.monto - a.monto);
  }, [ventas, productos]);

  const categoriaLider = categorias[0];

  // --- Evolución últimos 7 días ---
  const evolucion = useMemo(() => {
    // Tomamos el día más reciente en ventas y miramos los 6 días anteriores
    if (ventas.length === 0) return [];
    const fechas = ventas
      .map(v => new Date(v.fecha))
      .sort((a, b) => b.getTime() - a.getTime());
    const ultima = fechas[0];
    const dias: { etiqueta: string; total: number; key: string }[] = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date(ultima);
      d.setDate(ultima.getDate() - i);
      const key = d.toISOString().slice(0, 10);
      const total = ventas
        .filter(v => v.fecha.slice(0, 10) === key)
        .reduce((s, v) => s + v.total, 0);
      dias.push({ key, etiqueta: etiquetaDia(d.toISOString()), total });
    }
    return dias;
  }, [ventas]);

  const maxDia = Math.max(1, ...evolucion.map(d => d.total));
  const diaMasFuerte = [...evolucion].sort((a, b) => b.total - a.total)[0];
  const diaMasDebil = [...evolucion].sort((a, b) => a.total - b.total)[0];

  return (
    <ScreenContainer>
      <ModuleHeader
        title="Resumen de ventas"
        description="Ticket promedio, mezcla y evolución"
        accent={colors.ventas}
        icon={iconResumen}
        onBack={onBack}
        backLabel="Volver"
      />

      {/* KPIs principales */}
      <View style={styles.kpiRow}>
        <KpiCard
          label="Ingresos del período"
          value={`$${ingresosTotales.toFixed(2)}`}
          detail={`${ventas.length} ventas`}
          accent={colors.ventas}
        />
        <KpiCard
          label="Ticket promedio"
          value={`$${ticketPromedio.toFixed(2)}`}
          detail="Por venta"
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
        <KpiCard
          label="Clientes atendidos"
          value={clientesAtendidos}
          detail="Con al menos 1 venta"
          accent={colors.ventas}
        />
      </View>

      {/* Mezcla por categoría */}
      <SectionHeading
        title="Mezcla por categoría"
        description="Participación en ingresos"
      />
      <Surface style={styles.bloque}>
        {categorias.length === 0 ? (
          <AppText tone="muted">Aún no hay ventas para calcular la mezcla.</AppText>
        ) : (
          categorias.map(cat => {
            const color = colorCategoria[cat.categoria] ?? colors.ventas;
            return (
              <View key={cat.categoria} style={styles.catRow}>
                <View style={styles.catHeader}>
                  <View style={styles.catLabelRow}>
                    <View style={[styles.catDot, { backgroundColor: color }]} />
                    <AppText variant="subtitle" tone="brand">{cat.categoria}</AppText>
                  </View>
                  <AppText variant="caption" tone="muted">
                    ${cat.monto.toFixed(2)} · {cat.porcentaje.toFixed(0)}%
                  </AppText>
                </View>
                <ProgressBar value={cat.porcentaje} color={color} />
              </View>
            );
          })
        )}
      </Surface>

      {/* Evolución últimos 7 días */}
      <SectionHeading
        title="Evolución diaria"
        description="Últimos 7 días con actividad"
      />
      <Surface style={styles.bloque}>
        {evolucion.length === 0 ? (
          <AppText tone="muted">Sin datos para graficar.</AppText>
        ) : (
          <>
            <View style={styles.barrasContainer}>
              {evolucion.map(d => {
                const altura = Math.max(6, (d.total / maxDia) * 120);
                return (
                  <View key={d.key} style={styles.barraCol}>
                    <AppText variant="caption" tone="muted" style={styles.barraValor}>
                      ${d.total.toFixed(0)}
                    </AppText>
                    <View style={[styles.barra, { height: altura, backgroundColor: colors.ventas }]} />
                    <AppText variant="caption" tone="muted" style={styles.barraDia}>
                      {d.etiqueta}
                    </AppText>
                  </View>
                );
              })}
            </View>
            <View style={styles.evolucionResumen}>
              {diaMasFuerte ? (
                <Badge label={`Día fuerte: ${diaMasFuerte.etiqueta} ($${diaMasFuerte.total.toFixed(2)})`} tone="success" />
              ) : null}
              {diaMasDebil ? (
                <Badge label={`Día débil: ${diaMasDebil.etiqueta} ($${diaMasDebil.total.toFixed(2)})`} tone="warning" />
              ) : null}
            </View>
          </>
        )}
      </Surface>

      {/* Acción rápida */}
      {onOpenRegistrarVenta ? (
        <Button
          label="Registrar nueva venta"
          onPress={onOpenRegistrarVenta}
          icon={{ ios: 'plus.circle.fill', android: 'add_circle' }}
        />
      ) : null}

      {/* Consejo del asesor */}
      <AdvisorNote
        message={
          categoriaLider
            ? `Tu categoría líder es ${categoriaLider.categoria} (${categoriaLider.porcentaje.toFixed(0)}% de tus ingresos). ${diaMasDebil ? `El ${diaMasDebil.etiqueta} fue tu día más débil: prueba una promo de tarde para equilibrar.` : ''}`
            : `Aún no tienes ventas registradas. Registra tus primeras ventas para ver la mezcla y la evolución.`
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  kpiRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  bloque: { gap: spacing.sm },
  catRow: { gap: spacing.xs },
  catHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  catLabelRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  catDot: { width: 10, height: 10, borderRadius: 5 },
  barrasContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    gap: spacing.xs,
    paddingTop: spacing.sm,
  },
  barraCol: { flex: 1, alignItems: 'center', gap: spacing.xs },
  barra: { width: '100%', maxWidth: 28, borderRadius: radius.sm },
  barraValor: { fontSize: 10 },
  barraDia: { fontSize: 10 },
  evolucionResumen: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs, marginTop: spacing.xs },
});