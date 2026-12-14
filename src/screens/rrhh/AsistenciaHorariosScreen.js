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

export default function AsistenciaHorariosScreen({ onBack }) {
  const [registros, setRegistros] = useState(rrhh.asistenciaHorarios);

  const getNombre = (id) =>
    empleados.find((e) => e.id === id)?.nombre || 'Colaborador';

  const marcarSalidaOEstado = (id) => {
    setRegistros((prev) =>
      prev.map((reg) => {
        if (reg.id !== id) return reg;
        if (reg.salida === 'En turno') {
          return { ...reg, salida: '20:30', estado: 'A tiempo' };
        }
        return {
          ...reg,
          estado: reg.estado === 'A tiempo' ? 'Retraso leve' : 'A tiempo',
        };
      })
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
        <Text style={styles.title}>2. Asistencia y horarios</Text>
        <Text style={styles.subtitle}>
          Turnos programados, marcas de entrada y salida
        </Text>
      </View>

      <View style={styles.body}>
        {registros.map((reg) => {
          const esRetraso = reg.estado.toLowerCase().includes('retraso');
          return (
            <View key={reg.id} style={styles.card}>
              <View style={styles.rowBetween}>
                <View>
                  <Text style={styles.name}>{getNombre(reg.empleadoId)}</Text>
                  <Text style={styles.sub}>{reg.dia}</Text>
                </View>
                <View
                  style={[
                    styles.pill,
                    { backgroundColor: esRetraso ? '#FEF3C7' : '#DCFCE7' },
                  ]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      { color: esRetraso ? colors.warning : colors.success },
                    ]}
                  >
                    {reg.estado}
                  </Text>
                </View>
              </View>

              <View style={styles.timesRow}>
                <View style={styles.timeBox}>
                  <Text style={styles.timeLabel}>Turno</Text>
                  <Text style={styles.timeValue}>{reg.programado}</Text>
                </View>
                <View style={styles.timeBox}>
                  <Text style={styles.timeLabel}>Entrada</Text>
                  <Text style={styles.timeValue}>{reg.entrada}</Text>
                </View>
                <View style={styles.timeBox}>
                  <Text style={styles.timeLabel}>Salida</Text>
                  <Text style={styles.timeValue}>{reg.salida}</Text>
                </View>
              </View>

              <TouchableOpacity
                style={styles.actionBtn}
                onPress={() => marcarSalidaOEstado(reg.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.actionBtnText}>
                  {reg.salida === 'En turno'
                    ? 'Registrar salida ahora'
                    : 'Alternar marca de puntualidad'}
                </Text>
              </TouchableOpacity>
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
  pill: { paddingHorizontal: spacing.sm + 2, paddingVertical: spacing.xs, borderRadius: 999 },
  pillText: { fontSize: fontSize.small, fontWeight: '700' },
  timesRow: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.md },
  timeBox: {
    flex: 1,
    backgroundColor: colors.background,
    borderRadius: radius.sm,
    padding: spacing.sm,
  },
  timeLabel: { color: colors.textMuted, fontSize: fontSize.small },
  timeValue: { color: colors.text, fontSize: fontSize.body, fontWeight: '700', marginTop: 2 },
  actionBtn: {
    marginTop: spacing.md,
    backgroundColor: '#E6F6F2',
    borderRadius: radius.sm,
    paddingVertical: spacing.sm + 2,
    alignItems: 'center',
  },
  actionBtnText: { color: colors.rrhh, fontSize: fontSize.small + 1, fontWeight: '700' },
});