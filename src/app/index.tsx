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
        ]}
      />

      <AdvisorNote message="Aquí aparecerán los consejos y alertas del Asesor 360." />
    </ScreenContainer>
  );
}