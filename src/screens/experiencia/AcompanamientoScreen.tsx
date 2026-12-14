import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText, Badge, Button, ProgressBar, Surface } from '@/components/atoms';
import { SectionHeading } from '@/components/molecules';
import { colors, spacing } from '@/theme';
import { calcularAvance, NOMBRE_AREA, type Paso } from './ruta';
import type { Area, PerfilCompleto } from './types';

type Props = {
  perfil: PerfilCompleto;
  pasos: readonly Paso[];
  completados: readonly Area[];
  onToggle: (id: Area) => void;
  onEdit: () => void;
  onOpenModule?: (area: Area) => void;
};

export function AcompanamientoScreen({ perfil, pasos, completados, onToggle, onEdit, onOpenModule }: Props) {
  const progreso = calcularAvance(pasos, completados);
  const siguiente = pasos.find((paso) => !completados.includes(paso.id));
  const [abierto, setAbierto] = useState<Area | null>(siguiente?.id ?? null);
  return (
    <View style={styles.stack}>
      <SectionHeading title={'Tu progreso en ' + perfil.nombre} description="Consulta una guía corta y marca los pasos cuando los hayas hecho." />
      <Surface>
        <AppText variant="metric" tone="brand">{progreso.hechos} de {progreso.total}</AppText>
        <ProgressBar value={progreso.porcentaje} color={colors.success} label="Progreso de la ruta" />
        <AppText tone="muted">{progreso.porcentaje}% completado</AppText>
        <AppText>{siguiente ? 'Siguiente paso: ' + siguiente.title : '¡Completaste tu ruta inicial!'}</AppText>
      </Surface>
      {pasos.map((paso) => {
        const hecho = completados.includes(paso.id);
        const expandido = abierto === paso.id;
        return (
          <Surface key={paso.id}>
            <View style={styles.row}>
              <View style={styles.copy}>
                <AppText variant="subtitle">{paso.title}</AppText>
                <AppText variant="caption" tone="muted">{NOMBRE_AREA[paso.id]}</AppText>
              </View>
              <Badge label={hecho ? 'Realizado' : 'Pendiente'} tone={hecho ? 'success' : 'neutral'} />
            </View>
            <Button label={expandido ? 'Ocultar guía' : 'Ver cómo hacerlo'} variant="secondary"
              onPress={() => setAbierto(expandido ? null : paso.id)}
              accessibilityHint={paso.title} />
            {expandido && (
              <View style={styles.instructions}>
                {paso.instructions.map((instruction, index) => (
                  <AppText key={instruction}>{index + 1}. {instruction}</AppText>
                ))}
                {onOpenModule && <Button label={'Abrir ' + NOMBRE_AREA[paso.id]} variant="outline"
                  onPress={() => onOpenModule(paso.id)} />}
                <Button label={hecho ? 'Marcar como pendiente' : 'Marcar como realizado'} onPress={() => onToggle(paso.id)}
                  variant={hecho ? 'outline' : 'primary'} accessibilityHint={paso.title} />
              </View>
            )}
          </Surface>
        );
      })}
      <AppText variant="caption" tone="muted">Los avances son confirmados por ti y se conservan durante esta sesión de demostración.</AppText>
      <Button label="Actualizar mis prioridades" variant="outline" onPress={onEdit} />
    </View>
  );
}

const styles = StyleSheet.create({
  stack: { gap: spacing.md }, row: { flexDirection: 'row', alignItems: 'center', gap: spacing.sm, flexWrap: 'wrap' },
  copy: { flex: 1, minWidth: 160, gap: spacing.xs }, instructions: { gap: spacing.sm },
});
