import { StyleSheet, View } from 'react-native';
import { AppText, Button, Surface, type IconSpec } from '@/components/atoms';
import { FormField, SectionHeading } from '@/components/molecules';
import { spacing } from '@/theme';
import { ChoiceCard } from './ChoiceCard';
import { perfilValido, type Gestion, type Perfil, type Rubro } from './types';

export const RUBROS: { id: Rubro; label: string; icon: IconSpec }[] = [
  { id: 'alimentos', label: 'Alimentos y bebidas', icon: { ios: 'cup.and.saucer', android: 'restaurant' } },
  { id: 'comercio', label: 'Comercio y tiendas', icon: { ios: 'bag', android: 'shopping_bag' } },
  { id: 'servicios', label: 'Servicios', icon: { ios: 'briefcase', android: 'work' } },
  { id: 'produccion', label: 'Producción y artesanías', icon: { ios: 'hammer', android: 'construction' } },
  { id: 'otro', label: 'Otro', icon: { ios: 'ellipsis.circle', android: 'more_horiz' } },
];
export const GESTIONES: { id: Gestion; label: string }[] = [
  { id: 'cuaderno', label: 'Anoto las cosas en un cuaderno' },
  { id: 'hoja-calculo', label: 'Uso hojas de cálculo' },
  { id: 'aplicacion', label: 'Ya utilizo alguna aplicación' },
  { id: 'sin-registro', label: 'Todavía no llevo un registro' },
];

type Props = {
  perfil: Perfil;
  onChange: (perfil: Perfil) => void;
  onDemo: () => void;
  onNext: () => void;
};

export function ConfiguracionScreen({ perfil, onChange, onDemo, onNext }: Props) {
  return (
    <View style={styles.stack}>
      <SectionHeading title="Cuéntanos sobre tu negocio" description="Así podremos orientarte hacia las herramientas que más necesitas." />
      <Surface>
        <FormField label="Nombre de tu negocio" value={perfil.nombre} maxLength={60}
          autoCapitalize="words" placeholder="Ej. Panadería Luz"
          onChangeText={(nombre) => onChange({ ...perfil, nombre })} />
        <Button label="Usar ejemplo de Taza y Tinta" variant="outline" onPress={onDemo}
          accessibilityHint="Completa el formulario con datos ficticios de demostración" />
      </Surface>
      <AppText variant="subtitle" accessibilityRole="header">¿Qué tipo de negocio tienes?</AppText>
      <View style={styles.options}>
        {RUBROS.map((rubro) => (
          <ChoiceCard key={rubro.id} title={rubro.label} icon={rubro.icon}
            selected={perfil.rubro === rubro.id} onPress={() => onChange({ ...perfil, rubro: rubro.id })} />
        ))}
      </View>
      <AppText variant="subtitle" accessibilityRole="header">¿Cómo lo administras actualmente?</AppText>
      <View style={styles.options}>
        {GESTIONES.map((gestion) => (
          <ChoiceCard key={gestion.id} title={gestion.label} selected={perfil.gestion === gestion.id}
            onPress={() => onChange({ ...perfil, gestion: gestion.id })} />
        ))}
      </View>
      <Button label="Continuar" onPress={onNext} disabled={!perfilValido(perfil)} />
      {!perfilValido(perfil) && <AppText variant="caption" tone="muted">Completa las tres respuestas para continuar.</AppText>}
    </View>
  );
}
const styles = StyleSheet.create({ stack: { gap: spacing.md }, options: { gap: spacing.sm } });
