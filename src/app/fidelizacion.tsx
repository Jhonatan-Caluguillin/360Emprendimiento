import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import ClientesFidelizacionScreen from '@/screens/fidelizacion/ClientesFidelizacionScreen';
import DetalleClienteFidelizacionScreen from '@/screens/fidelizacion/DetalleClienteFidelizacionScreen';

// Ruta del módulo Cartera y fidelización: lista de clientes y ficha de detalle.
export default function FidelizacionRoute() {
  const router = useRouter();
  const [cliente, setCliente] = useState<any>(null);

  const volverInicio = () => (router.canGoBack() ? router.back() : router.replace('/'));

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {cliente ? (
        <DetalleClienteFidelizacionScreen cliente={cliente} onVolver={() => setCliente(null)} onActualizarCliente={setCliente} />
      ) : (
        <View style={{ flex: 1 }}>
          <Pressable
            onPress={volverInicio}
            accessibilityRole="button"
            accessibilityLabel="Volver al inicio"
            style={{ paddingHorizontal: 16, paddingVertical: 10 }}
          >
            <Text style={{ color: '#1463E6', fontWeight: '700' }}>{'< Inicio'}</Text>
          </Pressable>
          <ClientesFidelizacionScreen onSelectCliente={setCliente} />
        </View>
      )}
    </SafeAreaView>
  );
}
