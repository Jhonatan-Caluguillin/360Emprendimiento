import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/theme';
import { AppIcon, AppText, Button, foregroundFor, type IconSpec } from '../atoms';

type Props = { title: string; description?: string; icon: IconSpec; accent?: string; onBack?: () => void; backLabel?: string };

/** Cabecera de color del módulo, con el contraste ajustado a cada acento. */
export function ModuleHeader({ title, description, accent = colors.primary, icon, onBack, backLabel = 'Volver' }: Props) {
  const foreground = foregroundFor(accent);
  return <View style={[styles.header, { backgroundColor: accent }]}>
    {onBack ? <Button label={backLabel} onPress={onBack} variant="secondary"
      icon={{ ios: 'chevron.left', android: 'chevron_left' }} style={styles.back} /> : null}
    <View style={styles.row}>
      <View style={styles.iconTile}><AppIcon icon={icon} size={30} color={foreground} /></View>
      <View style={styles.body}>
        <AppText variant="title" style={{ color: foreground }} accessibilityRole="header">{title}</AppText>
        {description ? <AppText style={{ color: foreground }}>{description}</AppText> : null}
      </View>
    </View>
  </View>;
}
const styles = StyleSheet.create({
  header: { borderRadius: radius.lg,
    padding: spacing.md, gap: spacing.md },
  back: { alignSelf: 'flex-start' },
  row: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  iconTile: { width: 56, height: 56, borderRadius: radius.md, backgroundColor: 'rgba(255,255,255,0.25)', alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1, gap: spacing.xs },
});
