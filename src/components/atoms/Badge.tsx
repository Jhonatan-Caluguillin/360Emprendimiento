import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';

type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';
const accents = { neutral: colors.textMuted, success: colors.success, warning: colors.warning,
  danger: colors.danger, info: colors.primary };

export function Badge({ label, tone = 'neutral' }: { label: string; tone?: Tone }) {
  return <View style={styles.badge} accessibilityLabel={label}>
    <View style={[styles.dot, { backgroundColor: accents[tone] }]} />
    <AppText variant="caption" style={styles.label}>{label}</AppText>
  </View>;
}
const styles = StyleSheet.create({
  badge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: spacing.xs,
    borderRadius: radius.sm, backgroundColor: colors.background, paddingHorizontal: spacing.sm, paddingVertical: spacing.xs },
  dot: { width: 8, height: 8, borderRadius: 4 },
  label: { fontWeight: '600', flexShrink: 1 },
});
