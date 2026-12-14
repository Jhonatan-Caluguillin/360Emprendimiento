import { StyleSheet, View } from 'react-native';
import { AppText, Badge, Surface } from '../atoms';
import { colors, spacing } from '@/theme';

type Props = { label: string; value: string | number; detail?: string; trend?: string;
  trendTone?: 'success' | 'warning' | 'danger' | 'neutral'; accent?: string };

export function KpiCard({ label, value, detail, trend, trendTone = 'neutral', accent = colors.primary }: Props) {
  return <Surface style={styles.card}>
    <AppText variant="caption" tone="muted">{label}</AppText>
    <AppText variant="title" style={styles.value}>{value}</AppText>
    {detail ? <AppText variant="caption" tone="muted">{detail}</AppText> : null}
    {trend ? <Badge label={trend} tone={trendTone} /> : null}
    <View style={[styles.accent, { backgroundColor: accent }]} />
  </Surface>;
}
const styles = StyleSheet.create({
  card: { flexGrow: 1, flexShrink: 1, flexBasis: 140, gap: spacing.xs, overflow: 'hidden' },
  value: { color: colors.navy, fontVariant: ['tabular-nums'] },
  accent: { height: 3, padding: 0, borderWidth: 0, borderRadius: 0, marginTop: spacing.xs },
});
