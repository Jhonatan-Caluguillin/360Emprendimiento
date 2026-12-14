import { StyleSheet, Text, type TextProps } from 'react-native';
import { colors, fontSize } from '@/theme';

export type TextVariant = 'title' | 'subtitle' | 'body' | 'caption' | 'metric';
type Props = TextProps & { variant?: TextVariant; tone?: 'default' | 'muted' | 'brand' };

export function AppText({ variant = 'body', tone = 'default', style, ...props }: Props) {
  return <Text {...props} style={[styles.base, styles[variant], tones[tone], style]} />;
}

const tones = StyleSheet.create({
  default: { color: colors.text },
  muted: { color: colors.textMuted },
  brand: { color: colors.navy },
});

const styles = StyleSheet.create({
  base: { fontSize: fontSize.body },
  title: { fontSize: fontSize.title, fontWeight: '800' },
  subtitle: { fontSize: fontSize.subtitle, fontWeight: '700' },
  body: { fontSize: fontSize.body, lineHeight: 20 },
  caption: { fontSize: fontSize.small, lineHeight: 17 },
  metric: { fontSize: fontSize.big, fontWeight: '800', fontVariant: ['tabular-nums'] },
});
