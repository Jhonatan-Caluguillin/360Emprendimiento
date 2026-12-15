import { useState } from 'react';
import StockAlertasScreen from './StockAlertasScreen';
import StockReposicionScreen from './StockReposicionScreen';
import { PRODUCTOS_STOCK_INICIAL } from './stockData';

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
        let nuevoEstado = item.estado;
        if (nuevoStock <= item.stockMinimo * 0.75) {
          nuevoEstado = 'critico';
        } else if (nuevoStock <= item.stockMinimo) {
          nuevoEstado = 'atencion';
        } else if (nuevoStock >= item.stockMinimo * 2.5) {
          nuevoEstado = 'sobrestock';
        } else {
          nuevoEstado = 'saludable';
        }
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