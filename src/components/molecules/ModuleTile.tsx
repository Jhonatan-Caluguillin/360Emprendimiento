import { Pressable, StyleSheet, View } from 'react-native';
import { radius, spacing } from '@/theme';
import { AppIcon, AppText, type IconSpec, foregroundFor } from '../atoms';

export type ModuleTileProps = { title: string; description: string; icon: IconSpec; accent: string; onPress: () => void };

export function ModuleTile({ title, description, icon, accent, onPress }: ModuleTileProps) {
  const foreground = foregroundFor(accent);
  return <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel={`${title}. ${description}`}
    style={({ pressed }) => [styles.tile, { backgroundColor: accent }, pressed && styles.pressed]}>
    <View style={styles.iconTile}><AppIcon icon={icon} size={24} color={foreground} /></View>
    <View style={styles.body}>
      <AppText variant="subtitle" style={{ color: foreground, fontWeight: '800' }}>{title}</AppText>
      <AppText variant="caption" style={{ color: foreground }}>{description}</AppText>
    </View>
    <AppIcon icon={{ ios: 'chevron.right', android: 'chevron_right' }} color={foreground} size={18} />
  </Pressable>;
}
const styles = StyleSheet.create({
  tile: { flexGrow: 1, flexShrink: 1, flexBasis: 150, minHeight: 144,
    borderRadius: radius.lg, gap: spacing.sm, padding: spacing.md },
  iconTile: { width: 44, height: 44, borderRadius: radius.md, alignItems: 'center', justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.25)' },
  body: { flex: 1, gap: spacing.xs },
  pressed: { opacity: 0.8 },
});
