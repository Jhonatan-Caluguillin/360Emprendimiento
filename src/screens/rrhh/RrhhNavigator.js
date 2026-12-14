import { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { negocio, rrhh } from '../../data/mockData';
import { colors, fontSize, radius, spacing } from '../../theme';
import AsistenciaHorariosScreen from './AsistenciaHorariosScreen';
import CapacitacionScreen from './CapacitacionScreen';
import ColaboradoresScreen from './ColaboradoresScreen';
import NominaScreen from './NominaScreen';
import TareasScreen from './TareasScreen';

const HERRAMIENTAS = [
  {
    key: 'colaboradores',
    numero: '1.',
    titulo: 'Colaboradores',
    descripcion: 'Datos y roles de cada integrante de tu equipo.',
    icono: '🪪',
  },
  {
    key: 'asistencia',
    numero: '2.',
    titulo: 'Asistencia y horarios',
    descripcion: 'Controla turnos, entradas y salidas.',
    icono: '🕒',
  },
  {
    key: 'nomina',
    numero: '3.',
    titulo: 'Nómina',
    descripcion: 'Calcula y registra los pagos de tu equipo.',
    icono: '💳',
  },
  {
    key: 'tareas',
    numero: '4.',
    titulo: 'Tareas y desempeño',
    descripcion: 'Asigna tareas y evalúa resultados.',
    icono: '✅',
  },
  {
    key: 'capacitacion',
    numero: '5.',
    titulo: 'Capacitación',
    descripcion: 'Cursos y formación para hacer crecer a tu equipo.',
    icono: '🎓',
  },
];

export default function RrhhNavigator({ onBackToInicio }) {
  const [pantallaActiva, setPantallaActiva] = useState('hub');

  const volverAlHub = () => setPantallaActiva('hub');

  if (pantallaActiva === 'colaboradores') {
    return <ColaboradoresScreen onBack={volverAlHub} />;
  }
  if (pantallaActiva === 'asistencia') {
    return <AsistenciaHorariosScreen onBack={volverAlHub} />;
  }
  if (pantallaActiva === 'nomina') {
    return <NominaScreen onBack={volverAlHub} />;
  }
  if (pantallaActiva === 'tareas') {
    return <TareasScreen onBack={volverAlHub} />;
  }
  if (pantallaActiva === 'capacitacion') {
    return <CapacitacionScreen onBack={volverAlHub} />;
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.hero}>
        {onBackToInicio ? (
          <TouchableOpacity
            style={styles.backPill}
            onPress={onBackToInicio}
            activeOpacity={0.8}
          >
            <Text style={styles.backPillText}>{'< Inicio'}</Text>
          </TouchableOpacity>
        ) : null}

        <View style={styles.heroRow}>
          <View style={styles.heroIconBox}>
            <Text style={styles.heroIcon}>👥</Text>
          </View>
          <View style={styles.heroTextWrap}>
            <Text style={styles.heroTitle}>Recursos Humanos</Text>
            <Text style={styles.heroSubtitle}>
              Organiza tu equipo, talento y desempeño · {negocio.nombre}
            </Text>
          </View>
        </View>

        <View style={styles.badge}>
          <Text style={styles.badgeText}>5 herramientas disponibles</Text>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.sectionTitle}>¿Qué puedes hacer aquí?</Text>
        <Text style={styles.sectionSubtitle}>
          Elige una herramienta para empezar.
        </Text>

        {HERRAMIENTAS.map((item) => (
          <TouchableOpacity
            key={item.key}
            style={styles.toolCard}
            activeOpacity={0.8}
            onPress={() => setPantallaActiva(item.key)}
          >
            <View style={styles.toolIconBox}>
              <Text style={styles.toolIcon}>{item.icono}</Text>
            </View>
            <View style={styles.toolInfo}>
              <Text style={styles.toolTitle}>
                <Text style={styles.toolNumber}>{item.numero} </Text>
                {item.titulo}
              </Text>
              <Text style={styles.toolDesc}>{item.descripcion}</Text>
            </View>
            <View style={styles.chevronBox}>
              <Text style={styles.chevron}>›</Text>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.advisorCard}>
          <View style={styles.advisorAvatar}>
            <Text style={styles.advisorAvatarText}>360</Text>
          </View>
          <View style={styles.advisorContent}>
            <Text style={styles.advisorTitle}>Consejo de tu asesor 360</Text>
            <Text style={styles.advisorText}>{rrhh.consejoAsesor}</Text>
          </View>
        </View>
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
    paddingBottom: spacing.xl,
  },
  hero: {
    backgroundColor: colors.rrhh,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl + 24,
    paddingBottom: spacing.lg,
    borderBottomLeftRadius: radius.lg,
    borderBottomRightRadius: radius.lg,
    position: 'relative',
    zIndex: 10,
  },
  backPill: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 4,
    borderRadius: 999,
    marginBottom: spacing.md,
    zIndex: 20,
    elevation: 20,
  },
  backPillText: {
    color: colors.card,
    fontSize: fontSize.small,
    fontWeight: '700',
  },
  heroRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  heroIconBox: {
    width: 52,
    height: 52,
    borderRadius: radius.md,
    backgroundColor: colors.card,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  heroIcon: {
    fontSize: 24,
  },
  heroTextWrap: {
    flex: 1,
  },
  heroTitle: {
    color: colors.card,
    fontSize: fontSize.title + 2,
    fontWeight: '800',
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.92)',
    fontSize: fontSize.body,
    marginTop: 2,
  },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(15, 23, 42, 0.22)',
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs + 2,
    borderRadius: 999,
    marginTop: spacing.md,
  },
  badgeText: {
    color: colors.card,
    fontSize: fontSize.small,
    fontWeight: '700',
  },
  body: {
    padding: spacing.lg,
  },
  sectionTitle: {
    color: colors.text,
    fontSize: fontSize.title,
    fontWeight: '800',
  },
  sectionSubtitle: {
    color: colors.textMuted,
    fontSize: fontSize.body,
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.card,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(15, 157, 122, 0.28)',
  },
  toolIconBox: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: colors.rrhh,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  toolIcon: {
    fontSize: 20,
  },
  toolInfo: {
    flex: 1,
  },
  toolTitle: {
    color: colors.text,
    fontSize: fontSize.subtitle,
    fontWeight: '700',
  },
  toolNumber: {
    color: colors.rrhh,
    fontWeight: '800',
  },
  toolDesc: {
    color: colors.textMuted,
    fontSize: fontSize.small + 1,
    marginTop: 2,
  },
  chevronBox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#E6F6F2',
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: spacing.sm,
  },
  chevron: {
    color: colors.rrhh,
    fontSize: 18,
    fontWeight: '700',
    lineHeight: 20,
  },
  advisorCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E6F6F2',
    borderRadius: radius.md,
    padding: spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(15, 157, 122, 0.35)',
    marginTop: spacing.xs,
  },
  advisorAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.navy,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  advisorAvatarText: {
    color: colors.card,
    fontSize: fontSize.small,
    fontWeight: '800',
  },
  advisorContent: {
    flex: 1,
  },
  advisorTitle: {
    color: colors.rrhh,
    fontSize: fontSize.body,
    fontWeight: '800',
  },
  advisorText: {
    color: colors.text,
    fontSize: fontSize.small + 1,
    marginTop: 2,
    lineHeight: 18,
  },
});