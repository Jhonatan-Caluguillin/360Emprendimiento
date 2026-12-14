import { useState } from 'react';
import { Keyboard, KeyboardAvoidingView, View } from 'react-native';
import { AppText, Button, Surface } from '@/components/atoms';
import { BottomNavigation } from '@/components/organisms/BottomNavigation';
import { colors } from '@/theme';
import { gastosIniciales, type Gasto } from './datosFinancieros';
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
  const [ruta, navegar] = useState<Destino>('inicio');
  const [origen, recordar] = useState<Destino>('inicio');
  const [pendiente, confirmar] = useState<Destino | null>(null);
  const [edicion, editar] = useState<Gasto | null>(null);
  const [hayCambios, marcarEdicion] = useState(false);
  const [lista, actualizar] = useState(gastosIniciales);
  function ir(destino: Destino) {
    if (destino === ruta && !edicion) return;
    if (hayCambios) {
      Keyboard.dismiss();
      confirmar(destino);
      return;
    }
    cerrarFormulario(destino);
  }
  function cerrarFormulario(destino: Destino) {
    editar(null);
    marcarEdicion(false);
    confirmar(null);
    if (destino === 'nuevo') recordar(ruta);
    navegar(destino);
  }
  const volver = () => ir('inicio');
  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <View
        style={{ flex: 1, width: '100%', alignSelf: 'center', maxWidth: 460 }}
      >
        <KeyboardAvoidingView
          behavior="padding"
          enabled={ruta === 'nuevo' || !!edicion}
          style={{ flex: 1, minHeight: 0 }}
        >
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
              registrar={() => ir('nuevo')}
              edicion={edicion}
              editar={editar}
              cancelar={() => cerrarFormulario(edicion ? 'gastos' : origen)}
              alGuardar={() => cerrarFormulario('gastos')}
              marcarEdicion={marcarEdicion}
            />
          )}
          {pendiente && (
            <Surface>
              <AppText accessibilityLiveRegion="polite">
                ¿Descartar los cambios sin guardar?
              </AppText>
              <Button label="Seguir editando" onPress={() => confirmar(null)} />
              <Button
                label="Descartar"
                variant="danger"
                onPress={() => cerrarFormulario(pendiente)}
              />
            </Surface>
          )}
        </KeyboardAvoidingView>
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
