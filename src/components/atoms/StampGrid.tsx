import { colors, spacing } from '@/theme';
import { StyleSheet, View } from 'react-native';
import { AppIcon } from './AppIcon';

type Props = {
  total: number;
  filled: number;
  accent?: string;
  size?: number;
};

/**
 * Rejilla de sellos de fidelidad.
 * - Estados: lleno (acento + check) / vacío (borde).
 * - Accesible: anuncia "X de Y sellos".
 * - Responsive: flexWrap, tamaños por prop.
 * - Reutilizable: hub, lista de clientes, detalle.
 */
export function StampGrid({ total, filled, accent = colors.ventas, size = 28 }: Props) {
  const safeFilled = Math.min(Math.max(0, filled), total);
  return (
    <View
      style={styles.grid}
      accessibilityLabel={`${safeFilled} de ${total} sellos`}
    >
      {Array.from({ length: total }).map((_, i) => {
        const active = i < safeFilled;
        return (
          <View
            key={i}
            style={[
              styles.stamp,
              { width: size, height: size, borderRadius: size / 2 },
              active
                ? { backgroundColor: accent, borderColor: accent }
                : { borderColor: colors.border },
            ]}
          >
            {active ? (
              <AppIcon
                icon={{ ios: 'checkmark', android: 'check' }}
                size={size * 0.55}
                color={colors.card}
              />
            ) : null}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  stamp: { borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
});