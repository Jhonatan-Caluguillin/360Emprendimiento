import { useRouter } from 'expo-router';

import { AppText } from '@/components/atoms';
import { AdvisorNote, KpiCard } from '@/components/molecules';
import { ModuleMenu } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { negocio, resumen } from '@/data/mockData';
import { colors } from '@/theme';

// $48250 -> "$48.250" (formato de miles que usa el diseño)
const dinero = (n: number) => `$${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

export default function Inicio() {
  const router = useRouter();

  return (
    <ScreenContainer>
      <AppText variant="caption" tone="muted">Bienvenido</AppText>
      <AppText variant="title" tone="brand">{negocio.nombre}</AppText>

      <KpiCard
        label={`Ganancia de ${resumen.mes.toLowerCase()}`}
        value={dinero(resumen.ganancia)}
        detail={`Ingresos ${dinero(resumen.ingresos)} · Gastos ${dinero(resumen.gastos)}`}
        trend={`${resumen.variacionVsMesAnterior}% más que el mes anterior`}
        trendTone="success"
        accent={colors.success}
      />

      <ModuleMenu
        layout="grid"
        title="Tu negocio"
        items={[
          {
            id: 'ventas',
            title: 'Ventas',
            description: 'Gestiona, analiza y aumenta tus ventas',
            icon: { ios: 'chart.line.uptrend.xyaxis', android: 'trending_up' },
            accent: colors.ventas,
            onPress: () => router.push('/ventas'),
          },
          {
            id: 'posicionamiento',
            title: 'Posicionamiento',
            description: 'Date a conocer y publica mejor',
            icon: { ios: 'megaphone', android: 'campaign' },
            accent: colors.posicionamiento,
            onPress: () => router.push('/posicionamiento'),
          },
          {
            id: 'rrhh',
            title: 'Recursos Humanos',
            description: 'Tu equipo, horarios y nómina',
            icon: { ios: 'person.2', android: 'groups' },
            accent: colors.rrhh,
            onPress: () => router.push('/rrhh'),
          },
          {
            id: 'stock',
            title: 'Stock',
            description: 'Alertas y reposición de productos',
            icon: { ios: 'shippingbox', android: 'inventory_2' },
            accent: colors.stock,
            onPress: () => router.push('/stock'),
          },
          {
            id: 'finanzas',
            title: 'Finanzas',
            description: 'Gastos, reportes y calculadoras',
            icon: { ios: 'banknote', android: 'payments' },
            accent: colors.finanzas,
            onPress: () => router.push('/finanzas'),
          },
          {
            id: 'asesor',
            title: 'Asesor 360',
            description: 'Consejos con los datos de todo tu negocio',
            icon: { ios: 'sparkles', android: 'auto_awesome' },
            accent: colors.asesor,
            onPress: () => router.push('/asesor'),
          },
          {
            id: 'experiencia',
            title: 'Experiencia',
            description: 'Empieza y aprende a mejorar tu negocio',
            icon: { ios: 'star', android: 'star' },
            accent: colors.experiencia,
            onPress: () => router.push('/experiencia'),
          },
          {
            id: 'fidelizacion',
            title: 'Cartera y fidelización',
            description: 'Clientes frecuentes, saldos y puntos',
            icon: { ios: 'heart', android: 'favorite' },
            accent: colors.success,
            onPress: () => router.push('/fidelizacion'),
          },
        ]}
      />

      <AdvisorNote message="Aquí aparecerán los consejos y alertas del Asesor 360." />
    </ScreenContainer>
  );
}