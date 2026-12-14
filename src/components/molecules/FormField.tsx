import { StyleSheet, View } from 'react-native';
import { AppText, Input } from '../atoms';
import { colors, spacing } from '@/theme';
import type { TextInputProps } from 'react-native';

type Props = TextInputProps & { label: string; helperText?: string; error?: string };
export function FormField({ label, helperText, error, ...inputProps }: Props) {
  return <View style={styles.container}>
    <AppText variant="subtitle">{label}</AppText>
    <Input {...inputProps} accessibilityLabel={inputProps.accessibilityLabel ?? label}
      accessibilityHint={error ?? helperText} invalid={!!error} />
    {error ? <AppText variant="caption" style={styles.error}>{error}</AppText> :
      helperText ? <AppText variant="caption" tone="muted">{helperText}</AppText> : null}
  </View>;
}
const styles = StyleSheet.create({ container: { gap: spacing.xs }, error: { color: colors.danger } });
