import { useState } from 'react';
import StockAlertasScreen from './StockAlertasScreen';
import StockReposicionScreen from './StockReposicionScreen';
import {
    PRODUCTOS_STOCK_INICIAL,
    calcularDiasCobertura,
    evaluarEstadoStock,
} from './stockData';

export { default as StockAlertasScreen } from './StockAlertasScreen';
export { default as StockReposicionScreen } from './StockReposicionScreen';
export * from './stockData';

export default function StockModuloContainer({ initialScreen = 'alertas' }) {
  const [screen, setScreen] = useState(initialScreen);
  const [productos, setProductos] = useState(PRODUCTOS_STOCK_INICIAL);

  const ajustarStock = (productId, delta) => {
    setProductos((prev) =>
      prev.map((item) => {
        if (item.id !== productId) return item;
        const nuevoStock = Math.max(0, item.stockActual + delta);
        const dias = calcularDiasCobertura(nuevoStock, item.ventaDiaria);
        const nuevoEstado = evaluarEstadoStock(
          nuevoStock,
          item.stockMinimo,
          dias
        );
        return {
          ...item,
          stockActual: nuevoStock,
          estado: nuevoEstado,
        };
      })
    );
  };

  if (screen === 'reposicion') {
    return (
      <StockReposicionScreen
        productos={productos}
        onIrAAlertas={() => setScreen('alertas')}
        onRegistrarMovimiento={(id, delta) => ajustarStock(id, delta)}
      />
    );
  }

  return (
    <StockAlertasScreen
      productos={productos}
      onIrAReposicion={() => setScreen('reposicion')}
      onAjustarStockRapido={(id, delta) => ajustarStock(id, delta)}
    />
  );
}