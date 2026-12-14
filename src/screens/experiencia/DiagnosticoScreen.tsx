import { StyleSheet, View } from 'react-native';
import { AppText, Button, type IconSpec } from '@/components/atoms';
import { SectionHeading } from '@/components/molecules';
import { spacing } from '@/theme';
import { ChoiceCard } from './ChoiceCard';
import type { Necesidad } from './types';

export const NECESIDADES: { id: Necesidad; label: string; description: string; icon: IconSpec }[] = [
  { id: 'finanzas', label: 'Organizar mis cuentas', description: 'Saber cuánto dinero entra, sale y queda.',
    icon: { ios: 'wallet.bifold', android: 'account_balance_wallet' } },
  { id: 'ventas', label: 'Vender más', description: 'Registrar ventas y descubrir qué productos funcionan.',
    icon: { ios: 'cart', android: 'shopping_cart' } },
  { id: 'stock', label: 'Controlar mis productos', description: 'Evitar quedarme sin mercadería o comprar de más.',
    icon: { ios: 'shippingbox', android: 'inventory_2' } },
  { id: 'posicionamiento', label: 'Dar a conocer mi negocio', description: 'Llegar a nuevos clientes y comunicar lo que ofrezco.',
    icon: { ios: 'megaphone', android: 'campaign' } },
  { id: 'rrhh', label: 'Organizar a mi equipo', description: 'Repartir tareas, horarios y responsabilidades.',
    icon: { ios: 'person.2', android: 'groups' } },
  { id: 'orientacion', label: 'Aún no sé por dónde empezar', description: 'Quiero conocer primero las opciones.',
    icon: { ios: 'questionmark.circle', android: 'help_outline' } },
];

type Props = { selected: readonly Necesidad[]; onToggle: (id: Necesidad) => void; onNext: () => void };

export function DiagnosticoScreen({ selected, onToggle, onNext }: Props) {
  return (
    <View style={styles.stack}>
      <SectionHeading title="¿En qué quieres mejorar?" description="Selecciona una o varias necesidades. No hay respuestas incorrectas." />
      <View style={styles.options}>
        {NECESIDADES.map((item) => (
          <ChoiceCard key={item.id} title={item.label} description={item.description} icon={item.icon}
            selected={selected.includes(item.id)} multiple onPress={() => onToggle(item.id)} />
        ))}
      </View>
      <AppText tone="muted" accessibilityLiveRegion="polite">
        {selected.length ? selected.includes('orientacion') ? 'Te mostraremos una ruta de primeros pasos.' :
          selected.length + (selected.length === 1 ? ' necesidad seleccionada' : ' necesidades seleccionadas') :
          'Elige al menos una opción para continuar.'}
      </AppText>
      <Button label="Ver mi ruta" disabled={!selected.length} onPress={onNext} />
    </View>
  );
}
const styles = StyleSheet.create({ stack: { gap: spacing.md }, options: { gap: spacing.sm } });
