import { StyleSheet, TextInput, type TextInputProps } from 'react-native';
import { colors, fontSize, radius, spacing } from '@/theme';

type Props = TextInputProps & { invalid?: boolean };

export function Input({ invalid = false, editable = true, style, ...props }: Props) {
  return <TextInput {...props} editable={editable} placeholderTextColor={props.placeholderTextColor ?? colors.textMuted}
    style={[styles.base, props.multiline && styles.multiline, invalid && styles.invalid,
      !editable && styles.disabled, style]} />;
}
const styles = StyleSheet.create({
  base: { minHeight: 48, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md,
    paddingHorizontal: spacing.md, paddingVertical: spacing.sm, backgroundColor: colors.card,
    fontSize: fontSize.body, color: colors.text },
  multiline: { minHeight: 100, textAlignVertical: 'top' },
  invalid: { borderColor: colors.danger },
  disabled: { backgroundColor: colors.background },
});
