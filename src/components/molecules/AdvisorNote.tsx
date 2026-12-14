import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppText, Button, Surface } from '../atoms';

type Props = { message: string; title?: string; actionLabel?: string; onAction?: () => void };
export function AdvisorNote({ message, title = 'Consejo de tu asesor 360', actionLabel, onAction }: Props) {
  return <Surface style={styles.surface}>
    <View style={styles.row}>
      <View style={styles.mark}><AppText style={styles.markText}>360</AppText></View>
      <View style={styles.body}>
        <AppText variant="subtitle" tone="brand">{title}</AppText>
        <AppText>{message}</AppText>
      </View>
    </View>
    {actionLabel && onAction ? <Button label={actionLabel} onPress={onAction} variant="outline" /> : null}
  </Surface>;
}
const styles = StyleSheet.create({
  surface: { borderColor: colors.asesor, borderLeftWidth: 4 },
  row: { flexDirection: 'row', gap: spacing.sm, alignItems: 'flex-start' },
  mark: { width: 44, height: 44, borderRadius: radius.lg, backgroundColor: colors.asesor,
    alignItems: 'center', justifyContent: 'center' },
  markText: { fontWeight: '800', color: colors.card },
  body: { flex: 1, gap: spacing.xs },
});
