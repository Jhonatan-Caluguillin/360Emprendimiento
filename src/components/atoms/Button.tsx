import { ActivityIndicator, Pressable, StyleSheet, type StyleProp, type ViewStyle } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppText } from './AppText';
import { AppIcon, type IconSpec } from './AppIcon';

type Props = {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  icon?: IconSpec;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
  accessibilityHint?: string;
};

export function Button({ label, onPress, variant = 'primary', icon, disabled = false,
  loading = false, style, accessibilityHint }: Props) {
  const unavailable = disabled || loading;
  const filled = variant === 'primary' || variant === 'danger';
  const foreground = filled ? colors.card : colors.primary;
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label}
      accessibilityHint={accessibilityHint} accessibilityState={{ disabled: unavailable, busy: loading }}
      disabled={unavailable} onPress={onPress}
      style={({ pressed }) => [styles.base, variants[variant], pressed && styles.pressed,
        unavailable && styles.disabled, style]}>
      {loading ? <ActivityIndicator color={foreground} /> : icon ? <AppIcon icon={icon} color={foreground} size={20} /> : null}
      <AppText variant="body" style={{ fontWeight: '700', color: foreground, flexShrink: 1, textAlign: 'center' }}>
        {label}
      </AppText>
    </Pressable>
  );
}
const variants = StyleSheet.create({
  primary: { backgroundColor: colors.primary },
  secondary: { backgroundColor: colors.background },
  outline: { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.primary },
  danger: { backgroundColor: colors.danger },
});
const styles = StyleSheet.create({
  base: { minHeight: 48, paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.md,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: spacing.sm },
  pressed: { opacity: 0.78 },
  disabled: { opacity: 0.55 },
});
