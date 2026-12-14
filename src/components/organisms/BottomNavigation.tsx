import { Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';
import { AppIcon, AppText, type IconSpec } from '../atoms';

export type NavigationItem = { id: string; label: string; icon: IconSpec; onPress: () => void; primary?: boolean };
type Props = { items: NavigationItem[]; activeId?: string };

/** Presentacional: Expo Router y el integrador determinan las rutas y el estado activo. */
export function BottomNavigation({ items, activeId }: Props) {
  const insets = useSafeAreaInsets();
  return <View style={[styles.bar, { paddingBottom: Math.max(spacing.sm, insets.bottom) }]}>
    {items.map(item => {
      const active = item.id === activeId;
      const foreground = active ? colors.primary : colors.textMuted;
      return <Pressable key={item.id} onPress={item.onPress} accessibilityRole={item.primary ? 'button' : 'tab'}
        accessibilityLabel={item.label} accessibilityState={item.primary ? undefined : { selected: active }}
        style={({ pressed }) => [styles.item, pressed && styles.pressed]}>
        <View style={item.primary ? styles.primary : styles.icon}>
          <AppIcon icon={item.icon} color={item.primary ? colors.card : foreground} size={22} />
        </View>
        <AppText variant="caption" style={{ color: foreground, textAlign: 'center', fontWeight: active ? '700' : '500' }}>
          {item.label}
        </AppText>
      </Pressable>;
    })}
  </View>;
}
const styles = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'flex-end', paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.border, backgroundColor: colors.card },
  item: { flex: 1, minHeight: 48, alignItems: 'center', justifyContent: 'center', gap: spacing.xs, paddingHorizontal: 2 },
  icon: { width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
  primary: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.primary,
    alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.75 },
});
