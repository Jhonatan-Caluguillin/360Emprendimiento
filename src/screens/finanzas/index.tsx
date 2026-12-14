import { useState } from 'react';
import { View } from 'react-native';
import { BottomNavigation } from '@/components/organisms/BottomNavigation';
import { colors } from '@/theme';
import { gastosIniciales } from './datosFinancieros';
import Panel, { type Destino } from './PanelFinancieroScreen';
import Gastos from './GastosScreen';
import Reportes from './ReportesScreen';
import Calculadoras from './CalculadorasScreen';
export default function Finanzas({
  demo = false,
  onBack,
}: {
  demo?: boolean;
  onBack?: () => void;
}) {
  const [ruta, ir] = useState<Destino>('inicio');
  const [lista, actualizar] = useState(gastosIniciales);
  const volver = () => ir('inicio');
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{ flex: 1, width: '100%', alignSelf: 'center', maxWidth: 460 }}
      >
        <View key={ruta} style={{ flex: 1, minHeight: 0 }}>
          {ruta === 'inicio' ? (
            <Panel gastos={lista} ir={ir} onBack={onBack} />
          ) : ruta === 'reportes' ? (
            <Reportes lista={lista} volver={volver} />
          ) : ruta === 'calculos' ? (
            <Calculadoras volver={volver} />
          ) : (
            <Gastos
              lista={lista}
              actualizar={actualizar}
              volver={volver}
              nuevo={ruta === 'nuevo'}
            />
          )}
        </View>
        {demo && (
          <BottomNavigation
            activeId={ruta}
            items={[
              {
                id: 'inicio',
                label: 'Inicio',
                icon: { ios: 'house.fill', android: 'home' },
                onPress: volver,
              },
              {
                id: 'reportes',
                label: 'Reportes',
                icon: { ios: 'chart.bar.fill', android: 'bar_chart' },
                onPress: () => ir('reportes'),
              },
              {
                id: 'nuevo',
                label: 'Añadir',
                primary: true,
                icon: { ios: 'plus', android: 'add' },
                onPress: () => ir('nuevo'),
              },
              {
                id: 'gastos',
                label: 'Gastos',
                icon: { ios: 'list.bullet', android: 'list' },
                onPress: () => ir('gastos'),
              },
              {
                id: 'calculos',
                label: 'Cálculos',
                icon: { ios: 'function', android: 'calculate' },
                onPress: () => ir('calculos'),
              },
            ]}
          />
        )}
      </View>
    </View>
  );
}
