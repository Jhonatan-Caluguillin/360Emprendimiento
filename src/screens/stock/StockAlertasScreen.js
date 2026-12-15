import { useMemo, useState } from 'react';
import {
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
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
  critico: { bg: '#FEE2E2', fg: '#991B1B', texto: 'Reponer urgente' },
  atencion: { bg: '#FEF3C7', fg: '#92400E', texto: 'Revisar pronto' },
  sobrestock: { bg: '#E0E7FF', fg: '#3730A3', texto: 'Sobrestock' },
  saludable: { bg: '#DCFCE7', fg: '#166534', texto: 'Saludable' },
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
          placeholderTextColor="#6B7280"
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
    backgroundColor: '#F8FAFC',
  },
  content: {
    padding: 16,
    gap: 14,
    paddingBottom: 28,
  },
  heroCard: {
    backgroundColor: '#EA580C',
    borderRadius: 16,
    padding: 16,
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
    color: '#FFEDD5',
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 4,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '800',
    marginBottom: 4,
  },
  subtitle: {
    color: '#FFF7ED',
    fontSize: 13,
    lineHeight: 18,
  },
  secondaryBtn: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  secondaryBtnText: {
    color: '#EA580C',
    fontWeight: '700',
    fontSize: 13,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  kpiCard: {
    flexGrow: 1,
    flexBasis: '46%',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  kpiLabel: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  kpiValue: {
    fontSize: 19,
    fontWeight: '800',
    color: '#0F172A',
    marginVertical: 2,
  },
  kpiDetail: {
    fontSize: 11,
    color: '#475569',
  },
  advisorBox: {
    backgroundColor: '#FFF7ED',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#FED7AA',
    gap: 8,
  },
  advisorTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#9A3412',
  },
  advisorItem: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 10,
    gap: 4,
  },
  advisorBadge: {
    alignSelf: 'flex-start',
    fontSize: 11,
    fontWeight: '700',
    color: '#C2410C',
    backgroundColor: '#FFEDD5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  advisorText: {
    fontSize: 12,
    color: '#1E293B',
    lineHeight: 17,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    gap: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  searchInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 9,
    fontSize: 14,
    color: '#0F172A',
  },
  filtersRow: {
    gap: 8,
    paddingVertical: 2,
  },
  filterChip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
  },
  filterChipActive: {
    backgroundColor: '#EA580C',
  },
  filterChipText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#334155',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  emptyText: {
    fontSize: 13,
    color: '#64748B',
    paddingVertical: 12,
    textAlign: 'center',
  },
  productCard: {
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 12,
    gap: 10,
    backgroundColor: '#FFFFFF',
  },
  productHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 8,
  },
  productTitleGroup: {
    flex: 1,
  },
  productName: {
    fontSize: 14,
    fontWeight: '700',
    color: '#0F172A',
  },
  productMeta: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '700',
  },
  metricsStrip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    padding: 8,
  },
  metricCell: {
    alignItems: 'center',
    flex: 1,
  },
  metricLabel: {
    fontSize: 10,
    color: '#64748B',
  },
  metricNum: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
    marginTop: 2,
  },
  actionsRow: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  miniBtn: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    backgroundColor: '#FFFFFF',
  },
  miniBtnPrimary: {
    backgroundColor: '#EA580C',
    borderColor: '#EA580C',
  },
  miniBtnText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  miniBtnPrimaryText: {
    color: '#FFFFFF',
  },
});