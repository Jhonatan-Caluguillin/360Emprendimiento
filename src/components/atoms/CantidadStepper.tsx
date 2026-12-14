import { colors, radius, spacing } from '@/theme';
import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon, AppText } from './index';

type Props = {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  accent?: string;
};

/**
 * Selector de cantidad compacto (- n +).
 * - Accesible: botones con label y estado deshabilitado.
 * - Consistente: usa tokens de @/theme.
 */
export function CantidadStepper({ value, onChange, min = 1, max = 99, accent = colors.ventas }: Props) {
  const canDec = value > min;
  const canInc = value < max;

  return (
    <View style={styles.row} accessibilityLabel={`Cantidad ${value}`}>
      <Pressable
        onPress={() => canDec && onChange(value - 1)}
        disabled={!canDec}
        accessibilityRole="button"
        accessibilityLabel="Disminuir cantidad"
        accessibilityState={{ disabled: !canDec }}
        style={({ pressed }) => [
          styles.btn,
          pressed && styles.pressed,
          !canDec && styles.disabled,
        ]}
      >
        <AppIcon icon={{ ios: 'minus', android: 'remove' }} size={18} color={accent} />
      </Pressable>

      <View style={styles.valueBox}>
        <AppText variant="subtitle" style={styles.valueText}>{value}</AppText>
      </View>

      <Pressable
        onPress={() => canInc && onChange(value + 1)}
        disabled={!canInc}
        accessibilityRole="button"
        accessibilityLabel="Aumentar cantidad"
        accessibilityState={{ disabled: !canInc }}
        style={({ pressed }) => [
          styles.btn,
          pressed && styles.pressed,
          !canInc && styles.disabled,
        ]}
      >
        <AppIcon icon={{ ios: 'plus', android: 'add' }} size={18} color={accent} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: spacing.xs },
  btn: {
    width: 36, height: 36, borderRadius: radius.sm,
    borderWidth: 1, borderColor: colors.border,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: colors.card,
  },
  valueBox: {
    minWidth: 40, alignItems: 'center', justifyContent: 'center',
  },
  valueText: { fontVariant: ['tabular-nums'] },
  pressed: { opacity: 0.7 },
  disabled: { opacity: 0.35 },
});