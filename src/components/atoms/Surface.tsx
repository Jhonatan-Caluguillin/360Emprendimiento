import { StyleSheet, View, type ViewProps } from 'react-native';
import { colors, radius, spacing } from '@/theme';

/** Superficie común de tarjetas o paneles; no añade navegación ni sombra obligatoria. */
export function Surface({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.surface, style]} />;
}
const styles = StyleSheet.create({
  surface: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.md,
    borderWidth: StyleSheet.hairlineWidth, borderColor: colors.border, gap: spacing.sm },
});
