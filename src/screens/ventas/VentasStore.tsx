import {
    CONSUMIDOR_FINAL as CONSUMIDOR_FINAL_DATA,
    clientes as clientesData,
    metas as metasData,
    productosVentas as productosData,
    recompensas as recompensasData,
    ventasDiciembre as ventasData,
} from '@/data/ventasData';
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type Cliente = {
  id: string;
  nombre: string;
  telefono: string;
  comprasMes: number;
  sellos: number;
  estado: 'ocasional' | 'frecuente';
};

export type Producto = {
  id: string;
  nombre: string;
  categoria: string;
  precio: number;
  costo: number;
};

export type ItemVenta = { productoId: string; cantidad: number };

export type Venta = {
  id: string;
  fecha: string;
  clienteId: string;
  items: ItemVenta[];
  total: number;
};

type ResultadoVenta = {
  venta: Venta;
  cliente: Cliente | null;
  ganoPremio: boolean;
  sellosNuevos: number;
};

type VentasStoreValue = {
  productos: Producto[];
  clientes: Cliente[];
  ventas: Venta[];
  metas: typeof metasData;
  recompensas: typeof recompensasData;
  consumidorFinal: Cliente;
  registrarVenta: (input: { clienteId: string; items: ItemVenta[] }) => ResultadoVenta;
  agregarCliente: (input: { nombre: string; telefono?: string }) => Cliente;
  canjearPremio: (clienteId: string) => void;
  esFrecuente: (cliente: Cliente) => boolean;
};

const VentasStoreContext = createContext<VentasStoreValue | null>(null);

export function VentasStoreProvider({ children }: { children: ReactNode }) {
  const [productos] = useState<Producto[]>(productosData as Producto[]);
  const [clientes, setClientes] = useState<Cliente[]>([
    ...(clientesData as Cliente[]),
  ]);
  const [ventas, setVentas] = useState<Venta[]>([...(ventasData as Venta[])]);
  const consumidorFinal = CONSUMIDOR_FINAL_DATA as Cliente;

  const esFrecuente = useCallback(
    (cliente: Cliente) => cliente.comprasMes >= recompensasData.reglaFrecuente,
    []
  );

  const agregarCliente = useCallback(
    ({ nombre, telefono = '' }: { nombre: string; telefono?: string }): Cliente => {
      const nuevo: Cliente = {
        id: `c-${Date.now()}`,
        nombre: nombre.trim(),
        telefono: telefono.trim(),
        comprasMes: 0,
        sellos: 0,
        estado: 'ocasional',
      };
      setClientes(prev => [...prev, nuevo]);
      return nuevo;
    },
    []
  );

  const registrarVenta = useCallback(
    ({ clienteId, items }: { clienteId: string; items: ItemVenta[] }): ResultadoVenta => {
      const total = items.reduce((s, item) => {
        const p = productos.find(x => x.id === item.productoId);
        return s + (p ? p.precio * item.cantidad : 0);
      }, 0);

      const nuevaVenta: Venta = {
        id: `v-${Date.now()}`,
        fecha: new Date().toISOString(),
        clienteId,
        items,
        total,
      };

      const esComodin = clienteId === consumidorFinal.id;

      // Calculamos el resultado ANTES de actualizar el estado, para devolverlo síncronamente.
      let clienteActualizado: Cliente | null = null;
      let ganoPremio = false;
      let sellosNuevos = 0;

      if (!esComodin) {
        const clienteActual = clientes.find(c => c.id === clienteId) ?? null;
        if (clienteActual) {
          const comprasNuevas = clienteActual.comprasMes + 1;
          const sellosCalculados = clienteActual.sellos + 1;
          const premio = sellosCalculados >= recompensasData.sellosParaPremio;
          const estado: Cliente['estado'] =
            comprasNuevas >= recompensasData.reglaFrecuente ? 'frecuente' : 'ocasional';
          clienteActualizado = {
            ...clienteActual,
            comprasMes: comprasNuevas,
            sellos: premio ? 0 : sellosCalculados,
            estado,
          };
          ganoPremio = premio;
          sellosNuevos = clienteActualizado.sellos;
        }
      }

      setVentas(prev => [...prev, nuevaVenta]);
      if (clienteActualizado) {
        const actualizado = clienteActualizado;
        setClientes(prev => prev.map(c => (c.id === actualizado.id ? actualizado : c)));
      }

      return {
        venta: nuevaVenta,
        cliente: clienteActualizado,
        ganoPremio,
        sellosNuevos,
      };
    },
    [productos, clientes, consumidorFinal.id]
  );

  const canjearPremio = useCallback((clienteId: string) => {
    setClientes(prev =>
      prev.map(c => (c.id === clienteId ? { ...c, sellos: 0 } : c))
    );
  }, []);

  const value = useMemo<VentasStoreValue>(
    () => ({
      productos,
      clientes,
      ventas,
      metas: metasData,
      recompensas: recompensasData,
      consumidorFinal,
      registrarVenta,
      agregarCliente,
      canjearPremio,
      esFrecuente,
    }),
    [productos, clientes, ventas, consumidorFinal, registrarVenta, agregarCliente, canjearPremio, esFrecuente]
  );

  return <VentasStoreContext.Provider value={value}>{children}</VentasStoreContext.Provider>;
}

export function useVentasStore(): VentasStoreValue {
  const ctx = useContext(VentasStoreContext);
  if (!ctx) {
    throw new Error('useVentasStore debe usarse dentro de <VentasStoreProvider>.');
  }
  return ctx;
}