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

export default function CapacitacionScreen({ onBack }) {
  const [cursos, setCursos] = useState(rrhh.capacitaciones);

  const nombresAsignados = (ids = []) =>
    ids
      .map((id) => empleados.find((e) => e.id === id)?.nombre.split(' ')[0])
      .filter(Boolean)
      .join(', ');

  const avanzarCurso = (id) => {
    setCursos((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c;
        const nuevoProgreso =
          c.progreso >= 100 ? 40 : Math.min(100, c.progreso + 25);
        return { ...c, progreso: nuevoProgreso };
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
        <Text style={styles.title}>5. Capacitación</Text>
        <Text style={styles.subtitle}>
          Formación corta y práctica para crecer en el negocio
        </Text>
      </View>

      <View style={styles.body}>
        {cursos.map((curso) => (
          <View key={curso.id} style={styles.card}>
            <View style={styles.rowBetween}>
              <Text style={styles.category}>{curso.categoria}</Text>
              <Text style={styles.duration}>{curso.duracion}</Text>
            </View>

            <Text style={styles.titleCard}>{curso.titulo}</Text>
            <Text style={styles.assigned}>
              Equipo: {nombresAsignados(curso.asignadoA)}
            </Text>

            <View style={styles.progressTrack}>
              <View
                style={[styles.progressFill, { width: `${curso.progreso}%` }]}
              />
            </View>
            <View style={styles.rowBetween}>
              <Text style={styles.progressText}>Avance: {curso.progreso}%</Text>
              <TouchableOpacity
                style={styles.advanceBtn}
                onPress={() => avanzarCurso(curso.id)}
                activeOpacity={0.8}
              >
                <Text style={styles.advanceBtnText}>
                  {curso.progreso >= 100 ? 'Reiniciar práctica' : '+25% avance'}
                </Text>
              </TouchableOpacity>
            </View>

            <Text style={styles.alertText}>Asesor 360: {curso.alerta}</Text>
          </View>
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
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    marginBottom: spacing.md,
  },
  rowBetween: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  category: { color: colors.rrhh, fontSize: fontSize.small, fontWeight: '800' },
  duration: { color: colors.textMuted, fontSize: fontSize.small },
  titleCard: {
    color: colors.text,
    fontSize: fontSize.subtitle,
    fontWeight: '700',
    marginTop: spacing.xs,
  },
  assigned: { color: colors.textMuted, fontSize: fontSize.small, marginTop: 2 },
  progressTrack: {
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 999,
    overflow: 'hidden',
    marginTop: spacing.md,
    marginBottom: spacing.sm,
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.rrhh,
    borderRadius: 999,
  },
  progressText: { color: colors.text, fontSize: fontSize.small, fontWeight: '700' },
  advanceBtn: {
    backgroundColor: '#E6F6F2',
    paddingHorizontal: spacing.sm + 4,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.sm,
  },
  advanceBtnText: { color: colors.rrhh, fontSize: fontSize.small, fontWeight: '700' },
  alertText: {
    color: colors.textMuted,
    fontSize: fontSize.small,
    marginTop: spacing.sm + 2,
  },
});