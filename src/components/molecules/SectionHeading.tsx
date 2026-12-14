import { StyleSheet, View } from 'react-native';
import { AppText } from '../atoms';
import { spacing } from '@/theme';

export function SectionHeading({ title, description }: { title: string; description?: string }) {
  return <View style={styles.heading}>
    <AppText variant="title" tone="brand" accessibilityRole="header">{title}</AppText>
    {description ? <AppText tone="muted">{description}</AppText> : null}
  </View>;
}
const styles = StyleSheet.create({ heading: { gap: spacing.xs } });
