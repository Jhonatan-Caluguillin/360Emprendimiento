import { Pressable, StyleSheet, View } from 'react-native';
import { AppIcon, AppText, type IconSpec } from '@/components/atoms';
import { colors, radius, spacing } from '@/theme';

type Props = {
  title: string;
  description?: string;
  icon?: IconSpec;
  selected: boolean;
  multiple?: boolean;
  onPress: () => void;
};

// Una molécula específica del cuestionario: opción con título, icono y selección.
export function ChoiceCard({ title, description, icon, selected, multiple, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole={multiple ? 'checkbox' : 'radio'}
      accessibilityLabel={description ? title + '. ' + description : title}
      accessibilityState={{ checked: selected }}
      onPress={onPress}
      style={({ pressed }) => [styles.card, selected && styles.selected, pressed && styles.pressed]}
    >
      {icon && <View style={styles.icon}><AppIcon icon={icon} color={colors.navy} size={23} /></View>}
      <View style={styles.copy}>
        <AppText variant="subtitle">{title}</AppText>
        {description && <AppText variant="caption" tone="muted">{description}</AppText>}
      </View>
      <View style={[styles.indicator, !multiple && styles.radio, selected && styles.checked]}>
        {selected && <AppIcon icon={{ ios: 'checkmark', android: 'check' }} color={colors.card} size={16} />}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { minHeight: 54, flexDirection: 'row', alignItems: 'center', gap: spacing.sm,
    padding: spacing.md, borderWidth: 1, borderRadius: radius.md, borderColor: colors.border,
    backgroundColor: colors.card },
  selected: { borderColor: colors.primary, backgroundColor: colors.background },
  pressed: { opacity: 0.8 },
  icon: { width: 42, height: 42, borderRadius: radius.md, backgroundColor: colors.background,
    alignItems: 'center', justifyContent: 'center' },
  copy: { flex: 1, gap: spacing.xs },
  indicator: { width: 24, height: 24, borderRadius: radius.sm, borderWidth: 1.5,
    borderColor: colors.textMuted, alignItems: 'center', justifyContent: 'center' },
  radio: { borderRadius: 12 },
  checked: { borderColor: colors.primary, backgroundColor: colors.primary },
});
