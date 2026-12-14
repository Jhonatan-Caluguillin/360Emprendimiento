import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView, type Edge } from 'react-native-safe-area-context';
import { colors, spacing } from '@/theme';

type Props = { children: ReactNode; footer?: ReactNode; scroll?: boolean; maxWidth?: number; edges?: Edge[] };

export function ScreenContainer({ children, footer, scroll = true, maxWidth = 560, edges = ['top', 'left', 'right', 'bottom'] }: Props) {
  const content = <View style={[styles.content, { maxWidth }]}>{children}</View>;
  return <SafeAreaView edges={edges} style={styles.safe}>
    {scroll ? <ScrollView style={styles.flex} keyboardShouldPersistTaps="handled">{content}</ScrollView> :
      <View style={styles.flex}>{content}</View>}
    {footer ? <View style={[styles.content, { maxWidth }]}>{footer}</View> : null}
  </SafeAreaView>;
}
const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: { width: '100%', alignSelf: 'center', padding: spacing.md, gap: spacing.md },
});
