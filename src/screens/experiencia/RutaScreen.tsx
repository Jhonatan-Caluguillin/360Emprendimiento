import { StyleSheet, View } from 'react-native';
import { AppText, Badge, Button, Surface } from '@/components/atoms';
import { SectionHeading } from '@/components/molecules';
import { colors, radius, spacing } from '@/theme';
import { NOMBRE_AREA, type Paso } from './ruta';
import type { PerfilCompleto } from './types';

type Props = { perfil: PerfilCompleto; pasos: readonly Paso[]; onNext: () => void; onEdit: () => void };

export function RutaScreen({ perfil, pasos, onNext, onEdit }: Props) {
  return (
    <View style={styles.stack}>
      <SectionHeading title={'Tu ruta para ' + perfil.nombre} description="Estas son acciones iniciales según tus respuestas. Puedes hacerlas a tu ritmo." />
      <Surface>
        <AppText variant="subtitle" tone="brand">Un paso a la vez</AppText>
        <AppText>Empieza por la primera acción y marca cada avance cuando lo hayas realizado.</AppText>
        <AppText variant="caption" tone="muted">Esta ruta se genera con reglas de orientación, no con predicciones de IA.</AppText>
      </Surface>
      {pasos.map((paso, index) => (
        <Surface key={paso.id}>
          <View style={styles.row}>
            <View style={styles.order}><AppText style={styles.orderText}>{index + 1}</AppText></View>
            <View style={styles.copy}>
              <AppText variant="subtitle">{paso.title}</AppText>
              <Badge label={NOMBRE_AREA[paso.id]} tone="info" />
            </View>
          </View>
          <AppText>{paso.reason}</AppText>
        </Surface>
      ))}
      <Button label="Empezar mi ruta" onPress={onNext} />
      <Button label="Cambiar mis respuestas" onPress={onEdit} variant="outline" />
    </View>
  );
}
const styles = StyleSheet.create({
  stack: { gap: spacing.md }, row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm },
  copy: { flex: 1, gap: spacing.xs },
  order: { width: 36, height: 36, borderRadius: radius.md, backgroundColor: colors.navy,
    justifyContent: 'center', alignItems: 'center' },
  orderText: { color: colors.card, fontWeight: '700' },
});
