import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';

type Props = { value: number; label?: string; color?: string };

export function ProgressBar({ value, label = 'Progreso', color = colors.primary }: Props) {
  const percent = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;
  return <View accessibilityRole="progressbar" accessibilityLabel={label}
    accessibilityValue={{ min: 0, max: 100, now: Math.round(percent) }} style={styles.track}>
    <View style={[styles.fill, { width: `${percent}%`, backgroundColor: color }]} />
  </View>;
}
const styles = StyleSheet.create({
  track: { height: spacing.sm, borderRadius: radius.sm, backgroundColor: colors.border, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.sm },
});
