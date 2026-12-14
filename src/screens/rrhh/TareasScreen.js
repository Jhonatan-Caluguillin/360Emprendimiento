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

export default function TareasScreen({ onBack }) {
  const [tareas, setTareas] = useState(rrhh.tareasDesempeno);

  const getNombre = (id) =>
    empleados.find((e) => e.id === id)?.nombre || 'Colaborador';

  const toggleTarea = (id) => {
    setTareas((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completada: !t.completada } : t))
    );
  };

  const completadasCount = tareas.filter((t) => t.completada).length;
  const promedioDesempeno = (
    tareas.reduce((acc, t) => acc + (t.puntaje || 0), 0) / (tareas.length || 1)
  ).toFixed(1);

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
        <Text style={styles.title}>4. Tareas y desempeño</Text>
        <Text style={styles.subtitle}>
          Seguimiento diario de tareas y evaluación del equipo
        </Text>
      </View>

      <View style={styles.body}>
        <View style={styles.kpiRow}>
          <View style={styles.kpiBox}>
            <Text style={styles.kpiNum}>
              {completadasCount}/{tareas.length}
            </Text>
            <Text style={styles.kpiLbl}>Tareas listas</Text>
          </View>
          <View style={styles.kpiBox}>
            <Text style={[styles.kpiNum, { color: colors.rrhh }]}>
              {promedioDesempeno} / 5.0
            </Text>
            <Text style={styles.kpiLbl}>Desempeño promedio</Text>
          </View>
        </View>

        {tareas.map((t) => (
          <TouchableOpacity
            key={t.id}
            style={styles.card}
            onPress={() => toggleTarea(t.id)}
            activeOpacity={0.85}
          >
            <View style={styles.row}>
              <View style={[styles.check, t.completada && styles.checkDone]}>
                <Text style={styles.checkText}>{t.completada ? '✓' : ''}</Text>
              </View>
              <View style={styles.main}>
                <Text
                  style={[styles.taskTitle, t.completada && styles.taskDone]}
                >
                  {t.titulo}
                </Text>
                <Text style={styles.meta}>
                  {getNombre(t.empleadoId)} · Prioridad: {t.prioridad} · Nota:{' '}
                  {t.puntaje}
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        ))}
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
  kpiBox: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
  },
  kpiNum: { fontSize: fontSize.title, fontWeight: '800', color: colors.text },
  kpiLbl: { fontSize: fontSize.small, color: colors.textMuted, marginTop: 2 },
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  check: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: colors.rrhh,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  checkDone: { backgroundColor: colors.rrhh },
  checkText: { color: colors.card, fontWeight: '800', fontSize: fontSize.small + 1 },
  main: { flex: 1 },
  taskTitle: { color: colors.text, fontSize: fontSize.body + 1, fontWeight: '700' },
  taskDone: { textDecorationLine: 'line-through', color: colors.textMuted },
  meta: { color: colors.textMuted, fontSize: fontSize.small, marginTop: 3 },
});