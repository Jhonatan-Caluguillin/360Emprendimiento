import { Pressable, StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppIcon, AppText, Surface, type IconSpec } from '../atoms';

export type MenuItemProps = { title: string; description?: string; icon: IconSpec;
  accent?: string; onPress?: () => void; disabled?: boolean };

/** Fila de menú común; sin callback se presenta como información, no como botón falso. */
export function MenuItem({ title, description, icon, accent = colors.primary, onPress, disabled = false }: MenuItemProps) {
  const content = <Surface style={styles.row}>
    <View style={[styles.iconTile, { borderColor: accent }]}>
      <AppIcon icon={icon} color={accent} size={22} />
    </View>
    <View style={styles.body}>
      <AppText variant="subtitle" tone="brand">{title}</AppText>
      {description ? <AppText variant="caption" tone="muted">{description}</AppText> : null}
    </View>
    {onPress ? <AppIcon icon={{ ios: 'chevron.right', android: 'chevron_right' }} size={18} color={colors.textMuted} /> : null}
  </Surface>;
  if (!onPress) return content;
  return <Pressable onPress={onPress} disabled={disabled} accessibilityRole="button"
    accessibilityLabel={description ? `${title}. ${description}` : title}
    accessibilityState={{ disabled }} style={({ pressed }) => [pressed && styles.pressed, disabled && styles.disabled]}>
    {content}
  </Pressable>;
}
const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.md, minHeight: 64 },
  iconTile: { width: 44, height: 44, borderRadius: radius.md, borderWidth: 1,
    backgroundColor: colors.background, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: spacing.xs },
  pressed: { opacity: 0.78 },
  disabled: { opacity: 0.55 },
});
