import { useRouter } from 'expo-router';
import { useState } from 'react';

import {
  AnalisisProductosScreen,
  ClientesFidelidadScreen,
  RegistrarVentaScreen,
  ResumenVentasScreen,
  VentasMenuScreen,
  VentasStoreProvider,
} from '@/screens/ventas';

type Vista = 'menu' | 'registrar' | 'clientes' | 'analisis' | 'resumen';

// Ruta del módulo Ventas: un solo Provider y navegación interna por estado.
export default function VentasRoute() {
  const router = useRouter();
  const [vista, setVista] = useState<Vista>('menu');
  const volverAlMenu = () => setVista('menu');
  const registrar = () => setVista('registrar');

  return (
    <VentasStoreProvider>
      {vista === 'registrar' && (
        <RegistrarVentaScreen onBack={volverAlMenu} onVentaGuardada={volverAlMenu} />
      )}
      {vista === 'clientes' && (
        <ClientesFidelidadScreen onBack={volverAlMenu} onOpenRegistrarVenta={registrar} />
      )}
      {vista === 'analisis' && (
        <AnalisisProductosScreen onBack={volverAlMenu} onOpenRegistrarVenta={registrar} />
      )}
      {vista === 'resumen' && (
        <ResumenVentasScreen onBack={volverAlMenu} onOpenRegistrarVenta={registrar} />
      )}
      {vista === 'menu' && (
        <VentasMenuScreen
          onBack={() => (router.canGoBack() ? router.back() : router.replace('/'))}
          onOpenRegistrarVenta={registrar}
          onOpenClientes={() => setVista('clientes')}
          onOpenAnalisis={() => setVista('analisis')}
          onOpenResumen={() => setVista('resumen')}
        />
      )}
    </VentasStoreProvider>
  );
}