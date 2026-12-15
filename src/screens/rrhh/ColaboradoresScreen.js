import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { empleados, rrhh } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';

export default function ColaboradoresScreen({ onBack }) {
  const [seleccionadoId, setSeleccionadoId] = useState(empleados[0]?.id || null);

  const lista = empleados.map((emp) => {
    const extra =
      rrhh.colaboradoresDetalle.find((d) => d.empleadoId === emp.id) || {};
    return { ...emp, ...extra };
  });

  const activo = lista.find((item) => item.id === seleccionadoId) || lista[0];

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
        <Text style={styles.title}>1. Colaboradores</Text>
        <Text style={styles.subtitle}>
          Datos, roles y turnos de tu equipo en Taza y Tinta
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.kpiRow}>
          <View style={styles.kpiCard}>
            <Text style={styles.kpiValue}>{lista.length}</Text>
            <Text style={styles.kpiLabel}>Integrantes</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={[styles.kpiValue, { color: colors.success }]}>
              {lista.filter((x) => x.estado === 'Activo').length}
            </Text>
            <Text style={styles.kpiLabel}>Activos</Text>
          </View>
          <View style={styles.kpiCard}>
            <Text style={[styles.kpiValue, { color: colors.rrhh }]}>
              {Math.round(
                lista.reduce((acc, x) => acc + (x.puntualidad || 0), 0) /
                  (lista.length || 1)
              )}
              %
            </Text>
            <Text style={styles.kpiLabel}>Puntualidad</Text>
          </View>
        </View>

        {lista.map((col) => {
          const isSelected = activo && col.id === activo.id;
          return (
            <TouchableOpacity
              key={col.id}
              style={[styles.card, isSelected && styles.cardSelected]}
              onPress={() => setSeleccionadoId(col.id)}
              activeOpacity={0.85}
            >
              <View style={styles.cardTop}>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {col.nombre
                      .split(' ')
                      .map((p) => p[0])
                      .slice(0, 2)
                      .join('')}
                  </Text>
                </View>
                <View style={styles.cardMain}>
                  <Text style={styles.name}>{col.nombre}</Text>
                  <Text style={styles.role}>
                    {col.cargo} · {col.turno}
                  </Text>
                </View>
                <View style={styles.statusPill}>
                  <Text style={styles.statusText}>{col.estado}</Text>
                </View>
              </View>
              <Text style={styles.meta}>
                Especialidad: {col.especialidad} · Tel: {col.telefono}
              </Text>
            </TouchableOpacity>
          );
        })}

        {activo ? (
          <View style={styles.detailCard}>
            <Text style={styles.detailTitle}>Ficha rápida · {activo.nombre}</Text>
            <Text style={styles.detailLine}>Rol: {activo.cargo}</Text>
            <Text style={styles.detailLine}>Turno asignado: {activo.turno}</Text>
            <Text style={styles.detailLine}>
              Ingreso: {activo.ingreso} · Tareas al día: {activo.tareasCompletadas}%
            </Text>
          </View>
        ) : null}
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
  kpiRow: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  kpiCard: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    alignItems: 'center',
  },
  kpiValue: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  kpiLabel: { fontSize: fontSize.small, color: colors.textMuted, marginTop: 2 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  cardSelected: { borderColor: colors.rrhh, borderWidth: 1.5 },
  cardTop: { flexDirection: 'row', alignItems: 'center' },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#E6F6F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  avatarText: { color: colors.rrhh, fontWeight: '800', fontSize: fontSize.body },
  cardMain: { flex: 1 },
  name: { color: colors.text, fontSize: fontSize.subtitle, fontWeight: '700' },
  role: { color: colors.textMuted, fontSize: fontSize.small + 1, marginTop: 2 },
  statusPill: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs,
    borderRadius: 999,
  },
  statusText: { color: colors.success, fontSize: fontSize.small, fontWeight: '700' },
  meta: { color: colors.textMuted, fontSize: fontSize.small, marginTop: spacing.sm },
  detailCard: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: colors.rrhh,
    borderWidth: 1,
    borderColor: colors.border,
  },
  detailTitle: { color: colors.text, fontSize: fontSize.subtitle, fontWeight: '800', marginBottom: spacing.xs },
  detailLine: { color: colors.text, fontSize: fontSize.body, marginTop: 2 },
});