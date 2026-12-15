import { useMemo, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { colors, fontSize, radius, spacing } from '../../theme';
import {
    ALERTAS_ASESOR_360,
    STOCK_KPIS,
    STOCK_NEGOCIO,
    calcularDiasCobertura,
    calcularSugerenciaCompra,
} from './stockData';

const FILTROS = [
  { key: 'todos', label: 'Todos' },
  { key: 'critico', label: 'Crítico' },
  { key: 'atencion', label: 'Por vencer/bajo' },
  { key: 'sobrestock', label: 'Sobrestock' },
  { key: 'saludable', label: 'Saludable' },
];

const BADGE_CONFIG = {
  critico: { bg: '#FEE2E2', fg: colors.danger, texto: 'Reponer urgente' },
  atencion: { bg: '#FEF3C7', fg: colors.warning, texto: 'Revisar pronto' },
  sobrestock: { bg: '#EDE9FE', fg: colors.posicionamiento, texto: 'Sobrestock' },
  saludable: { bg: '#DCFCE7', fg: colors.success, texto: 'Saludable' },
};

export default function StockAlertasScreen({
  productos = [],
  onIrAReposicion,
  onAjustarStockRapido,
}) {
  const [busqueda, setBusqueda] = useState('');
  const [filtroEstado, setFiltroEstado] = useState('todos');

  const productosFiltrados = useMemo(() => {
    return productos.filter((item) => {
      const coincideEstado =
        filtroEstado === 'todos' || item.estado === filtroEstado;
      const texto = busqueda.trim().toLowerCase();
      const coincideTexto =
        !texto ||
        item.nombre.toLowerCase().includes(texto) ||
        item.categoria.toLowerCase().includes(texto) ||
        item.proveedorPrincipal.toLowerCase().includes(texto);
      return coincideEstado && coincideTexto;
    });
  }, [productos, busqueda, filtroEstado]);

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.heroCard}>
        <View style={styles.heroTopRow}>
          <View style={styles.heroTextBlock}>
            <Text style={styles.kicker}>
              {STOCK_NEGOCIO.nombre} · {STOCK_NEGOCIO.area}
            </Text>
            <Text style={styles.title}>Control de Stock y Alertas</Text>
            <Text style={styles.subtitle}>
              Detecta quiebres antes de perder ventas y frena compras
              innecesarias cuando hay exceso.
            </Text>
          </View>
          {onIrAReposicion ? (
            <Pressable
              style={styles.secondaryBtn}
              onPress={onIrAReposicion}
              accessibilityRole="button"
            >
              <Text style={styles.secondaryBtnText}>Reposición →</Text>
            </Pressable>
          ) : null}
        </View>
      </View>

      <View style={styles.kpiGrid}>
        {STOCK_KPIS.map((kpi) => (
          <View key={kpi.id} style={styles.kpiCard}>
            <Text style={styles.kpiLabel}>{kpi.label}</Text>
            <Text style={styles.kpiValue}>{kpi.valor}</Text>
            <Text style={styles.kpiDetail}>{kpi.detalle}</Text>
          </View>
        ))}
      </View>

      <View style={styles.advisorBox}>
        <Text style={styles.advisorTitle}>Consejos y alertas del Asesor 360</Text>
        {ALERTAS_ASESOR_360.map((alerta) => (
          <View key={alerta.id} style={styles.advisorItem}>
            <Text style={styles.advisorBadge}>{alerta.tipo}</Text>
            <Text style={styles.advisorText}>{alerta.mensaje}</Text>
          </View>
        ))}
      </View>

      <View style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Inventario y días de cobertura</Text>
        <TextInput
          value={busqueda}
          onChangeText={setBusqueda}
          placeholder="Buscar producto, categoría o proveedor..."
          placeholderTextColor={colors.textMuted}
          style={styles.searchInput}
        />

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filtersRow}
        >
          {FILTROS.map((f) => {
            const activo = filtroEstado === f.key;
            return (
              <Pressable
                key={f.key}
                onPress={() => setFiltroEstado(f.key)}
                style={[styles.filterChip, activo && styles.filterChipActive]}
              >
                <Text
                  style={[
                    styles.filterChipText,
                    activo && styles.filterChipTextActive,
                  ]}
                >
                  {f.label}
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>

        {productosFiltrados.length === 0 ? (
          <Text style={styles.emptyText}>
            No hay productos que coincidan con el filtro seleccionado.
          </Text>
        ) : (
          productosFiltrados.map((prod) => {
            const dias = calcularDiasCobertura(
              prod.stockActual,
              prod.ventaDiaria
            );
            const sugerencia = calcularSugerenciaCompra(prod);
            const badge = BADGE_CONFIG[prod.estado] || BADGE_CONFIG.saludable;

            return (
              <View key={prod.id} style={styles.productCard}>
                <View style={styles.productHeader}>
                  <View style={styles.productTitleGroup}>
                    <Text style={styles.productName}>{prod.nombre}</Text>
                    <Text style={styles.productMeta}>
                      {prod.categoria} · Prov: {prod.proveedorPrincipal}
                    </Text>
                  </View>
                  <View style={[styles.badge, { backgroundColor: badge.bg }]}>
                    <Text style={[styles.badgeText, { color: badge.fg }]}>
                      {badge.texto}
                    </Text>
                  </View>
                </View>

                <View style={styles.metricsStrip}>
                  <View style={styles.metricCell}>
                    <Text style={styles.metricLabel}>Stock actual</Text>
                    <Text style={styles.metricNum}>{prod.stockActual} u</Text>
                  </View>
                  <View style={styles.metricCell}>
                    <Text style={styles.metricLabel}>Mínimo</Text>
                    <Text style={styles.metricNum}>{prod.stockMinimo} u</Text>
                  </View>
                  <View style={styles.metricCell}>
                    <Text style={styles.metricLabel}>Cobertura</Text>
                    <Text style={styles.metricNum}>{dias} días</Text>
                  </View>
                  <View style={styles.metricCell}>
                    <Text style={styles.metricLabel}>Sugerido</Text>
                    <Text style={styles.metricNum}>
                      {sugerencia.unidadesSugeridas} u
                    </Text>
                  </View>
                </View>

                {onAjustarStockRapido ? (
                  <View style={styles.actionsRow}>
                    <Pressable
                      style={styles.miniBtn}
                      onPress={() => onAjustarStockRapido(prod.id, -1)}
                    >
                      <Text style={styles.miniBtnText}>-1 salida</Text>
                    </Pressable>
                    <Pressable
                      style={[styles.miniBtn, styles.miniBtnPrimary]}
                      onPress={() => onAjustarStockRapido(prod.id, 5)}
                    >
                      <Text
                        style={[styles.miniBtnText, styles.miniBtnPrimaryText]}
                      >
                        +5 entrada
                      </Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            );
          })
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: spacing.md,
    gap: 14,
    paddingBottom: spacing.lg,
  },
  heroCard: {
    backgroundColor: colors.stock,
    borderRadius: radius.lg,
    padding: spacing.md,
  },
  heroTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  heroTextBlock: {
    flex: 1,
  },
  kicker: {
    color: colors.card,
    fontSize: fontSize.small,
    fontWeight: '700',
    marginBottom: spacing.xs,
    opacity: 0.9,
  },
  title: {
    color: colors.card,
    fontSize: fontSize.title,
    fontWeight: '800',
    marginBottom: spacing.xs,
  },
  subtitle: {
    color: colors.card,
    fontSize: fontSize.body,
    lineHeight: 19,
    opacity: 0.95,
  },
  secondaryBtn: {
    backgroundColor: colors.card,
    paddingHorizontal: 12,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  secondaryBtnText: {
    color: colors.stock,
    fontWeight: '700',
    fontSize: fontSize.body,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  kpiCard: {
    flexGrow: 1,
    flexBasis: '46%',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 12,
    borderWidth: 1,
    borderColor: colors.border,
  },
  kpiLabel: {
    fontSize: fontSize.small,
    color: colors.textMuted,
    fontWeight: '600',
  },
  kpiValue: {
    fontSize: 19,
    fontWeight: '800',
    color: colors.text,
    marginVertical: 2,
  },
  kpiDetail: {
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  advisorBox: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.stock,
    gap: spacing.sm,
  },
  advisorTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '800',
    color: colors.stock,
  },
  advisorItem: {
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: 10,
    gap: spacing.xs,
  },
  advisorBadge: {
    alignSelf: 'flex-start',
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.stock,
    backgroundColor: colors.card,
    paddingHorizontal: spacing.sm,
    paddingVertical: 2,
    borderRadius: spacing.xs,
    borderWidth: 1,
    borderColor: colors.border,
  },
  advisorText: {
    fontSize: fontSize.body,
    color: colors.text,
    lineHeight: 18,
  },
  sectionCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: 14,
    borderWidth: 1,
    borderColor: colors.border,
    gap: 10,
  },
  sectionTitle: {
    fontSize: fontSize.subtitle,
    fontWeight: '800',
    color: colors.text,
  },
  searchInput: {
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: fontSize.body,
    color: colors.text,
  },
  filtersRow: {
    gap: spacing.sm,
    paddingVertical: 2,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: colors.background,
    borderWidth: 1,
    borderColor: colors.border,
  },
  filterChipActive: {
    backgroundColor: colors.stock,
    borderColor: colors.stock,
  },
  filterChipText: {
    fontSize: fontSize.small,
    fontWeight: '600',
    color: colors.text,
  },
  filterChipTextActive: {
    color: colors.card,
  },
  emptyText: {
    fontSize: fontSize.body,
    color: colors.textMuted,
    paddingVertical: 12,
    textAlign: 'center',
  },
  productCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: 12,
    gap: 10,
    backgroundColor: colors.card,
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  productTitleGroup: {
    flex: 1,
  },
  productName: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.text,
  },
  productMeta: {
    fontSize: fontSize.small,
    color: colors.textMuted,
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.sm,
  },
  badgeText: {
    fontSize: fontSize.small,
    fontWeight: '700',
  },
  metricsStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  metricCell: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: fontSize.small,
    color: colors.textMuted,
  },
  metricNum: {
    fontSize: fontSize.body,
    fontWeight: '700',
    color: colors.text,
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: spacing.sm,
  },
  miniBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  miniBtnPrimary: {
    backgroundColor: colors.stock,
    borderColor: colors.stock,
  },
  miniBtnText: {
    fontSize: fontSize.small,
    fontWeight: '700',
    color: colors.text,
  },
  miniBtnPrimaryText: {
    color: colors.card,
  },
});