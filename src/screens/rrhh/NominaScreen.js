import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { empleados, negocio, rrhh } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';

export default function NominaScreen({ onBack }) {
  const [pagos, setPagos] = useState(rrhh.nomina);

  const items = pagos.map((p) => {
    const emp = empleados.find((e) => e.id === p.empleadoId) || {
      nombre: 'Colaborador',
      cargo: '',
      sueldo: 0,
    };
    const totalPagar = emp.sueldo + (p.bono || 0) - (p.descuento || 0);
    return { ...p, ...emp, totalPagar };
  });

  const totalNomina = items.reduce((sum, x) => sum + x.totalPagar, 0);

  const toggleEstadoPago = (id) => {
    setPagos((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              estadoPago: item.estadoPago === 'Pagado' ? 'Pendiente' : 'Pagado',
            }
          : item
      )
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onBack}
          activeOpacity={0.8}
        >
          <Text style={styles.backBtnText}>{'< Recursos Humanos'}</Text>
        </TouchableOpacity>
        <Text style={styles.title}>3. Nómina</Text>
        <Text style={styles.subtitle}>
          Sueldos base, bonos e incentivos del equipo
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.summaryCard}>
          <Text style={styles.summaryLabel}>Total estimado de nómina</Text>
          <Text style={styles.summaryValue}>
            {negocio.moneda} ${totalNomina.toFixed(2)}
          </Text>
          <Text style={styles.summarySub}>
            Incluye sueldos base + bonos - descuentos
          </Text>
        </View>

        {items.map((item) => {
          const pagado = item.estadoPago === 'Pagado';
          return (
            <View key={item.id} style={styles.card}>
              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.name}>{item.nombre}</Text>
                  <Text style={styles.sub}>
                    {item.cargo} · Fecha: {item.fechaPago}
                  </Text>
                </View>
                <Text style={styles.total}>${item.totalPagar.toFixed(2)}</Text>
              </View>

              <Text style={styles.breakdown}>
                Base: ${item.sueldo.toFixed(2)} · Bono: +${item.bono.toFixed(2)} ·
                Desc: -${item.descuento.toFixed(2)}
              </Text>

              <View style={styles.footerRow}>
                <View
                  style={[
                    styles.pill,
                    { backgroundColor: pagado ? '#DCFCE7' : '#FEF3C7' },
                  ]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      { color: pagado ? colors.success : colors.warning },
                    ]}
                  >
                    {item.estadoPago}
                  </Text>
                </View>

                <TouchableOpacity
                  style={styles.payBtn}
                  onPress={() => toggleEstadoPago(item.id)}
                  activeOpacity={0.8}
                >
                  <Text style={styles.payBtnText}>
                    {pagado ? 'Marcar pendiente' : 'Registrar pago'}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { paddingBottom: spacing.xl },
  header: {
    backgroundColor: colors.rrhh,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl + 24,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
    position: 'relative',
    zIndex: 10,
  },
  backBtn: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 4,
    borderRadius: 999,
    marginBottom: spacing.sm,
    zIndex: 20,
    elevation: 20,
  },
  backBtnText: { color: colors.card, fontSize: fontSize.small, fontWeight: '700' },
  title: { color: colors.card, fontSize: fontSize.title + 2, fontWeight: '800' },
  subtitle: { color: 'rgba(255,255,255,0.9)', fontSize: fontSize.body, marginTop: 2 },
  body: { padding: spacing.lg },
  summaryCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(15, 157, 122, 0.35)',
    marginBottom: spacing.md,
  },
  summaryLabel: { color: colors.textMuted, fontSize: fontSize.small + 1, fontWeight: '600' },
  summaryValue: { color: colors.rrhh, fontSize: fontSize.big - 4, fontWeight: '800', marginTop: 2 },
  summarySub: { color: colors.textMuted, fontSize: fontSize.small, marginTop: 2 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  name: { color: colors.text, fontSize: fontSize.subtitle, fontWeight: '700' },
  sub: { color: colors.textMuted, fontSize: fontSize.small, marginTop: 2 },
  total: { color: colors.text, fontSize: fontSize.title, fontWeight: '800' },
  breakdown: { color: colors.textMuted, fontSize: fontSize.small + 1, marginTop: spacing.sm },
  footerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: spacing.md,
  },
  pill: { paddingHorizontal: spacing.sm + 2, paddingVertical: spacing.xs, borderRadius: 999 },
  pillText: { fontSize: fontSize.small, fontWeight: '700' },
  payBtn: {
    backgroundColor: colors.rrhh,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: radius.sm,
  },
  payBtnText: { color: colors.card, fontSize: fontSize.small, fontWeight: '700' },
});