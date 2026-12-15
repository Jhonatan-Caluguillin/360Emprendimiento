import { useRouter } from 'expo-router';

import { View } from 'react-native';

import { AppText } from '@/components/atoms';
import { AdvisorNote, KpiCard } from '@/components/molecules';
import { ModuleMenu } from '@/components/organisms';
import { ScreenContainer } from '@/components/templates';
import { empleados, negocio, productos, resumen } from '@/data/mockData';
import { colors } from '@/theme';

// $48250 -> "$48.250" (formato de miles que usa el diseño)
const dinero = (n: number) => `$${Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;

// Consejo del Asesor 360 calculado con los datos compartidos de las áreas
// (Stock -> Asesor, Finanzas -> Asesor, Ventas -> Asesor).
function calcularConsejo() {
  const margen = Math.round((resumen.ganancia / resumen.ingresos) * 100);
  const bajos = productos.filter((p) => p.stock < p.stockMinimo);
  if (bajos.length > 0) {
    const p = bajos[0];
    return {
      title: 'Alerta de stock',
      message: `${p.nombre}: quedan ${p.stock} unidades y tu mínimo es ${p.stockMinimo}. Repón hoy para no perder ventas. Tu margen del mes es ${margen}%, así que reponer sale rentable.`,
      bajos: bajos.length,
      margen,
    };
  }
  if (margen < 25) {
    return {
      title: 'Cuida tu margen',
      message: `Tu margen es ${margen}%. Revisa tus gastos más altos en Finanzas antes de comprar más.`,
      bajos: 0,
      margen,
    };
  }
  return {
    title: 'Buen mes',
    message: `Vas ${resumen.variacionVsMesAnterior}% por encima del mes anterior con un margen de ${margen}%. Es buen momento para publicar una promoción.`,
    bajos: 0,
    margen,
  };
}

export default function Inicio() {
  const router = useRouter();
  const consejo = calcularConsejo();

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

      <View style={{ flexDirection: 'row', gap: 12 }}>
        <KpiCard
          label="Margen del mes"
          value={`${consejo.margen}%`}
          detail="de tus ingresos"
          accent={colors.success}
        />
        <KpiCard
          label="Stock bajo"
          value={consejo.bajos}
          detail={consejo.bajos > 0 ? 'Repón hoy' : 'Todo en orden'}
          accent={colors.stock}
        />
        <KpiCard
          label="Equipo"
          value={empleados.length}
          detail="personas activas"
          accent={colors.rrhh}
        />
      </View>

      <AdvisorNote
        title={consejo.title}
        message={consejo.message}
        actionLabel="Hablar con el Asesor 360"
        onAction={() => router.push('/asesor')}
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

    </ScreenContainer>
  );
}